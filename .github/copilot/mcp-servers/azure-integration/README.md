# Azure Integration MCP Server

## Purpose
Provides real-time access to Azure services, pricing, availability, and architectural best practices for generating accurate and current architecture packages.

## Features
- **Resource Availability**: Query current Azure service availability by region
- **Pricing Intelligence**: Get real-time pricing for capacity planning
- **Compliance Frameworks**: Access current Azure compliance and security frameworks
- **Service Recommendations**: Get Azure service recommendations based on requirements
- **Architecture Patterns**: Access Azure Well-Architected Framework patterns

## Installation

### Prerequisites
- Node.js 18+ 
- Azure CLI installed and configured
- Azure subscription with appropriate permissions

### Setup
```bash
cd mcp-servers/azure-integration
npm install
az login
```

### Configuration
Create `config.json` with your Azure subscription details:
```json
{
  "subscriptionId": "your-subscription-id",
  "tenantId": "your-tenant-id",
  "regions": ["eastus", "westus2", "westeurope"],
  "defaultResourceGroup": "your-default-rg"
}
```

## Usage in Architecture Packages

### Query Service Availability
```
@azure Check availability and capacity for:
- Azure Container Apps in East US
- Azure Database for PostgreSQL Flexible Server
- Azure Application Gateway v2
- Azure Key Vault

Include current pricing and recommended configurations for e-commerce workload.
```

### Get Architecture Recommendations
```
@azure Recommend Azure services for:
- High-traffic e-commerce platform
- 50,000 concurrent users
- Global distribution required
- PCI DSS compliance needed

Include cost estimates and scaling patterns.
```

### Validate Compliance Requirements
```
@azure Validate Azure services for:
- HIPAA compliance in healthcare domain
- Data residency requirements for EU customers
- SOX compliance for financial services
- Current security and audit capabilities
```

## Key Capabilities

### Real-time Resource Intelligence
- Current service availability and regional deployment
- Service limits and quotas validation
- Feature availability and preview status
- Integration compatibility and dependencies

### Cost and Capacity Planning
- Real-time pricing data for accurate cost estimation
- Reserved instance and commitment pricing options
- Scaling cost models and optimization recommendations
- Multi-region cost comparison and analysis

### Compliance and Security
- Current compliance certifications and frameworks
- Security best practice recommendations
- Audit and monitoring capability mapping
- Data protection and encryption options

### Architecture Optimization
- Azure Well-Architected Framework integration
- Performance and reliability patterns
- Cost optimization recommendations
- Operational excellence patterns

## Benefits for Architecture Packages

### Accuracy
- **Real-time data** instead of static documentation
- **Current pricing** for accurate cost planning
- **Live availability** for realistic deployment planning
- **Up-to-date compliance** information

### Quality
- **Azure best practices** automatically applied
- **Proven patterns** from Azure Well-Architected Framework
- **Security frameworks** built into recommendations
- **Performance optimization** based on current capabilities

### Speed
- **Automated research** instead of manual documentation review
- **Instant validation** of architectural decisions
- **Current information** without version lag
- **Integrated recommendations** with context awareness

## Example Interactions

### Architecture Package Generation
When generating an architecture package, the Azure MCP server provides:

1. **Service Selection**: Recommends appropriate Azure services based on requirements
2. **Configuration**: Provides optimal configurations for chosen services
3. **Integration**: Suggests integration patterns and data flow
4. **Compliance**: Validates compliance requirements and configurations
5. **Cost Analysis**: Provides realistic cost estimates and optimization opportunities

### Real-world Example
For a healthcare platform requiring HIPAA compliance:
- Validates HIPAA-compliant Azure services
- Recommends appropriate security configurations
- Provides audit trail and monitoring setup
- Suggests data encryption and access control patterns
- Estimates costs for recommended architecture

## Troubleshooting

### Common Issues
1. **Authentication failures**: Ensure Azure CLI is logged in and subscription is accessible
2. **Permission errors**: Verify appropriate RBAC permissions for resource queries
3. **Rate limiting**: Implement proper throttling and retry logic
4. **Regional availability**: Check service availability in target regions

### Support
- Azure documentation: https://docs.microsoft.com/azure
- Azure Architecture Center: https://docs.microsoft.com/azure/architecture
- Azure pricing calculator: https://azure.microsoft.com/pricing/calculator
