# 📊 Analytics Mode

## Mode Activation

```typescript
// Activate Analytics Development Mode for {DOMAIN} platforms
const ANALYTICS_MODE = {
  enabled: true,
  priority: 'high',
  focus: 'data analytics and business intelligence',
  toolkits: ['Data Analytics Toolkit'],
  standards: '{INDUSTRY_STANDARDS} analytics and reporting requirements'
};
```

## Mode Overview

Analytics Mode optimizes GitHub Copilot for developing data analytics, reporting, and business intelligence features in {DOMAIN} platforms, focusing on data processing, visualization, machine learning, and insights generation that provide actionable intelligence for {USER_TYPES}.

## Core Analytics Development Principles

### **1. Data-First Architecture**

When developing analytics features, prioritize data efficiency and query performance:

```typescript
// Analytics-optimized architecture for {DOMAIN} platforms
interface {PLATFORM_TYPE}AnalyticsArchitecture {
  // Data warehouse configuration
  dataWarehouse: {
    storage: {
      primary: 'MongoDB' | 'ClickHouse' | 'BigQuery' | 'Snowflake';
      columnar: boolean;        // Enable columnar storage for analytics
      compression: 'zstd' | 'lz4' | 'snappy';
      partitioning: {
        strategy: 'time-based' | 'hash-based' | 'range-based';
        field: string;
        granularity: 'daily' | 'weekly' | 'monthly';
      };
    };
    
    indexing: {
      strategy: 'compound' | 'partial' | 'sparse';
      analyticsIndexes: string[]; // Pre-built indexes for common queries
      autoIndexing: boolean;      // Automatic index creation based on query patterns
    };
    
    caching: {
      resultCache: {
        enabled: boolean;
        ttl: number;
        maxSize: string;
        strategy: 'lru' | 'lfu' | 'ttl';
      };
      
      aggregationCache: {
        enabled: boolean;
        precomputed: string[];    // Pre-computed aggregations
        refreshInterval: string;
      };
    };
  };
  
  // Query optimization
  queryOptimization: {
    queryPlan: {
      optimization: boolean;
      indexHints: boolean;
      parallelization: boolean;
      vectorization: boolean;
    };
    
    materialization: {
      views: string[];           // Materialized views for common queries
      refreshStrategy: 'incremental' | 'full' | 'on-demand';
      scheduledRefresh: boolean;
    };
    
    pushdownOptimization: {
      predicatePushdown: boolean;
      projectionPushdown: boolean;
      aggregationPushdown: boolean;
    };
  };
  
  // Analytics processing
  processing: {
    streamProcessing: {
      enabled: boolean;
      framework: 'Kafka Streams' | 'Apache Flink' | 'Node.js Streams';
      windowingStrategy: 'tumbling' | 'sliding' | 'session';
      watermarking: boolean;
    };
    
    batchProcessing: {
      scheduler: 'cron' | 'event-driven' | 'manual';
      parallelism: number;
      chunkSize: number;
      errorHandling: 'retry' | 'skip' | 'fail-fast';
    };
    
    realTimeAnalytics: {
      enabled: boolean;
      latencyTarget: number;    // Target latency in milliseconds
      accuracyTolerance: number; // Acceptable accuracy trade-off
    };
  };
}

// Analytics-optimized data processing engine
class {DOMAIN}AnalyticsProcessor {
  private queryOptimizer: QueryOptimizer;
  private cacheManager: CacheManager;
  private aggregationEngine: AggregationEngine;
  private metricsCollector: MetricsCollector;
  
  constructor(config: {PLATFORM_TYPE}AnalyticsArchitecture) {
    this.queryOptimizer = new QueryOptimizer({
      enableParallelization: config.queryOptimization.queryPlan.parallelization,
      enableVectorization: config.queryOptimization.queryPlan.vectorization,
      enableIndexHints: config.queryOptimization.queryPlan.indexHints
    });
    
    this.cacheManager = new CacheManager({
      resultCache: config.dataWarehouse.caching.resultCache,
      aggregationCache: config.dataWarehouse.caching.aggregationCache
    });
    
    this.aggregationEngine = new AggregationEngine({
      precomputedAggregations: config.dataWarehouse.caching.aggregationCache.precomputed,
      realTimeUpdates: config.processing.realTimeAnalytics.enabled
    });
    
    this.metricsCollector = new MetricsCollector();
  }
  
  // Optimized analytics query execution
  async executeAnalyticsQuery(
    query: AnalyticsQuery,
    context: QueryContext
  ): Promise<AnalyticsResult> {
    const queryId = generateQueryId();
    const startTime = process.hrtime.bigint();
    
    try {
      // 1. Query validation and optimization
      const optimizedQuery = await this.queryOptimizer.optimize(query, context);
      
      // 2. Check cache first
      const cacheKey = this.generateCacheKey(optimizedQuery, context);
      const cachedResult = await this.cacheManager.get(cacheKey);
      
      if (cachedResult && this.isCacheValid(cachedResult, query)) {
        this.metricsCollector.incrementCacheHits('analytics_query');
        
        const executionTime = Number(process.hrtime.bigint() - startTime) / 1000000;
        return {
          ...cachedResult,
          cached: true,
          executionTime,
          queryId
        };
      }
      
      this.metricsCollector.incrementCacheMisses('analytics_query');
      
      // 3. Determine execution strategy
      const executionStrategy = this.determineExecutionStrategy(optimizedQuery);
      
      let result: AnalyticsResult;
      
      switch (executionStrategy) {
        case 'precomputed':
          result = await this.executePrecomputedQuery(optimizedQuery);
          break;
          
        case 'real-time':
          result = await this.executeRealTimeQuery(optimizedQuery);
          break;
          
        case 'batch':
          result = await this.executeBatchQuery(optimizedQuery);
          break;
          
        case 'hybrid':
          result = await this.executeHybridQuery(optimizedQuery);
          break;
          
        default:
          result = await this.executeStandardQuery(optimizedQuery);
      }
      
      // 4. Post-process results
      const processedResult = await this.postProcessResults(result, query);
      
      // 5. Cache result if appropriate
      if (this.shouldCacheResult(query, processedResult)) {
        const cacheTTL = this.calculateCacheTTL(query);
        await this.cacheManager.set(cacheKey, processedResult, cacheTTL);
      }
      
      const executionTime = Number(process.hrtime.bigint() - startTime) / 1000000;
      
      // 6. Collect performance metrics
      this.metricsCollector.recordQueryExecution({
        queryId,
        executionTime,
        strategy: executionStrategy,
        rowsProcessed: processedResult.metadata.rowsProcessed,
        cacheHit: false
      });
      
      return {
        ...processedResult,
        cached: false,
        executionTime,
        queryId,
        strategy: executionStrategy
      };
      
    } catch (error) {
      const executionTime = Number(process.hrtime.bigint() - startTime) / 1000000;
      
      this.metricsCollector.recordQueryError({
        queryId,
        executionTime,
        error: error.message
      });
      
      throw new AnalyticsQueryError(`Query execution failed: ${error.message}`, {
        queryId,
        executionTime,
        originalError: error
      });
    }
  }
  
  // Precomputed aggregation execution
  private async executePrecomputedQuery(
    query: OptimizedAnalyticsQuery
  ): Promise<AnalyticsResult> {
    // Check if we have precomputed aggregations for this query
    const precomputedKey = this.generatePrecomputedKey(query);
    const precomputedData = await this.aggregationEngine.getPrecomputed(precomputedKey);
    
    if (precomputedData) {
      // Apply any additional filters or transformations
      const filteredData = await this.applyPostAggregationFilters(precomputedData, query);
      
      return {
        data: filteredData,
        metadata: {
          source: 'precomputed',
          rowsProcessed: filteredData.length,
          aggregationLevel: precomputedData.aggregationLevel,
          lastUpdated: precomputedData.lastUpdated
        }
      };
    }
    
    // Fallback to real-time if precomputed not available
    return await this.executeRealTimeQuery(query);
  }
  
  // Real-time analytics execution
  private async executeRealTimeQuery(
    query: OptimizedAnalyticsQuery
  ): Promise<AnalyticsResult> {
    // Build optimized aggregation pipeline
    const pipeline = this.buildOptimizedPipeline(query);
    
    // Execute with performance optimizations
    const cursor = await this.database.collection(query.collection).aggregate(
      pipeline,
      {
        allowDiskUse: true,           // Allow disk use for large datasets
        maxTimeMS: query.timeout || 30000, // 30 second timeout
        hint: this.selectOptimalIndex(query), // Use optimal index
        batchSize: 1000,              // Optimize batch size
        readPreference: 'secondaryPreferred' // Use read replicas
      }
    );
    
    // Stream results for memory efficiency
    const results: any[] = [];
    let rowsProcessed = 0;
    
    for await (const document of cursor) {
      results.push(document);
      rowsProcessed++;
      
      // Prevent memory issues with large result sets
      if (results.length > 10000) {
        console.warn('Large result set detected, consider adding pagination');
        break;
      }
    }
    
    return {
      data: results,
      metadata: {
        source: 'real-time',
        rowsProcessed,
        pipelineStages: pipeline.length,
        indexUsed: this.selectOptimalIndex(query)
      }
    };
  }
  
  // Advanced pipeline optimization
  private buildOptimizedPipeline(query: OptimizedAnalyticsQuery): any[] {
    const pipeline: any[] = [];
    
    // 1. Early filtering (pushed as close to source as possible)
    if (query.filters && Object.keys(query.filters).length > 0) {
      pipeline.push({
        $match: this.optimizeFilters(query.filters)
      });
    }
    
    // 2. Projection optimization (select only needed fields)
    if (query.projection) {
      pipeline.push({
        $project: this.optimizeProjection(query.projection)
      });
    }
    
    // 3. Grouping and aggregation
    if (query.groupBy || query.aggregations) {
      const groupStage = this.buildGroupStage(query);
      pipeline.push(groupStage);
    }
    
    // 4. Sorting (with index utilization)
    if (query.sort) {
      pipeline.push({
        $sort: this.optimizeSort(query.sort)
      });
    }
    
    // 5. Pagination (for performance)
    if (query.pagination) {
      if (query.pagination.skip) {
        pipeline.push({ $skip: query.pagination.skip });
      }
      if (query.pagination.limit) {
        pipeline.push({ $limit: query.pagination.limit });
      }
    }
    
    // 6. Post-aggregation calculations
    if (query.calculations) {
      pipeline.push({
        $addFields: this.buildCalculations(query.calculations)
      });
    }
    
    return pipeline;
  }
}
```

