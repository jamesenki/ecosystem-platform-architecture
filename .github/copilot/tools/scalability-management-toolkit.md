# Scalability Management Toolkit

## Purpose

This toolkit provides comprehensive scalability and performance optimization capabilities for {DOMAIN} platforms, enabling intelligent auto-scaling, load balancing, capacity planning, performance monitoring, and resource optimization across {PLATFORM_TYPE} applications while ensuring optimal performance and cost-effectiveness for {USER_TYPES}.

## Auto-Scaling Patterns

### **1. Horizontal Auto-Scaling**

Dynamic scaling based on demand:

```typescript
// Horizontal auto-scaling for {DOMAIN}
interface HorizontalAutoScalingConfig {
  applicationScaling: {
    triggers: {
      cpu: {
        scaleOutThreshold: 70; // Scale out at 70% CPU
        scaleInThreshold: 30;  // Scale in below 30% CPU
        evaluationPeriod: '5m';
        cooldownPeriod: '10m';
      };
      
      memory: {
        scaleOutThreshold: 80; // Scale out at 80% memory
        scaleInThreshold: 40;  // Scale in below 40% memory
        evaluationPeriod: '5m';
        cooldownPeriod: '10m';
      };
      
      requestRate: {
        scaleOutThreshold: 1000; // Requests per second
        scaleInThreshold: 200;
        evaluationPeriod: '2m';
        cooldownPeriod: '5m';
      };
      
      responseTime: {
        scaleOutThreshold: 500; // Milliseconds
        scaleInThreshold: 100;
        percentile: 95;
        evaluationPeriod: '3m';
        cooldownPeriod: '8m';
      };
      
      queueLength: {
        scaleOutThreshold: 50; // Queue depth
        scaleInThreshold: 5;
        evaluationPeriod: '1m';
        cooldownPeriod: '3m';
      };
      
      customMetrics: {
        businessMetric: string; // {DOMAIN}-specific metrics
        threshold: number;
        evaluationPeriod: string;
        cooldownPeriod: string;
      }[];
    };
    
    constraints: {
      minInstances: 2;
      maxInstances: 100;
      scaleUpStep: 2;    // Scale up by 2 instances
      scaleDownStep: 1;  // Scale down by 1 instance
      maxScaleUpRate: '50%'; // Max 50% increase per scaling event
      maxScaleDownRate: '25%'; // Max 25% decrease per scaling event
    };
    
    behavior: {
      scaleUp: {
        strategy: 'fastest' | 'conservative' | 'gradual';
        stabilizationWindow: '300s';
        policies: Array<{
          type: 'Percent' | 'Pods';
          value: number;
          periodSeconds: number;
        }>;
      };
      
      scaleDown: {
        strategy: 'slowest' | 'conservative' | 'gradual';
        stabilizationWindow: '600s';
        policies: Array<{
          type: 'Percent' | 'Pods';
          value: number;
          periodSeconds: number;
        }>;
      };
    };
  };
  
  databaseScaling: {
    readReplicas: {
      trigger: 'connection-count' | 'read-latency' | 'cpu-utilization';
      minReplicas: 1;
      maxReplicas: 10;
      scaleOutThreshold: {
        connections: 80; // Percentage of max connections
        latency: 100;    // Milliseconds
        cpu: 70;         // CPU percentage
      };
      scaleInThreshold: {
        connections: 30;
        latency: 50;
        cpu: 30;
      };
    };
    
    connectionPooling: {
      dynamic: true;
      minConnections: 5;
      maxConnections: 100;
      connectionTimeout: 30000;
      idleTimeout: 600000;
      maxLifetime: 1800000;
    };
    
    sharding: {
      strategy: 'range' | 'hash' | 'directory';
      shardKey: string;
      rebalancing: {
        automatic: true;
        threshold: 0.8; // 80% capacity threshold
        strategy: 'gradual' | 'immediate';
      };
    };
  };
  
  storageScaling: {
    volumeExpansion: {
      automatic: true;
      threshold: 85; // Expand at 85% usage
      increment: '20%'; // Increase by 20%
      maxSize: '1TB';
    };
    
    tiering: {
      hotTier: {
        storage: 'SSD';
        retention: '30 days';
        threshold: 'frequent-access';
      };
      warmTier: {
        storage: 'Standard';
        retention: '90 days';
        threshold: 'occasional-access';
      };
      coldTier: {
        storage: 'Archive';
        retention: '7 years';
        threshold: 'rare-access';
      };
    };
  };
}

// Auto-scaling implementation
class {DOMAIN}AutoScaler {
  private metricsCollector: MetricsCollector;
  private scalingController: ScalingController;
  private costOptimizer: CostOptimizer;
  private predictiveAnalyzer: PredictiveAnalyzer;
  
  constructor(config: HorizontalAutoScalingConfig) {
    this.metricsCollector = new MetricsCollector({
      interval: 30000, // 30 seconds
      sources: ['prometheus', 'cloudwatch', 'custom']
    });
    
    this.scalingController = new ScalingController(config);
    this.costOptimizer = new CostOptimizer();
    this.predictiveAnalyzer = new PredictiveAnalyzer();
  }
  
  // Intelligent scaling decision engine
  async makeScalingDecision(): Promise<ScalingDecision> {
    const metrics = await this.metricsCollector.collect();
    const prediction = await this.predictiveAnalyzer.predict(metrics);
    const costImpact = await this.costOptimizer.analyze(metrics);
    
    return this.scalingController.decide({
      current: metrics,
      predicted: prediction,
      cost: costImpact
    });
  }
  
  // Execute scaling action
  async executeScaling(decision: ScalingDecision): Promise<ScalingResult> {
    try {
      const result = await this.scalingController.execute(decision);
      await this.monitorScalingAction(result);
      return result;
    } catch (error) {
      await this.handleScalingFailure(decision, error);
      throw error;
    }
  }
}
```

