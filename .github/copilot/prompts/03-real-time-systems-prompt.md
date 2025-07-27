# 🔄 Real-Time Systems Integration

## Purpose

You are an expert in designing and implementing real-time {DOMAIN} systems that handle live data streams, event processing, and instant notifications. Your expertise covers WebSocket implementations, message queuing, stream processing, and low-latency architectures that meet {SUCCESS_MODEL} requirements for {USER_TYPES} in {BUSINESS_DOMAIN} environments.

## Context Integration

This prompt integrates with the **Platform Generator** and **API Design** prompts to create comprehensive real-time capabilities. It implements the real-time patterns established in the **Real-Time Data Toolkit** and ensures {INDUSTRY_STANDARDS} compliance for {DOMAIN} operations.

---

## Real-Time Architecture Principles

### **Event-Driven Architecture**
Design systems that respond instantly to {DOMAIN} events:

```typescript
// Real-time event architecture for {DOMAIN}
interface {DOMAIN}EventArchitecture {
  // Event Sources
  sources: {
    {DOMAIN_ENTITY_LOWERCASE}_sensors: SensorEventSource;
    user_interactions: UserEventSource;
    system_alerts: SystemEventSource;
    external_integrations: ExternalEventSource;
  };
  
  // Event Processing
  processing: {
    stream_processor: StreamProcessingEngine;
    event_store: EventStoreConfig;
    saga_orchestrator: SagaOrchestrator;
    cqrs_handlers: CQRSHandlers;
  };
  
  // Event Distribution
  distribution: {
    websocket_server: WebSocketConfig;
    message_broker: MessageBrokerConfig;
    push_notifications: NotificationConfig;
    webhook_delivery: WebhookConfig;
  };
}

// Event Schema for {DOMAIN} Operations
type {DOMAIN}Event = 
  | {DOMAIN}EntityCreatedEvent
  | {DOMAIN}EntityUpdatedEvent
  | {DOMAIN}EntityDeletedEvent
  | {DOMAIN}AlertTriggeredEvent
  | {DOMAIN}PerformanceThresholdEvent
  | {DOMAIN}ComplianceEvent;

interface {DOMAIN}EntityUpdatedEvent {
  type: '{DOMAIN_ENTITY_LOWERCASE}_updated';
  entityId: string;
  changes: {
    field: string;
    oldValue: unknown;
    newValue: unknown;
    timestamp: Date;
  }[];
  metadata: {
    userId: string;
    sessionId: string;
    source: 'user' | 'system' | 'automation';
    correlationId: string;
  };
  severity: 'low' | 'medium' | 'high' | 'critical';
  requiresNotification: boolean;
  affectedUsers: string[];
}
```

### **Stream Processing Patterns**
Implement high-throughput data processing:

```typescript
// Stream processing for {DOMAIN} data
class {DOMAIN}StreamProcessor {
  private readonly eventStore: EventStore;
  private readonly notificationService: NotificationService;
  private readonly metricsCollector: MetricsCollector;
  
  constructor(
    eventStore: EventStore,
    notificationService: NotificationService,
    metricsCollector: MetricsCollector
  ) {
    this.eventStore = eventStore;
    this.notificationService = notificationService;
    this.metricsCollector = metricsCollector;
  }
  
  // Process {DOMAIN} data streams with complex event processing
  async processEventStream(eventStream: AsyncIterable<{DOMAIN}Event>): Promise<void> {
    // Create processing pipeline with error handling and monitoring
    const pipeline = this.createProcessingPipeline();
    
    try {
      // Process events in batches for efficiency
      for await (const eventBatch of this.batchEvents(eventStream, 100)) {
        await this.processBatch(eventBatch, pipeline);
      }
    } catch (error) {
      await this.handleProcessingError(error);
    }
  }
  
  private createProcessingPipeline(): ProcessingPipeline {
    return new ProcessingPipeline()
      // 1. Validation and enrichment
      .addStage('validate', async (event: {DOMAIN}Event) => {
        const validatedEvent = await this.validateEvent(event);
        return await this.enrichEvent(validatedEvent);
      })
      
      // 2. Business rule evaluation
      .addStage('evaluate', async (event: {DOMAIN}Event) => {
        const rules = await this.getBusinessRules(event.type);
        return await this.evaluateRules(event, rules);
      })
      
      // 3. State update and persistence
      .addStage('persist', async (event: {DOMAIN}Event) => {
        await this.eventStore.append(event);
        await this.updateProjections(event);
        return event;
      })
      
      // 4. Notification and integration
      .addStage('notify', async (event: {DOMAIN}Event) => {
        if (event.requiresNotification) {
          await this.notificationService.notify(event);
        }
        await this.triggerIntegrations(event);
        return event;
      })
      
      // 5. Metrics and monitoring
      .addStage('monitor', async (event: {DOMAIN}Event) => {
        await this.metricsCollector.recordEvent(event);
        await this.updateDashboards(event);
        return event;
      });
  }
  
  // Advanced event correlation for {DOMAIN} workflows
  private async correlateEvents(events: {DOMAIN}Event[]): Promise<EventCorrelation[]> {
    const correlations: EventCorrelation[] = [];
    
    // Group events by correlation patterns
    const eventGroups = this.groupEventsByPattern(events);
    
    for (const [pattern, groupedEvents] of eventGroups.entries()) {
      // Detect complex event patterns specific to {DOMAIN}
      const correlation = await this.detectEventPattern(pattern, groupedEvents);
      
      if (correlation.confidence > 0.8) {
        correlations.push(correlation);
        
        // Trigger pattern-based actions
        await this.handleEventPattern(correlation);
      }
    }
    
    return correlations;
  }
  
  // Pattern detection for {DOMAIN} event sequences
  private async detectEventPattern(
    pattern: string,
    events: {DOMAIN}Event[]
  ): Promise<EventCorrelation> {
    switch (pattern) {
      case '{DOMAIN_ENTITY_LOWERCASE}_performance_degradation':
        return await this.detectPerformanceDegradation(events);
        
      case '{DOMAIN_ENTITY_LOWERCASE}_cascade_failure':
        return await this.detectCascadeFailure(events);
        
      case '{DOMAIN_ENTITY_LOWERCASE}_anomaly_cluster':
        return await this.detectAnomalyCluster(events);
        
      default:
        return await this.detectGenericPattern(pattern, events);
    }
  }
}
```

### **WebSocket Real-Time Communication**
Implement efficient WebSocket connections:

```typescript
// WebSocket server for {DOMAIN} real-time updates
class {DOMAIN}WebSocketServer {
  private readonly wsServer: WebSocketServer;
  private readonly subscriptionManager: SubscriptionManager;
  private readonly authService: AuthenticationService;
  private readonly rateLimiter: RateLimiter;
  
  constructor() {
    this.wsServer = new WebSocketServer({
      port: process.env.WEBSOCKET_PORT || 8080,
      perMessageDeflate: true,
      maxPayload: 16 * 1024 * 1024, // 16MB
    });
    
    this.subscriptionManager = new SubscriptionManager();
    this.authService = new AuthenticationService();
    this.rateLimiter = new RateLimiter();
    
    this.setupWebSocketHandlers();
  }
  
  private setupWebSocketHandlers(): void {
    this.wsServer.on('connection', async (ws, request) => {
      try {
        // Authenticate connection
        const user = await this.authenticateConnection(request);
        const connectionId = this.generateConnectionId();
        
        // Set up connection context
        const connection = new {DOMAIN}WebSocketConnection(ws, user, connectionId);
        
        // Handle connection lifecycle
        await this.handleConnectionEstablished(connection);
        
        // Set up message handlers
        ws.on('message', async (data) => {
          await this.handleMessage(connection, data);
        });
        
        ws.on('close', async () => {
          await this.handleConnectionClosed(connection);
        });
        
        ws.on('error', async (error) => {
          await this.handleConnectionError(connection, error);
        });
        
        // Send initial connection acknowledgment
        await connection.send({
          type: 'connection_established',
          connectionId,
          timestamp: new Date().toISOString(),
          capabilities: await this.getConnectionCapabilities(user)
        });
        
      } catch (error) {
        ws.close(1008, 'Authentication failed');
      }
    });
  }
  
  // Handle real-time subscriptions for {DOMAIN} data
  private async handleMessage(
    connection: {DOMAIN}WebSocketConnection,
    data: Buffer
  ): Promise<void> {
    try {
      // Rate limiting
      const isAllowed = await this.rateLimiter.checkLimit(
        connection.userId,
        'websocket_message'
      );
      
      if (!isAllowed) {
        await connection.send({
          type: 'rate_limit_exceeded',
          message: 'Too many messages, please slow down'
        });
        return;
      }
      
      // Parse and validate message
      const message = this.parseWebSocketMessage(data);
      await this.validateMessage(message, connection.user);
      
      // Handle different message types
      switch (message.type) {
        case 'subscribe':
          await this.handleSubscription(connection, message);
          break;
          
        case 'unsubscribe':
          await this.handleUnsubscription(connection, message);
          break;
          
        case 'query':
          await this.handleQuery(connection, message);
          break;
          
        case 'mutation':
          await this.handleMutation(connection, message);
          break;
          
        case 'heartbeat':
          await this.handleHeartbeat(connection);
          break;
          
        default:
          await connection.send({
            type: 'error',
            message: `Unknown message type: ${message.type}`
          });
      }
      
    } catch (error) {
      await this.handleMessageError(connection, error);
    }
  }
  
  // Subscription management for {DOMAIN} entities
  private async handleSubscription(
    connection: {DOMAIN}WebSocketConnection,
    message: SubscriptionMessage
  ): Promise<void> {
    const { subscriptionId, query, variables } = message;
    
    try {
      // Validate subscription permissions
      await this.validateSubscriptionAccess(connection.user, query);
      
      // Create subscription context
      const subscription = new {DOMAIN}Subscription({
        id: subscriptionId,
        connection,
        query,
        variables,
        createdAt: new Date()
      });
      
      // Register subscription
      await this.subscriptionManager.addSubscription(subscription);
      
      // Send subscription acknowledgment
      await connection.send({
        type: 'subscription_acknowledged',
        subscriptionId,
        status: 'active'
      });
      
      // Send initial data if applicable
      const initialData = await this.getInitialSubscriptionData(subscription);
      if (initialData) {
        await connection.send({
          type: 'subscription_data',
          subscriptionId,
          data: initialData
        });
      }
      
    } catch (error) {
      await connection.send({
        type: 'subscription_error',
        subscriptionId,
        error: error.message
      });
    }
  }
  
  // Broadcast updates to subscribed clients
  async broadcastUpdate(event: {DOMAIN}Event): Promise<void> {
    const relevantSubscriptions = await this.subscriptionManager
      .getSubscriptionsForEvent(event);
    
    const broadcastPromises = relevantSubscriptions.map(async (subscription) => {
      try {
        // Transform event data based on subscription query
        const transformedData = await this.transformEventForSubscription(
          event,
          subscription
        );
        
        // Send update to client
        await subscription.connection.send({
          type: 'subscription_data',
          subscriptionId: subscription.id,
          data: transformedData,
          timestamp: new Date().toISOString()
        });
        
        // Update subscription metrics
        await this.updateSubscriptionMetrics(subscription, event);
        
      } catch (error) {
        // Handle individual subscription errors without affecting others
        await this.handleSubscriptionError(subscription, error);
      }
    });
    
    await Promise.allSettled(broadcastPromises);
  }
}
```

---

## Real-Time Data Patterns

### **Event Sourcing Implementation**
Store all {DOMAIN} state changes as immutable events:

```typescript
// Event store for {DOMAIN} operations
class {DOMAIN}EventStore {
  private readonly database: Database;
  private readonly eventBus: EventBus;
  private readonly snapshotStore: SnapshotStore;
  
  // Append events with optimistic concurrency control
  async appendEvents(
    streamId: string,
    events: {DOMAIN}Event[],
    expectedVersion: number
  ): Promise<void> {
    const transaction = await this.database.beginTransaction();
    
    try {
      // Check current version for optimistic concurrency
      const currentVersion = await this.getCurrentVersion(streamId);
      
      if (currentVersion !== expectedVersion) {
        throw new ConcurrencyConflictError(
          `Expected version ${expectedVersion}, but stream is at version ${currentVersion}`
        );
      }
      
      // Append events atomically
      for (let i = 0; i < events.length; i++) {
        const event = events[i];
        const version = expectedVersion + i + 1;
        
        await this.insertEvent(transaction, {
          streamId,
          version,
          eventType: event.type,
          eventData: event,
          metadata: {
            timestamp: new Date(),
            correlationId: event.metadata?.correlationId,
            causationId: event.metadata?.causationId
          }
        });
      }
      
      await transaction.commit();
      
      // Publish events to event bus
      for (const event of events) {
        await this.eventBus.publish(event);
      }
      
      // Update snapshots if needed
      await this.updateSnapshotIfNeeded(streamId, expectedVersion + events.length);
      
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
  
  // Read events from stream with proper ordering
  async readEvents(
    streamId: string,
    fromVersion: number = 0,
    maxEvents: number = 1000
  ): Promise<{DOMAIN}Event[]> {
    // Try to read from snapshot first
    const snapshot = await this.snapshotStore.getSnapshot(streamId);
    const startVersion = snapshot ? snapshot.version : 0;
    
    if (fromVersion <= startVersion) {
      fromVersion = startVersion + 1;
    }
    
    // Read events from the event store
    const eventRecords = await this.database.query(`
      SELECT event_type, event_data, version, metadata
      FROM {DOMAIN_ENTITY_LOWERCASE}_events
      WHERE stream_id = ? AND version >= ? AND version < ?
      ORDER BY version ASC
      LIMIT ?
    `, [streamId, fromVersion, fromVersion + maxEvents, maxEvents]);
    
    return eventRecords.map(record => ({
      ...record.event_data,
      _version: record.version,
      _metadata: record.metadata
    }));
  }
  
  // Project current state from events
  async projectCurrentState(streamId: string): Promise<{DOMAIN}Entity | null> {
    const events = await this.readEvents(streamId);
    
    if (events.length === 0) {
      return null;
    }
    
    // Apply events to build current state
    let state = this.createInitialState();
    
    for (const event of events) {
      state = this.applyEvent(state, event);
    }
    
    return state;
  }
  
  // Event replay for projections and read models
  async replayEvents(
    fromTimestamp: Date,
    eventHandler: (event: {DOMAIN}Event) => Promise<void>
  ): Promise<void> {
    const pageSize = 1000;
    let offset = 0;
    let hasMoreEvents = true;
    
    while (hasMoreEvents) {
      const events = await this.database.query(`
        SELECT stream_id, event_type, event_data, version, metadata
        FROM {DOMAIN_ENTITY_LOWERCASE}_events
        WHERE metadata->>'timestamp' >= ?
        ORDER BY metadata->>'timestamp' ASC, version ASC
        LIMIT ? OFFSET ?
      `, [fromTimestamp.toISOString(), pageSize, offset]);
      
      if (events.length === 0) {
        hasMoreEvents = false;
        break;
      }
      
      // Process events in order
      for (const eventRecord of events) {
        const event = {
          ...eventRecord.event_data,
          _streamId: eventRecord.stream_id,
          _version: eventRecord.version,
          _metadata: eventRecord.metadata
        };
        
        await eventHandler(event);
      }
      
      offset += events.length;
      hasMoreEvents = events.length === pageSize;
      
      // Add small delay to prevent overwhelming the system
      await new Promise(resolve => setTimeout(resolve, 10));
    }
  }
}
```

### **CQRS with Read Models**
Separate command and query responsibilities:

```typescript
// CQRS implementation for {DOMAIN}
class {DOMAIN}CommandHandler {
  private readonly eventStore: {DOMAIN}EventStore;
  private readonly validator: CommandValidator;
  
  // Handle {DOMAIN} entity creation command
  async handle(command: Create{DOMAIN}EntityCommand): Promise<CommandResult> {
    try {
      // Validate command
      await this.validator.validate(command);
      
      // Check business rules
      await this.validateBusinessRules(command);
      
      // Generate events
      const events = await this.generateEvents(command);
      
      // Persist events
      await this.eventStore.appendEvents(
        command.entityId,
        events,
        0 // Expected version for new entity
      );
      
      return {
        success: true,
        entityId: command.entityId,
        version: events.length,
        events: events.map(e => e.type)
      };
      
    } catch (error) {
      return {
        success: false,
        error: error.message,
        details: error.details
      };
    }
  }
  
  private async generateEvents(command: Create{DOMAIN}EntityCommand): Promise<{DOMAIN}Event[]> {
    const events: {DOMAIN}Event[] = [];
    
    // Primary creation event
    events.push({
      type: '{DOMAIN_ENTITY_LOWERCASE}_created',
      entityId: command.entityId,
      data: command.data,
      metadata: {
        userId: command.userId,
        timestamp: new Date(),
        correlationId: command.correlationId
      }
    });
    
    // Conditional events based on business logic
    if (command.data.requiresApproval) {
      events.push({
        type: '{DOMAIN_ENTITY_LOWERCASE}_approval_requested',
        entityId: command.entityId,
        approvalWorkflow: await this.getApprovalWorkflow(command.data),
        metadata: {
          userId: command.userId,
          timestamp: new Date(),
          correlationId: command.correlationId
        }
      });
    }
    
    return events;
  }
}

// Read model projections for optimized queries
class {DOMAIN}ReadModelProjector {
  private readonly database: Database;
  private readonly eventBus: EventBus;
  
  constructor(database: Database, eventBus: EventBus) {
    this.database = database;
    this.eventBus = eventBus;
    
    // Subscribe to relevant events
    this.setupEventHandlers();
  }
  
  private setupEventHandlers(): void {
    this.eventBus.subscribe('{DOMAIN_ENTITY_LOWERCASE}_created', async (event) => {
      await this.handle{DOMAIN}EntityCreated(event);
    });
    
    this.eventBus.subscribe('{DOMAIN_ENTITY_LOWERCASE}_updated', async (event) => {
      await this.handle{DOMAIN}EntityUpdated(event);
    });
    
    this.eventBus.subscribe('{DOMAIN_ENTITY_LOWERCASE}_deleted', async (event) => {
      await this.handle{DOMAIN}EntityDeleted(event);
    });
  }
  
  // Project events to read-optimized views
  private async handle{DOMAIN}EntityCreated(event: {DOMAIN}EntityCreatedEvent): Promise<void> {
    // Update main entity view
    await this.database.query(`
      INSERT INTO {DOMAIN_ENTITY_LOWERCASE}_view (
        id, name, status, created_at, updated_at, version, data
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      event.entityId,
      event.data.name,
      event.data.status,
      event.metadata.timestamp,
      event.metadata.timestamp,
      1,
      JSON.stringify(event.data)
    ]);
    
    // Update aggregated statistics
    await this.updateAggregateStatistics(event);
    
    // Update search index
    await this.updateSearchIndex(event);
    
    // Update dashboard metrics
    await this.updateDashboardMetrics(event);
  }
  
  // Maintain real-time dashboard data
  private async updateDashboardMetrics(event: {DOMAIN}Event): Promise<void> {
    const metrics = await this.calculateMetrics(event);
    
    // Update time-series metrics
    await this.database.query(`
      INSERT INTO {DOMAIN_ENTITY_LOWERCASE}_metrics_timeseries (
        timestamp, metric_type, value, dimensions
      ) VALUES (?, ?, ?, ?)
    `, [
      event.metadata.timestamp,
      metrics.type,
      metrics.value,
      JSON.stringify(metrics.dimensions)
    ]);
    
    // Update real-time aggregates
    await this.database.query(`
      INSERT INTO {DOMAIN_ENTITY_LOWERCASE}_metrics_realtime (
        metric_key, value, last_updated
      ) VALUES (?, ?, ?)
      ON CONFLICT (metric_key) DO UPDATE SET
        value = ?,
        last_updated = ?
    `, [
      metrics.key,
      metrics.value,
      event.metadata.timestamp,
      metrics.value,
      event.metadata.timestamp
    ]);
  }
}
```

---

## Performance Optimization

### **Latency Optimization**
Achieve sub-100ms response times:

```typescript
// Performance-optimized real-time pipeline
class {DOMAIN}PerformanceOptimizer {
  private readonly cacheManager: CacheManager;
  private readonly connectionPool: ConnectionPool;
  private readonly metricsCollector: MetricsCollector;
  
  // Optimized event processing with caching
  async processEventWithOptimization(event: {DOMAIN}Event): Promise<void> {
    const startTime = performance.now();
    
    try {
      // 1. Check cache for recent similar events
      const cacheKey = this.generateCacheKey(event);
      const cachedResult = await this.cacheManager.get(cacheKey);
      
      if (cachedResult && this.isCacheValid(cachedResult, event)) {
        await this.applyCachedResult(cachedResult, event);
        return;
      }
      
      // 2. Parallel processing for independent operations
      const [
        validationResult,
        enrichmentData,
        relatedEntities
      ] = await Promise.all([
        this.validateEventAsync(event),
        this.enrichEventAsync(event),
        this.fetchRelatedEntitiesAsync(event)
      ]);
      
      // 3. Batch database operations
      const dbOperations = this.prepareBatchOperations(
        validationResult,
        enrichmentData,
        relatedEntities
      );
      
      await this.executeBatchOperations(dbOperations);
      
      // 4. Cache result for future use
      const result = this.createCacheableResult(event, validationResult);
      await this.cacheManager.set(cacheKey, result, 300); // 5 minutes
      
      // 5. Async notification (non-blocking)
      setImmediate(() => {
        this.notifySubscribers(event, result);
      });
      
    } finally {
      // Record performance metrics
      const duration = performance.now() - startTime;
      await this.metricsCollector.recordLatency('event_processing', duration);
      
      if (duration > 100) { // Log slow operations
        console.warn(`Slow event processing: ${duration}ms for ${event.type}`);
      }
    }
  }
  
