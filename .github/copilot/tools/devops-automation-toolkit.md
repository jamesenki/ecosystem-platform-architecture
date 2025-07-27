# ⚙️ DevOps Automation Toolkit

## Purpose

This toolkit provides comprehensive DevOps automation capabilities for {DOMAIN} platforms, enabling {USER_TYPES} to implement continuous integration, continuous deployment, infrastructure as code, and automated operations while maintaining {INDUSTRY_STANDARDS} compliance and ensuring seamless {PLATFORM_TYPE} delivery.

## Core DevOps Capabilities

### **1. CI/CD Pipeline Architecture**

```typescript
// Comprehensive CI/CD pipeline configuration for {DOMAIN} platforms
interface {PLATFORM_TYPE}CICDArchitecture {
  // Source control integration
  sourceControl: {
    repositories: {
      codeRepositories: ['GitHub', 'GitLab', 'Azure DevOps', 'Bitbucket'];
      artifactRepositories: ['npm', 'Docker Hub', 'AWS ECR', 'Azure ACR'];
      configurationRepositories: ['Terraform', 'ARM Templates', 'Helm Charts'];
    };
    
    branchingStrategy: {
      model: 'GitFlow' | 'GitHub Flow' | 'Feature Branch';
      protectedBranches: ['main', 'develop', 'release/*'];
      requiredReviews: number;
      statusChecks: string[];
    };
    
    webhooks: {
      triggers: ['push', 'pull_request', 'release'];
      endpoints: string[];
      authentication: 'token' | 'certificate' | 'signature';
    };
  };
  
  // Build automation
  buildPipeline: {
    stages: {
      sourceCheckout: {
        shallow: boolean;
        submodules: boolean;
        lfs: boolean;
      };
      
      dependencyManagement: {
        caching: {
          enabled: boolean;
          scope: 'global' | 'repository' | 'branch';
          duration: string;
        };
        security: {
          vulnerabilityScanning: boolean;
          licenseCompliance: boolean;
          dependencyUpdates: 'automated' | 'manual' | 'scheduled';
        };
      };
      
      codeQuality: {
        linting: {
          enabled: boolean;
          rules: string;
          autoFix: boolean;
        };
        testing: {
          unit: { coverage: number; parallel: boolean };
          integration: { environments: string[]; };
          e2e: { browsers: string[]; headless: boolean };
          performance: { thresholds: Record<string, number> };
        };
        codeAnalysis: {
          sonarQube: boolean;
          codeClimate: boolean;
          securityScanning: boolean;
        };
      };
      
      artifactCreation: {
        containerization: {
          multiStage: boolean;
          baseImages: string[];
          securityScanning: boolean;
          signing: boolean;
        };
        packaging: {
          formats: ['npm', 'nuget', 'maven', 'wheel'];
          versioning: 'semantic' | 'timestamp' | 'buildNumber';
          metadata: Record<string, any>;
        };
      };
    };
    
    parallelization: {
      maxConcurrency: number;
      matrixBuilds: {
        os: string[];
        runtime: string[];
        architecture: string[];
      };
    };
    
    optimization: {
      buildCaching: boolean;
      incrementalBuilds: boolean;
      distributedBuilds: boolean;
    };
  };
  
  // Deployment automation
  deploymentPipeline: {
    environments: {
      development: {
        autoDeployment: boolean;
        approvalRequired: boolean;
        healthChecks: string[];
        rollbackStrategy: 'immediate' | 'canary' | 'blue-green';
      };
      
      staging: {
        deploymentStrategy: 'rolling' | 'blue-green' | 'canary';
        approvalRequired: boolean;
        integrationTests: boolean;
        performanceTesting: boolean;
      };
      
      production: {
        deploymentStrategy: 'blue-green' | 'canary' | 'rolling';
        approvalRequired: boolean;
        changeManagement: boolean;
        maintenanceWindows: string[];
        rollbackPlan: {
          automated: boolean;
          triggers: string[];
          maxRollbackTime: string;
        };
      };
    };
    
    progressiveDeployment: {
      canaryAnalysis: {
        metrics: string[];
        successCriteria: Record<string, number>;
        duration: string;
        automaticPromotion: boolean;
      };
      
      blueGreenDeployment: {
        trafficSwitching: 'immediate' | 'gradual';
        healthValidation: string[];
        rollbackTime: string;
      };
    };
    
    infrastructure: {
      provisioning: 'Terraform' | 'ARM' | 'CloudFormation' | 'Pulumi';
      configuration: 'Ansible' | 'Chef' | 'Puppet' | 'Salt';
      secretManagement: 'Azure Key Vault' | 'AWS Secrets' | 'HashiCorp Vault';
    };
  };
  
  // Monitoring and observability
  observability: {
    applicationPerformance: {
      apm: 'Application Insights' | 'New Relic' | 'Datadog' | 'AppDynamics';
      metrics: string[];
      tracing: boolean;
      profiling: boolean;
    };
    
    infrastructure: {
      monitoring: 'Azure Monitor' | 'CloudWatch' | 'Prometheus' | 'Grafana';
      alerting: {
        channels: string[];
        escalation: Record<string, string[]>;
        suppressionRules: string[];
      };
    };
    
    logging: {
      centralized: boolean;
      structured: boolean;
      retention: string;
      analysis: 'ELK Stack' | 'Splunk' | 'Azure Monitor Logs';
    };
  };
}

// Advanced CI/CD pipeline implementation
class {DOMAIN}CICDPipeline {
  private sourceControl: SourceControlProvider;
  private buildOrchestrator: BuildOrchestrator;
  private deploymentEngine: DeploymentEngine;
  private monitoringSystem: MonitoringSystem;
  private notificationService: NotificationService;
  
  constructor(config: {PLATFORM_TYPE}CICDArchitecture) {
    this.sourceControl = new SourceControlProvider(config.sourceControl);
    this.buildOrchestrator = new BuildOrchestrator(config.buildPipeline);
    this.deploymentEngine = new DeploymentEngine(config.deploymentPipeline);
    this.monitoringSystem = new MonitoringSystem(config.observability);
    this.notificationService = new NotificationService();
  }
  
  // Automated pipeline execution
  async executePipeline(
    trigger: PipelineTrigger,
    context: PipelineContext
  ): Promise<PipelineResult> {
    const pipelineId = generatePipelineId();
    const startTime = Date.now();
    
    try {
      // 1. Initialize pipeline
      const pipeline = await this.initializePipeline(trigger, context);
      await this.notificationService.notifyPipelineStart(pipeline);
      
      // 2. Source code checkout
      const sourceContext = await this.sourceControl.checkout({
        repository: trigger.repository,
        branch: trigger.branch,
        commit: trigger.commit,
        shallow: pipeline.config.sourceCheckout.shallow
      });
      
      // 3. Build stage execution
      const buildResult = await this.executeBuildStage(sourceContext, pipeline);
      if (!buildResult.success) {
        throw new BuildFailureError('Build stage failed', buildResult.errors);
      }
      
      // 4. Quality gates validation
      const qualityResult = await this.validateQualityGates(buildResult, pipeline);
      if (!qualityResult.passed) {
        throw new QualityGateError('Quality gates failed', qualityResult.failures);
      }
      
      // 5. Security validation
      const securityResult = await this.validateSecurity(buildResult, pipeline);
      if (!securityResult.passed) {
        throw new SecurityValidationError('Security validation failed', securityResult.vulnerabilities);
      }
      
      // 6. Artifact publication
      const artifacts = await this.publishArtifacts(buildResult, pipeline);
      
      // 7. Deployment execution
      const deploymentResults = await this.executeDeployments(artifacts, pipeline);
      
      // 8. Post-deployment validation
      const validationResults = await this.validateDeployments(deploymentResults, pipeline);
      
      const executionTime = Date.now() - startTime;
      
      const result: PipelineResult = {
        pipelineId,
        status: 'success',
        executionTime,
        stages: {
          build: buildResult,
          quality: qualityResult,
          security: securityResult,
          deployment: deploymentResults,
          validation: validationResults
        },
        artifacts,
        metrics: await this.collectPipelineMetrics(pipelineId)
      };
      
      await this.notificationService.notifyPipelineSuccess(result);
      return result;
      
    } catch (error) {
      const executionTime = Date.now() - startTime;
      
      const failureResult: PipelineResult = {
        pipelineId,
        status: 'failed',
        executionTime,
        error: {
          type: error.constructor.name,
          message: error.message,
          stage: error.stage || 'unknown'
        },
        metrics: await this.collectPipelineMetrics(pipelineId)
      };
      
      await this.notificationService.notifyPipelineFailure(failureResult);
      throw error;
    }
  }
  
  // Build stage execution with parallel processing
  private async executeBuildStage(
    sourceContext: SourceContext,
    pipeline: Pipeline
  ): Promise<BuildResult> {
    const buildStages = [
      {
        name: 'dependency-install',
        executor: () => this.installDependencies(sourceContext, pipeline)
      },
      {
        name: 'code-generation',
        executor: () => this.generateCode(sourceContext, pipeline),
        dependsOn: ['dependency-install']
      },
      {
        name: 'compilation',
        executor: () => this.compileCode(sourceContext, pipeline),
        dependsOn: ['code-generation']
      },
      {
        name: 'unit-tests',
        executor: () => this.runUnitTests(sourceContext, pipeline),
        dependsOn: ['compilation'],
        parallel: true
      },
      {
        name: 'integration-tests',
        executor: () => this.runIntegrationTests(sourceContext, pipeline),
        dependsOn: ['compilation'],
        parallel: true
      },
      {
        name: 'linting',
        executor: () => this.runLinting(sourceContext, pipeline),
        dependsOn: ['compilation'],
        parallel: true
      },
      {
        name: 'security-scan',
        executor: () => this.runSecurityScan(sourceContext, pipeline),
        dependsOn: ['compilation'],
        parallel: true
      }
    ];
    
    const executor = new ParallelStageExecutor(buildStages);
    const results = await executor.execute();
    
    // Aggregate results
    const aggregatedResult: BuildResult = {
      success: results.every(r => r.success),
      stages: results,
      artifacts: results
        .filter(r => r.artifacts)
        .flatMap(r => r.artifacts),
      metrics: {
        totalTime: results.reduce((sum, r) => sum + r.executionTime, 0),
        parallelTime: Math.max(...results.map(r => r.executionTime)),
        testCoverage: this.calculateTestCoverage(results),
        codeQuality: this.calculateCodeQuality(results)
      }
    };
    
    return aggregatedResult;
  }
  
  // Progressive deployment with canary analysis
  async deployWithCanaryAnalysis(
    artifacts: Artifact[],
    environment: Environment,
    canaryConfig: CanaryConfig
  ): Promise<DeploymentResult> {
    const deploymentId = generateDeploymentId();
    
    try {
      // 1. Deploy canary version
      const canaryDeployment = await this.deploymentEngine.deployCanary(
        artifacts,
        environment,
        {
          trafficPercentage: canaryConfig.initialTraffic,
          duration: canaryConfig.analysisWindow
        }
      );
      
      // 2. Monitor canary metrics
      const canaryMetrics = await this.monitoringSystem.collectCanaryMetrics(
        canaryDeployment,
        canaryConfig.metrics,
        canaryConfig.analysisWindow
      );
      
      // 3. Analyze canary performance
      const analysisResult = await this.analyzeCanaryPerformance(
        canaryMetrics,
        canaryConfig.successCriteria
      );
      
      if (analysisResult.decision === 'promote') {
        // 4a. Promote canary to full deployment
        const fullDeployment = await this.deploymentEngine.promoteCanary(
          canaryDeployment,
          environment
        );
        
        return {
          deploymentId,
          status: 'success',
          strategy: 'canary',
          canaryAnalysis: analysisResult,
          finalDeployment: fullDeployment
        };
        
      } else {
        // 4b. Rollback canary deployment
        await this.deploymentEngine.rollbackCanary(canaryDeployment, environment);
        
        return {
          deploymentId,
          status: 'failed',
          strategy: 'canary',
          canaryAnalysis: analysisResult,
          rollbackReason: analysisResult.failureReasons
        };
      }
      
    } catch (error) {
      // Emergency rollback
      await this.deploymentEngine.emergencyRollback(deploymentId, environment);
      throw error;
    }
  }
  
  // Infrastructure as Code management
  async manageInfrastructure(
    infrastructureConfig: InfrastructureConfig,
    operation: 'plan' | 'apply' | 'destroy'
  ): Promise<InfrastructureResult> {
    const terraformEngine = new TerraformEngine({
      workspace: infrastructureConfig.workspace,
      backend: infrastructureConfig.backend,
      variables: infrastructureConfig.variables
    });
    
    switch (operation) {
      case 'plan':
        const planResult = await terraformEngine.plan();
        return {
          operation: 'plan',
          changes: planResult.changes,
          resourcesAdded: planResult.resourcesAdded,
          resourcesModified: planResult.resourcesModified,
          resourcesDestroyed: planResult.resourcesDestroyed
        };
        
      case 'apply':
        const applyResult = await terraformEngine.apply();
        await this.validateInfrastructure(applyResult.resources);
        return {
          operation: 'apply',
          applied: applyResult.applied,
          resources: applyResult.resources,
          outputs: applyResult.outputs
        };
        
      case 'destroy':
        const destroyResult = await terraformEngine.destroy();
        return {
          operation: 'destroy',
          destroyed: destroyResult.destroyed,
          remaining: destroyResult.remaining
        };
        
      default:
        throw new Error(`Unsupported operation: ${operation}`);
    }
  }
}
```