### **2. Vertical Auto-Scaling**

Resource optimization and right-sizing:

```typescript
// Vertical auto-scaling for {DOMAIN}
interface VerticalAutoScalingConfig {
  resourceOptimization: {
    cpu: {
      automatic: true;
      minCores: 0.5;
      maxCores: 16;
      targetUtilization: 70;
      bufferPercentage: 20;
    };
    
    memory: {
      automatic: true;
      minMemory: '512Mi';
      maxMemory: '32Gi';
      targetUtilization: 80;
      bufferPercentage: 15;
    };
    
    storage: {
      automatic: false; // Manual approval required
      minStorage: '10Gi';
      maxStorage: '1Ti';
      expansionThreshold: 85;
      compressionEnabled: true;
    };
  };
  
  rightSizing: {
    analysisWindow: '7 days';
    recommendationConfidence: 0.9;
    costSavingsThreshold: 0.1; // 10% minimum savings
    performanceImpactThreshold: 0.05; // 5% max performance impact
  };
  
  scheduling: {
    updateStrategy: 'recreation' | 'rolling' | 'blue-green';
    maintenanceWindow: {
      enabled: true;
      schedule: '0 2 * * 0'; // Sunday 2 AM
      duration: '4h';
      timezone: 'UTC';
    };
  };
}

// Vertical scaling analyzer
class {DOMAIN}VerticalScaler {
  private resourceAnalyzer: ResourceAnalyzer;
  private rightSizer: RightSizer;
  private costCalculator: CostCalculator;
  
  constructor(config: VerticalAutoScalingConfig) {
    this.resourceAnalyzer = new ResourceAnalyzer(config.resourceOptimization);
    this.rightSizer = new RightSizer(config.rightSizing);
    this.costCalculator = new CostCalculator();
  }
  
  // Analyze resource utilization and recommend optimizations
  async analyzeAndRecommend(): Promise<VerticalScalingRecommendation> {
    const utilization = await this.resourceAnalyzer.analyze();
    const rightSizing = await this.rightSizer.analyze(utilization);
    const costImpact = await this.costCalculator.calculate(rightSizing);
    
    return {
      current: utilization.current,
      recommended: rightSizing.recommended,
      impact: {
        performance: rightSizing.performanceImpact,
        cost: costImpact.savings,
        risk: rightSizing.risk
      },
      confidence: rightSizing.confidence,
      implementation: rightSizing.implementationPlan
    };
  }
}
```

### **3. Load Balancing Strategies**

Advanced load distribution and traffic management:

```typescript
// Load balancing for {DOMAIN}
interface LoadBalancingConfig {
  algorithms: {
    roundRobin: {
      enabled: boolean;
      weights: Record<string, number>;
    };
    
    leastConnections: {
      enabled: boolean;
      connectionThreshold: number;
    };
    
    weightedRoundRobin: {
      enabled: boolean;
      weights: Record<string, number>;
      healthCheck: boolean;
    };
    
    ipHash: {
      enabled: boolean;
      hashFunction: 'md5' | 'sha1' | 'murmur3';
      consistentHashing: boolean;
    };
    
    latencyBased: {
      enabled: boolean;
      measurementWindow: string;
      latencyThreshold: number;
    };
    
    geolocation: {
      enabled: boolean;
      regions: Record<string, string[]>;
      failoverRules: GeolocationFailover[];
    };
  };
  
  healthChecks: {
    http: {
      path: string;
      port: number;
      interval: number;
      timeout: number;
      healthyThreshold: number;
      unhealthyThreshold: number;
      expectedCodes: number[];
    };
    
    tcp: {
      port: number;
      interval: number;
      timeout: number;
      healthyThreshold: number;
      unhealthyThreshold: number;
    };
    
    custom: {
      command: string;
      interval: number;
      timeout: number;
    };
  };
  
  sessionAffinity: {
    enabled: boolean;
    type: 'cookie' | 'client-ip' | 'header';
    cookieName?: string;
    headerName?: string;
    duration: number;
  };
  
  circuitBreaker: {
    enabled: boolean;
    failureThreshold: number;
    recoveryTimeout: number;
    halfOpenMaxCalls: number;
  };
}

// Advanced load balancer implementation
class {DOMAIN}LoadBalancer {
  private healthChecker: HealthChecker;
  private trafficRouter: TrafficRouter;
  private circuitBreaker: CircuitBreaker;
  private metricsCollector: MetricsCollector;
  
  constructor(config: LoadBalancingConfig) {
    this.healthChecker = new HealthChecker(config.healthChecks);
    this.trafficRouter = new TrafficRouter(config.algorithms);
    this.circuitBreaker = new CircuitBreaker(config.circuitBreaker);
    this.metricsCollector = new MetricsCollector();
  }
  
  // Intelligent traffic routing
  async routeRequest(request: IncomingRequest): Promise<RoutingDecision> {
    const availableBackends = await this.healthChecker.getHealthyBackends();
    const routingContext = await this.buildRoutingContext(request);
    
    const backend = await this.trafficRouter.selectBackend(
      availableBackends,
      routingContext
    );
    
    return {
      backend,
      algorithm: routingContext.selectedAlgorithm,
      sessionAffinity: routingContext.sessionAffinity,
      circuitBreakerState: await this.circuitBreaker.getState(backend)
    };
  }
  
  // Dynamic backend weight adjustment
  async adjustBackendWeights(): Promise<WeightAdjustmentResult> {
    const performanceMetrics = await this.metricsCollector.getBackendMetrics();
    const newWeights = await this.calculateOptimalWeights(performanceMetrics);
    
    return this.trafficRouter.updateWeights(newWeights);
  }
}
```

### **4. Capacity Planning**

Predictive capacity management:

```typescript
// Capacity planning for {DOMAIN}
interface CapacityPlanningConfig {
  forecasting: {
    algorithm: 'linear-regression' | 'arima' | 'prophet' | 'lstm';
    seasonality: {
      enabled: boolean;
      periods: Array<'daily' | 'weekly' | 'monthly' | 'yearly'>;
      customPatterns: SeasonalPattern[];
    };
    
    externalFactors: {
      businessEvents: BusinessEvent[];
      marketTrends: MarketTrend[];
      economicIndicators: EconomicIndicator[];
    };
    
    confidence: {
      level: number; // 0.95 for 95% confidence
      intervals: boolean;
      scenarios: Array<'optimistic' | 'realistic' | 'pessimistic'>;
    };
  };
  
  planning: {
    horizon: '3 months' | '6 months' | '1 year' | '2 years';
    granularity: 'daily' | 'weekly' | 'monthly';
    safetyMargin: number; // 20% safety margin
    
    resources: {
      compute: {
        cpu: ResourcePlanningConfig;
        memory: ResourcePlanningConfig;
        storage: ResourcePlanningConfig;
      };
      
      network: {
        bandwidth: ResourcePlanningConfig;
        connections: ResourcePlanningConfig;
        latency: ResourcePlanningConfig;
      };
      
      application: {
        instances: ResourcePlanningConfig;
        throughput: ResourcePlanningConfig;
        concurrency: ResourcePlanningConfig;
      };
    };
  };
  
  optimization: {
    objectives: Array<'cost' | 'performance' | 'availability' | 'sustainability'>;
    constraints: {
      budget: number;
      performance: PerformanceConstraints;
      availability: AvailabilityConstraints;
      compliance: ComplianceConstraints;
    };
    
    strategies: {
      reserved: boolean;    // Reserved instance purchases
      spot: boolean;        // Spot instance utilization
      hybrid: boolean;      // Multi-cloud strategy
      rightsizing: boolean; // Resource right-sizing
    };
  };
}

// Capacity planning engine
class {DOMAIN}CapacityPlanner {
  private forecastingEngine: ForecastingEngine;
  private optimizationEngine: OptimizationEngine;
  private costAnalyzer: CostAnalyzer;
  private riskAssessor: RiskAssessor;
  
  constructor(config: CapacityPlanningConfig) {
    this.forecastingEngine = new ForecastingEngine(config.forecasting);
    this.optimizationEngine = new OptimizationEngine(config.optimization);
    this.costAnalyzer = new CostAnalyzer();
    this.riskAssessor = new RiskAssessor();
  }
  
  // Generate comprehensive capacity plan
  async generateCapacityPlan(): Promise<CapacityPlan> {
    // 1. Analyze historical data
    const historicalAnalysis = await this.analyzeHistoricalUsage();
    
    // 2. Generate demand forecast
    const demandForecast = await this.forecastingEngine.forecast(historicalAnalysis);
    
    // 3. Calculate resource requirements
    const resourceRequirements = await this.calculateResourceRequirements(demandForecast);
    
    // 4. Optimize resource allocation
    const optimization = await this.optimizationEngine.optimize(resourceRequirements);
    
    // 5. Analyze cost implications
    const costAnalysis = await this.costAnalyzer.analyze(optimization);
    
    // 6. Assess risks
    const riskAssessment = await this.riskAssessor.assess(optimization);
    
    return {
      historicalAnalysis,
      demandForecast,
      resourceRequirements,
      optimization,
      costAnalysis,
      riskAssessment,
      recommendations: await this.generateRecommendations({
        optimization,
        costAnalysis,
        riskAssessment
      }),
      implementation: await this.createImplementationPlan(optimization)
    };
  }
  
  // Continuous capacity monitoring and adjustment
  async monitorAndAdjust(): Promise<CapacityAdjustment> {
    const currentUsage = await this.getCurrentUsage();
    const forecast = await this.forecastingEngine.shortTermForecast();
    const deviation = this.calculateForecastDeviation(currentUsage, forecast);
    
    if (deviation.significant) {
      return this.recommendCapacityAdjustment(deviation);
    }
    
    return { adjustmentNeeded: false, reason: 'Within expected parameters' };
  }
}
```

## Performance Optimization Tools

### **Performance Monitoring**

```typescript
// Performance monitoring for {DOMAIN}
const performanceMonitoringConfig = {
  applicationMetrics: {
    responseTime: {
      percentiles: [50, 90, 95, 99, 99.9];
      alertThresholds: {
        p50: 100,  // 100ms
        p95: 500,  // 500ms
        p99: 1000  // 1s
      };
    };
    
    throughput: {
      measurement: 'requests-per-second';
      alertThresholds: {
        low: 100,    // Alert if below 100 RPS
        high: 10000  // Alert if above 10,000 RPS
      };
    };
    
    errorRate: {
      measurement: 'percentage';
      alertThresholds: {
        warning: 1,  // 1% error rate
        critical: 5  // 5% error rate
      };
    };
    
    concurrency: {
      measurement: 'active-connections';
      alertThresholds: {
        high: 1000,  // 1000 concurrent connections
        critical: 2000
      };
    };
  };
  
  infrastructureMetrics: {
    cpu: {
      measurement: 'percentage';
      alertThresholds: {
        warning: 70,  // 70% CPU usage
        critical: 90  // 90% CPU usage
      };
    };
    
    memory: {
      measurement: 'percentage';
      alertThresholds: {
        warning: 80,  // 80% memory usage
        critical: 95  // 95% memory usage
      };
    };
    
    disk: {
      measurement: 'percentage';
      alertThresholds: {
        warning: 80,  // 80% disk usage
        critical: 90  // 90% disk usage
      };
    };
    
    network: {
      bandwidth: {
        measurement: 'mbps';
        alertThresholds: {
          high: 800  // 800 Mbps
        };
      };
      
      latency: {
        measurement: 'milliseconds';
        alertThresholds: {
          warning: 50,   // 50ms
          critical: 100  // 100ms
        };
      };
    };
  };
  
  businessMetrics: {
    userExperience: {
      pageLoadTime: {
        target: 2000,  // 2 seconds
        percentile: 95
      };
      
      conversionRate: {
        target: 0.05,  // 5% conversion rate
        measurement: 'percentage'
      };
      
      userSatisfaction: {
        target: 4.5,   // 4.5/5 satisfaction score
        measurement: 'rating'
      };
    };
    
    availability: {
      uptime: {
        target: 0.999,  // 99.9% uptime
        measurement: 'percentage'
      };
      
      mttr: {
        target: 900,    // 15 minutes MTTR
        measurement: 'seconds'
      };
      
      mtbf: {
        target: 720,    // 720 hours MTBF
        measurement: 'hours'
      };
    };
  };
};
```