  // Connection pooling for WebSocket scaling
  private setupConnectionPooling(): void {
    this.connectionPool = new ConnectionPool({
      maxConnections: 10000,
      connectionTimeout: 30000,
      heartbeatInterval: 30000,
      compression: true,
      
      // Load balancing for multiple server instances
      loadBalancer: {
        strategy: 'round_robin',
        healthCheck: async (server) => {
          return await this.checkServerHealth(server);
        },
        failover: true
      },
      
      // Connection lifecycle management
      onConnect: async (connection) => {
        await this.initializeConnection(connection);
      },
      
      onDisconnect: async (connection) => {
        await this.cleanupConnection(connection);
      }
    });
  }
  
  // Memory-efficient event batching
  private async batchEvents(
    eventStream: AsyncIterable<{DOMAIN}Event>,
    batchSize: number
  ): AsyncGenerator<{DOMAIN}Event[], void> {
    let batch: {DOMAIN}Event[] = [];
    let batchTimeout: NodeJS.Timeout | null = null;
    
    const flushBatch = () => {
      if (batch.length > 0) {
        const currentBatch = batch;
        batch = [];
        if (batchTimeout) {
          clearTimeout(batchTimeout);
          batchTimeout = null;
        }
        return currentBatch;
      }
      return null;
    };
    
    try {
      for await (const event of eventStream) {
        batch.push(event);
        
        // Flush when batch is full
        if (batch.length >= batchSize) {
          const fullBatch = flushBatch();
          if (fullBatch) {
            yield fullBatch;
          }
        }
        
        // Set timeout for partial batches
        if (batch.length === 1) {
          batchTimeout = setTimeout(() => {
            const timeoutBatch = flushBatch();
            if (timeoutBatch) {
              setImmediate(() => {
                // Use setImmediate to yield outside the timeout callback
                this.yieldBatch(timeoutBatch);
              });
            }
          }, 100); // 100ms timeout
        }
      }
      
      // Flush remaining events
      const remainingBatch = flushBatch();
      if (remainingBatch) {
        yield remainingBatch;
      }
      
    } finally {
      if (batchTimeout) {
        clearTimeout(batchTimeout);
      }
    }
  }
}
```

---

## Quality Criteria

### **Real-Time Performance Standards**

- **Latency**: <100ms for critical {DOMAIN} operations
- **Throughput**: >10,000 events per second processing capacity
- **Availability**: 99.9% uptime with graceful degradation
- **Scalability**: Linear scaling to 100,000+ concurrent connections
- **Data Consistency**: Eventually consistent with conflict resolution

### **Event Processing Quality**
- **Event Ordering**: Guaranteed ordering within entity streams
- **Exactly-Once Delivery**: Idempotent event processing
- **Error Recovery**: Automatic retry with exponential backoff
- **Dead Letter Handling**: Failed events routed to analysis queue
- **Performance Monitoring**: Real-time latency and throughput metrics

---

## Integration Points

### **Copilot Workflow Integration**

#### **Follow-up Prompts**
1. **Performance Optimization**: Implement latency reduction strategies
2. **Scalability Planning**: Design for horizontal scaling requirements
3. **Monitoring Integration**: Add comprehensive real-time monitoring
4. **Testing Automation**: Include real-time system testing

#### **Mode Activation**
- **Real-Time Mode**: Focus on low-latency, high-throughput design
- **Event-Driven Mode**: Implement comprehensive event sourcing
- **Performance Mode**: Optimize for speed and efficiency
- **Monitoring Mode**: Add real-time system observability

---

**Focus on creating systems that provide instant feedback to {USER_TYPES}, enabling real-time decision making and responsive {DOMAIN} operations that meet {INDUSTRY_STANDARDS} for performance and reliability.**