### **2. Advanced Aggregation and Reporting**

Implement sophisticated aggregation patterns for analytics:

```typescript
// Advanced aggregation engine for {DOMAIN} analytics
class {DOMAIN}AggregationEngine {
  private precomputedStore: PrecomputedStore;
  private incrementalProcessor: IncrementalProcessor;
  private rollupManager: RollupManager;
  
  constructor() {
    this.precomputedStore = new PrecomputedStore({
      storage: 'redis', // Fast access for precomputed data
      compression: true,
      ttl: 3600 // 1 hour default TTL
    });
    
    this.incrementalProcessor = new IncrementalProcessor({
      batchSize: 1000,
      processingInterval: 60000, // 1 minute
      maxDelay: 300000 // 5 minutes max delay
    });
    
    this.rollupManager = new RollupManager({
      granularities: ['minute', 'hour', 'day', 'week', 'month'],
      retentionPeriods: {
        minute: '24h',
        hour: '30d',
        day: '1y',
        week: '5y',
        month: 'infinite'
      }
    });
  }
  
  // Multi-dimensional analytics with drill-down capability
  async executeMultiDimensionalAnalysis(
    request: MultiDimensionalRequest
  ): Promise<MultiDimensionalResult> {
    const { dimensions, metrics, filters, timeRange, drillDown } = request;
    
    // 1. Determine optimal aggregation level
    const aggregationLevel = this.determineOptimalAggregationLevel(timeRange, dimensions);
    
    // 2. Build multi-dimensional cube query
    const cubeQuery = this.buildCubeQuery(dimensions, metrics, filters, aggregationLevel);
    
    // 3. Execute with parallel processing for each dimension combination
    const dimensionCombinations = this.generateDimensionCombinations(dimensions);
    
    const cubeResults = await Promise.all(
      dimensionCombinations.map(async (combination) => {
        const dimensionQuery = {
          ...cubeQuery,
          dimensions: combination,
          groupBy: combination
        };
        
        return await this.executeDimensionQuery(dimensionQuery);
      })
    );
    
    // 4. Build analytical cube
    const analyticalCube = this.buildAnalyticalCube(cubeResults, dimensions, metrics);
    
    // 5. Apply drill-down if requested
    let drillDownData = null;
    if (drillDown) {
      drillDownData = await this.executeDrillDown(analyticalCube, drillDown);
    }
    
    // 6. Calculate derived metrics and KPIs
    const derivedMetrics = this.calculateDerivedMetrics(analyticalCube, metrics);
    const kpis = this.calculateKPIs(analyticalCube, request.kpiConfig);
    
    return {
      cube: analyticalCube,
      drillDown: drillDownData,
      derivedMetrics,
      kpis,
      metadata: {
        aggregationLevel,
        dimensionCount: dimensions.length,
        metricCount: metrics.length,
        totalDataPoints: cubeResults.reduce((sum, result) => sum + result.dataPoints, 0)
      }
    };
  }
  
  // Time-series analytics with trend analysis
  async executeTimeSeriesAnalysis(
    request: TimeSeriesAnalysisRequest
  ): Promise<TimeSeriesAnalysisResult> {
    const { metric, dimensions, timeRange, granularity, analysisTypes } = request;
    
    // 1. Retrieve time series data
    const timeSeriesData = await this.getTimeSeriesData(metric, dimensions, timeRange, granularity);
    
    // 2. Parallel analysis execution
    const analysisPromises = analysisTypes.map(async (analysisType) => {
      switch (analysisType) {
        case 'trend':
          return await this.analyzeTrend(timeSeriesData);
        case 'seasonality':
          return await this.detectSeasonality(timeSeriesData);
        case 'anomaly':
          return await this.detectAnomalies(timeSeriesData);
        case 'forecast':
          return await this.generateForecast(timeSeriesData);
        case 'decomposition':
          return await this.decomposeTimeSeries(timeSeriesData);
        case 'correlation':
          return await this.analyzeCorrelations(timeSeriesData, dimensions);
        default:
          throw new Error(`Unsupported analysis type: ${analysisType}`);
      }
    });
    
    const analysisResults = await Promise.all(analysisPromises);
    
    // 3. Combine results
    const combinedAnalysis = this.combineAnalysisResults(analysisResults, analysisTypes);
    
    // 4. Generate insights and recommendations
    const insights = this.generateTimeSeriesInsights(combinedAnalysis, timeSeriesData);
    const recommendations = this.generateRecommendations(insights, request.businessContext);
    
    return {
      timeSeriesData,
      analysis: combinedAnalysis,
      insights,
      recommendations,
      metadata: {
        dataPoints: timeSeriesData.length,
        analysisTypes,
        granularity,
        timeRange
      }
    };
  }
  
  // Real-time aggregation updates
  async updateAggregationsRealTime(
    dataChange: DataChangeEvent
  ): Promise<AggregationUpdateResult> {
    const affectedAggregations = await this.identifyAffectedAggregations(dataChange);
    
    const updatePromises = affectedAggregations.map(async (aggregation) => {
      try {
        if (aggregation.type === 'incremental') {
          return await this.updateIncrementalAggregation(aggregation, dataChange);
        } else if (aggregation.type === 'rollup') {
          return await this.updateRollupAggregation(aggregation, dataChange);
        } else {
          return await this.updatePrecomputedAggregation(aggregation, dataChange);
        }
      } catch (error) {
        console.error(`Failed to update aggregation ${aggregation.id}:`, error);
        return { aggregationId: aggregation.id, success: false, error: error.message };
      }
    });
    
    const updateResults = await Promise.allSettled(updatePromises);
    
    const successful = updateResults.filter(r => r.status === 'fulfilled' && r.value.success).length;
    const failed = updateResults.length - successful;
    
    return {
      totalAggregations: affectedAggregations.length,
      successful,
      failed,
      updateResults: updateResults.map(r => r.status === 'fulfilled' ? r.value : { success: false, error: r.reason })
    };
  }
  
  // Advanced statistical analysis
  async executeStatisticalAnalysis(
    dataset: Dataset,
    analysisConfig: StatisticalAnalysisConfig
  ): Promise<StatisticalAnalysisResult> {
    const { variables, tests, correlations, regressions } = analysisConfig;
    
    // 1. Descriptive statistics
    const descriptiveStats = await this.calculateDescriptiveStatistics(dataset, variables);
    
    // 2. Statistical tests
    const testResults = await Promise.all(
      tests.map(async (test) => {
        return await this.executeStatisticalTest(dataset, test);
      })
    );
    
    // 3. Correlation analysis
    const correlationResults = await Promise.all(
      correlations.map(async (correlation) => {
        return await this.calculateCorrelation(dataset, correlation);
      })
    );
    
    // 4. Regression analysis
    const regressionResults = await Promise.all(
      regressions.map(async (regression) => {
        return await this.executeRegression(dataset, regression);
      })
    );
    
    // 5. Generate statistical insights
    const insights = this.generateStatisticalInsights({
      descriptiveStats,
      testResults,
      correlationResults,
      regressionResults
    });
    
    return {
      descriptiveStatistics: descriptiveStats,
      statisticalTests: testResults,
      correlations: correlationResults,
      regressions: regressionResults,
      insights,
      metadata: {
        sampleSize: dataset.length,
        variables: variables.length,
        testsExecuted: tests.length,
        correlationsAnalyzed: correlations.length,
        regressionsExecuted: regressions.length
      }
    };
  }
}
```

