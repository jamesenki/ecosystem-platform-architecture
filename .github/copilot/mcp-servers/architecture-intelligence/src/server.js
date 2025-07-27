/**
 * Architecture Intelligence MCP Server
 * Provides advanced architectural intelligence including pattern recognition,
 * decision support, and organizational memory for architecture packages.
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from '@modelcontextprotocol/sdk/types.js';
import sqlite3 from 'sqlite3';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';

// Database setup
const db = new sqlite3.Database('./organizational-memory.db');
const dbGet = promisify(db.get.bind(db));
const dbAll = promisify(db.all.bind(db));
const dbRun = promisify(db.run.bind(db));

// Initialize database tables
async function initializeDatabase() {
  await dbRun(`
    CREATE TABLE IF NOT EXISTS architectural_decisions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      decision_title TEXT NOT NULL,
      context TEXT,
      decision TEXT,
      consequences TEXT,
      status TEXT,
      tags TEXT,
      domain TEXT,
      technology TEXT,
      scale TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS patterns (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pattern_name TEXT NOT NULL,
      pattern_type TEXT,
      description TEXT,
      context TEXT,
      implementation TEXT,
      benefits TEXT,
      drawbacks TEXT,
      success_rate REAL,
      usage_count INTEGER DEFAULT 0,
      domain TEXT,
      technology TEXT,
      tags TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS project_outcomes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_name TEXT NOT NULL,
      architecture_approach TEXT,
      technologies TEXT,
      patterns_used TEXT,
      success_metrics TEXT,
      challenges TEXT,
      lessons_learned TEXT,
      team_size INTEGER,
      duration_months INTEGER,
      domain TEXT,
      scale TEXT,
      outcome_score REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await dbRun(`
    CREATE TABLE IF NOT EXISTS anti_patterns (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      anti_pattern_name TEXT NOT NULL,
      description TEXT,
      why_problematic TEXT,
      consequences TEXT,
      alternatives TEXT,
      detection_criteria TEXT,
      domain TEXT,
      technology TEXT,
      severity TEXT,
      occurrence_count INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

// Core intelligence services
class OrganizationalMemory {
  async storeDecision(decision) {
    const tags = JSON.stringify(decision.tags || []);
    return await dbRun(`
      INSERT INTO architectural_decisions 
      (decision_title, context, decision, consequences, status, tags, domain, technology, scale)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      decision.title,
      decision.context,
      decision.decision,
      decision.consequences,
      decision.status || 'active',
      tags,
      decision.domain,
      decision.technology,
      decision.scale
    ]);
  }

  async queryMemory(query, filters = {}) {
    let sql = `
      SELECT * FROM architectural_decisions 
      WHERE (decision_title LIKE ? OR context LIKE ? OR decision LIKE ?)
    `;
    const params = [`%${query}%`, `%${query}%`, `%${query}%`];

    if (filters.domain) {
      sql += ' AND domain = ?';
      params.push(filters.domain);
    }
    if (filters.technology) {
      sql += ' AND technology LIKE ?';
      params.push(`%${filters.technology}%`);
    }
    if (filters.scale) {
      sql += ' AND scale = ?';
      params.push(filters.scale);
    }

    sql += ' ORDER BY created_at DESC LIMIT ?';
    params.push(filters.limit || 10);

    return await dbAll(sql, params);
  }

  async getSuccessPatterns(context) {
    const sql = `
      SELECT * FROM patterns 
      WHERE success_rate > 0.7 
      ${context.domain ? 'AND domain = ?' : ''}
      ${context.technology ? 'AND technology LIKE ?' : ''}
      ORDER BY success_rate DESC, usage_count DESC
      LIMIT 20
    `;
    
    const params = [];
    if (context.domain) params.push(context.domain);
    if (context.technology) params.push(`%${context.technology}%`);

    return await dbAll(sql, params);
  }

  async getAntiPatterns(context) {
    const sql = `
      SELECT * FROM anti_patterns 
      WHERE severity IN ('high', 'critical')
      ${context.domain ? 'AND domain = ?' : ''}
      ${context.technology ? 'AND technology LIKE ?' : ''}
      ORDER BY severity DESC, occurrence_count DESC
      LIMIT 10
    `;

    const params = [];
    if (context.domain) params.push(context.domain);
    if (context.technology) params.push(`%${context.technology}%`);

    return await dbAll(sql, params);
  }
}

class PatternAnalyzer {
  async analyzePatterns(context) {
    const memory = new OrganizationalMemory();
    
    // Get successful patterns for this context
    const successPatterns = await memory.getSuccessPatterns(context);
    
    // Get anti-patterns to avoid
    const antiPatterns = await memory.getAntiPatterns(context);
    
    // Analyze pattern combinations
    const recommendations = await this.generateRecommendations(
      successPatterns, 
      antiPatterns, 
      context
    );

    return {
      successPatterns,
      antiPatterns,
      recommendations,
      confidence: this.calculateConfidence(successPatterns, context)
    };
  }

  async generateRecommendations(successPatterns, antiPatterns, context) {
    const recommendations = [];

    // Primary pattern recommendations
    for (const pattern of successPatterns.slice(0, 5)) {
      recommendations.push({
        type: 'pattern',
        name: pattern.pattern_name,
        description: pattern.description,
        rationale: `Successful in ${pattern.usage_count} projects with ${(pattern.success_rate * 100).toFixed(1)}% success rate`,
        implementation: pattern.implementation,
        benefits: pattern.benefits,
        confidence: pattern.success_rate
      });
    }

    // Anti-pattern warnings
    for (const antiPattern of antiPatterns.slice(0, 3)) {
      recommendations.push({
        type: 'warning',
        name: antiPattern.anti_pattern_name,
        description: antiPattern.description,
        rationale: antiPattern.why_problematic,
        alternatives: antiPattern.alternatives,
        severity: antiPattern.severity
      });
    }

    return recommendations;
  }

  calculateConfidence(patterns, context) {
    if (patterns.length === 0) return 0.1;
    
    const avgSuccessRate = patterns.reduce((sum, p) => sum + p.success_rate, 0) / patterns.length;
    const totalUsage = patterns.reduce((sum, p) => sum + p.usage_count, 0);
    
    // Higher confidence with more usage and higher success rates
    const usageBonus = Math.min(totalUsage / 100, 0.3);
    return Math.min(avgSuccessRate + usageBonus, 0.95);
  }
}

class QualityAssessor {
  async assessQuality(architecture, context) {
    const assessments = {
      maintainability: await this.assessMaintainability(architecture),
      scalability: await this.assessScalability(architecture, context),
      security: await this.assessSecurity(architecture),
      performance: await this.assessPerformance(architecture),
      reliability: await this.assessReliability(architecture),
      testability: await this.assessTestability(architecture)
    };

    const overallScore = Object.values(assessments).reduce((sum, score) => sum + score, 0) / Object.keys(assessments).length;

    return {
      overall: overallScore,
      details: assessments,
      recommendations: await this.generateQualityRecommendations(assessments, architecture),
      benchmarks: await this.getQualityBenchmarks(context)
    };
  }

  async assessMaintainability(architecture) {
    // Analyze architecture complexity, coupling, cohesion
    let score = 0.8; // Base score
    
    // Check for modularity
    if (architecture.services && architecture.services.length > 0) {
      score += 0.1;
    }
    
    // Check for clear separation of concerns
    if (architecture.layers || architecture.boundaries) {
      score += 0.1;
    }

    return Math.min(score, 1.0);
  }

  async assessScalability(architecture, context) {
    let score = 0.7; // Base score
    
    // Check for horizontal scaling patterns
    if (architecture.scalingStrategy === 'horizontal' || 
        architecture.patterns?.includes('microservices')) {
      score += 0.2;
    }
    
    // Check for caching strategy
    if (architecture.caching) {
      score += 0.1;
    }

    return Math.min(score, 1.0);
  }

  async assessSecurity(architecture) {
    let score = 0.6; // Base score
    
    // Check for authentication/authorization
    if (architecture.security?.authentication) {
      score += 0.2;
    }
    
    // Check for encryption
    if (architecture.security?.encryption) {
      score += 0.1;
    }
    
    // Check for network security
    if (architecture.security?.networkSecurity) {
      score += 0.1;
    }

    return Math.min(score, 1.0);
  }

  async assessPerformance(architecture) {
    let score = 0.7; // Base score
    
    // Check for performance optimizations
    if (architecture.performance?.caching) {
      score += 0.1;
    }
    
    if (architecture.performance?.loadBalancing) {
      score += 0.1;
    }
    
    if (architecture.performance?.optimization) {
      score += 0.1;
    }

    return Math.min(score, 1.0);
  }

  async assessReliability(architecture) {
    let score = 0.7; // Base score
    
    // Check for fault tolerance
    if (architecture.reliability?.faultTolerance) {
      score += 0.15;
    }
    
    // Check for monitoring
    if (architecture.monitoring) {
      score += 0.1;
    }
    
    // Check for backup/recovery
    if (architecture.backup || architecture.recovery) {
      score += 0.05;
    }

    return Math.min(score, 1.0);
  }

  async assessTestability(architecture) {
    let score = 0.6; // Base score
    
    // Check for testing strategy
    if (architecture.testing?.strategy) {
      score += 0.2;
    }
    
    // Check for modularity (helps testability)
    if (architecture.services || architecture.modules) {
      score += 0.1;
    }
    
    // Check for dependency injection
    if (architecture.patterns?.includes('dependency-injection')) {
      score += 0.1;
    }

    return Math.min(score, 1.0);
  }

  async generateQualityRecommendations(assessments, architecture) {
    const recommendations = [];
    
    for (const [dimension, score] of Object.entries(assessments)) {
      if (score < 0.7) {
        recommendations.push({
          dimension,
          currentScore: score,
          targetScore: 0.8,
          suggestions: await this.getImprovementSuggestions(dimension, architecture)
        });
      }
    }

    return recommendations;
  }

  async getImprovementSuggestions(dimension, architecture) {
    const suggestions = {
      maintainability: [
        'Implement clear module boundaries',
        'Reduce coupling between components',
        'Add comprehensive documentation',
        'Establish coding standards'
      ],
      scalability: [
        'Implement horizontal scaling patterns',
        'Add caching layers',
        'Use asynchronous processing',
        'Implement load balancing'
      ],
      security: [
        'Implement OAuth 2.0/OIDC authentication',
        'Add encryption at rest and in transit',
        'Implement API rate limiting',
        'Add security monitoring'
      ],
      performance: [
        'Implement caching strategy',
        'Optimize database queries',
        'Add CDN for static assets',
        'Implement connection pooling'
      ],
      reliability: [
        'Add circuit breaker patterns',
        'Implement health checks',
        'Add monitoring and alerting',
        'Implement backup strategies'
      ],
      testability: [
        'Implement dependency injection',
        'Create test doubles/mocks',
        'Add integration test suite',
        'Implement contract testing'
      ]
    };

    return suggestions[dimension] || [];
  }

  async getQualityBenchmarks(context) {
    // Return organizational benchmarks based on historical data
    const sql = `
      SELECT 
        AVG(outcome_score) as avg_score,
        COUNT(*) as project_count
      FROM project_outcomes 
      WHERE domain = ? AND scale = ?
    `;

    const result = await dbGet(sql, [context.domain, context.scale]);
    
    return {
      organizational: {
        averageScore: result?.avg_score || 0.75,
        projectCount: result?.project_count || 0
      },
      industry: {
        averageScore: 0.72, // Industry benchmark
        target: 0.85
      }
    };
  }
}

class PredictiveAnalyzer {
  async predictOutcomes(decisions, context) {
    const predictions = {
      successProbability: await this.predictSuccess(decisions, context),
      risks: await this.identifyRisks(decisions, context),
      maintenanceBurden: await this.predictMaintenanceBurden(decisions),
      teamFit: await this.assessTeamFit(decisions, context),
      timeline: await this.predictTimeline(decisions, context)
    };

    return predictions;
  }

  async predictSuccess(decisions, context) {
    // Analyze historical success rates for similar decisions
    let baseSuccessRate = 0.7;
    
    // Adjust based on team experience
    if (context.teamExperience === 'high') baseSuccessRate += 0.1;
    if (context.teamExperience === 'low') baseSuccessRate -= 0.1;
    
    // Adjust based on complexity
    const complexity = this.assessComplexity(decisions);
    baseSuccessRate -= (complexity - 0.5) * 0.2;
    
    // Adjust based on organizational patterns
    const patternAlignment = await this.assessPatternAlignment(decisions, context);
    baseSuccessRate += (patternAlignment - 0.5) * 0.2;

    return Math.max(0.1, Math.min(0.95, baseSuccessRate));
  }

  async identifyRisks(decisions, context) {
    const risks = [];
    
    // Technology risks
    const techRisks = await this.assessTechnologyRisks(decisions);
    risks.push(...techRisks);
    
    // Integration risks
    const integrationRisks = await this.assessIntegrationRisks(decisions);
    risks.push(...integrationRisks);
    
    // Team risks
    const teamRisks = await this.assessTeamRisks(decisions, context);
    risks.push(...teamRisks);
    
    // Scale risks
    const scaleRisks = await this.assessScaleRisks(decisions, context);
    risks.push(...scaleRisks);

    return risks.sort((a, b) => b.probability * b.impact - a.probability * a.impact);
  }

  async predictMaintenanceBurden(decisions) {
    let burden = 0.5; // Base maintenance burden
    
    // Increase burden for complex architectures
    const complexity = this.assessComplexity(decisions);
    burden += complexity * 0.3;
    
    // Decrease burden for well-known patterns
    const patternMaturity = await this.assessPatternMaturity(decisions);
    burden -= patternMaturity * 0.2;

    return Math.max(0.1, Math.min(0.9, burden));
  }

  async assessTeamFit(decisions, context) {
    let fit = 0.6; // Base fit score
    
    // Assess technology alignment
    if (context.teamSkills && decisions.technologies) {
      const skillAlignment = this.calculateSkillAlignment(
        context.teamSkills, 
        decisions.technologies
      );
      fit += skillAlignment * 0.4;
    }

    return Math.max(0.1, Math.min(1.0, fit));
  }

  async predictTimeline(decisions, context) {
    let baseTimelineMonths = 6; // Base timeline
    
    // Adjust for complexity
    const complexity = this.assessComplexity(decisions);
    baseTimelineMonths *= (1 + complexity);
    
    // Adjust for team size
    if (context.teamSize) {
      const teamFactor = Math.max(0.5, Math.min(2.0, context.teamSize / 5));
      baseTimelineMonths /= teamFactor;
    }
    
    // Adjust for team experience
    const experienceFactors = {
      'low': 1.5,
      'medium': 1.0,
      'high': 0.8
    };
    baseTimelineMonths *= experienceFactors[context.teamExperience] || 1.0;

    return {
      estimatedMonths: Math.round(baseTimelineMonths),
      confidence: 0.7,
      factors: {
        complexity,
        teamSize: context.teamSize,
        experience: context.teamExperience
      }
    };
  }

  assessComplexity(decisions) {
    // Simple complexity assessment based on decision characteristics
    let complexity = 0.3; // Base complexity
    
    if (decisions.length > 10) complexity += 0.2;
    if (decisions.some(d => d.type === 'technology' && d.risk === 'high')) complexity += 0.3;
    if (decisions.some(d => d.type === 'integration')) complexity += 0.2;

    return Math.min(1.0, complexity);
  }

  async assessPatternAlignment(decisions, context) {
    // Assess how well decisions align with successful organizational patterns
    const memory = new OrganizationalMemory();
    const successPatterns = await memory.getSuccessPatterns(context);
    
    if (successPatterns.length === 0) return 0.5;
    
    // Simple alignment calculation
    return 0.7; // Placeholder - would implement actual pattern matching
  }

  async assessTechnologyRisks(decisions) {
    const risks = [];
    
    for (const decision of decisions) {
      if (decision.type === 'technology') {
        // Check for bleeding edge technologies
        if (decision.maturity === 'early' || decision.adoption === 'low') {
          risks.push({
            type: 'technology',
            description: `${decision.technology} is early stage with limited adoption`,
            probability: 0.6,
            impact: 0.7,
            mitigation: 'Consider more mature alternatives or proof of concept first'
          });
        }
      }
    }
    
    return risks;
  }

  async assessIntegrationRisks(decisions) {
    const risks = [];
    const integrationCount = decisions.filter(d => d.type === 'integration').length;
    
    if (integrationCount > 5) {
      risks.push({
        type: 'integration',
        description: 'High number of integrations increases complexity',
        probability: 0.7,
        impact: 0.6,
        mitigation: 'Consider API gateway and standardized integration patterns'
      });
    }
    
    return risks;
  }

  async assessTeamRisks(decisions, context) {
    const risks = [];
    
    if (context.teamExperience === 'low') {
      risks.push({
        type: 'team',
        description: 'Team has limited experience with chosen technologies',
        probability: 0.8,
        impact: 0.7,
        mitigation: 'Provide training and mentoring, consider simpler alternatives'
      });
    }
    
    return risks;
  }

  async assessScaleRisks(decisions, context) {
    const risks = [];
    
    if (context.scale === 'enterprise' && context.teamSize < 10) {
      risks.push({
        type: 'scale',
        description: 'Enterprise scale requirements with small team',
        probability: 0.6,
        impact: 0.8,
        mitigation: 'Consider phased approach or team expansion'
      });
    }
    
    return risks;
  }

  calculateSkillAlignment(teamSkills, requiredTechnologies) {
    if (!teamSkills || !requiredTechnologies) return 0.5;
    
    const overlap = teamSkills.filter(skill => 
      requiredTechnologies.some(tech => 
        tech.toLowerCase().includes(skill.toLowerCase())
      )
    ).length;
    
    return overlap / requiredTechnologies.length;
  }

  async assessPatternMaturity(decisions) {
    // Assess maturity of architectural patterns in decisions
    return 0.7; // Placeholder
  }
}

// MCP Server implementation
const server = new Server(
  {
    name: 'architecture-intelligence',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Initialize services
const memory = new OrganizationalMemory();
const patternAnalyzer = new PatternAnalyzer();
const qualityAssessor = new QualityAssessor();
const predictiveAnalyzer = new PredictiveAnalyzer();

// Tool definitions
const tools: Tool[] = [
  {
    name: 'analyze_patterns',
    description: 'Analyze architectural patterns from organizational history',
    inputSchema: {
      type: 'object',
      properties: {
        domain: {
          type: 'string',
          description: 'Business domain (e.g., ecommerce, healthcare, fintech)',
        },
        technology: {
          type: 'string',
          description: 'Technology focus (e.g., microservices, event-driven, api)',
        },
        scale: {
          type: 'string',
          description: 'Scale requirements (e.g., startup, enterprise, global)',
        },
        constraints: {
          type: 'array',
          items: { type: 'string' },
          description: 'Specific constraints or requirements',
        },
      },
      required: ['domain'],
    },
  },
  {
    name: 'assess_quality',
    description: 'Assess architecture quality against organizational standards',
    inputSchema: {
      type: 'object',
      properties: {
        architecture: {
          type: 'object',
          description: 'Architecture definition to assess',
        },
        context: {
          type: 'object',
          description: 'Project context and requirements',
        },
        metrics: {
          type: 'array',
          items: { type: 'string' },
          description: 'Specific quality metrics to evaluate',
        },
      },
      required: ['architecture'],
    },
  },
  {
    name: 'predict_outcomes',
    description: 'Predict potential outcomes and risks for architectural decisions',
    inputSchema: {
      type: 'object',
      properties: {
        decisions: {
          type: 'array',
          items: { type: 'object' },
          description: 'Architectural decisions to analyze',
        },
        context: {
          type: 'object',
          description: 'Project and organizational context',
        },
        timeframe: {
          type: 'string',
          description: 'Prediction timeframe (e.g., 6months, 1year, 3years)',
        },
      },
      required: ['decisions'],
    },
  },
  {
    name: 'recommend_improvements',
    description: 'Recommend specific improvements based on organizational learnings',
    inputSchema: {
      type: 'object',
      properties: {
        current_architecture: {
          type: 'object',
          description: 'Current architecture to improve',
        },
        goals: {
          type: 'array',
          items: { type: 'string' },
          description: 'Improvement goals (e.g., performance, maintainability, security)',
        },
        constraints: {
          type: 'object',
          description: 'Constraints for improvements (time, budget, team)',
        },
      },
      required: ['current_architecture', 'goals'],
    },
  },
  {
    name: 'remember_decision',
    description: 'Store architectural decision for organizational learning',
    inputSchema: {
      type: 'object',
      properties: {
        decision: {
          type: 'object',
          description: 'Architectural decision record',
        },
        context: {
          type: 'object',
          description: 'Decision context and rationale',
        },
        tags: {
          type: 'array',
          items: { type: 'string' },
          description: 'Tags for categorization and retrieval',
        },
      },
      required: ['decision', 'context'],
    },
  },
  {
    name: 'query_memory',
    description: 'Query organizational memory for relevant architectural knowledge',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Natural language query for architectural knowledge',
        },
        filters: {
          type: 'object',
          description: 'Filters for domain, technology, scale, timeframe',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of results to return',
          default: 10,
        },
      },
      required: ['query'],
    },
  },
];

// Tool handlers
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case 'analyze_patterns': {
        const context = {
          domain: args.domain,
          technology: args.technology,
          scale: args.scale,
          constraints: args.constraints || []
        };
        
        const analysis = await patternAnalyzer.analyzePatterns(context);
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(analysis, null, 2),
            },
          ],
        };
      }

      case 'assess_quality': {
        const assessment = await qualityAssessor.assessQuality(
          args.architecture,
          args.context || {}
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(assessment, null, 2),
            },
          ],
        };
      }

      case 'predict_outcomes': {
        const predictions = await predictiveAnalyzer.predictOutcomes(
          args.decisions,
          args.context || {}
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(predictions, null, 2),
            },
          ],
        };
      }

      case 'recommend_improvements': {
        const quality = await qualityAssessor.assessQuality(
          args.current_architecture,
          {}
        );
        
        const improvements = {
          currentQuality: quality,
          recommendations: quality.recommendations,
          prioritizedActions: quality.recommendations
            .sort((a, b) => (0.8 - a.currentScore) - (0.8 - b.currentScore))
            .slice(0, 3)
        };
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(improvements, null, 2),
            },
          ],
        };
      }

      case 'remember_decision': {
        await memory.storeDecision({
          title: args.decision.title || 'Architectural Decision',
          context: JSON.stringify(args.context),
          decision: JSON.stringify(args.decision),
          consequences: args.decision.consequences || '',
          tags: args.tags || [],
          domain: args.context?.domain,
          technology: args.context?.technology,
          scale: args.context?.scale
        });
        
        return {
          content: [
            {
              type: 'text',
              text: 'Architectural decision stored successfully for organizational learning.',
            },
          ],
        };
      }

      case 'query_memory': {
        const results = await memory.queryMemory(
          args.query,
          args.filters || {}
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(results, null, 2),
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
  await initializeDatabase();
  
  const transport = new StdioServerTransport();
  await server.connect(transport);
  
  console.error('Architecture Intelligence MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
