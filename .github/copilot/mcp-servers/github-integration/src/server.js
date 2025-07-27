/**
 * GitHub Integration MCP Server
 * Provides intelligent access to GitHub organizational data, repository patterns,
 * team expertise, and code quality insights for architecture package generation.
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from '@modelcontextprotocol/sdk/types.js';
import { Octokit } from '@octokit/rest';
import { createAppAuth } from '@octokit/auth-app';
import NodeCache from 'node-cache';
import fs from 'fs/promises';
import path from 'path';

// Cache for GitHub data (10 minute TTL)
const cache = new NodeCache({ stdTTL: 600 });

// GitHub client initialization
let octokit;

function initializeGitHubClient() {
  const token = process.env.GITHUB_TOKEN;
  const appId = process.env.GITHUB_APP_ID;
  const privateKey = process.env.GITHUB_APP_PRIVATE_KEY;

  if (appId && privateKey) {
    // Use GitHub App authentication
    octokit = new Octokit({
      authStrategy: createAppAuth,
      auth: {
        appId,
        privateKey,
      },
    });
  } else if (token) {
    // Use personal access token
    octokit = new Octokit({
      auth: token,
    });
  } else {
    throw new Error('GitHub authentication not configured. Set GITHUB_TOKEN or GITHUB_APP_ID/GITHUB_APP_PRIVATE_KEY');
  }
}

// Repository analysis services
class RepositoryAnalyzer {
  async analyzeOrganizationRepositories(org, filters = {}) {
    const cacheKey = `repos-${org}-${JSON.stringify(filters)}`;
    let analysis = cache.get(cacheKey);
    
    if (!analysis) {
      analysis = await this.performRepositoryAnalysis(org, filters);
      cache.set(cacheKey, analysis);
    }
    
    return analysis;
  }

  async performRepositoryAnalysis(org, filters) {
    try {
      // Get organization repositories
      const repos = await this.getOrganizationRepositories(org, filters);
      
      // Analyze patterns across repositories
      const patterns = await this.extractPatterns(repos);
      
      // Analyze technology usage
      const technologies = await this.analyzeTechnologyUsage(repos);
      
      // Analyze project structures
      const structures = await this.analyzeProjectStructures(repos);
      
      return {
        organization: org,
        repositoryCount: repos.length,
        patterns,
        technologies,
        structures,
        summary: this.generateAnalysisSummary(patterns, technologies, structures)
      };
    } catch (error) {
      throw new Error(`Failed to analyze repositories: ${error.message}`);
    }
  }

  async getOrganizationRepositories(org, filters) {
    const repos = [];
    let page = 1;
    let hasMore = true;

    while (hasMore && repos.length < 100) { // Limit to 100 repos for performance
      try {
        const response = await octokit.repos.listForOrg({
          org,
          type: 'all',
          sort: 'updated',
          direction: 'desc',
          per_page: 30,
          page
        });

        const filteredRepos = response.data.filter(repo => {
          // Apply language filter
          if (filters.languages && filters.languages.length > 0) {
            return filters.languages.includes(repo.language?.toLowerCase());
          }
          
          // Apply topic filter
          if (filters.topics && filters.topics.length > 0) {
            return repo.topics?.some(topic => filters.topics.includes(topic));
          }
          
          // Apply date filter
          if (filters.created_after) {
            return new Date(repo.created_at) > new Date(filters.created_after);
          }
          
          return true;
        });

        repos.push(...filteredRepos);
        hasMore = response.data.length === 30;
        page++;
      } catch (error) {
        console.error(`Error fetching repositories for ${org}:`, error.message);
        break;
      }
    }

    return repos;
  }

  async extractPatterns(repos) {
    const patterns = {
      architectural: await this.findArchitecturalPatterns(repos),
      deployment: await this.findDeploymentPatterns(repos),
      testing: await this.findTestingPatterns(repos),
      apiDesign: await this.findApiDesignPatterns(repos)
    };

    return patterns;
  }

  async findArchitecturalPatterns(repos) {
    const patterns = [];
    
    for (const repo of repos.slice(0, 20)) { // Analyze top 20 repos
      try {
        // Check for microservices patterns
        const hasDockerfile = await this.hasFile(repo.owner.login, repo.name, 'Dockerfile');
        const hasDockerCompose = await this.hasFile(repo.owner.login, repo.name, 'docker-compose.yml');
        const hasKubernetesConfig = await this.hasDirectory(repo.owner.login, repo.name, 'k8s') ||
                                   await this.hasDirectory(repo.owner.login, repo.name, 'kubernetes');
        
        if (hasDockerfile || hasDockerCompose) {
          patterns.push({
            pattern: 'containerization',
            repository: repo.name,
            evidence: {
              dockerfile: hasDockerfile,
              dockerCompose: hasDockerCompose,
              kubernetes: hasKubernetesConfig
            }
          });
        }

        // Check for layered architecture
        const hasControllers = await this.hasDirectory(repo.owner.login, repo.name, 'controllers') ||
                              await this.hasDirectory(repo.owner.login, repo.name, 'src/controllers');
        const hasServices = await this.hasDirectory(repo.owner.login, repo.name, 'services') ||
                           await this.hasDirectory(repo.owner.login, repo.name, 'src/services');
        const hasModels = await this.hasDirectory(repo.owner.login, repo.name, 'models') ||
                         await this.hasDirectory(repo.owner.login, repo.name, 'src/models');
        
        if (hasControllers && hasServices && hasModels) {
          patterns.push({
            pattern: 'layered-architecture',
            repository: repo.name,
            evidence: {
              controllers: hasControllers,
              services: hasServices,
              models: hasModels
            }
          });
        }

        // Check for event-driven patterns
        const hasEventHandlers = await this.searchCodeForPattern(repo.owner.login, repo.name, 'event|handler|subscriber|publisher');
        const hasMessageQueue = await this.searchCodeForPattern(repo.owner.login, repo.name, 'kafka|rabbitmq|servicebus|sns|sqs');
        
        if (hasEventHandlers || hasMessageQueue) {
          patterns.push({
            pattern: 'event-driven',
            repository: repo.name,
            evidence: {
              eventHandlers: hasEventHandlers,
              messageQueue: hasMessageQueue
            }
          });
        }
      } catch (error) {
        console.error(`Error analyzing patterns for ${repo.name}:`, error.message);
      }
    }

    return this.aggregatePatterns(patterns);
  }

  async findDeploymentPatterns(repos) {
    const patterns = [];
    
    for (const repo of repos.slice(0, 15)) {
      try {
        // Check for CI/CD patterns
        const hasGitHubActions = await this.hasDirectory(repo.owner.login, repo.name, '.github/workflows');
        const hasAzurePipelines = await this.hasFile(repo.owner.login, repo.name, 'azure-pipelines.yml');
        const hasJenkinsfile = await this.hasFile(repo.owner.login, repo.name, 'Jenkinsfile');
        
        if (hasGitHubActions || hasAzurePipelines || hasJenkinsfile) {
          patterns.push({
            pattern: 'cicd',
            repository: repo.name,
            evidence: {
              githubActions: hasGitHubActions,
              azurePipelines: hasAzurePipelines,
              jenkins: hasJenkinsfile
            }
          });
        }

        // Check for Infrastructure as Code
        const hasTerraform = await this.hasFile(repo.owner.login, repo.name, 'main.tf') ||
                            await this.hasDirectory(repo.owner.login, repo.name, 'terraform');
        const hasBicep = await this.searchFilePattern(repo.owner.login, repo.name, '*.bicep');
        const hasARM = await this.searchFilePattern(repo.owner.login, repo.name, '*.json') &&
                      await this.searchCodeForPattern(repo.owner.login, repo.name, 'Microsoft.Resources');
        
        if (hasTerraform || hasBicep || hasARM) {
          patterns.push({
            pattern: 'infrastructure-as-code',
            repository: repo.name,
            evidence: {
              terraform: hasTerraform,
              bicep: hasBicep,
              arm: hasARM
            }
          });
        }
      } catch (error) {
        console.error(`Error analyzing deployment patterns for ${repo.name}:`, error.message);
      }
    }

    return this.aggregatePatterns(patterns);
  }

  async findTestingPatterns(repos) {
    const patterns = [];
    
    for (const repo of repos.slice(0, 15)) {
      try {
        // Check for testing frameworks and patterns
        const hasUnitTests = await this.hasDirectory(repo.owner.login, repo.name, 'test') ||
                            await this.hasDirectory(repo.owner.login, repo.name, 'tests') ||
                            await this.hasDirectory(repo.owner.login, repo.name, '__tests__');
        
        const hasIntegrationTests = await this.searchCodeForPattern(repo.owner.login, repo.name, 'integration.*test|e2e.*test');
        const hasTestConfig = await this.hasFile(repo.owner.login, repo.name, 'jest.config.js') ||
                             await this.hasFile(repo.owner.login, repo.name, 'pytest.ini') ||
                             await this.hasFile(repo.owner.login, repo.name, 'phpunit.xml');
        
        if (hasUnitTests || hasIntegrationTests || hasTestConfig) {
          patterns.push({
            pattern: 'testing-strategy',
            repository: repo.name,
            evidence: {
              unitTests: hasUnitTests,
              integrationTests: hasIntegrationTests,
              testConfig: hasTestConfig
            }
          });
        }
      } catch (error) {
        console.error(`Error analyzing testing patterns for ${repo.name}:`, error.message);
      }
    }

    return this.aggregatePatterns(patterns);
  }

  async findApiDesignPatterns(repos) {
    const patterns = [];
    
    for (const repo of repos.slice(0, 15)) {
      try {
        // Check for API design patterns
        const hasOpenAPI = await this.hasFile(repo.owner.login, repo.name, 'openapi.yml') ||
                          await this.hasFile(repo.owner.login, repo.name, 'swagger.yml') ||
                          await this.searchFilePattern(repo.owner.login, repo.name, '*openapi*');
        
        const hasGraphQL = await this.searchCodeForPattern(repo.owner.login, repo.name, 'graphql|apollo|relay');
        const hasRESTAPI = await this.searchCodeForPattern(repo.owner.login, repo.name, 'api/v|/api/|router|express|fastapi|webapi');
        
        if (hasOpenAPI || hasGraphQL || hasRESTAPI) {
          patterns.push({
            pattern: 'api-design',
            repository: repo.name,
            evidence: {
              openapi: hasOpenAPI,
              graphql: hasGraphQL,
              rest: hasRESTAPI
            }
          });
        }
      } catch (error) {
        console.error(`Error analyzing API patterns for ${repo.name}:`, error.message);
      }
    }

    return this.aggregatePatterns(patterns);
  }

  async analyzeTechnologyUsage(repos) {
    const technologies = {
      languages: {},
      frameworks: {},
      databases: {},
      cloud: {}
    };

    for (const repo of repos) {
      // Language usage
      if (repo.language) {
        technologies.languages[repo.language] = (technologies.languages[repo.language] || 0) + 1;
      }

      // Framework detection (simplified)
      const repoName = repo.name.toLowerCase();
      const description = (repo.description || '').toLowerCase();
      
      // Detect frameworks from repo names and descriptions
      const frameworkIndicators = {
        'react': ['react', 'nextjs', 'next.js'],
        'vue': ['vue', 'nuxt'],
        'angular': ['angular', 'ng-'],
        'express': ['express', 'node'],
        'django': ['django'],
        'flask': ['flask'],
        'spring': ['spring', 'springboot'],
        'dotnet': ['.net', 'dotnet', 'aspnet']
      };

      for (const [framework, indicators] of Object.entries(frameworkIndicators)) {
        if (indicators.some(indicator => 
          repoName.includes(indicator) || description.includes(indicator)
        )) {
          technologies.frameworks[framework] = (technologies.frameworks[framework] || 0) + 1;
        }
      }
    }

    return technologies;
  }

  async analyzeProjectStructures(repos) {
    const structures = {
      monorepo: 0,
      microservices: 0,
      modular: 0,
      simple: 0
    };

    for (const repo of repos.slice(0, 10)) {
      try {
        // Simple structure analysis based on file/folder presence
        const hasMultipleApps = await this.hasDirectory(repo.owner.login, repo.name, 'apps') ||
                               await this.hasDirectory(repo.owner.login, repo.name, 'packages');
        
        const hasDockerfile = await this.hasFile(repo.owner.login, repo.name, 'Dockerfile');
        const hasModules = await this.hasDirectory(repo.owner.login, repo.name, 'modules') ||
                          await this.hasDirectory(repo.owner.login, repo.name, 'src/modules');

        if (hasMultipleApps) {
          structures.monorepo++;
        } else if (hasDockerfile) {
          structures.microservices++;
        } else if (hasModules) {
          structures.modular++;
        } else {
          structures.simple++;
        }
      } catch (error) {
        console.error(`Error analyzing structure for ${repo.name}:`, error.message);
      }
    }

    return structures;
  }

  // Helper methods for GitHub API calls
  async hasFile(owner, repo, filename) {
    try {
      await octokit.repos.getContent({
        owner,
        repo,
        path: filename
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  async hasDirectory(owner, repo, dirname) {
    try {
      const response = await octokit.repos.getContent({
        owner,
        repo,
        path: dirname
      });
      return Array.isArray(response.data);
    } catch (error) {
      return false;
    }
  }

  async searchCodeForPattern(owner, repo, pattern) {
    try {
      const response = await octokit.search.code({
        q: `${pattern} repo:${owner}/${repo}`,
        per_page: 1
      });
      return response.data.total_count > 0;
    } catch (error) {
      return false;
    }
  }

  async searchFilePattern(owner, repo, pattern) {
    try {
      const response = await octokit.search.code({
        q: `filename:${pattern} repo:${owner}/${repo}`,
        per_page: 1
      });
      return response.data.total_count > 0;
    } catch (error) {
      return false;
    }
  }

  aggregatePatterns(patterns) {
    const aggregated = {};
    
    for (const pattern of patterns) {
      if (!aggregated[pattern.pattern]) {
        aggregated[pattern.pattern] = {
          count: 0,
          repositories: [],
          evidence: {}
        };
      }
      
      aggregated[pattern.pattern].count++;
      aggregated[pattern.pattern].repositories.push(pattern.repository);
      
      // Merge evidence
      for (const [key, value] of Object.entries(pattern.evidence)) {
        if (!aggregated[pattern.pattern].evidence[key]) {
          aggregated[pattern.pattern].evidence[key] = 0;
        }
        if (value) {
          aggregated[pattern.pattern].evidence[key]++;
        }
      }
    }

    return aggregated;
  }

  generateAnalysisSummary(patterns, technologies, structures) {
    const mostCommonLanguage = Object.keys(technologies.languages)
      .sort((a, b) => technologies.languages[b] - technologies.languages[a])[0];
    
    const mostCommonPattern = Object.keys(patterns.architectural)
      .sort((a, b) => patterns.architectural[b].count - patterns.architectural[a].count)[0];

    return {
      primaryLanguage: mostCommonLanguage,
      primaryPattern: mostCommonPattern,
      hasCI_CD: patterns.deployment?.cicd?.count > 0,
      hasIaC: patterns.deployment?.['infrastructure-as-code']?.count > 0,
      testingCoverage: patterns.testing?.['testing-strategy']?.count || 0,
      recommendedStack: this.generateStackRecommendation(technologies, patterns)
    };
  }

  generateStackRecommendation(technologies, patterns) {
    const recommendations = [];
    
    // Language recommendation based on usage
    const topLanguages = Object.entries(technologies.languages)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 2)
      .map(([lang]) => lang);
    
    if (topLanguages.length > 0) {
      recommendations.push(`Primary language: ${topLanguages[0]}`);
    }

    // Pattern recommendations
    if (patterns.architectural?.containerization?.count > 0) {
      recommendations.push('Containerization with Docker');
    }
    
    if (patterns.deployment?.cicd?.count > 0) {
      recommendations.push('CI/CD with GitHub Actions');
    }

    return recommendations;
  }
}

class TeamExpertiseMapper {
  async mapTeamExpertise(org, team = null, technologies = [], timeframe = '1year') {
    const cacheKey = `expertise-${org}-${team}-${timeframe}`;
    let expertise = cache.get(cacheKey);
    
    if (!expertise) {
      expertise = await this.analyzeTeamExpertise(org, team, technologies, timeframe);
      cache.set(cacheKey, expertise);
    }
    
    return expertise;
  }

  async analyzeTeamExpertise(org, team, technologies, timeframe) {
    try {
      // Get team members
      const members = team ? await this.getTeamMembers(org, team) : await this.getOrgMembers(org);
      
      // Analyze individual expertise
      const individualExpertise = [];
      for (const member of members.slice(0, 20)) { // Limit for performance
        const expertise = await this.analyzeMemberExpertise(member.login, technologies, timeframe);
        individualExpertise.push({
          username: member.login,
          ...expertise
        });
      }

      // Aggregate team expertise
      const teamExpertise = this.aggregateExpertise(individualExpertise);
      
      return {
        team: team || 'organization',
        memberCount: members.length,
        analyzedMembers: individualExpertise.length,
        individualExpertise,
        teamExpertise,
        recommendations: this.generateExpertiseRecommendations(teamExpertise, technologies)
      };
    } catch (error) {
      throw new Error(`Failed to map team expertise: ${error.message}`);
    }
  }

  async getTeamMembers(org, team) {
    try {
      const response = await octokit.teams.listMembersInOrg({
        org,
        team_slug: team
      });
      return response.data;
    } catch (error) {
      console.error(`Error getting team members: ${error.message}`);
      return [];
    }
  }

  async getOrgMembers(org) {
    try {
      const response = await octokit.orgs.listMembers({
        org,
        per_page: 30
      });
      return response.data;
    } catch (error) {
      console.error(`Error getting org members: ${error.message}`);
      return [];
    }
  }

  async analyzeMemberExpertise(username, technologies, timeframe) {
    try {
      // Get user's repositories and contributions
      const repos = await this.getUserRepositories(username);
      const contributions = await this.getUserContributions(username, timeframe);
      
      // Analyze language expertise
      const languageExpertise = this.analyzeLanguageExpertise(repos, contributions);
      
      // Analyze technology expertise
      const technologyExpertise = this.analyzeTechnologyExpertise(repos, technologies);
      
      return {
        languages: languageExpertise,
        technologies: technologyExpertise,
        contributions: contributions.summary,
        expertise_level: this.calculateExpertiseLevel(languageExpertise, contributions)
      };
    } catch (error) {
      console.error(`Error analyzing expertise for ${username}: ${error.message}`);
      return {
        languages: {},
        technologies: {},
        contributions: { total: 0, repositories: 0 },
        expertise_level: 'beginner'
      };
    }
  }

  async getUserRepositories(username) {
    try {
      const response = await octokit.repos.listForUser({
        username,
        type: 'all',
        sort: 'updated',
        per_page: 20
      });
      return response.data;
    } catch (error) {
      return [];
    }
  }

  async getUserContributions(username, timeframe) {
    // Simplified contribution analysis
    try {
      const since = new Date();
      since.setFullYear(since.getFullYear() - (timeframe === '1year' ? 1 : 0.5));
      
      const response = await octokit.search.commits({
        q: `author:${username} author-date:>${since.toISOString().split('T')[0]}`,
        per_page: 100
      });
      
      return {
        total: response.data.total_count,
        repositories: new Set(response.data.items.map(item => item.repository.full_name)).size,
        summary: {
          total: response.data.total_count,
          repositories: new Set(response.data.items.map(item => item.repository.full_name)).size
        }
      };
    } catch (error) {
      return {
        total: 0,
        repositories: 0,
        summary: { total: 0, repositories: 0 }
      };
    }
  }

  analyzeLanguageExpertise(repos, contributions) {
    const languages = {};
    
    for (const repo of repos) {
      if (repo.language) {
        if (!languages[repo.language]) {
          languages[repo.language] = {
            repositories: 0,
            proficiency: 'beginner'
          };
        }
        languages[repo.language].repositories++;
      }
    }

    // Calculate proficiency based on repository count and contributions
    for (const [language, data] of Object.entries(languages)) {
      if (data.repositories >= 5) {
        data.proficiency = 'expert';
      } else if (data.repositories >= 2) {
        data.proficiency = 'intermediate';
      }
    }

    return languages;
  }

  analyzeTechnologyExpertise(repos, technologies) {
    const expertise = {};
    
    for (const tech of technologies) {
      expertise[tech] = {
        experience: 'none',
        repositories: 0
      };
      
      for (const repo of repos) {
        const name = repo.name.toLowerCase();
        const description = (repo.description || '').toLowerCase();
        
        if (name.includes(tech.toLowerCase()) || description.includes(tech.toLowerCase())) {
          expertise[tech].repositories++;
        }
      }
      
      // Determine experience level
      if (expertise[tech].repositories >= 3) {
        expertise[tech].experience = 'high';
      } else if (expertise[tech].repositories >= 1) {
        expertise[tech].experience = 'medium';
      }
    }

    return expertise;
  }

  calculateExpertiseLevel(languageExpertise, contributions) {
    const languageCount = Object.keys(languageExpertise).length;
    const totalContributions = contributions.total || 0;
    
    if (languageCount >= 3 && totalContributions >= 100) {
      return 'expert';
    } else if (languageCount >= 2 && totalContributions >= 50) {
      return 'intermediate';
    } else {
      return 'beginner';
    }
  }

  aggregateExpertise(individualExpertise) {
    const teamLanguages = {};
    const teamTechnologies = {};
    const expertiseLevels = { expert: 0, intermediate: 0, beginner: 0 };
    
    for (const member of individualExpertise) {
      // Aggregate languages
      for (const [language, data] of Object.entries(member.languages)) {
        if (!teamLanguages[language]) {
          teamLanguages[language] = {
            memberCount: 0,
            totalRepositories: 0,
            expertMembers: 0,
            intermediateMembers: 0
          };
        }
        
        teamLanguages[language].memberCount++;
        teamLanguages[language].totalRepositories += data.repositories;
        
        if (data.proficiency === 'expert') {
          teamLanguages[language].expertMembers++;
        } else if (data.proficiency === 'intermediate') {
          teamLanguages[language].intermediateMembers++;
        }
      }
      
      // Aggregate technologies
      for (const [tech, data] of Object.entries(member.technologies)) {
        if (!teamTechnologies[tech]) {
          teamTechnologies[tech] = {
            memberCount: 0,
            totalRepositories: 0,
            highExperience: 0,
            mediumExperience: 0
          };
        }
        
        teamTechnologies[tech].memberCount++;
        teamTechnologies[tech].totalRepositories += data.repositories;
        
        if (data.experience === 'high') {
          teamTechnologies[tech].highExperience++;
        } else if (data.experience === 'medium') {
          teamTechnologies[tech].mediumExperience++;
        }
      }
      
      // Count expertise levels
      expertiseLevels[member.expertise_level]++;
    }

    return {
      languages: teamLanguages,
      technologies: teamTechnologies,
      expertiseLevels,
      strengths: this.identifyTeamStrengths(teamLanguages, teamTechnologies),
      gaps: this.identifySkillGaps(teamLanguages, teamTechnologies)
    };
  }

  identifyTeamStrengths(languages, technologies) {
    const strengths = [];
    
    // Language strengths
    for (const [language, data] of Object.entries(languages)) {
      if (data.expertMembers >= 2 || data.memberCount >= 3) {
        strengths.push({
          type: 'language',
          name: language,
          strength: 'high',
          reason: `${data.expertMembers} expert members, ${data.memberCount} total members`
        });
      }
    }
    
    // Technology strengths
    for (const [tech, data] of Object.entries(technologies)) {
      if (data.highExperience >= 2 || data.memberCount >= 3) {
        strengths.push({
          type: 'technology',
          name: tech,
          strength: 'high',
          reason: `${data.highExperience} high-experience members, ${data.memberCount} total members`
        });
      }
    }

    return strengths;
  }

  identifySkillGaps(languages, technologies) {
    const gaps = [];
    
    // Identify technologies with low coverage
    for (const [tech, data] of Object.entries(technologies)) {
      if (data.memberCount <= 1 && data.highExperience === 0) {
        gaps.push({
          type: 'technology',
          name: tech,
          severity: 'high',
          reason: 'Limited team experience'
        });
      }
    }

    return gaps;
  }

  generateExpertiseRecommendations(teamExpertise, requestedTechnologies) {
    const recommendations = [];
    
    // Technology alignment recommendations
    for (const tech of requestedTechnologies) {
      const expertise = teamExpertise.technologies[tech];
      
      if (!expertise || expertise.memberCount === 0) {
        recommendations.push({
          type: 'training',
          priority: 'high',
          recommendation: `Provide training for ${tech}`,
          rationale: 'No current team expertise identified'
        });
      } else if (expertise.highExperience === 0) {
        recommendations.push({
          type: 'mentoring',
          priority: 'medium',
          recommendation: `Bring in ${tech} expert or provide advanced training`,
          rationale: 'Team has basic experience but no experts'
        });
      }
    }
    
    // Leverage strengths
    const strengths = teamExpertise.strengths.filter(s => s.strength === 'high');
    if (strengths.length > 0) {
      recommendations.push({
        type: 'leverage',
        priority: 'low',
        recommendation: `Leverage team strengths in ${strengths.map(s => s.name).join(', ')}`,
        rationale: 'Team has strong expertise in these areas'
      });
    }

    return recommendations;
  }
}

class CodeQualityAnalyzer {
  async analyzeCodeQuality(org, metrics = [], repositories = []) {
    const cacheKey = `quality-${org}-${JSON.stringify(metrics)}-${JSON.stringify(repositories)}`;
    let analysis = cache.get(cacheKey);
    
    if (!analysis) {
      analysis = await this.performQualityAnalysis(org, metrics, repositories);
      cache.set(cacheKey, analysis);
    }
    
    return analysis;
  }

  async performQualityAnalysis(org, metrics, repositories) {
    try {
      // Get repositories to analyze
      const repos = repositories.length > 0 
        ? await this.getSpecificRepositories(org, repositories)
        : await this.getTopRepositories(org);

      // Analyze each repository
      const repositoryAnalysis = [];
      for (const repo of repos.slice(0, 10)) {
        const analysis = await this.analyzeRepository(repo, metrics);
        repositoryAnalysis.push(analysis);
      }

      // Generate aggregate quality metrics
      const aggregateMetrics = this.aggregateQualityMetrics(repositoryAnalysis);
      
      return {
        organization: org,
        analyzedRepositories: repositoryAnalysis.length,
        repositoryAnalysis,
        aggregateMetrics,
        recommendations: this.generateQualityRecommendations(aggregateMetrics, repositoryAnalysis)
      };
    } catch (error) {
      throw new Error(`Failed to analyze code quality: ${error.message}`);
    }
  }

  async getTopRepositories(org) {
    try {
      const response = await octokit.repos.listForOrg({
        org,
        sort: 'updated',
        direction: 'desc',
        per_page: 20
      });
      return response.data.filter(repo => !repo.fork && repo.size > 100); // Filter out forks and tiny repos
    } catch (error) {
      throw new Error(`Failed to get repositories: ${error.message}`);
    }
  }

  async getSpecificRepositories(org, repoNames) {
    const repos = [];
    for (const repoName of repoNames) {
      try {
        const response = await octokit.repos.get({
          owner: org,
          repo: repoName
        });
        repos.push(response.data);
      } catch (error) {
        console.error(`Failed to get repository ${repoName}: ${error.message}`);
      }
    }
    return repos;
  }

  async analyzeRepository(repo, metrics) {
    const analysis = {
      repository: repo.name,
      language: repo.language,
      size: repo.size,
      lastUpdated: repo.updated_at,
      metrics: {}
    };

    for (const metric of metrics) {
      switch (metric) {
        case 'complexity':
          analysis.metrics.complexity = await this.analyzeComplexity(repo);
          break;
        case 'coverage':
          analysis.metrics.coverage = await this.analyzeCoverage(repo);
          break;
        case 'duplication':
          analysis.metrics.duplication = await this.analyzeDuplication(repo);
          break;
        case 'maintainability':
          analysis.metrics.maintainability = await this.analyzeMaintainability(repo);
          break;
        case 'security':
          analysis.metrics.security = await this.analyzeSecurity(repo);
          break;
      }
    }

    return analysis;
  }

  async analyzeComplexity(repo) {
    // Simplified complexity analysis based on file count and structure
    try {
      const response = await octokit.repos.getContent({
        owner: repo.owner.login,
        repo: repo.name,
        path: ''
      });
      
      const fileCount = Array.isArray(response.data) ? response.data.length : 1;
      const hasTests = response.data.some(item => 
        item.name.includes('test') || item.name.includes('spec')
      );
      
      return {
        score: this.calculateComplexityScore(fileCount, hasTests),
        fileCount,
        hasTests,
        level: fileCount > 50 ? 'high' : fileCount > 20 ? 'medium' : 'low'
      };
    } catch (error) {
      return { score: 0, error: error.message };
    }
  }

  async analyzeCoverage(repo) {
    // Look for test coverage indicators
    try {
      const hasCoverageConfig = await this.hasFile(repo.owner.login, repo.name, '.coveragerc') ||
                               await this.hasFile(repo.owner.login, repo.name, 'jest.config.js') ||
                               await this.hasFile(repo.owner.login, repo.name, 'coverage.xml');
      
      const hasTestDirectory = await this.hasDirectory(repo.owner.login, repo.name, 'test') ||
                              await this.hasDirectory(repo.owner.login, repo.name, 'tests') ||
                              await this.hasDirectory(repo.owner.login, repo.name, '__tests__');
      
      const estimatedCoverage = this.estimateCoverage(hasCoverageConfig, hasTestDirectory);
      
      return {
        estimated: true,
        percentage: estimatedCoverage,
        hasCoverageConfig,
        hasTestDirectory,
        level: estimatedCoverage > 80 ? 'high' : estimatedCoverage > 50 ? 'medium' : 'low'
      };
    } catch (error) {
      return { estimated: false, error: error.message };
    }
  }

  async analyzeDuplication(repo) {
    // Simplified duplication analysis
    try {
      const response = await octokit.repos.getContent({
        owner: repo.owner.login,
        repo: repo.name,
        path: ''
      });
      
      const codeFiles = Array.isArray(response.data) 
        ? response.data.filter(item => this.isCodeFile(item.name)).length
        : 0;
      
      // Estimate duplication based on repository characteristics
      const estimatedDuplication = this.estimateDuplication(repo.size, codeFiles);
      
      return {
        estimated: true,
        percentage: estimatedDuplication,
        codeFiles,
        level: estimatedDuplication > 20 ? 'high' : estimatedDuplication > 10 ? 'medium' : 'low'
      };
    } catch (error) {
      return { estimated: false, error: error.message };
    }
  }

  async analyzeMaintainability(repo) {
    // Calculate maintainability based on various factors
    try {
      const hasReadme = await this.hasFile(repo.owner.login, repo.name, 'README.md');
      const hasContributing = await this.hasFile(repo.owner.login, repo.name, 'CONTRIBUTING.md');
      const hasDocumentation = await this.hasDirectory(repo.owner.login, repo.name, 'docs');
      const hasTests = await this.hasDirectory(repo.owner.login, repo.name, 'test') ||
                      await this.hasDirectory(repo.owner.login, repo.name, 'tests');
      
      const maintainabilityScore = this.calculateMaintainabilityScore({
        hasReadme,
        hasContributing,
        hasDocumentation,
        hasTests,
        lastUpdated: repo.updated_at,
        stars: repo.stargazers_count
      });
      
      return {
        score: maintainabilityScore,
        factors: {
          hasReadme,
          hasContributing,
          hasDocumentation,
          hasTests
        },
        level: maintainabilityScore > 80 ? 'high' : maintainabilityScore > 60 ? 'medium' : 'low'
      };
    } catch (error) {
      return { score: 0, error: error.message };
    }
  }

  async analyzeSecurity(repo) {
    // Look for security indicators
    try {
      const hasSecurityPolicy = await this.hasFile(repo.owner.login, repo.name, 'SECURITY.md');
      const hasDependabot = await this.hasFile(repo.owner.login, repo.name, '.dependabot/config.yml') ||
                           await this.hasFile(repo.owner.login, repo.name, '.github/dependabot.yml');
      const hasCodeQL = await this.hasFile(repo.owner.login, repo.name, '.github/workflows/codeql-analysis.yml');
      
      const securityScore = this.calculateSecurityScore({
        hasSecurityPolicy,
        hasDependabot,
        hasCodeQL,
        isPrivate: repo.private
      });
      
      return {
        score: securityScore,
        features: {
          hasSecurityPolicy,
          hasDependabot,
          hasCodeQL,
          isPrivate: repo.private
        },
        level: securityScore > 80 ? 'high' : securityScore > 60 ? 'medium' : 'low'
      };
    } catch (error) {
      return { score: 0, error: error.message };
    }
  }

  // Helper methods
  async hasFile(owner, repo, filename) {
    try {
      await octokit.repos.getContent({ owner, repo, path: filename });
      return true;
    } catch (error) {
      return false;
    }
  }

  async hasDirectory(owner, repo, dirname) {
    try {
      const response = await octokit.repos.getContent({ owner, repo, path: dirname });
      return Array.isArray(response.data);
    } catch (error) {
      return false;
    }
  }

  isCodeFile(filename) {
    const codeExtensions = ['.js', '.ts', '.py', '.java', '.cs', '.cpp', '.c', '.go', '.rb', '.php'];
    return codeExtensions.some(ext => filename.endsWith(ext));
  }

  calculateComplexityScore(fileCount, hasTests) {
    let score = 100;
    if (fileCount > 100) score -= 30;
    else if (fileCount > 50) score -= 15;
    if (!hasTests) score -= 20;
    return Math.max(0, score);
  }

  estimateCoverage(hasCoverageConfig, hasTestDirectory) {
    if (hasCoverageConfig && hasTestDirectory) return 85;
    if (hasTestDirectory) return 65;
    if (hasCoverageConfig) return 45;
    return 25;
  }

  estimateDuplication(repoSize, codeFiles) {
    // Larger repos tend to have more duplication
    const sizeFactor = Math.min(repoSize / 10000, 1) * 15;
    const fileFactor = Math.min(codeFiles / 100, 1) * 10;
    return Math.min(sizeFactor + fileFactor, 30);
  }

  calculateMaintainabilityScore(factors) {
    let score = 50; // Base score
    if (factors.hasReadme) score += 15;
    if (factors.hasContributing) score += 10;
    if (factors.hasDocumentation) score += 15;
    if (factors.hasTests) score += 20;
    
    // Penalize for old repositories
    const daysSinceUpdate = (Date.now() - new Date(factors.lastUpdated)) / (1000 * 60 * 60 * 24);
    if (daysSinceUpdate > 365) score -= 20;
    else if (daysSinceUpdate > 180) score -= 10;
    
    return Math.min(100, Math.max(0, score));
  }

  calculateSecurityScore(factors) {
    let score = 40; // Base score
    if (factors.hasSecurityPolicy) score += 20;
    if (factors.hasDependabot) score += 20;
    if (factors.hasCodeQL) score += 15;
    if (factors.isPrivate) score += 5;
    
    return Math.min(100, score);
  }

  aggregateQualityMetrics(repositoryAnalysis) {
    const metrics = {
      complexity: { total: 0, count: 0 },
      coverage: { total: 0, count: 0 },
      duplication: { total: 0, count: 0 },
      maintainability: { total: 0, count: 0 },
      security: { total: 0, count: 0 }
    };

    for (const repo of repositoryAnalysis) {
      for (const [metric, data] of Object.entries(repo.metrics)) {
        if (data.score !== undefined || data.percentage !== undefined) {
          const value = data.score || data.percentage;
          metrics[metric].total += value;
          metrics[metric].count += 1;
        }
      }
    }

    // Calculate averages
    const averages = {};
    for (const [metric, data] of Object.entries(metrics)) {
      averages[metric] = data.count > 0 ? data.total / data.count : 0;
    }

    return averages;
  }

  generateQualityRecommendations(aggregateMetrics, repositoryAnalysis) {
    const recommendations = [];

    // Low coverage recommendation
    if (aggregateMetrics.coverage < 60) {
      recommendations.push({
        type: 'testing',
        priority: 'high',
        recommendation: 'Improve test coverage across repositories',
        rationale: `Average coverage is ${aggregateMetrics.coverage.toFixed(1)}%`
      });
    }

    // High complexity recommendation
    if (aggregateMetrics.complexity < 60) {
      recommendations.push({
        type: 'refactoring',
        priority: 'medium',
        recommendation: 'Reduce code complexity through refactoring',
        rationale: `Average complexity score is ${aggregateMetrics.complexity.toFixed(1)}`
      });
    }

    // Security improvements
    if (aggregateMetrics.security < 70) {
      recommendations.push({
        type: 'security',
        priority: 'high',
        recommendation: 'Implement security best practices',
        rationale: `Average security score is ${aggregateMetrics.security.toFixed(1)}`
      });
    }

    return recommendations;
  }
}

// MCP Server implementation
const server = new Server(
  {
    name: 'github-integration',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Initialize services
let repositoryAnalyzer;
let teamExpertiseMapper;
let codeQualityAnalyzer;

try {
  initializeGitHubClient();
  repositoryAnalyzer = new RepositoryAnalyzer();
  teamExpertiseMapper = new TeamExpertiseMapper();
  codeQualityAnalyzer = new CodeQualityAnalyzer();
} catch (error) {
  console.error('Failed to initialize GitHub client:', error.message);
}

// Tool definitions
const tools: Tool[] = [
  {
    name: 'analyze_repositories',
    description: 'Analyze organizational repositories for patterns and standards',
    inputSchema: {
      type: 'object',
      properties: {
        organization: {
          type: 'string',
          description: 'GitHub organization name',
        },
        filters: {
          type: 'object',
          properties: {
            languages: {
              type: 'array',
              items: { type: 'string' },
              description: 'Filter by programming languages',
            },
            topics: {
              type: 'array',
              items: { type: 'string' },
              description: 'Filter by repository topics',
            },
            created_after: {
              type: 'string',
              format: 'date',
              description: 'Filter repositories created after this date',
            },
          },
        },
        analysis_type: {
          type: 'string',
          enum: ['patterns', 'quality', 'structure', 'dependencies'],
          description: 'Type of analysis to perform',
          default: 'patterns',
        },
      },
      required: ['organization'],
    },
  },
  {
    name: 'map_team_expertise',
    description: 'Map team expertise and technology proficiency',
    inputSchema: {
      type: 'object',
      properties: {
        organization: {
          type: 'string',
          description: 'GitHub organization name',
        },
        team: {
          type: 'string',
          description: 'Specific team to analyze (optional)',
        },
        technologies: {
          type: 'array',
          items: { type: 'string' },
          description: 'Technologies to analyze expertise for',
        },
        timeframe: {
          type: 'string',
          description: 'Timeframe for analysis (e.g., "6months", "1year")',
          default: '1year',
        },
      },
      required: ['organization'],
    },
  },
  {
    name: 'analyze_code_quality',
    description: 'Analyze code quality metrics and patterns across the organization',
    inputSchema: {
      type: 'object',
      properties: {
        organization: {
          type: 'string',
          description: 'GitHub organization name',
        },
        metrics: {
          type: 'array',
          items: {
            type: 'string',
            enum: ['complexity', 'coverage', 'duplication', 'maintainability', 'security'],
          },
          description: 'Quality metrics to analyze',
          default: ['complexity', 'coverage', 'maintainability', 'security'],
        },
        repositories: {
          type: 'array',
          items: { type: 'string' },
          description: 'Specific repositories to analyze (optional)',
        },
      },
      required: ['organization'],
    },
  },
];

// Tool handlers
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (!octokit) {
    return {
      content: [
        {
          type: 'text',
          text: 'Error: GitHub client not properly initialized. Please check authentication configuration.',
        },
      ],
      isError: true,
    };
  }

  try {
    switch (name) {
      case 'analyze_repositories': {
        const analysis = await repositoryAnalyzer.analyzeOrganizationRepositories(
          args.organization,
          args.filters || {}
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(analysis, null, 2),
            },
          ],
        };
      }

      case 'map_team_expertise': {
        const expertise = await teamExpertiseMapper.mapTeamExpertise(
          args.organization,
          args.team,
          args.technologies || [],
          args.timeframe || '1year'
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(expertise, null, 2),
            },
          ],
        };
      }

      case 'analyze_code_quality': {
        const quality = await codeQualityAnalyzer.analyzeCodeQuality(
          args.organization,
          args.metrics || ['complexity', 'coverage', 'maintainability', 'security'],
          args.repositories || []
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(quality, null, 2),
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${error.message}`,
        },
      ],
      isError: true,
    };
  }
});

// Initialize and start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  
  console.error('GitHub Integration MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