### **3. Advanced Visualization and Dashboard Generation**

Create sophisticated visualization systems:

```typescript
// Advanced visualization engine for {DOMAIN} analytics
class {DOMAIN}VisualizationEngine {
  private chartEngine: ChartEngine;
  private dashboardBuilder: DashboardBuilder;
  private interactivityManager: InteractivityManager;
  
  constructor() {
    this.chartEngine = new ChartEngine({
      libraries: ['D3.js', 'Chart.js', 'Plotly.js', 'Observable Plot'],
      webgl: true,           // Enable WebGL for performance
      workers: true,         // Use web workers for heavy calculations
      streaming: true        // Support streaming data
    });
    
    this.dashboardBuilder = new DashboardBuilder({
      responsive: true,
      realTime: true,
      export: ['PDF', 'PNG', 'SVG', 'Excel'],
      sharing: ['URL', 'embed', 'email']
    });
    
    this.interactivityManager = new InteractivityManager({
      crossFilter: true,     // Cross-filtering between charts
      brushAndLink: true,    // Brush and link interactions
      drillDown: true,       // Drill-down capability
      zoom: true,           // Zoom and pan
      tooltips: true        // Interactive tooltips
    });
  }
  
  // Intelligent chart generation
  async generateIntelligentChart(
    data: AnalyticsData,
    context: VisualizationContext
  ): Promise<IntelligentChartResult> {
    // 1. Analyze data characteristics
    const dataAnalysis = await this.analyzeDataCharacteristics(data);
    
    // 2. Determine optimal chart type
    const chartRecommendation = this.recommendChartType(dataAnalysis, context);
    
    // 3. Generate chart configuration
    const chartConfig = await this.generateChartConfig(
      data,
      chartRecommendation,
      context.preferences
    );
    
    // 4. Apply advanced styling and theming
    const styledConfig = this.applyIntelligentStyling(chartConfig, context.theme);
    
    // 5. Add interactivity features
    const interactiveConfig = await this.addInteractivity(styledConfig, context.interactions);
    
    // 6. Optimize for performance
    const optimizedConfig = this.optimizeChartPerformance(interactiveConfig, dataAnalysis);
    
    // 7. Generate accessibility features
    const accessibleConfig = this.addAccessibilityFeatures(optimizedConfig, context.accessibility);
    
    return {
      chartType: chartRecommendation.type,
      config: accessibleConfig,
      recommendation: chartRecommendation,
      performance: {
        renderTime: await this.estimateRenderTime(accessibleConfig),
        memoryUsage: await this.estimateMemoryUsage(accessibleConfig),
        interactionLatency: await this.estimateInteractionLatency(accessibleConfig)
      },
      accessibility: {
        screenReaderSupport: true,
        keyboardNavigation: true,
        colorBlindFriendly: true,
        highContrast: context.accessibility?.highContrast || false
      }
    };
  }
  
  // Dynamic dashboard generation
  async generateDynamicDashboard(
    dashboardSpec: DashboardSpecification,
    userContext: UserContext
  ): Promise<DynamicDashboard> {
    // 1. Analyze dashboard requirements
    const requirements = await this.analyzeDashboardRequirements(dashboardSpec);
    
    // 2. Generate optimal layout
    const layout = await this.generateOptimalLayout(requirements, userContext.device);
    
    // 3. Create dashboard widgets in parallel
    const widgetPromises = dashboardSpec.widgets.map(async (widgetSpec) => {
      return await this.createDashboardWidget(widgetSpec, userContext);
    });
    
    const widgets = await Promise.all(widgetPromises);
    
    // 4. Set up cross-widget interactions
    const interactions = await this.setupCrossWidgetInteractions(widgets, dashboardSpec.interactions);
    
    // 5. Configure real-time updates
    const realTimeConfig = await this.configureRealTimeUpdates(widgets, dashboardSpec.realTime);
    
    // 6. Apply responsive design
    const responsiveLayout = this.applyResponsiveDesign(layout, widgets, userContext.device);
    
    // 7. Add performance monitoring
    const performanceMonitor = this.addPerformanceMonitoring(widgets, interactions);
    
    return {
      id: generateDashboardId(),
      layout: responsiveLayout,
      widgets,
      interactions,
      realTime: realTimeConfig,
      performance: performanceMonitor,
      metadata: {
        widgetCount: widgets.length,
        interactionCount: interactions.length,
        realTimeWidgets: widgets.filter(w => w.realTime).length,
        estimatedLoadTime: await this.estimateDashboardLoadTime(widgets)
      }
    };
  }
  
  // Chart type recommendation engine
  private recommendChartType(
    dataAnalysis: DataAnalysis,
    context: VisualizationContext
  ): ChartRecommendation {
    const { dataTypes, cardinality, relationships, temporal } = dataAnalysis;
    const { purpose, audience, constraints } = context;
    
    // Rule-based chart type selection
    const rules = [
      // Time series data
      {
        condition: () => temporal.hasTimeDimension && dataTypes.numerical.length > 0,
        recommendation: {
          type: 'line',
          confidence: 0.9,
          reasoning: 'Time series data with numerical values'
        }
      },
      
      // Categorical comparisons
      {
        condition: () => dataTypes.categorical.length === 1 && dataTypes.numerical.length === 1,
        recommendation: {
          type: cardinality.categorical < 10 ? 'bar' : 'horizontal-bar',
          confidence: 0.8,
          reasoning: 'Categorical data with numerical comparison'
        }
      },
      
      // Correlation analysis
      {
        condition: () => dataTypes.numerical.length === 2 && relationships.correlation,
        recommendation: {
          type: 'scatter',
          confidence: 0.85,
          reasoning: 'Two numerical variables with potential correlation'
        }
      },
      
      // Part-to-whole relationships
      {
        condition: () => dataTypes.categorical.length === 1 && cardinality.categorical < 8 && purpose === 'composition',
        recommendation: {
          type: 'pie',
          confidence: 0.7,
          reasoning: 'Categorical data showing composition'
        }
      },
      
      // Distribution analysis
      {
        condition: () => dataTypes.numerical.length === 1 && purpose === 'distribution',
        recommendation: {
          type: 'histogram',
          confidence: 0.8,
          reasoning: 'Single numerical variable for distribution analysis'
        }
      },
      
      // Hierarchical data
      {
        condition: () => relationships.hierarchical && dataTypes.numerical.length > 0,
        recommendation: {
          type: 'treemap',
          confidence: 0.75,
          reasoning: 'Hierarchical data with numerical values'
        }
      },
      
      // Geographic data
      {
        condition: () => dataTypes.geographic.length > 0,
        recommendation: {
          type: 'map',
          confidence: 0.9,
          reasoning: 'Geographic data detected'
        }
      },
      
      // High-dimensional data
      {
        condition: () => dataTypes.numerical.length > 3,
        recommendation: {
          type: 'parallel-coordinates',
          confidence: 0.6,
          reasoning: 'Multi-dimensional numerical data'
        }
      }
    ];
    
    // Find the best matching rule
    for (const rule of rules) {
      if (rule.condition()) {
        return {
          ...rule.recommendation,
          alternatives: this.generateAlternatives(dataAnalysis, context),
          rationale: this.generateRationale(rule.recommendation, dataAnalysis, context)
        };
      }
    }
    
    // Default fallback
    return {
      type: 'table',
      confidence: 0.5,
      reasoning: 'No specific chart type recommended, defaulting to table',
      alternatives: ['bar', 'line', 'scatter'],
      rationale: 'Consider the purpose of your visualization and data characteristics'
    };
  }
}
```

