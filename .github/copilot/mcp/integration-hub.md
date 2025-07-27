# MCP Integration Hub

## Purpose

The MCP (Model Context Protocol) Integration Hub provides a centralized foundation for integrating external tools, services, and data sources into your {DOMAIN} platform development workflow. This hub enables seamless connectivity between GitHub Copilot and various external systems, enhancing development capabilities with real-time data access, external API integration, and intelligent tooling for {USER_TYPES}.

## MCP Server Configuration

### **1. Core MCP Server Setup**

Base MCP server implementation for {DOMAIN} platforms:

```typescript
// MCP Server implementation for {DOMAIN}
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { 
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
  GetPromptRequestSchema,
  ListPromptsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema
} from '@modelcontextprotocol/sdk/types.js';

class {DOMAIN}MCPServer {
  private server: Server;
  private tools: Map<string, MCPTool>;
  private resources: Map<string, MCPResource>;
  private prompts: Map<string, MCPPrompt>;
  
  constructor() {
    this.server = new Server(
      {
        name: "{BUSINESS_DOMAIN}-mcp-server",
        version: "1.0.0",
        description: "MCP Server for {DOMAIN} platform development"
      },
      {
        capabilities: {
          tools: {},
          resources: {},
          prompts: {},
          logging: {}
        }
      }
    );
    
    this.tools = new Map();
    this.resources = new Map();
    this.prompts = new Map();
    
    this.setupTools();
    this.setupResources();
    this.setupPrompts();
    this.setupHandlers();
  }
  
  private setupTools() {
    // Core tools for {DOMAIN} development
    this.registerTool({
      name: "get_{BUSINESS_DOMAIN}_data",
      description: "Retrieve {BUSINESS_DOMAIN} data from external systems",
      inputSchema: {
        type: "object",
        properties: {
          entityId: { type: "string", description: "Entity identifier" },
          includeMetadata: { type: "boolean", description: "Include metadata" },
          format: { type: "string", enum: ["json", "xml", "csv"], description: "Output format" }
        },
        required: ["entityId"]
      }
    });
    
    this.registerTool({
      name: "validate_{BUSINESS_DOMAIN}_schema",
      description: "Validate data against {BUSINESS_DOMAIN} schemas",
      inputSchema: {
        type: "object",
        properties: {
          data: { type: "object", description: "Data to validate" },
          schemaType: { type: "string", description: "Schema type to validate against" },
          strict: { type: "boolean", description: "Strict validation mode" }
        },
        required: ["data", "schemaType"]
      }
    });
    
    this.registerTool({
      name: "generate_{BUSINESS_DOMAIN}_config",
      description: "Generate configuration for {BUSINESS_DOMAIN} services",
      inputSchema: {
        type: "object",
        properties: {
          environment: { type: "string", enum: ["development", "staging", "production"] },
          serviceType: { type: "string", description: "Type of service" },
          customOptions: { type: "object", description: "Custom configuration options" }
        },
        required: ["environment", "serviceType"]
      }
    });
    
    this.registerTool({
      name: "analyze_{BUSINESS_DOMAIN}_performance",
      description: "Analyze performance metrics for {BUSINESS_DOMAIN} systems",
      inputSchema: {
        type: "object",
        properties: {
          timeRange: { type: "string", description: "Time range for analysis" },
          metrics: { type: "array", items: { type: "string" }, description: "Metrics to analyze" },
          granularity: { type: "string", enum: ["minute", "hour", "day"], description: "Data granularity" }
        },
        required: ["timeRange", "metrics"]
      }
    });
    
    this.registerTool({
      name: "deploy_{BUSINESS_DOMAIN}_service",
      description: "Deploy {BUSINESS_DOMAIN} service to specified environment",
      inputSchema: {
        type: "object",
        properties: {
          serviceName: { type: "string", description: "Name of service to deploy" },
          environment: { type: "string", enum: ["staging", "production"] },
          version: { type: "string", description: "Version to deploy" },
          rollback: { type: "boolean", description: "Enable rollback on failure" }
        },
        required: ["serviceName", "environment", "version"]
      }
    });
  }
  
  private setupResources() {
    // Core resources for {DOMAIN} development
    this.registerResource({
      uri: "config://{BUSINESS_DOMAIN}/environments",
      name: "{BUSINESS_DOMAIN} Environment Configurations",
      description: "Environment-specific configurations for {BUSINESS_DOMAIN} services",
      mimeType: "application/json"
    });
    
    this.registerResource({
      uri: "schema://{BUSINESS_DOMAIN}/api",
      name: "{BUSINESS_DOMAIN} API Schemas",
      description: "OpenAPI schemas for {BUSINESS_DOMAIN} APIs",
      mimeType: "application/yaml"
    });
    
    this.registerResource({
      uri: "docs://{BUSINESS_DOMAIN}/architecture",
      name: "{BUSINESS_DOMAIN} Architecture Documentation",
      description: "Architecture diagrams and documentation",
      mimeType: "text/markdown"
    });
    
    this.registerResource({
      uri: "metrics://{BUSINESS_DOMAIN}/dashboard",
      name: "{BUSINESS_DOMAIN} Metrics Dashboard",
      description: "Real-time metrics and monitoring data",
      mimeType: "application/json"
    });
    
    this.registerResource({
      uri: "templates://{BUSINESS_DOMAIN}/code",
      name: "{BUSINESS_DOMAIN} Code Templates",
      description: "Code templates and scaffolding for {BUSINESS_DOMAIN}",
      mimeType: "text/plain"
    });
  }
  
  private setupPrompts() {
    // Core prompts for {DOMAIN} development
    this.registerPrompt({
      name: "{BUSINESS_DOMAIN}_architecture_review",
      description: "Conduct architecture review for {BUSINESS_DOMAIN} systems",
      arguments: [
        {
          name: "component",
          description: "Component to review",
          required: true
        },
        {
          name: "scope",
          description: "Review scope (security, performance, scalability)",
          required: false
        }
      ]
    });
    
    this.registerPrompt({
      name: "{BUSINESS_DOMAIN}_troubleshooting",
      description: "Troubleshoot {BUSINESS_DOMAIN} system issues",
      arguments: [
        {
          name: "symptoms",
          description: "Observed symptoms or error messages",
          required: true
        },
        {
          name: "environment",
          description: "Environment where issue occurs",
          required: true
        }
      ]
    });
    
    this.registerPrompt({
      name: "{BUSINESS_DOMAIN}_optimization",
      description: "Optimize {BUSINESS_DOMAIN} system performance",
      arguments: [
        {
          name: "target",
          description: "Optimization target (latency, throughput, cost)",
          required: true
        },
        {
          name: "constraints",
          description: "Optimization constraints",
          required: false
        }
      ]
    });
  }
  
  private setupHandlers() {
    // Tool execution handler
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      
      try {
        const tool = this.tools.get(name);
        if (!tool) {
          throw new McpError(ErrorCode.MethodNotFound, `Tool not found: ${name}`);
        }
        
        const result = await this.executeTool(tool, args);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2)
            }
          ]
        };
      } catch (error) {
        throw new McpError(
          ErrorCode.InternalError,
          `Tool execution failed: ${error.message}`
        );
      }
    });
    
    // Resource reading handler
    this.server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
      const { uri } = request.params;
      
      try {
        const resource = await this.readResource(uri);
        
        return {
          contents: [
            {
              uri,
              mimeType: resource.mimeType,
              text: resource.content
            }
          ]
        };
      } catch (error) {
        throw new McpError(
          ErrorCode.InternalError,
          `Resource reading failed: ${error.message}`
        );
      }
    });
    
    // Prompt handler
    this.server.setRequestHandler(GetPromptRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      
      try {
        const prompt = this.prompts.get(name);
        if (!prompt) {
          throw new McpError(ErrorCode.MethodNotFound, `Prompt not found: ${name}`);
        }
        
        const content = await this.generatePrompt(prompt, args);
        
        return {
          description: prompt.description,
          messages: [
            {
              role: "user",
              content: {
                type: "text",
                text: content
              }
            }
          ]
        };
      } catch (error) {
        throw new McpError(
          ErrorCode.InternalError,
          `Prompt generation failed: ${error.message}`
        );
      }
    });
    
    // List handlers
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: Array.from(this.tools.values()).map(tool => ({
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema
        }))
      };
    });
    
    this.server.setRequestHandler(ListResourcesRequestSchema, async () => {
      return {
        resources: Array.from(this.resources.values()).map(resource => ({
          uri: resource.uri,
          name: resource.name,
          description: resource.description,
          mimeType: resource.mimeType
        }))
      };
    });
    
    this.server.setRequestHandler(ListPromptsRequestSchema, async () => {
      return {
        prompts: Array.from(this.prompts.values()).map(prompt => ({
          name: prompt.name,
          description: prompt.description,
          arguments: prompt.arguments
        }))
      };
    });
  }
  
  // Tool execution implementations
  private async executeTool(tool: MCPTool, args: any): Promise<any> {
    switch (tool.name) {
      case "get_{BUSINESS_DOMAIN}_data":
        return this.get{BUSINESS_DOMAIN}Data(args);
      
      case "validate_{BUSINESS_DOMAIN}_schema":
        return this.validate{BUSINESS_DOMAIN}Schema(args);
      
      case "generate_{BUSINESS_DOMAIN}_config":
        return this.generate{BUSINESS_DOMAIN}Config(args);
      
      case "analyze_{BUSINESS_DOMAIN}_performance":
        return this.analyze{BUSINESS_DOMAIN}Performance(args);
      
      case "deploy_{BUSINESS_DOMAIN}_service":
        return this.deploy{BUSINESS_DOMAIN}Service(args);
      
      default:
        throw new Error(`Unknown tool: ${tool.name}`);
    }
  }
  
  // Tool implementations
  private async get{BUSINESS_DOMAIN}Data(args: any): Promise<any> {
    const { entityId, includeMetadata, format } = args;
    
    try {
      // Simulate data retrieval from external system
      const data = await this.fetchFromExternalAPI(`/api/{BUSINESS_DOMAIN}/${entityId}`, {
        includeMetadata: includeMetadata || false
      });
      
      // Format response according to requested format
      switch (format) {
        case 'xml':
          return this.convertToXML(data);
        case 'csv':
          return this.convertToCSV(data);
        default:
          return data;
      }
    } catch (error) {
      throw new Error(`Failed to retrieve {BUSINESS_DOMAIN} data: ${error.message}`);
    }
  }
  
  private async validate{BUSINESS_DOMAIN}Schema(args: any): Promise<any> {
    const { data, schemaType, strict } = args;
    
    try {
      const schema = await this.getSchema(schemaType);
      const validator = new SchemaValidator(schema, { strict: strict || false });
      
      const result = validator.validate(data);
      
      return {
        valid: result.valid,
        errors: result.errors,
        warnings: result.warnings,
        schemaVersion: schema.version
      };
    } catch (error) {
      throw new Error(`Schema validation failed: ${error.message}`);
    }
  }
  
  private async generate{BUSINESS_DOMAIN}Config(args: any): Promise<any> {
    const { environment, serviceType, customOptions } = args;
    
    try {
      const baseConfig = await this.getBaseConfig(serviceType, environment);
      const mergedConfig = { ...baseConfig, ...customOptions };
      
      // Validate configuration
      await this.validateConfig(mergedConfig, serviceType);
      
      return {
        config: mergedConfig,
        environment,
        serviceType,
        generated: new Date().toISOString(),
        checksum: this.calculateChecksum(mergedConfig)
      };
    } catch (error) {
      throw new Error(`Configuration generation failed: ${error.message}`);
    }
  }
  
  private async analyze{BUSINESS_DOMAIN}Performance(args: any): Promise<any> {
    const { timeRange, metrics, granularity } = args;
    
    try {
      const performanceData = await this.fetchPerformanceMetrics({
        timeRange,
        metrics,
        granularity: granularity || 'hour'
      });
      
      const analysis = this.analyzePerformanceData(performanceData);
      
      return {
        summary: analysis.summary,
        trends: analysis.trends,
        anomalies: analysis.anomalies,
        recommendations: analysis.recommendations,
        timeRange,
        metrics
      };
    } catch (error) {
      throw new Error(`Performance analysis failed: ${error.message}`);
    }
  }
  
  private async deploy{BUSINESS_DOMAIN}Service(args: any): Promise<any> {
    const { serviceName, environment, version, rollback } = args;
    
    try {
      // Validate deployment prerequisites
      await this.validateDeploymentPrerequisites(serviceName, environment, version);
      
      // Execute deployment
      const deploymentId = await this.executeDeployment({
        serviceName,
        environment,
        version,
        rollbackEnabled: rollback || true
      });
      
      // Monitor deployment progress
      const status = await this.monitorDeployment(deploymentId);
      
      return {
        deploymentId,
        status: status.status,
        progress: status.progress,
        url: status.serviceUrl,
        logs: status.deploymentLogs.slice(-10) // Last 10 log entries
      };
    } catch (error) {
      throw new Error(`Deployment failed: ${error.message}`);
    }
  }
  
  // Resource reading implementations
  private async readResource(uri: string): Promise<{ content: string; mimeType: string }> {
    const [scheme, path] = uri.split('://');
    
    switch (scheme) {
      case 'config':
        return this.readConfigResource(path);
      case 'schema':
        return this.readSchemaResource(path);
      case 'docs':
        return this.readDocumentationResource(path);
      case 'metrics':
        return this.readMetricsResource(path);
      case 'templates':
        return this.readTemplateResource(path);
      default:
        throw new Error(`Unknown resource scheme: ${scheme}`);
    }
  }
  
  // Prompt generation implementations
  private async generatePrompt(prompt: MCPPrompt, args: any): Promise<string> {
    switch (prompt.name) {
      case "{BUSINESS_DOMAIN}_architecture_review":
        return this.generateArchitectureReviewPrompt(args);
      case "{BUSINESS_DOMAIN}_troubleshooting":
        return this.generateTroubleshootingPrompt(args);
      case "{BUSINESS_DOMAIN}_optimization":
        return this.generateOptimizationPrompt(args);
      default:
        throw new Error(`Unknown prompt: ${prompt.name}`);
    }
  }
  
  // Utility methods
  private registerTool(tool: MCPTool): void {
    this.tools.set(tool.name, tool);
  }
  
  private registerResource(resource: MCPResource): void {
    this.resources.set(resource.uri, resource);
  }
  
  private registerPrompt(prompt: MCPPrompt): void {
    this.prompts.set(prompt.name, prompt);
  }
  
  // Start the MCP server
  async run(): Promise<void> {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error(`{DOMAIN} MCP Server running on stdio`);
  }
}

// Type definitions
interface MCPTool {
  name: string;
  description: string;
  inputSchema: any;
}

interface MCPResource {
  uri: string;
  name: string;
  description: string;
  mimeType: string;
}

interface MCPPrompt {
  name: string;
  description: string;
  arguments: Array<{
    name: string;
    description: string;
    required: boolean;
  }>;
}
```

