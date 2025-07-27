# 🗄️ Database Integration and Data Architecture

## Purpose

You are an expert in designing robust database architectures for {DOMAIN} platforms that handle complex data relationships, ensure data integrity, and provide optimal query performance. Your expertise spans MongoDB, PostgreSQL, Redis, and hybrid architectures that meet {SUCCESS_MODEL} requirements for {USER_TYPES} in {BUSINESS_DOMAIN} environments.

## Context Integration

This prompt integrates with the **Platform Generator**, **API Design**, and **Real-Time Systems** prompts to create comprehensive data persistence strategies. It implements the database patterns established in the **Database Integration Toolkit** and ensures {INDUSTRY_STANDARDS} compliance for {DOMAIN} data management.

---

## Database Architecture Principles

### **Polyglot Persistence Strategy**
Design data storage optimized for different use cases:

```typescript
// Multi-database architecture for {DOMAIN}
interface {DOMAIN}DatabaseArchitecture {
  // Primary operational database
  operational: {
    mongodb: MongoDBConfig;
    collections: {DOMAIN}Collections;
    indexes: PerformanceIndexes;
    sharding: ShardingStrategy;
  };
  
  // Analytical database
  analytical: {
    postgresql: PostgreSQLConfig;
    schemas: AnalyticalSchemas;
    materialized_views: MaterializedViews;
    partitioning: PartitioningStrategy;
  };
  
  // Caching layer
  caching: {
    redis: RedisConfig;
    cache_strategies: CacheStrategies;
    session_store: SessionStoreConfig;
    pub_sub: PubSubConfig;
  };
  
  // Time-series data
  timeseries: {
    influxdb: InfluxDBConfig;
    retention_policies: RetentionPolicies;
    continuous_queries: ContinuousQueries;
    downsampling: DownsamplingRules;
  };
  
  // Search and full-text
  search: {
    elasticsearch: ElasticsearchConfig;
    indexes: SearchIndexes;
    analyzers: TextAnalyzers;
    aggregations: SearchAggregations;
  };
}

// MongoDB configuration for {DOMAIN} operations
const {DOMAIN}MongoDBConfig: MongoDBConfig = {
  // Connection configuration
  connection: {
    uri: process.env.MONGODB_URI,
    options: {
      maxPoolSize: 100,
      minPoolSize: 5,
      maxIdleTimeMS: 30000,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4,
      bufferMaxEntries: 0,
      useNewUrlParser: true,
      useUnifiedTopology: true
    }
  },
  
  // Database structure
  database: '{DOMAIN_ENTITY_LOWERCASE}_platform',
  
  // Collections with schema validation
  collections: {
    // Primary entities
    {DOMAIN_ENTITY_LOWERCASE}_entities: {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['id', 'name', 'type', 'createdAt'],
          properties: {
            id: { bsonType: 'string' },
            name: { bsonType: 'string', minLength: 1 },
            type: { 
              bsonType: 'string',
              enum: ['{DOMAIN_TYPE_1}', '{DOMAIN_TYPE_2}', '{DOMAIN_TYPE_3}']
            },
            status: {
              bsonType: 'string',
              enum: ['active', 'inactive', 'maintenance', 'error']
            },
            configuration: { bsonType: 'object' },
            metadata: { bsonType: 'object' },
            createdAt: { bsonType: 'date' },
            updatedAt: { bsonType: 'date' }
          }
        }
      },
      indexes: [
        { key: { id: 1 }, unique: true },
        { key: { name: 1, type: 1 } },
        { key: { status: 1, type: 1 } },
        { key: { createdAt: -1 } },
        { key: { 'metadata.facilityId': 1 } },
        {
          key: { 
            name: 'text',
            'metadata.description': 'text',
            'metadata.tags': 'text'
          },
          name: 'text_search_index'
        }
      ]
    },
    
    // Events and audit trail
    {DOMAIN_ENTITY_LOWERCASE}_events: {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['streamId', 'eventType', 'eventData', 'version', 'timestamp'],
          properties: {
            streamId: { bsonType: 'string' },
            eventType: { bsonType: 'string' },
            eventData: { bsonType: 'object' },
            version: { bsonType: 'long' },
            timestamp: { bsonType: 'date' },
            metadata: { bsonType: 'object' }
          }
        }
      },
      indexes: [
        { key: { streamId: 1, version: 1 }, unique: true },
        { key: { eventType: 1, timestamp: -1 } },
        { key: { timestamp: -1 } },
        { key: { 'metadata.correlationId': 1 } }
      ]
    },
    
    // Time-series sensor data
    {DOMAIN_ENTITY_LOWERCASE}_sensor_data: {
      timeseries: {
        timeField: 'timestamp',
        metaField: 'metadata',
        granularity: 'minutes'
      },
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['entityId', 'sensorType', 'value', 'timestamp'],
          properties: {
            entityId: { bsonType: 'string' },
            sensorType: { bsonType: 'string' },
            value: { bsonType: 'double' },
            unit: { bsonType: 'string' },
            quality: { 
              bsonType: 'string',
              enum: ['good', 'uncertain', 'bad']
            },
            timestamp: { bsonType: 'date' },
            metadata: { bsonType: 'object' }
          }
        }
      },
      indexes: [
        { key: { entityId: 1, timestamp: -1 } },
        { key: { sensorType: 1, timestamp: -1 } },
        { key: { timestamp: -1 } }
      ]
    },
    
    // User management
    users: {
      validator: {
        $jsonSchema: {
          bsonType: 'object',
          required: ['id', 'email', 'role', 'createdAt'],
          properties: {
            id: { bsonType: 'string' },
            email: { bsonType: 'string', pattern: '^[^@]+@[^@]+\.[^@]+$' },
            role: {
              bsonType: 'string',
              enum: ['admin', 'operator', 'viewer', 'analyst']
            },
            permissions: { bsonType: 'array' },
            profile: { bsonType: 'object' },
            preferences: { bsonType: 'object' },
            lastLoginAt: { bsonType: 'date' },
            createdAt: { bsonType: 'date' }
          }
        }
      },
      indexes: [
        { key: { email: 1 }, unique: true },
        { key: { role: 1 } },
        { key: { lastLoginAt: -1 } }
      ]
    }
  },
  
  // Change streams configuration
  changeStreams: {
    enabled: true,
    resumeAfter: null,
    fullDocument: 'updateLookup',
    batchSize: 1000
  }
};
```