### **4. Machine Learning Integration for Analytics**

Integrate ML capabilities for advanced analytics:

```typescript
// Machine learning analytics integration for {DOMAIN}
class {DOMAIN}MLAnalytics {
  private modelRegistry: ModelRegistry;
  private featureEngine: FeatureEngine;
  private predictionService: PredictionService;
  
  constructor() {
    this.modelRegistry = new ModelRegistry({
      storage: 'mlflow',
      versioning: true,
      deployment: 'containerized'
    });
    
    this.featureEngine = new FeatureEngine({
      store: 'feast',
      realTime: true,
      batch: true
    });
    
    this.predictionService = new PredictionService({
      scaling: 'auto',
      caching: true,
      monitoring: true
    });
  }
  
  // Automated insights generation
  async generateAutomatedInsights(
    dataset: Dataset,
    analysisConfig: InsightAnalysisConfig
  ): Promise<AutomatedInsights> {
    // 1. Statistical analysis
    const statisticalInsights = await this.generateStatisticalInsights(dataset);
    
    // 2. Pattern recognition
    const patterns = await this.identifyPatterns(dataset, analysisConfig.patternTypes);
    
    // 3. Anomaly detection
    const anomalies = await this.detectDataAnomalies(dataset);
    
    // 4. Trend analysis
    const trends = await this.analyzeTrends(dataset, analysisConfig.trendConfig);
    
    // 5. Correlation discovery
    const correlations = await this.discoverCorrelations(dataset);
    
    // 6. Predictive insights
    const predictions = await this.generatePredictiveInsights(dataset, analysisConfig.predictionHorizon);
    
    // 7. Business impact analysis
    const businessImpact = await this.analyzeBusinessImpact(
      { statisticalInsights, patterns, anomalies, trends, correlations, predictions },
      analysisConfig.businessContext
    );
    
    // 8. Actionable recommendations
    const recommendations = await this.generateActionableRecommendations(businessImpact);
    
    return {
      statistical: statisticalInsights,
      patterns,
      anomalies,
      trends,
      correlations,
      predictions,
      businessImpact,
      recommendations,
      metadata: {
        datasetSize: dataset.length,
        analysisDate: new Date(),
        confidence: this.calculateOverallConfidence({
          statisticalInsights,
          patterns,
          predictions
        })
      }
    };
  }
}
```