### **2. External API Integration**

Connect to external services and APIs:

```typescript
// External API integration for {DOMAIN} MCP server
class ExternalAPIIntegration {
  private apiClients: Map<string, APIClient>;
  private authManager: AuthenticationManager;
  private rateLimiter: RateLimiter;
  
  constructor(config: APIIntegrationConfig) {
    this.apiClients = new Map();
    this.authManager = new AuthenticationManager(config.auth);
    this.rateLimiter = new RateLimiter(config.rateLimit);
    
    this.setupAPIClients(config.apis);
  }
  
  private setupAPIClients(apiConfigs: APIConfig[]) {
    for (const config of apiConfigs) {
      const client = new APIClient({
        baseURL: config.baseURL,
        timeout: config.timeout || 30000,
        retries: config.retries || 3,
        authentication: config.authentication
      });
      
      this.apiClients.set(config.name, client);
    }
  }
  
  async fetchFromExternalAPI(endpoint: string, options: any = {}): Promise<any> {
    try {
      await this.rateLimiter.acquire();
      
      const client = this.apiClients.get(options.service || 'default');
      if (!client) {
        throw new Error(`API client not found: ${options.service}`);
      }
      
      const token = await this.authManager.getToken(options.service);
      
      const response = await client.request({
        url: endpoint,
        method: options.method || 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          ...options.headers
        },
        data: options.data
      });
      
      return response.data;
    } catch (error) {
      throw new Error(`External API request failed: ${error.message}`);
    }
  }
}
```