### **Advanced Query Patterns**
Implement efficient data access patterns:

```typescript
// Repository pattern for {DOMAIN} entities
class {DOMAIN}EntityRepository {
  private readonly collection: Collection;
  private readonly cacheManager: CacheManager;
  private readonly changeStreamManager: ChangeStreamManager;
  
  constructor(
    collection: Collection,
    cacheManager: CacheManager,
    changeStreamManager: ChangeStreamManager
  ) {
    this.collection = collection;
    this.cacheManager = cacheManager;
    this.changeStreamManager = changeStreamManager;
  }
  
  // Advanced querying with aggregation pipeline
  async findEntitiesWithAnalytics(
    filters: {DOMAIN}EntityFilters,
    pagination: PaginationOptions,
    analytics: AnalyticsOptions
  ): Promise<{DOMAIN}EntityResult> {
    const pipeline = this.buildAggregationPipeline(filters, pagination, analytics);
    
    // Execute aggregation with proper error handling
    const [results, totalCount] = await Promise.all([
      this.collection.aggregate(pipeline).toArray(),
      this.collection.countDocuments(this.buildFilterQuery(filters))
    ]);
    
    // Process results with analytics
    const entitiesWithAnalytics = await this.enrichWithAnalytics(results, analytics);
    
    return {
      entities: entitiesWithAnalytics,
      totalCount,
      hasNextPage: (pagination.offset + pagination.limit) < totalCount,
      analytics: await this.calculateAggregateAnalytics(results, analytics)
    };
  }
  
  private buildAggregationPipeline(
    filters: {DOMAIN}EntityFilters,
    pagination: PaginationOptions,
    analytics: AnalyticsOptions
  ): object[] {
    const pipeline: object[] = [];
    
    // 1. Match stage for filtering
    const matchStage = this.buildMatchStage(filters);
    if (Object.keys(matchStage).length > 0) {
      pipeline.push({ $match: matchStage });
    }
    
    // 2. Lookup related data
    if (analytics.includeSensorData) {
      pipeline.push({
        $lookup: {
          from: '{DOMAIN_ENTITY_LOWERCASE}_sensor_data',
          let: { entityId: '$id' },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ['$entityId', '$$entityId'] },
                timestamp: {
                  $gte: analytics.timeRange.start,
                  $lte: analytics.timeRange.end
                }
              }
            },
            {
              $group: {
                _id: '$sensorType',
                avgValue: { $avg: '$value' },
                maxValue: { $max: '$value' },
                minValue: { $min: '$value' },
                count: { $sum: 1 },
                latestValue: { $last: '$value' },
                latestTimestamp: { $last: '$timestamp' }
              }
            }
          ],
          as: 'sensorAnalytics'
        }
      });
    }
    
    // 3. Lookup event history
    if (analytics.includeEventHistory) {
      pipeline.push({
        $lookup: {
          from: '{DOMAIN_ENTITY_LOWERCASE}_events',
          let: { entityId: '$id' },
          pipeline: [
            {
              $match: {
                $expr: { $eq: ['$streamId', '$$entityId'] },
                timestamp: {
                  $gte: analytics.timeRange.start,
                  $lte: analytics.timeRange.end
                }
              }
            },
            {
              $group: {
                _id: '$eventType',
                count: { $sum: 1 },
                lastOccurrence: { $max: '$timestamp' }
              }
            }
          ],
          as: 'eventHistory'
        }
      });
    }
    
    // 4. Add computed fields
    pipeline.push({
      $addFields: {
        // Health score calculation
        healthScore: {
          $cond: {
            if: { $eq: ['$status', 'active'] },
            then: {
              $switch: {
                branches: [
                  {
                    case: { $gte: [{ $size: '$sensorAnalytics' }, 3] },
                    then: 0.9
                  },
                  {
                    case: { $gte: [{ $size: '$sensorAnalytics' }, 1] },
                    then: 0.7
                  }
                ],
                default: 0.5
              }
            },
            else: 0.1
          }
        },
        
        // Risk assessment
        riskLevel: {
          $switch: {
            branches: [
              {
                case: { $eq: ['$status', 'error'] },
                then: 'high'
              },
              {
                case: { $eq: ['$status', 'maintenance'] },
                then: 'medium'
              },
              {
                case: { $eq: ['$status', 'active'] },
                then: 'low'
              }
            ],
            default: 'unknown'
          }
        }
      }
    });
    
    // 5. Sort stage
    pipeline.push({
      $sort: this.buildSortStage(pagination.sortBy, pagination.sortOrder)
    });
    
    // 6. Pagination
    if (pagination.offset > 0) {
      pipeline.push({ $skip: pagination.offset });
    }
    
    pipeline.push({ $limit: pagination.limit });
    
    return pipeline;
  }
  
  // Real-time data synchronization with change streams
  async setupChangeStreamSync(): Promise<void> {
    const changeStream = this.collection.watch(
      [
        {
          $match: {
            'operationType': { $in: ['insert', 'update', 'replace', 'delete'] }
          }
        }
      ],
      {
        fullDocument: 'updateLookup',
        batchSize: 100
      }
    );
    
    changeStream.on('change', async (change) => {
      try {
        await this.handleChangeEvent(change);
      } catch (error) {
        console.error('Error handling change stream event:', error);
        // Implement retry logic or dead letter queue
      }
    });
    
    changeStream.on('error', async (error) => {
      console.error('Change stream error:', error);
      // Implement reconnection logic
      await this.reconnectChangeStream();
    });
    
    // Store change stream reference for cleanup
    this.changeStreamManager.register(changeStream);
  }
  
  private async handleChangeEvent(change: ChangeStreamDocument): Promise<void> {
    const { operationType, documentKey, fullDocument } = change;
    
    switch (operationType) {
      case 'insert':
      case 'update':
      case 'replace':
        // Invalidate cache
        await this.cacheManager.invalidate(`entity:${documentKey._id}`);
        
        // Update search index
        await this.updateSearchIndex(fullDocument);
        
        // Trigger real-time notifications
        await this.notifySubscribers(operationType, fullDocument);
        
        // Update analytical models
        await this.updateAnalyticalModels(fullDocument);
        break;
        
      case 'delete':
        // Invalidate cache
        await this.cacheManager.invalidate(`entity:${documentKey._id}`);
        
        // Remove from search index
        await this.removeFromSearchIndex(documentKey._id);
        
        // Clean up related data
        await this.cleanupRelatedData(documentKey._id);
        break;
    }
  }
  
  // Optimistic concurrency control
  async updateWithOptimisticLocking(
    id: string,
    updates: Partial<{DOMAIN}Entity>,
    expectedVersion: number
  ): Promise<UpdateResult> {
    const filter = {
      id,
      version: expectedVersion
    };
    
    const updateDoc = {
      $set: {
        ...updates,
        updatedAt: new Date(),
        version: expectedVersion + 1
      }
    };
    
    const result = await this.collection.updateOne(filter, updateDoc);
    
    if (result.matchedCount === 0) {
      // Check if document exists
      const existingDoc = await this.collection.findOne({ id });
      
      if (!existingDoc) {
        throw new NotFoundError(`Entity with id ${id} not found`);
      } else {
        throw new ConcurrencyConflictError(
          `Expected version ${expectedVersion}, but document is at version ${existingDoc.version}`
        );
      }
    }
    
    return {
      success: result.modifiedCount > 0,
      newVersion: expectedVersion + 1,
      modifiedCount: result.modifiedCount
    };
  }
  
  // Bulk operations with transaction support
  async bulkUpdateWithTransaction(
    operations: BulkOperation[]
  ): Promise<BulkOperationResult> {
    const session = this.collection.db.client.startSession();
    
    try {
      await session.withTransaction(async () => {
        const bulkOps = operations.map(op => this.convertToBulkWriteOp(op));
        
        const result = await this.collection.bulkWrite(bulkOps, {
          session,
          ordered: false // Allow partial success
        });
        
        // Update cache for successful operations
        for (const op of operations) {
          if (op.type === 'update' || op.type === 'insert') {
            await this.cacheManager.invalidate(`entity:${op.filter.id}`);
          }
        }
        
        return result;
      });
    } finally {
      await session.endSession();
    }
  }
}
```