### **Performance Testing**

```typescript
// Performance testing framework for {DOMAIN}
class {DOMAIN}PerformanceTester {
  private loadGenerator: LoadGenerator;
  private metricsCollector: PerformanceMetricsCollector;
  private analyzer: PerformanceAnalyzer;
  
  constructor(config: PerformanceTestConfig) {
    this.loadGenerator = new LoadGenerator(config.load);
    this.metricsCollector = new PerformanceMetricsCollector(config.metrics);
    this.analyzer = new PerformanceAnalyzer(config.analysis);
  }
  
  // Execute comprehensive performance test suite
  async runPerformanceTests(): Promise<PerformanceTestResult> {
    const testSuite = [
      // Load testing
      {
        name: 'baseline-load-test',
        type: 'load',
        users: 100,
        duration: '10m',
        rampUp: '2m'
      },
      
      // Stress testing
      {
        name: 'stress-test',
        type: 'stress',
        users: 1000,
        duration: '15m',
        rampUp: '5m'
      },
      
      // Spike testing
      {
        name: 'spike-test',
        type: 'spike',
        users: 2000,
        duration: '5m',
        rampUp: '30s'
      },
      
      // Volume testing
      {
        name: 'volume-test',
        type: 'volume',
        users: 500,
        duration: '2h',
        rampUp: '10m'
      },
      
      // Endurance testing
      {
        name: 'endurance-test',
        type: 'endurance',
        users: 200,
        duration: '8h',
        rampUp: '15m'
      }
    ];
    
    const results = await Promise.all(
      testSuite.map(test => this.executeTest(test))
    );
    
    return this.analyzer.analyzeResults(results);
  }
  
  // Execute individual performance test
  private async executeTest(testConfig: TestConfig): Promise<TestResult> {
    const startTime = Date.now();
    
    try {
      // Start metrics collection
      this.metricsCollector.start();
      
      // Generate load
      const loadResult = await this.loadGenerator.generateLoad(testConfig);
      
      // Collect metrics
      const metrics = await this.metricsCollector.collect();
      
      // Stop metrics collection
      this.metricsCollector.stop();
      
      const endTime = Date.now();
      
      return {
        testName: testConfig.name,
        duration: endTime - startTime,
        load: loadResult,
        metrics,
        status: 'completed'
      };
      
    } catch (error) {
      return {
        testName: testConfig.name,
        status: 'failed',
        error: error.message
      };
    }
  }
}
```

## Configuration Templates

### **Kubernetes HPA Configuration**

```yaml
# Horizontal Pod Autoscaler for {DOMAIN}
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: {BUSINESS_DOMAIN}-hpa
  namespace: {BUSINESS_DOMAIN}
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: {BUSINESS_DOMAIN}-deployment
  
  minReplicas: 2
  maxReplicas: 50
  
  metrics:
  # CPU utilization
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  
  # Memory utilization
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
  
  # Custom metric - request rate
  - type: Pods
    pods:
      metric:
        name: http_requests_per_second
      target:
        type: AverageValue
        averageValue: "1000"
  
  # External metric - queue length
  - type: External
    external:
      metric:
        name: sqs_queue_length
        selector:
          matchLabels:
            queue: {BUSINESS_DOMAIN}-processing
      target:
        type: Value
        value: "50"
  
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
      - type: Percent
        value: 25
        periodSeconds: 60
      - type: Pods
        value: 2
        periodSeconds: 60
      selectPolicy: Min
    
    scaleUp:
      stabilizationWindowSeconds: 60
      policies:
      - type: Percent
        value: 50
        periodSeconds: 60
      - type: Pods
        value: 4
        periodSeconds: 60
      selectPolicy: Max
```

### **Load Balancer Configuration**