## Analytics Development Guidelines

### **Query Optimization Standards**

Always optimize analytics queries for performance:

```typescript
// Standard analytics query optimization for {DOMAIN}
class {DOMAIN}QueryOptimizer {
  optimizeQuery(query: AnalyticsQuery): OptimizedQuery {
    return {
      // 1. Push filters early
      filters: this.optimizeFilters(query.filters),
      
      // 2. Use appropriate indexes
      indexHints: this.selectOptimalIndexes(query),
      
      // 3. Minimize data transfer
      projection: this.optimizeProjection(query.fields),
      
      // 4. Enable parallel processing
      parallelization: true,
      
      // 5. Use query cache when appropriate
      caching: this.shouldCache(query)
    };
  }
}
```

### **Aggregation Performance Patterns**

```typescript
// High-performance aggregation patterns
const aggregationPatterns = {
  // Precompute common aggregations
  precomputed: {
    daily: ['sum', 'avg', 'count', 'min', 'max'],
    weekly: ['sum', 'avg', 'count'],
    monthly: ['sum', 'avg', 'count']
  },
  
  // Use incremental updates
  incremental: {
    enabled: true,
    batchSize: 1000,
    interval: '5m'
  },
  
  // Optimize for real-time
  realTime: {
    windowSize: '1h',
    updateFrequency: '1m',
    accuracyThreshold: 0.95
  }
};
```

## Performance Targets

When Analytics Mode is active, aim for these performance targets:

- **Query Response Time**: < 5 seconds for interactive queries, < 30 seconds for complex analytics
- **Dashboard Load Time**: < 3 seconds for initial load, < 1 second for subsequent interactions
- **Real-time Updates**: < 5 seconds latency for streaming data
- **Memory Efficiency**: < 1GB RAM per 1M records processed
- **Throughput**: > 1000 queries per hour per CPU core
- **Cache Hit Rate**: > 80% for repeated queries

---

**Analytics Mode ensures that all {DOMAIN} platform analytics features provide fast, accurate, and insightful data analysis capabilities for {USER_TYPES}, with automated optimization and intelligent recommendations.**