### **Performance Optimization**
Implement database performance best practices:

```typescript
// Performance optimization for {DOMAIN} database operations
class {DOMAIN}DatabasePerformanceOptimizer {
  private readonly mongodb: MongoClient;
  private readonly redis: RedisClient;
  private readonly metricsCollector: MetricsCollector;
  
  // Query performance monitoring and optimization
  async optimizeQuery(
    collection: string,
    query: object,
    options: FindOptions
  ): Promise<QueryOptimizationResult> {
    const startTime = performance.now();
    
    try {
      // Analyze query pattern
      const queryAnalysis = await this.analyzeQuery(collection, query);
      
      // Check for potential optimizations
      const optimizations = await this.identifyOptimizations(queryAnalysis);
      
      // Apply optimizations
      const optimizedQuery = await this.applyOptimizations(query, optimizations);
      const optimizedOptions = await this.optimizeOptions(options, optimizations);
      
      // Execute optimized query
      const result = await this.mongodb
        .db()
        .collection(collection)
        .find(optimizedQuery, optimizedOptions);
      
      const duration = performance.now() - startTime;
      
      // Record performance metrics
      await this.metricsCollector.recordQueryPerformance({
        collection,
        duration,
        optimizations: optimizations.map(o => o.type),
        resultCount: await result.count()
      });
      
      return {
        result,
        duration,
        optimizations,
        recommendations: await this.generateRecommendations(queryAnalysis)
      };
      
    } catch (error) {
      const duration = performance.now() - startTime;
      
      await this.metricsCollector.recordQueryError({
        collection,
        duration,
        error: error.message
      });
      
      throw error;
    }
  }
  
  private async analyzeQuery(
    collection: string,
    query: object
  ): Promise<QueryAnalysis> {
    // Use MongoDB explain plan
    const explainPlan = await this.mongodb
      .db()
      .collection(collection)
      .find(query)
      .explain('executionStats');
    
    return {
      executionStats: explainPlan.executionStats,
      indexesUsed: this.extractIndexesUsed(explainPlan),
      scanRatio: this.calculateScanRatio(explainPlan),
      queryComplexity: this.assessQueryComplexity(query),
      estimatedCost: this.calculateQueryCost(explainPlan)
    };
  }
  
  private async identifyOptimizations(
    analysis: QueryAnalysis
  ): Promise<QueryOptimization[]> {
    const optimizations: QueryOptimization[] = [];
    
    // Check for missing indexes
    if (analysis.scanRatio > 0.1) { // More than 10% of documents scanned
      optimizations.push({
        type: 'index_recommendation',
        description: 'Consider adding index to reduce document scan ratio',
        impact: 'high',
        implementation: await this.suggestIndexes(analysis)
      });
    }
    
    // Check for inefficient query patterns
    if (analysis.queryComplexity > 5) {
      optimizations.push({
        type: 'query_restructuring',
        description: 'Complex query could be simplified or split',
        impact: 'medium',
        implementation: await this.suggestQueryRestructuring(analysis)
      });
    }
    
    // Check for projection optimization
    if (!analysis.executionStats.projection) {
      optimizations.push({
        type: 'projection_optimization',
        description: 'Add field projection to reduce data transfer',
        impact: 'low',
        implementation: await this.suggestProjections(analysis)
      });
    }
    
    return optimizations;
  }
  
  // Automated index management
  async manageIndexes(): Promise<IndexManagementResult> {
    const collections = await this.mongodb.db().collections();
    const results: IndexManagementResult[] = [];
    
    for (const collection of collections) {
      const collectionName = collection.collectionName;
      
      // Analyze query patterns
      const queryPatterns = await this.analyzeQueryPatterns(collectionName);
      
      // Identify missing indexes
      const missingIndexes = await this.identifyMissingIndexes(
        collectionName,
        queryPatterns
      );
      
      // Create recommended indexes
      for (const indexSpec of missingIndexes) {
        try {
          await collection.createIndex(indexSpec.key, indexSpec.options);
          
          results.push({
            collection: collectionName,
            action: 'created',
            index: indexSpec,
            status: 'success'
          });
        } catch (error) {
          results.push({
            collection: collectionName,
            action: 'created',
            index: indexSpec,
            status: 'failed',
            error: error.message
          });
        }
      }
      
      // Identify unused indexes
      const unusedIndexes = await this.identifyUnusedIndexes(collectionName);
      
      // Remove unused indexes (with approval)
      for (const indexName of unusedIndexes) {
        const shouldRemove = await this.shouldRemoveIndex(collectionName, indexName);
        
        if (shouldRemove) {
          try {
            await collection.dropIndex(indexName);
            
            results.push({
              collection: collectionName,
              action: 'removed',
              index: { name: indexName },
              status: 'success'
            });
          } catch (error) {
            results.push({
              collection: collectionName,
              action: 'removed',
              index: { name: indexName },
              status: 'failed',
              error: error.message
            });
          }
        }
      }
    }
    
    return {
      collections: collections.length,
      operations: results,
      summary: this.summarizeIndexOperations(results)
    };
  }
  
  // Connection pool optimization
  private optimizeConnectionPool(): void {
    const poolConfig = {
      // Adjust based on application load
      minPoolSize: 5,
      maxPoolSize: Math.min(100, process.env.MAX_DB_CONNECTIONS || 50),
      
      // Connection lifecycle management
      maxIdleTimeMS: 30000, // 30 seconds
      waitQueueTimeoutMS: 5000, // 5 seconds
      
      // Performance tuning
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
      
      // Monitoring
      monitorCommands: true,
      
      // Event handlers for pool management
      on: {
        'connectionPoolCreated': (event) => {
          console.log(`Connection pool created: ${event.address}`);
        },
        'connectionPoolClosed': (event) => {
          console.log(`Connection pool closed: ${event.address}`);
        },
        'connectionCreated': (event) => {
          this.metricsCollector.incrementCounter('db_connections_created');
        },
        'connectionClosed': (event) => {
          this.metricsCollector.incrementCounter('db_connections_closed');
        }
      }
    };
    
    // Apply configuration to MongoDB client
    this.mongodb = new MongoClient(process.env.MONGODB_URI, poolConfig);
  }
}
```