### **3. Real-time Data Streaming**

Implement real-time data streaming capabilities:

```typescript
// Real-time data streaming for {DOMAIN} MCP server
class RealTimeDataStreaming {
  private connections: Map<string, WebSocket>;
  private subscriptions: Map<string, Set<string>>;
  private dataBuffer: Map<string, any[]>;
  
  constructor() {
    this.connections = new Map();
    this.subscriptions = new Map();
    this.dataBuffer = new Map();
  }
  
  async subscribeToRealTimeData(
    dataSource: string,
    filters: any = {}
  ): Promise<AsyncIterator<any>> {
    const subscriptionId = this.generateSubscriptionId();
    
    // Setup WebSocket connection if not exists
    if (!this.connections.has(dataSource)) {
      await this.setupWebSocketConnection(dataSource);
    }
    
    // Register subscription
    if (!this.subscriptions.has(dataSource)) {
      this.subscriptions.set(dataSource, new Set());
    }
    this.subscriptions.get(dataSource)!.add(subscriptionId);
    
    // Return async iterator for real-time data
    return this.createDataIterator(dataSource, subscriptionId, filters);
  }
  
  private async setupWebSocketConnection(dataSource: string): Promise<void> {
    const wsUrl = this.getWebSocketURL(dataSource);
    const ws = new WebSocket(wsUrl);
    
    ws.on('open', () => {
      console.log(`Connected to ${dataSource} data stream`);
    });
    
    ws.on('message', (data: string) => {
      const parsed = JSON.parse(data);
      this.handleIncomingData(dataSource, parsed);
    });
    
    ws.on('error', (error: Error) => {
      console.error(`WebSocket error for ${dataSource}:`, error);
    });
    
    this.connections.set(dataSource, ws);
  }
  
  private async *createDataIterator(
    dataSource: string,
    subscriptionId: string,
    filters: any
  ): AsyncIterator<any> {
    const bufferKey = `${dataSource}:${subscriptionId}`;
    this.dataBuffer.set(bufferKey, []);
    
    try {
      while (this.subscriptions.get(dataSource)?.has(subscriptionId)) {
        const buffer = this.dataBuffer.get(bufferKey) || [];
        
        if (buffer.length > 0) {
          const data = buffer.shift();
          if (this.matchesFilters(data, filters)) {
            yield data;
          }
        } else {
          // Wait for new data
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }
    } finally {
      // Cleanup
      this.subscriptions.get(dataSource)?.delete(subscriptionId);
      this.dataBuffer.delete(bufferKey);
    }
  }
}
```