### **2. Container Orchestration and Kubernetes**

```typescript
// Kubernetes deployment and management for {DOMAIN} platforms
class {DOMAIN}KubernetesManager {
  private kubernetesClient: KubernetesClient;
  private helmClient: HelmClient;
  private secretManager: SecretManager;
  
  constructor() {
    this.kubernetesClient = new KubernetesClient({
      config: 'incluster' | 'kubeconfig',
      timeout: 30000
    });
    
    this.helmClient = new HelmClient({
      version: '3.x',
      repositories: ['stable', 'bitnami', 'jetstack']
    });
    
    this.secretManager = new SecretManager({
      provider: 'azure-keyvault' | 'aws-secrets' | 'hashicorp-vault'
    });
  }
  
  // Application deployment with Helm
  async deployApplication(
    application: ApplicationConfig,
    environment: EnvironmentConfig
  ): Promise<DeploymentResult> {
    const namespace = `${application.name}-${environment.name}`;
    
    try {
      // 1. Create namespace if not exists
      await this.kubernetesClient.createNamespace(namespace);
      
      // 2. Manage secrets
      await this.deploySecrets(application.secrets, namespace);
      
      // 3. Deploy application using Helm
      const helmRelease = await this.helmClient.upgrade(
        application.name,
        application.chartPath,
        {
          namespace,
          values: {
            ...application.values,
            ...environment.overrides,
            image: {
              repository: application.image.repository,
              tag: application.image.tag,
              pullPolicy: 'Always'
            },
            ingress: {
              enabled: true,
              className: 'nginx',
              hosts: environment.hosts,
              tls: environment.tlsConfig
            },
            resources: {
              requests: {
                cpu: application.resources.requests.cpu,
                memory: application.resources.requests.memory
              },
              limits: {
                cpu: application.resources.limits.cpu,
                memory: application.resources.limits.memory
              }
            },
            autoscaling: {
              enabled: true,
              minReplicas: environment.scaling.min,
              maxReplicas: environment.scaling.max,
              targetCPUUtilizationPercentage: 70,
              targetMemoryUtilizationPercentage: 80
            }
          },
          timeout: '10m'
        }
      );
      
      // 4. Wait for deployment to be ready
      await this.waitForDeploymentReady(namespace, application.name, '10m');
      
      // 5. Run health checks
      const healthChecks = await this.runHealthChecks(namespace, application.name);
      
      // 6. Configure monitoring
      await this.configureMonitoring(namespace, application.name, application.monitoring);
      
      return {
        status: 'success',
        namespace,
        release: helmRelease,
        healthChecks,
        endpoints: await this.getApplicationEndpoints(namespace, application.name)
      };
      
    } catch (error) {
      // Rollback on failure
      await this.rollbackDeployment(namespace, application.name);
      throw error;
    }
  }
  
  // Blue-Green deployment strategy
  async deployBlueGreen(
    application: ApplicationConfig,
    environment: EnvironmentConfig
  ): Promise<BlueGreenDeploymentResult> {
    const namespace = `${application.name}-${environment.name}`;
    const currentColor = await this.getCurrentColor(namespace, application.name);
    const newColor = currentColor === 'blue' ? 'green' : 'blue';
    
    try {
      // 1. Deploy new version to inactive color
      const newDeployment = await this.deployToColor(
        application,
        environment,
        namespace,
        newColor
      );
      
      // 2. Wait for new deployment to be ready
      await this.waitForDeploymentReady(namespace, `${application.name}-${newColor}`, '10m');
      
      // 3. Run validation tests
      const validationResults = await this.runValidationTests(
        namespace,
        `${application.name}-${newColor}`,
        application.validationTests
      );
      
      if (!validationResults.passed) {
        throw new ValidationError('Validation tests failed', validationResults.failures);
      }
      
      // 4. Switch traffic to new version
      await this.switchTraffic(namespace, application.name, newColor);
      
      // 5. Monitor new version
      const monitoringResults = await this.monitorDeployment(
        namespace,
        `${application.name}-${newColor}`,
        '5m'
      );
      
      if (!monitoringResults.healthy) {
        // Rollback traffic
        await this.switchTraffic(namespace, application.name, currentColor);
        throw new MonitoringError('New version unhealthy', monitoringResults.issues);
      }
      
      // 6. Cleanup old version
      await this.cleanupOldVersion(namespace, `${application.name}-${currentColor}`);
      
      return {
        status: 'success',
        oldColor: currentColor,
        newColor,
        deployment: newDeployment,
        validation: validationResults,
        monitoring: monitoringResults
      };
      
    } catch (error) {
      // Cleanup failed deployment
      await this.cleanupFailedDeployment(namespace, `${application.name}-${newColor}`);
      throw error;
    }
  }
  
  // Auto-scaling management
  async configureAutoScaling(
    namespace: string,
    applicationName: string,
    scalingConfig: AutoScalingConfig
  ): Promise<void> {
    // 1. Create Horizontal Pod Autoscaler
    const hpaManifest = {
      apiVersion: 'autoscaling/v2',
      kind: 'HorizontalPodAutoscaler',
      metadata: {
        name: `${applicationName}-hpa`,
        namespace
      },
      spec: {
        scaleTargetRef: {
          apiVersion: 'apps/v1',
          kind: 'Deployment',
          name: applicationName
        },
        minReplicas: scalingConfig.minReplicas,
        maxReplicas: scalingConfig.maxReplicas,
        metrics: [
          {
            type: 'Resource',
            resource: {
              name: 'cpu',
              target: {
                type: 'Utilization',
                averageUtilization: scalingConfig.targetCPU
              }
            }
          },
          {
            type: 'Resource',
            resource: {
              name: 'memory',
              target: {
                type: 'Utilization',
                averageUtilization: scalingConfig.targetMemory
              }
            }
          }
        ],
        behavior: {
          scaleUp: {
            stabilizationWindowSeconds: 60,
            policies: [
              {
                type: 'Percent',
                value: 100,
                periodSeconds: 60
              }
            ]
          },
          scaleDown: {
            stabilizationWindowSeconds: 300,
            policies: [
              {
                type: 'Percent',
                value: 10,
                periodSeconds: 60
              }
            ]
          }
        }
      }
    };
    
    await this.kubernetesClient.apply(hpaManifest);
    
    // 2. Create Vertical Pod Autoscaler (if enabled)
    if (scalingConfig.enableVPA) {
      const vpaManifest = {
        apiVersion: 'autoscaling.k8s.io/v1',
        kind: 'VerticalPodAutoscaler',
        metadata: {
          name: `${applicationName}-vpa`,
          namespace
        },
        spec: {
          targetRef: {
            apiVersion: 'apps/v1',
            kind: 'Deployment',
            name: applicationName
          },
          updatePolicy: {
            updateMode: 'Auto'
          },
          resourcePolicy: {
            containerPolicies: [
              {
                containerName: applicationName,
                maxAllowed: {
                  cpu: scalingConfig.maxCPU,
                  memory: scalingConfig.maxMemory
                },
                minAllowed: {
                  cpu: scalingConfig.minCPU,
                  memory: scalingConfig.minMemory
                }
              }
            ]
          }
        }
      };
      
      await this.kubernetesClient.apply(vpaManifest);
    }
    
    // 3. Configure cluster autoscaling
    if (scalingConfig.enableClusterAutoscaling) {
      await this.configureClusterAutoscaler(scalingConfig.clusterScaling);
    }
  }
  
  // Service mesh integration (Istio)
  async configureServiceMesh(
    namespace: string,
    applicationName: string,
    meshConfig: ServiceMeshConfig
  ): Promise<void> {
    // 1. Enable sidecar injection
    await this.kubernetesClient.labelNamespace(namespace, {
      'istio-injection': 'enabled'
    });
    
    // 2. Create Virtual Service for traffic management
    const virtualService = {
      apiVersion: 'networking.istio.io/v1beta1',
      kind: 'VirtualService',
      metadata: {
        name: `${applicationName}-vs`,
        namespace
      },
      spec: {
        hosts: meshConfig.hosts,
        gateways: meshConfig.gateways,
        http: [
          {
            match: [
              {
                uri: {
                  prefix: '/'
                }
              }
            ],
            route: [
              {
                destination: {
                  host: applicationName,
                  subset: 'v1'
                },
                weight: 100
              }
            ],
            fault: meshConfig.faultInjection,
            timeout: meshConfig.timeout,
            retries: meshConfig.retries
          }
        ]
      }
    };
    
    await this.kubernetesClient.apply(virtualService);
    
    // 3. Create Destination Rule for load balancing
    const destinationRule = {
      apiVersion: 'networking.istio.io/v1beta1',
      kind: 'DestinationRule',
      metadata: {
        name: `${applicationName}-dr`,
        namespace
      },
      spec: {
        host: applicationName,
        trafficPolicy: {
          loadBalancer: {
            simple: meshConfig.loadBalancing
          },
          connectionPool: {
            tcp: {
              maxConnections: meshConfig.maxConnections
            },
            http: {
              http1MaxPendingRequests: meshConfig.maxPendingRequests,
              maxRequestsPerConnection: meshConfig.maxRequestsPerConnection
            }
          },
          circuitBreaker: {
            consecutiveErrors: meshConfig.consecutiveErrors,
            interval: meshConfig.interval,
            baseEjectionTime: meshConfig.baseEjectionTime
          }
        },
        subsets: [
          {
            name: 'v1',
            labels: {
              version: 'v1'
            }
          }
        ]
      }
    };
    
    await this.kubernetesClient.apply(destinationRule);
    
    // 4. Create PeerAuthentication for mTLS
    const peerAuthentication = {
      apiVersion: 'security.istio.io/v1beta1',
      kind: 'PeerAuthentication',
      metadata: {
        name: `${applicationName}-pa`,
        namespace
      },
      spec: {
        selector: {
          matchLabels: {
            app: applicationName
          }
        },
        mtls: {
          mode: meshConfig.mtlsMode
        }
      }
    };
    
    await this.kubernetesClient.apply(peerAuthentication);
  }
}
```