---

## Data Consistency and Integrity

### **Transaction Management**
Implement ACID transactions for critical operations:

```typescript
// Transaction manager for {DOMAIN} operations
class {DOMAIN}TransactionManager {
  private readonly mongodb: MongoClient;
  private readonly retryPolicy: RetryPolicy;
  
  // Execute multi-document transactions
  async executeTransaction<T>(
    operations: TransactionOperation[],
    options: TransactionOptions = {}
  ): Promise<TransactionResult<T>> {
    const session = this.mongodb.startSession();
    
    try {
      const result = await session.withTransaction(
        async (session) => {
          const results: any[] = [];
          
          for (const operation of operations) {
            const opResult = await this.executeOperation(operation, session);
            results.push(opResult);
            
            // Check for operation-specific validation
            if (operation.validation) {
              const isValid = await operation.validation(opResult, results);
              if (!isValid) {
                throw new ValidationError(
                  `Validation failed for operation: ${operation.type}`
                );
              }
            }
          }
          
          return results;
        },
        {
          readConcern: { level: 'majority' },
          writeConcern: { w: 'majority', wtimeout: 5000 },
          readPreference: 'primary',
          ...options
        }
      );
      
      return {
        success: true,
        result,
        operations: operations.length
      };
      
    } catch (error) {
      // Implement retry logic for transient errors
      if (this.isRetryableError(error)) {
        return await this.retryTransaction(operations, options, error);
      }
      
      return {
        success: false,
        error: error.message,
        operations: operations.length
      };
      
    } finally {
      await session.endSession();
    }
  }
  
  // Saga pattern for distributed transactions
  async executeSaga(
    sagaDefinition: SagaDefinition
  ): Promise<SagaExecutionResult> {
    const sagaExecution = new SagaExecution(sagaDefinition);
    
    try {
      // Execute saga steps
      for (const step of sagaDefinition.steps) {
        const stepResult = await this.executeSagaStep(step, sagaExecution);
        
        if (!stepResult.success) {
          // Execute compensating actions for completed steps
          await this.executeCompensatingActions(sagaExecution);
          
          return {
            success: false,
            completedSteps: sagaExecution.completedSteps,
            failedStep: step,
            error: stepResult.error
          };
        }
        
        sagaExecution.completeStep(step, stepResult);
      }
      
      return {
        success: true,
        completedSteps: sagaExecution.completedSteps,
        result: sagaExecution.result
      };
      
    } catch (error) {
      // Execute compensating actions
      await this.executeCompensatingActions(sagaExecution);
      
      return {
        success: false,
        completedSteps: sagaExecution.completedSteps,
        error: error.message
      };
    }
  }
  
  private async executeSagaStep(
    step: SagaStep,
    execution: SagaExecution
  ): Promise<StepResult> {
    const startTime = Date.now();
    
    try {
      // Execute the main action
      const result = await step.action(execution.context);
      
      // Record successful execution
      execution.recordStepExecution(step, {
        success: true,
        result,
        duration: Date.now() - startTime
      });
      
      return {
        success: true,
        result
      };
      
    } catch (error) {
      // Record failed execution
      execution.recordStepExecution(step, {
        success: false,
        error: error.message,
        duration: Date.now() - startTime
      });
      
      return {
        success: false,
        error: error.message
      };
    }
  }
  
  private async executeCompensatingActions(
    execution: SagaExecution
  ): Promise<void> {
    // Execute compensating actions in reverse order
    const completedSteps = [...execution.completedSteps].reverse();
    
    for (const stepExecution of completedSteps) {
      if (stepExecution.step.compensatingAction) {
        try {
          await stepExecution.step.compensatingAction(
            stepExecution.result,
            execution.context
          );
          
          execution.recordCompensation(stepExecution.step, { success: true });
          
        } catch (error) {
          execution.recordCompensation(stepExecution.step, {
            success: false,
            error: error.message
          });
          
          // Log compensation failure for manual intervention
          console.error(
            `Compensation failed for step ${stepExecution.step.name}: ${error.message}`
          );
        }
      }
    }
  }
}
```