### **4. Development Workflow Integration**

Integrate with development tools and workflows:

```typescript
// Development workflow integration for {DOMAIN} MCP server
class DevelopmentWorkflowIntegration {
  private gitClient: GitClient;
  private cicdClient: CICDClient;
  private deploymentClient: DeploymentClient;
  private monitoringClient: MonitoringClient;
  
  constructor(config: WorkflowIntegrationConfig) {
    this.gitClient = new GitClient(config.git);
    this.cicdClient = new CICDClient(config.cicd);
    this.deploymentClient = new DeploymentClient(config.deployment);
    this.monitoringClient = new MonitoringClient(config.monitoring);
  }
  
  async analyzeBranchReadiness(branch: string): Promise<BranchAnalysis> {
    try {
      // Get branch information
      const branchInfo = await this.gitClient.getBranchInfo(branch);
      
      // Check CI/CD status
      const cicdStatus = await this.cicdClient.getBranchStatus(branch);
      
      // Analyze code quality
      const codeQuality = await this.analyzeCodeQuality(branch);
      
      // Check test coverage
      const testCoverage = await this.getTestCoverage(branch);
      
      // Security scan results
      const securityScan = await this.getSecurityScanResults(branch);
      
      return {
        branch,
        ready: this.calculateReadiness({
          cicdStatus,
          codeQuality,
          testCoverage,
          securityScan
        }),
        details: {
          commits: branchInfo.commits,
          cicd: cicdStatus,
          quality: codeQuality,
          coverage: testCoverage,
          security: securityScan
        },
        recommendations: this.generateRecommendations({
          cicdStatus,
          codeQuality,
          testCoverage,
          securityScan
        })
      };
    } catch (error) {
      throw new Error(`Branch analysis failed: ${error.message}`);
    }
  }
  
  async triggerDeployment(
    service: string,
    environment: string,
    options: DeploymentOptions = {}
  ): Promise<DeploymentResult> {
    try {
      // Validate deployment prerequisites
      await this.validateDeploymentPrerequisites(service, environment);
      
      // Trigger deployment
      const deployment = await this.deploymentClient.deploy({
        service,
        environment,
        strategy: options.strategy || 'rolling',
        rollback: options.rollback !== false,
        monitoring: options.monitoring !== false
      });
      
      // Monitor deployment progress
      const progress = await this.monitorDeploymentProgress(deployment.id);
      
      return {
        deploymentId: deployment.id,
        status: progress.status,
        url: progress.serviceUrl,
        metrics: await this.getDeploymentMetrics(deployment.id),
        logs: progress.logs
      };
    } catch (error) {
      throw new Error(`Deployment failed: ${error.message}`);
    }
  }
  
  async getSystemHealth(services: string[] = []): Promise<SystemHealthReport> {
    try {
      const healthChecks = await Promise.all([
        this.monitoringClient.getServiceHealth(services),
        this.monitoringClient.getInfrastructureHealth(),
        this.monitoringClient.getApplicationMetrics(),
        this.monitoringClient.getAlertStatus()
      ]);
      
      const [serviceHealth, infraHealth, appMetrics, alerts] = healthChecks;
      
      return {
        overall: this.calculateOverallHealth({
          serviceHealth,
          infraHealth,
          appMetrics,
          alerts
        }),
        services: serviceHealth,
        infrastructure: infraHealth,
        metrics: appMetrics,
        alerts: alerts.filter(alert => alert.severity === 'critical'),
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      throw new Error(`System health check failed: ${error.message}`);
    }
  }
}
```

