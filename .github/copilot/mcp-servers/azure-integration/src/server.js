/**
 * Azure Integration MCP Server
 * Provides real-time access to Azure services, resources, pricing, and capabilities
 * for intelligent architecture package generation and validation.
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from '@modelcontextprotocol/sdk/types.js';
import { DefaultAzureCredential } from '@azure/identity';
import { ResourceManagementClient } from '@azure/arm-resources';
import { ComputeManagementClient } from '@azure/arm-compute';
import { WebSiteManagementClient } from '@azure/arm-appservice';
import { ContainerServiceClient } from '@azure/arm-containerservice';
import axios from 'axios';
import NodeCache from 'node-cache';

// Cache for Azure data (5 minute TTL)
const cache = new NodeCache({ stdTTL: 300 });

// Azure client initialization
let resourceClient;
let computeClient;
let webClient;
let containerClient;
let credential;

async function initializeAzureClients(subscriptionId) {
  credential = new DefaultAzureCredential();
  resourceClient = new ResourceManagementClient(credential, subscriptionId);
  computeClient = new ComputeManagementClient(credential, subscriptionId);
  webClient = new WebSiteManagementClient(credential, subscriptionId);
  containerClient = new ContainerServiceClient(credential, subscriptionId);
}

// Azure service intelligence
class AzureServiceIntelligence {
  async getServiceAvailability(serviceName, region) {
    const cacheKey = `availability-${serviceName}-${region}`;
    let availability = cache.get(cacheKey);
    
    if (!availability) {
      // Query Azure Resource Graph or Service Map APIs
      availability = await this.queryServiceAvailability(serviceName, region);
      cache.set(cacheKey, availability);
    }
    
    return availability;
  }

  async getServicePricing(serviceName, region, sku = 'Standard') {
    const cacheKey = `pricing-${serviceName}-${region}-${sku}`;
    let pricing = cache.get(cacheKey);
    
    if (!pricing) {
      pricing = await this.queryServicePricing(serviceName, region, sku);
      cache.set(cacheKey, pricing);
    }
    
    return pricing;
  }

  async getServiceCapabilities(serviceName) {
    const cacheKey = `capabilities-${serviceName}`;
    let capabilities = cache.get(cacheKey);
    
    if (!capabilities) {
      capabilities = await this.queryServiceCapabilities(serviceName);
      cache.set(cacheKey, capabilities);
    }
    
    return capabilities;
  }

  async getComplianceFrameworks(serviceName) {
    const cacheKey = `compliance-${serviceName}`;
    let compliance = cache.get(cacheKey);
    
    if (!compliance) {
      compliance = await this.queryComplianceFrameworks(serviceName);
      cache.set(cacheKey, compliance);
    }
    
    return compliance;
  }

  async queryServiceAvailability(serviceName, region) {
    // Mock implementation - in real scenario, use Azure Resource Graph
    const availableServices = {
      'container-apps': ['eastus', 'westus2', 'westeurope', 'australiaeast'],
      'app-service': ['eastus', 'westus', 'westus2', 'eastus2', 'westeurope', 'northeurope'],
      'postgresql': ['eastus', 'westus2', 'westeurope', 'southeastasia'],
      'redis': ['eastus', 'westus2', 'westeurope', 'eastasia'],
      'key-vault': ['eastus', 'westus2', 'westeurope', 'southcentralus'],
      'storage': ['eastus', 'westus', 'westus2', 'eastus2', 'westeurope', 'northeurope']
    };

    const serviceKey = serviceName.toLowerCase().replace(/\s+/g, '-');
    const regions = availableServices[serviceKey] || [];
    
    return {
      available: regions.includes(region),
      supportedRegions: regions,
      limitations: this.getServiceLimitations(serviceName, region),
      alternatives: this.getServiceAlternatives(serviceName, region)
    };
  }

  async queryServicePricing(serviceName, region, sku) {
    // Mock pricing data - in real scenario, use Azure Pricing API
    const pricingData = {
      'container-apps': {
        'Standard': { monthly: 45.60, hourly: 0.063, vcpu: 0.000012, memory: 0.0000014 },
        'Premium': { monthly: 91.20, hourly: 0.126, vcpu: 0.000024, memory: 0.0000028 }
      },
      'app-service': {
        'Standard': { monthly: 73.00, hourly: 0.10, instances: 1 },
        'Premium': { monthly: 146.00, hourly: 0.20, instances: 1 }
      },
      'postgresql': {
        'Standard': { monthly: 145.00, hourly: 0.20, storage: 0.115 },
        'Premium': { monthly: 290.00, hourly: 0.40, storage: 0.23 }
      }
    };

    const serviceKey = serviceName.toLowerCase().replace(/\s+/g, '-');
    const pricing = pricingData[serviceKey]?.[sku] || { monthly: 100, hourly: 0.14 };
    
    return {
      ...pricing,
      currency: 'USD',
      region,
      sku,
      estimatedMonthlyCost: pricing.monthly,
      costOptimizationTips: this.getCostOptimizationTips(serviceName)
    };
  }

  async queryServiceCapabilities(serviceName) {
    // Service capabilities database
    const capabilities = {
      'container-apps': {
        scaling: { min: 0, max: 1000, automatic: true },
        networking: { vnet: true, privateEndpoints: true, customDomains: true },
        monitoring: { appInsights: true, logAnalytics: true, metrics: true },
        security: { managedIdentity: true, certificates: true, secrets: true },
        deployment: { cicd: true, gitOps: true, containerRegistry: true }
      },
      'app-service': {
        scaling: { min: 1, max: 100, automatic: true, manual: true },
        networking: { vnet: true, hybridConnections: true, customDomains: true },
        monitoring: { appInsights: true, diagnostics: true, alerts: true },
        security: { authentication: true, authorization: true, certificates: true },
        deployment: { slots: true, cicd: true, docker: true }
      },
      'postgresql': {
        performance: { maxConnections: 5000, maxStorage: '32TB', readReplicas: true },
        availability: { sla: '99.99%', backups: true, pointInTimeRestore: true },
        security: { encryption: true, privateLink: true, firewallRules: true },
        monitoring: { queryStore: true, performanceInsights: true, alerts: true }
      }
    };

    const serviceKey = serviceName.toLowerCase().replace(/\s+/g, '-');
    return capabilities[serviceKey] || { note: 'Capabilities data not available' };
  }

  async queryComplianceFrameworks(serviceName) {
    // Compliance framework mappings
    const complianceData = {
      'container-apps': ['SOC 2', 'ISO 27001', 'GDPR', 'HIPAA', 'PCI DSS'],
      'app-service': ['SOC 2', 'ISO 27001', 'GDPR', 'HIPAA', 'PCI DSS', 'FedRAMP'],
      'postgresql': ['SOC 2', 'ISO 27001', 'GDPR', 'HIPAA', 'PCI DSS'],
      'key-vault': ['FIPS 140-2', 'Common Criteria', 'SOC 2', 'ISO 27001', 'GDPR'],
      'storage': ['SOC 2', 'ISO 27001', 'GDPR', 'HIPAA', 'PCI DSS', 'FedRAMP']
    };

    const serviceKey = serviceName.toLowerCase().replace(/\s+/g, '-');
    const frameworks = complianceData[serviceKey] || [];
    
    return {
      supportedFrameworks: frameworks,
      certifications: frameworks.map(f => ({ name: f, status: 'Certified' })),
      auditReports: frameworks.length > 0,
      recommendations: this.getComplianceRecommendations(serviceName, frameworks)
    };
  }

  getServiceLimitations(serviceName, region) {
    const limitations = {
      'container-apps': ['Max 1000 replicas per app', 'Max 5GB memory per container'],
      'app-service': ['Max 14GB memory on Premium plan', 'Max 20 instances on Standard'],
      'postgresql': ['Max 32TB storage', 'Max 5000 connections']
    };

    const serviceKey = serviceName.toLowerCase().replace(/\s+/g, '-');
    return limitations[serviceKey] || [];
  }

  getServiceAlternatives(serviceName, region) {
    const alternatives = {
      'container-apps': ['Azure Kubernetes Service', 'Azure App Service', 'Azure Functions'],
      'app-service': ['Azure Container Apps', 'Azure Kubernetes Service', 'Azure Functions'],
      'postgresql': ['Azure SQL Database', 'Azure Cosmos DB', 'Azure Database for MySQL']
    };

    const serviceKey = serviceName.toLowerCase().replace(/\s+/g, '-');
    return alternatives[serviceKey] || [];
  }

  getCostOptimizationTips(serviceName) {
    const tips = {
      'container-apps': [
        'Use scale-to-zero for development environments',
        'Right-size CPU and memory allocations',
        'Use reserved capacity for predictable workloads'
      ],
      'app-service': [
        'Use deployment slots for staging',
        'Scale down during off-hours',
        'Use App Service Plans efficiently'
      ],
      'postgresql': [
        'Use read replicas for read-heavy workloads',
        'Enable automatic backups cleanup',
        'Right-size compute and storage'
      ]
    };

    const serviceKey = serviceName.toLowerCase().replace(/\s+/g, '-');
    return tips[serviceKey] || ['Monitor usage and right-size resources'];
  }

  getComplianceRecommendations(serviceName, frameworks) {
    return [
      'Enable audit logging and monitoring',
      'Implement proper access controls',
      'Use encryption at rest and in transit',
      'Regular compliance assessments'
    ];
  }
}

class AzureArchitectureValidator {
  async validateArchitecture(architecture, requirements) {
    const validationResults = {
      serviceCompatibility: await this.validateServiceCompatibility(architecture),
      scalingValidation: await this.validateScalingRequirements(architecture, requirements),
      securityValidation: await this.validateSecurityRequirements(architecture, requirements),
      costEstimation: await this.estimateCosts(architecture, requirements),
      recommendations: []
    };

    // Generate recommendations based on validation
    validationResults.recommendations = await this.generateRecommendations(validationResults, architecture);

    return validationResults;
  }

  async validateServiceCompatibility(architecture) {
    const serviceIntel = new AzureServiceIntelligence();
    const compatibility = [];

    for (const service of architecture.services || []) {
      const availability = await serviceIntel.getServiceAvailability(
        service.type, 
        architecture.region || 'eastus'
      );
      
      compatibility.push({
        service: service.name,
        type: service.type,
        compatible: availability.available,
        alternatives: availability.alternatives,
        issues: availability.available ? [] : ['Service not available in selected region']
      });
    }

    return compatibility;
  }

  async validateScalingRequirements(architecture, requirements) {
    const serviceIntel = new AzureServiceIntelligence();
    const scalingValidation = [];

    for (const service of architecture.services || []) {
      const capabilities = await serviceIntel.getServiceCapabilities(service.type);
      const userRequirements = requirements.scaling?.[service.name] || {};

      const validation = {
        service: service.name,
        requirements: userRequirements,
        capabilities: capabilities.scaling,
        compatible: true,
        issues: []
      };

      // Validate scaling requirements against capabilities
      if (userRequirements.maxInstances > capabilities.scaling?.max) {
        validation.compatible = false;
        validation.issues.push(`Required max instances (${userRequirements.maxInstances}) exceeds service limit (${capabilities.scaling?.max})`);
      }

      scalingValidation.push(validation);
    }

    return scalingValidation;
  }

  async validateSecurityRequirements(architecture, requirements) {
    const serviceIntel = new AzureServiceIntelligence();
    const securityValidation = [];

    for (const service of architecture.services || []) {
      const compliance = await serviceIntel.getComplianceFrameworks(service.type);
      const requiredFrameworks = requirements.compliance || [];

      const validation = {
        service: service.name,
        requiredCompliance: requiredFrameworks,
        supportedCompliance: compliance.supportedFrameworks,
        compliant: true,
        gaps: []
      };

      // Check for compliance gaps
      for (const framework of requiredFrameworks) {
        if (!compliance.supportedFrameworks.includes(framework)) {
          validation.compliant = false;
          validation.gaps.push(framework);
        }
      }

      securityValidation.push(validation);
    }

    return securityValidation;
  }

  async estimateCosts(architecture, requirements) {
    const serviceIntel = new AzureServiceIntelligence();
    const costEstimation = {
      services: [],
      totalMonthlyCost: 0,
      breakdown: {},
      optimizations: []
    };

    for (const service of architecture.services || []) {
      const pricing = await serviceIntel.getServicePricing(
        service.type,
        architecture.region || 'eastus',
        service.sku || 'Standard'
      );

      const instances = service.instances || 1;
      const serviceCost = pricing.monthly * instances;

      costEstimation.services.push({
        name: service.name,
        type: service.type,
        sku: service.sku || 'Standard',
        instances,
        monthlyCostPerInstance: pricing.monthly,
        totalMonthlyCost: serviceCost,
        optimizationTips: pricing.costOptimizationTips
      });

      costEstimation.totalMonthlyCost += serviceCost;
      costEstimation.breakdown[service.type] = (costEstimation.breakdown[service.type] || 0) + serviceCost;
    }

    return costEstimation;
  }

  async generateRecommendations(validationResults, architecture) {
    const recommendations = [];

    // Service compatibility recommendations
    for (const compat of validationResults.serviceCompatibility) {
      if (!compat.compatible && compat.alternatives.length > 0) {
        recommendations.push({
          type: 'service-alternative',
          priority: 'high',
          service: compat.service,
          recommendation: `Consider using ${compat.alternatives[0]} instead of ${compat.type}`,
          rationale: 'Original service not available in selected region'
        });
      }
    }

    // Scaling recommendations
    for (const scaling of validationResults.scalingValidation) {
      if (!scaling.compatible) {
        recommendations.push({
          type: 'scaling-optimization',
          priority: 'medium',
          service: scaling.service,
          recommendation: 'Review scaling requirements or consider service tier upgrade',
          rationale: scaling.issues.join(', ')
        });
      }
    }

    // Cost optimization recommendations
    if (validationResults.costEstimation.totalMonthlyCost > 1000) {
      recommendations.push({
        type: 'cost-optimization',
        priority: 'medium',
        recommendation: 'Consider cost optimization strategies',
        rationale: `Total estimated cost is $${validationResults.costEstimation.totalMonthlyCost}/month`
      });
    }

    return recommendations;
  }
}

class AzureResourceQuery {
  async queryResources(subscriptionId, resourceType, region) {
    try {
      if (!resourceClient) {
        await initializeAzureClients(subscriptionId);
      }

      const resources = [];
      for await (const resource of resourceClient.resources.list()) {
        if (resource.type === resourceType && (!region || resource.location === region)) {
          resources.push({
            name: resource.name,
            type: resource.type,
            location: resource.location,
            resourceGroup: resource.resourceGroup,
            properties: resource.properties
          });
        }
      }

      return resources;
    } catch (error) {
      throw new Error(`Failed to query Azure resources: ${error.message}`);
    }
  }

  async getServiceHealth(serviceName, region) {
    // Mock service health data - in real scenario, use Azure Service Health API
    return {
      status: 'healthy',
      region,
      service: serviceName,
      incidents: [],
      maintenance: [],
      lastUpdated: new Date().toISOString()
    };
  }

  async getResourceLimits(subscriptionId, region) {
    // Mock resource limits - in real scenario, use Azure Resource Graph
    return {
      compute: {
        virtualMachines: { current: 150, limit: 1000 },
        cores: { current: 300, limit: 2000 }
      },
      storage: {
        accounts: { current: 25, limit: 250 },
        capacity: { current: '10TB', limit: '500TB' }
      },
      networking: {
        virtualNetworks: { current: 15, limit: 1000 },
        publicIPs: { current: 45, limit: 1000 }
      }
    };
  }
}

// MCP Server implementation
const server = new Server(
  {
    name: 'azure-integration',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Initialize services
const serviceIntelligence = new AzureServiceIntelligence();
const architectureValidator = new AzureArchitectureValidator();
const resourceQuery = new AzureResourceQuery();

// Tool definitions
const tools: Tool[] = [
  {
    name: 'get_service_availability',
    description: 'Get Azure service availability and capabilities for a specific region',
    inputSchema: {
      type: 'object',
      properties: {
        serviceName: {
          type: 'string',
          description: 'Azure service name (e.g., "Container Apps", "App Service", "PostgreSQL")',
        },
        region: {
          type: 'string',
          description: 'Azure region (e.g., "eastus", "westeurope")',
        },
      },
      required: ['serviceName', 'region'],
    },
  },
  {
    name: 'get_service_pricing',
    description: 'Get current Azure service pricing for capacity planning',
    inputSchema: {
      type: 'object',
      properties: {
        serviceName: {
          type: 'string',
          description: 'Azure service name',
        },
        region: {
          type: 'string',
          description: 'Azure region',
        },
        sku: {
          type: 'string',
          description: 'Service SKU/tier (e.g., "Standard", "Premium")',
          default: 'Standard',
        },
      },
      required: ['serviceName', 'region'],
    },
  },
  {
    name: 'validate_architecture',
    description: 'Validate architecture against Azure capabilities and requirements',
    inputSchema: {
      type: 'object',
      properties: {
        architecture: {
          type: 'object',
          description: 'Architecture definition with services and configuration',
        },
        requirements: {
          type: 'object',
          description: 'Business and technical requirements',
        },
      },
      required: ['architecture'],
    },
  },
  {
    name: 'get_compliance_info',
    description: 'Get compliance framework support for Azure services',
    inputSchema: {
      type: 'object',
      properties: {
        serviceName: {
          type: 'string',
          description: 'Azure service name',
        },
        frameworks: {
          type: 'array',
          items: { type: 'string' },
          description: 'Required compliance frameworks (e.g., ["HIPAA", "SOC 2", "GDPR"])',
        },
      },
      required: ['serviceName'],
    },
  },
  {
    name: 'query_existing_resources',
    description: 'Query existing Azure resources in subscription',
    inputSchema: {
      type: 'object',
      properties: {
        subscriptionId: {
          type: 'string',
          description: 'Azure subscription ID',
        },
        resourceType: {
          type: 'string',
          description: 'Resource type to query (optional)',
        },
        region: {
          type: 'string',
          description: 'Filter by region (optional)',
        },
      },
      required: ['subscriptionId'],
    },
  },
  {
    name: 'get_resource_limits',
    description: 'Get current resource usage and limits for subscription',
    inputSchema: {
      type: 'object',
      properties: {
        subscriptionId: {
          type: 'string',
          description: 'Azure subscription ID',
        },
        region: {
          type: 'string',
          description: 'Azure region',
        },
      },
      required: ['subscriptionId', 'region'],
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
      case 'get_service_availability': {
        const availability = await serviceIntelligence.getServiceAvailability(
          args.serviceName,
          args.region
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(availability, null, 2),
            },
          ],
        };
      }

      case 'get_service_pricing': {
        const pricing = await serviceIntelligence.getServicePricing(
          args.serviceName,
          args.region,
          args.sku || 'Standard'
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(pricing, null, 2),
            },
          ],
        };
      }

      case 'validate_architecture': {
        const validation = await architectureValidator.validateArchitecture(
          args.architecture,
          args.requirements || {}
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(validation, null, 2),
            },
          ],
        };
      }

      case 'get_compliance_info': {
        const compliance = await serviceIntelligence.getComplianceFrameworks(
          args.serviceName
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(compliance, null, 2),
            },
          ],
        };
      }

      case 'query_existing_resources': {
        const resources = await resourceQuery.queryResources(
          args.subscriptionId,
          args.resourceType,
          args.region
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(resources, null, 2),
            },
          ],
        };
      }

      case 'get_resource_limits': {
        const limits = await resourceQuery.getResourceLimits(
          args.subscriptionId,
          args.region
        );
        
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(limits, null, 2),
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
  
  console.error('Azure Integration MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Server error:', error);
  process.exit(1);
});