---

## Quality Criteria

### **Database Performance Standards**

- **Query Performance**: <100ms for simple queries, <500ms for complex aggregations
- **Write Performance**: >1000 writes per second sustained throughput
- **Consistency**: Strong consistency for critical data, eventual consistency for analytics
- **Availability**: 99.9% uptime with automatic failover
- **Backup and Recovery**: <1 hour RPO, <4 hour RTO

### **Data Quality Standards**
- **Schema Validation**: 100% schema compliance with validation rules
- **Referential Integrity**: Automated foreign key validation
- **Data Freshness**: Real-time updates with <5 second propagation
- **Audit Trail**: Complete audit log for all data modifications
- **Data Retention**: Automated retention policy enforcement

---

## Integration Points

### **Copilot Workflow Integration**

#### **Follow-up Prompts**
1. **Performance Optimization**: Implement database performance tuning
2. **Data Migration**: Plan and execute data migration strategies
3. **Backup and Recovery**: Implement comprehensive backup solutions
4. **Monitoring Integration**: Add database performance monitoring

#### **Mode Activation**
- **Data Architecture Mode**: Focus on optimal data structure design
- **Performance Mode**: Optimize database query and write performance
- **Consistency Mode**: Implement strong data consistency guarantees
- **Migration Mode**: Handle data migration and schema evolution

---

**Focus on creating robust, scalable database architectures that provide reliable data storage and retrieval for {DOMAIN} operations, ensuring data integrity and optimal performance for {USER_TYPES} while meeting {INDUSTRY_STANDARDS} compliance requirements.**