## Configuration Templates

### **MCP Server Configuration**

```json
{
  "name": "{BUSINESS_DOMAIN}-mcp-server",
  "version": "1.0.0",
  "description": "MCP Server for {DOMAIN} platform development",
  "capabilities": {
    "tools": {
      "enabled": true,
      "timeout": 30000
    },
    "resources": {
      "enabled": true,
      "caching": true,
      "cacheTTL": 300
    },
    "prompts": {
      "enabled": true,
      "templates": true
    },
    "logging": {
      "enabled": true,
      "level": "info"
    }
  },
  "integrations": {
    "external_apis": {
      "enabled": true,
      "rate_limit": {
        "requests_per_minute": 100,
        "burst": 10
      },
      "timeout": 30000,
      "retries": 3
    },
    "real_time_data": {
      "enabled": true,
      "websocket_timeout": 60000,
      "buffer_size": 1000
    },
    "development_tools": {
      "git": {
        "enabled": true,
        "provider": "github"
      },
      "cicd": {
        "enabled": true,
        "provider": "github_actions"
      },
      "monitoring": {
        "enabled": true,
        "provider": "prometheus"
      }
    }
  },
  "security": {
    "authentication": {
      "type": "oauth2",
      "token_refresh": true
    },
    "encryption": {
      "in_transit": true,
      "at_rest": true
    },
    "access_control": {
      "role_based": true,
      "fine_grained": true
    }
  }
}
```