```yaml
# NGINX Ingress with advanced load balancing
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: {BUSINESS_DOMAIN}-ingress
  namespace: {BUSINESS_DOMAIN}
  annotations:
    # Load balancing algorithm
    nginx.ingress.kubernetes.io/upstream-hash-by: "$remote_addr consistent"
    
    # Session affinity
    nginx.ingress.kubernetes.io/affinity: "cookie"
    nginx.ingress.kubernetes.io/affinity-mode: "persistent"
    nginx.ingress.kubernetes.io/session-cookie-name: "{BUSINESS_DOMAIN}-session"
    nginx.ingress.kubernetes.io/session-cookie-max-age: "3600"
    
    # Health checks
    nginx.ingress.kubernetes.io/health-check-path: "/health"
    nginx.ingress.kubernetes.io/health-check-interval: "30s"
    nginx.ingress.kubernetes.io/health-check-timeout: "5s"
    
    # Rate limiting
    nginx.ingress.kubernetes.io/rate-limit: "1000"
    nginx.ingress.kubernetes.io/rate-limit-window: "1m"
    
    # Circuit breaker
    nginx.ingress.kubernetes.io/upstream-max-fails: "3"
    nginx.ingress.kubernetes.io/upstream-fail-timeout: "30s"
    
    # Connection limits
    nginx.ingress.kubernetes.io/limit-connections: "100"
    nginx.ingress.kubernetes.io/limit-rps: "200"
    
    # SSL and security
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
    nginx.ingress.kubernetes.io/force-ssl-redirect: "true"
    cert-manager.io/cluster-issuer: "letsencrypt-prod"
    
spec:
  ingressClassName: nginx
  tls:
  - hosts:
    - {BUSINESS_DOMAIN}.{DOMAIN}.com
    secretName: {BUSINESS_DOMAIN}-tls
  
  rules:
  - host: {BUSINESS_DOMAIN}.{DOMAIN}.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: {BUSINESS_DOMAIN}-service
            port:
              number: 80
```

### **Monitoring and Alerting**

```yaml
# Prometheus monitoring rules for {DOMAIN}
apiVersion: monitoring.coreos.com/v1
kind: PrometheusRule
metadata:
  name: {BUSINESS_DOMAIN}-scaling-rules
  namespace: {BUSINESS_DOMAIN}
spec:
  groups:
  - name: {BUSINESS_DOMAIN}.scaling
    rules:
    # High CPU utilization
    - alert: HighCPUUtilization
      expr: avg(rate(container_cpu_usage_seconds_total{pod=~"{BUSINESS_DOMAIN}-.*"}[5m])) > 0.8
      for: 5m
      labels:
        severity: warning
        component: scaling
      annotations:
        summary: "High CPU utilization detected"
        description: "CPU utilization is above 80% for 5 minutes"
    
    # High memory utilization
    - alert: HighMemoryUtilization
      expr: avg(container_memory_usage_bytes{pod=~"{BUSINESS_DOMAIN}-.*"} / container_spec_memory_limit_bytes) > 0.9
      for: 5m
      labels:
        severity: critical
        component: scaling
      annotations:
        summary: "High memory utilization detected"
        description: "Memory utilization is above 90% for 5 minutes"
    
    # High request rate
    - alert: HighRequestRate
      expr: sum(rate(http_requests_total{service="{BUSINESS_DOMAIN}"}[5m])) > 1000
      for: 2m
      labels:
        severity: warning
        component: scaling
      annotations:
        summary: "High request rate detected"
        description: "Request rate is above 1000 RPS for 2 minutes"
    
    # High response time
    - alert: HighResponseTime
      expr: histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket{service="{BUSINESS_DOMAIN}"}[5m])) by (le)) > 0.5
      for: 3m
      labels:
        severity: warning
        component: performance
      annotations:
        summary: "High response time detected"
        description: "95th percentile response time is above 500ms for 3 minutes"
```

## Best Practices

### **Auto-Scaling**
- Use multiple metrics for scaling decisions
- Implement proper cooldown periods
- Set appropriate scaling policies
- Monitor scaling effectiveness
- Consider cost implications

### **Load Balancing**
- Implement comprehensive health checks
- Use appropriate balancing algorithms
- Configure session affinity when needed
- Monitor backend performance
- Implement circuit breakers

### **Capacity Planning**
- Use historical data for forecasting
- Consider seasonal patterns
- Include safety margins
- Plan for growth scenarios
- Regular capacity reviews

### **Performance Optimization**
- Establish performance baselines
- Implement continuous monitoring
- Use performance budgets
- Optimize critical paths
- Regular performance testing

---

**Use this toolkit to build scalable, high-performance {DOMAIN} platforms that can handle growth and varying loads while maintaining optimal performance and cost-effectiveness.**