### **3. Infrastructure Monitoring and Alerting**

```typescript
// Comprehensive monitoring and alerting system
class {DOMAIN}MonitoringSystem {
  private metricsCollector: MetricsCollector;
  private alertManager: AlertManager;
  private dashboardProvider: DashboardProvider;
  
  constructor() {
    this.metricsCollector = new MetricsCollector({
      prometheus: {
        endpoint: 'http://prometheus:9090',
        scrapeInterval: '15s'
      },
      customMetrics: true
    });
    
    this.alertManager = new AlertManager({
      webhook: process.env.ALERT_WEBHOOK_URL,
      channels: ['slack', 'email', 'teams'],
      escalation: true
    });
    
    this.dashboardProvider = new DashboardProvider({
      grafana: {
        endpoint: 'http://grafana:3000',
        provisioning: true
      }
    });
  }
  
  // Comprehensive monitoring setup
  async setupMonitoring(
    application: ApplicationConfig,
    environment: EnvironmentConfig
  ): Promise<MonitoringSetup> {
    // 1. Deploy monitoring stack
    const monitoringStack = await this.deployMonitoringStack(environment);
    
    // 2. Configure application metrics
    const metricsConfig = await this.configureApplicationMetrics(application);
    
    // 3. Set up alerting rules
    const alertingRules = await this.configureAlertingRules(application, environment);
    
    // 4. Create dashboards
    const dashboards = await this.createDashboards(application, environment);
    
    // 5. Configure log aggregation
    const loggingConfig = await this.configureLogging(application, environment);
    
    return {
      stack: monitoringStack,
      metrics: metricsConfig,
      alerts: alertingRules,
      dashboards,
      logging: loggingConfig
    };
  }
  
  // Advanced alerting rules for {DOMAIN} platforms
  private async configureAlertingRules(
    application: ApplicationConfig,
    environment: EnvironmentConfig
  ): Promise<AlertingRule[]> {
    const rules: AlertingRule[] = [
      // Application availability
      {
        name: 'ApplicationDown',
        expression: `up{job="${application.name}"} == 0`,
        duration: '1m',
        severity: 'critical',
        description: `${application.name} is down`,
        runbook: `${application.runbookUrl}#application-down`
      },
      
      // High error rate
      {
        name: 'HighErrorRate',
        expression: `
          (
            rate(http_requests_total{job="${application.name}",status=~"5.."}[5m]) /
            rate(http_requests_total{job="${application.name}"}[5m])
          ) > 0.05
        `,
        duration: '5m',
        severity: 'warning',
        description: `${application.name} has high error rate (>5%)`,
        runbook: `${application.runbookUrl}#high-error-rate`
      },
      
      // High response time
      {
        name: 'HighResponseTime',
        expression: `
          histogram_quantile(0.95, 
            rate(http_request_duration_seconds_bucket{job="${application.name}"}[5m])
          ) > 2.0
        `,
        duration: '10m',
        severity: 'warning',
        description: `${application.name} has high response time (>2s for 95th percentile)`,
        runbook: `${application.runbookUrl}#high-response-time`
      },
      
      // Resource utilization
      {
        name: 'HighCPUUsage',
        expression: `
          avg(rate(container_cpu_usage_seconds_total{
            container="${application.name}",
            namespace="${environment.namespace}"
          }[5m])) > 0.8
        `,
        duration: '15m',
        severity: 'warning',
        description: `${application.name} has high CPU usage (>80%)`,
        runbook: `${application.runbookUrl}#high-cpu-usage`
      },
      
      {
        name: 'HighMemoryUsage',
        expression: `
          (
            container_memory_working_set_bytes{
              container="${application.name}",
              namespace="${environment.namespace}"
            } /
            container_spec_memory_limit_bytes{
              container="${application.name}",
              namespace="${environment.namespace}"
            }
          ) > 0.9
        `,
        duration: '10m',
        severity: 'critical',
        description: `${application.name} has high memory usage (>90%)`,
        runbook: `${application.runbookUrl}#high-memory-usage`
      },
      
      // Database-specific alerts
      {
        name: 'DatabaseConnectionPoolExhaustion',
        expression: `
          mongodb_connections_current{job="${application.name}-db"} /
          mongodb_connections_available{job="${application.name}-db"} > 0.8
        `,
        duration: '5m',
        severity: 'warning',
        description: `Database connection pool is >80% utilized`,
        runbook: `${application.runbookUrl}#db-connection-pool`
      },
      
      // Custom {DOMAIN} metrics
      {
        name: 'HighFailureRate',
        expression: `
          rate({BUSINESS_DOMAIN}_operations_failed_total{
            service="${application.name}"
          }[5m]) > 10
        `,
        duration: '3m',
        severity: 'critical',
        description: `High {BUSINESS_DOMAIN} operation failure rate`,
        runbook: `${application.runbookUrl}#operation-failures`
      }
    ];
    
    // Add environment-specific rules
    if (environment.name === 'production') {
      rules.push({
        name: 'SLAViolation',
        expression: `
          avg_over_time(
            (
              rate(http_requests_total{job="${application.name}",status=~"2.."}[5m]) /
              rate(http_requests_total{job="${application.name}"}[5m])
            )[24h:]
          ) < 0.999
        `,
        duration: '0m',
        severity: 'critical',
        description: `SLA violation: availability below 99.9%`,
        runbook: `${application.runbookUrl}#sla-violation`
      });
    }
    
    return rules;
  }
}
```

---

## Security and Compliance Automation

### **Secret Management and Security**
```typescript
// Automated security and compliance for DevOps pipelines
class DevOpsSecurityManager {
  // Automated secret rotation
  async rotateSecrets(secretConfig: SecretRotationConfig): Promise<void> {
    for (const secret of secretConfig.secrets) {
      // 1. Generate new secret
      const newSecret = await this.generateSecret(secret.type);
      
      // 2. Update applications with new secret
      await this.updateApplicationSecrets(secret.applications, newSecret);
      
      // 3. Validate applications are healthy
      await this.validateApplicationHealth(secret.applications);
      
      // 4. Remove old secret
      await this.removeOldSecret(secret.name);
    }
  }
  
  // Compliance scanning
  async runComplianceScans(
    pipeline: Pipeline
  ): Promise<ComplianceResult> {
    const scanResults = await Promise.all([
      this.scanContainerImages(pipeline.artifacts),
      this.scanInfrastructureConfig(pipeline.infrastructure),
      this.scanSecrets(pipeline.secrets),
      this.scanNetworkPolicies(pipeline.networkPolicies)
    ]);
    
    return {
      passed: scanResults.every(r => r.passed),
      results: scanResults,
      recommendations: this.generateComplianceRecommendations(scanResults)
    };
  }
}
```

---

**This toolkit provides comprehensive DevOps automation capabilities for {DOMAIN} platforms, enabling {USER_TYPES} to implement robust CI/CD pipelines, container orchestration, infrastructure as code, and automated monitoring while maintaining {INDUSTRY_STANDARDS} compliance and ensuring reliable {PLATFORM_TYPE} delivery.**