### **Environment Configuration**

```yaml
# Environment configuration for {DOMAIN} MCP server
environments:
  development:
    api_endpoints:
      primary: "https://api-dev.{BUSINESS_DOMAIN}.{DOMAIN}.com"
      secondary: "https://api-staging.{BUSINESS_DOMAIN}.{DOMAIN}.com"
    
    authentication:
      type: "api_key"
      key_env_var: "DEV_API_KEY"
    
    features:
      debug_mode: true
      verbose_logging: true
      cache_disabled: true
    
    rate_limits:
      requests_per_minute: 1000
      burst: 50
  
  staging:
    api_endpoints:
      primary: "https://api-staging.{BUSINESS_DOMAIN}.{DOMAIN}.com"
    
    authentication:
      type: "oauth2"
      client_id_env_var: "STAGING_CLIENT_ID"
      client_secret_env_var: "STAGING_CLIENT_SECRET"
    
    features:
      debug_mode: false
      verbose_logging: false
      cache_enabled: true
      cache_ttl: 300
    
    rate_limits:
      requests_per_minute: 500
      burst: 25
  
  production:
    api_endpoints:
      primary: "https://api.{BUSINESS_DOMAIN}.{DOMAIN}.com"
      fallback: "https://api-backup.{BUSINESS_DOMAIN}.{DOMAIN}.com"
    
    authentication:
      type: "oauth2"
      client_id_env_var: "PROD_CLIENT_ID"
      client_secret_env_var: "PROD_CLIENT_SECRET"
      refresh_token_env_var: "PROD_REFRESH_TOKEN"
    
    features:
      debug_mode: false
      verbose_logging: false
      cache_enabled: true
      cache_ttl: 600
      performance_monitoring: true
    
    rate_limits:
      requests_per_minute: 200
      burst: 10
    
    security:
      encryption_required: true
      audit_logging: true
      access_control: "strict"
```

## Usage Examples

### **Tool Usage**

```typescript
// Example tool usage in GitHub Copilot
const mcpClient = new MCPClient('stdio://path/to/{BUSINESS_DOMAIN}-mcp-server');

// Get {BUSINESS_DOMAIN} data
const data = await mcpClient.callTool('get_{BUSINESS_DOMAIN}_data', {
  entityId: 'user123',
  includeMetadata: true,
  format: 'json'
});

// Validate schema
const validation = await mcpClient.callTool('validate_{BUSINESS_DOMAIN}_schema', {
  data: userData,
  schemaType: 'user_profile',
  strict: true
});

// Deploy service
const deployment = await mcpClient.callTool('deploy_{BUSINESS_DOMAIN}_service', {
  serviceName: 'user-service',
  environment: 'staging',
  version: 'v1.2.3',
  rollback: true
});
```

### **Resource Access**

```typescript
// Access resources through MCP
const config = await mcpClient.readResource('config://{BUSINESS_DOMAIN}/environments');
const schema = await mcpClient.readResource('schema://{BUSINESS_DOMAIN}/api');
const docs = await mcpClient.readResource('docs://{BUSINESS_DOMAIN}/architecture');
```

### **Prompt Usage**

```typescript
// Use MCP prompts for specialized assistance
const architectureReview = await mcpClient.getPrompt('{BUSINESS_DOMAIN}_architecture_review', {
  component: 'user-authentication',
  scope: 'security'
});

const troubleshooting = await mcpClient.getPrompt('{BUSINESS_DOMAIN}_troubleshooting', {
  symptoms: 'High latency in user authentication',
  environment: 'production'
});
```

## Best Practices

### **MCP Server Development**
- Implement comprehensive error handling
- Use proper authentication and authorization
- Implement rate limiting for external API calls
- Cache frequently accessed resources
- Provide detailed logging and monitoring

### **Tool Design**
- Design tools with clear, specific purposes
- Use comprehensive input validation
- Provide meaningful error messages
- Implement idempotent operations where possible
- Document tool capabilities and limitations

### **Resource Management**
- Implement efficient resource caching
- Use appropriate MIME types
- Provide resource versioning
- Implement access controls
- Monitor resource usage

### **Integration Security**
- Use secure authentication methods
- Encrypt data in transit and at rest
- Implement proper access controls
- Audit all integration activities
- Regular security assessments

---

**This MCP Integration Hub provides a foundation for connecting GitHub Copilot with external systems and services, enabling enhanced development capabilities for {DOMAIN} platforms while maintaining security and performance standards.**
