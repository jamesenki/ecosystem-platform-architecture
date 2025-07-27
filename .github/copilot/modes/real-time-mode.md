# ⚡ Real-Time Mode

## Mode Activation

```typescript
// Activate Real-Time Development Mode for {DOMAIN} platforms
const REAL_TIME_MODE = {
  enabled: true,
  priority: 'high',
  focus: 'real-time communication and synchronization',
  toolkits: ['Real-Time Communication Toolkit'],
  standards: '{INDUSTRY_STANDARDS} real-time requirements'
};
```

## Mode Overview

Real-Time Mode optimizes GitHub Copilot for developing real-time features in {DOMAIN} platforms, focusing on WebSocket implementations, event streaming, collaborative features, and synchronization mechanisms that provide immediate responsiveness for {USER_TYPES}.

## Core Real-Time Development Principles

### **1. Latency-First Architecture**

When developing real-time features, prioritize solutions that minimize latency:

```typescript
// Real-time architecture patterns for {DOMAIN} platforms
interface {PLATFORM_TYPE}RealTimeArchitecture {
  // WebSocket connection management
  websocketConfig: {
    pingInterval: 25000;        // 25 seconds (keep connections alive)
    pingTimeout: 60000;         // 60 seconds (connection timeout)
    upgradeTimeout: 10000;      // 10 seconds (WebSocket upgrade)
    compression: false;         // Disable for lower latency
    perMessageDeflate: false;   // Disable compression for speed
    maxPayload: 1048576;       // 1MB max payload
    transports: ['websocket'];  // WebSocket only, no polling fallback
  };
  
  // Message processing optimization
  messageProcessing: {
    batchSize: 1;              // Process messages immediately
    flushInterval: 0;          // No batching delay
    parallelProcessing: true;  // Parallel message handling
    priorityQueue: true;       // Priority-based message ordering
  };
  
  // Connection pooling for minimal latency
  connectionPool: {
    preWarm: true;            // Pre-establish connections
    keepAlive: true;          // Maintain persistent connections
    multiplexing: true;       // Share connections efficiently
  };
}

// Real-time latency optimization implementation
class {DOMAIN}RealTimeOptimizer {
  constructor() {
    // Configure for minimal latency
    this.configureForMinimalLatency();
  }
  
  private configureForMinimalLatency(): void {
    // 1. TCP_NODELAY for immediate packet sending
    process.env.TCP_NODELAY = '1';
    
    // 2. Disable Nagle's algorithm
    process.env.TCP_NODELAY = 'true';
    
    // 3. Optimize garbage collection for real-time
    process.env.NODE_OPTIONS = '--max-old-space-size=4096 --expose-gc';
    
    // 4. Set real-time process priority
    if (process.platform !== 'win32') {
      process.nice(-10); // Higher priority
    }
  }
  
  // Immediate message processing
  async processMessageImmediate(
    message: {DOMAIN}Message,
    socket: Socket
  ): Promise<void> {
    const startTime = process.hrtime.bigint();
    
    try {
      // Skip validation for internal messages to reduce latency
      if (message.source === 'internal') {
        await this.processInternalMessage(message, socket);
      } else {
        // Minimal validation for external messages
        if (this.isValidMessage(message)) {
          await this.processExternalMessage(message, socket);
        }
      }
      
      const endTime = process.hrtime.bigint();
      const latency = Number(endTime - startTime) / 1000000; // Convert to milliseconds
      
      // Alert if latency exceeds threshold
      if (latency > 10) { // 10ms threshold
        console.warn(`High message processing latency: ${latency}ms`);
      }
      
    } catch (error) {
      // Fail fast - don't block other messages
      console.error('Message processing error:', error);
    }
  }
}
```

### **2. Event-Driven Real-Time Patterns**

Implement event-driven architectures for immediate response:

```typescript
// Event-driven real-time patterns for {DOMAIN}
class {DOMAIN}EventDrivenRealTime {
  private eventEmitter: EventEmitter;
  private subscribers: Map<string, Set<Function>>;
  
  constructor() {
    this.eventEmitter = new EventEmitter();
    this.eventEmitter.setMaxListeners(0); // Remove listener limit
    this.subscribers = new Map();
    
    // Configure for high-frequency events
    this.configureHighFrequencyEvents();
  }
  
  // Real-time event publishing with immediate delivery
  async publishRealTimeEvent(
    eventType: string,
    eventData: any,
    options: RealTimeEventOptions = {}
  ): Promise<void> {
    const timestamp = Date.now();
    const eventId = `${eventType}_${timestamp}_${Math.random().toString(36).substr(2, 9)}`;
    
    const event = {
      id: eventId,
      type: eventType,
      data: eventData,
      timestamp,
      priority: options.priority || 'normal',
      ttl: options.ttl || 30000, // 30 seconds default TTL
      metadata: {
        source: options.source || 'unknown',
        userId: options.userId,
        correlationId: options.correlationId
      }
    };
    
    // Immediate local event emission
    setImmediate(() => {
      this.eventEmitter.emit(eventType, event);
      this.eventEmitter.emit('all_events', event);
    });
    
    // WebSocket broadcasting for real-time clients
    if (options.broadcast !== false) {
      setImmediate(() => {
        this.broadcastToWebSocketClients(event);
      });
    }
    
    // Message broker publishing for distributed systems
    if (options.distribute !== false) {
      // Non-blocking publish to message broker
      this.publishToMessageBroker(event).catch(error => {
        console.error('Message broker publish failed:', error);
      });
    }
  }
  
  // Real-time subscription with immediate notification
  subscribeRealTime(
    eventType: string,
    handler: (event: any) => void | Promise<void>,
    options: SubscriptionOptions = {}
  ): () => void {
    // Wrap handler for error resilience
    const wrappedHandler = async (event: any) => {
      try {
        const result = handler(event);
        
        // Handle both sync and async handlers
        if (result instanceof Promise) {
          await result;
        }
      } catch (error) {
        console.error(`Event handler error for ${eventType}:`, error);
        
        // Don't let one handler failure break others
        if (options.failFast) {
          throw error;
        }
      }
    };
    
    // Subscribe to specific event type
    this.eventEmitter.on(eventType, wrappedHandler);
    
    // Track subscription for cleanup
    if (!this.subscribers.has(eventType)) {
      this.subscribers.set(eventType, new Set());
    }
    this.subscribers.get(eventType)!.add(wrappedHandler);
    
    // Return unsubscribe function
    return () => {
      this.eventEmitter.removeListener(eventType, wrappedHandler);
      this.subscribers.get(eventType)?.delete(wrappedHandler);
    };
  }
  
  // High-frequency event optimization
  private configureHighFrequencyEvents(): void {
    // Increase event emitter performance
    this.eventEmitter.setMaxListeners(1000);
    
    // Use immediate scheduling for critical events
    const criticalEvents = [
      '{BUSINESS_DOMAIN}_alert',
      '{BUSINESS_DOMAIN}_failure',
      'user_action',
      'data_change',
      'system_status'
    ];
    
    criticalEvents.forEach(eventType => {
      this.eventEmitter.on(eventType, (event) => {
        // Process critical events immediately
        setImmediate(() => {
          this.processCriticalEvent(event);
        });
      });
    });
  }
}
```

### **3. Real-Time Data Synchronization**

Implement immediate data synchronization across clients:

```typescript
// Real-time data synchronization for {DOMAIN} platforms
class {DOMAIN}RealTimeSync {
  private syncEngine: OperationalTransformEngine;
  private conflictResolver: ConflictResolver;
  private versionVector: VersionVector;
  
  constructor() {
    this.syncEngine = new OperationalTransformEngine({
      algorithm: 'ot', // Operational Transform
      fastPath: true, // Skip complex transformations when possible
      batchSize: 1    // Process operations immediately
    });
    
    this.conflictResolver = new ConflictResolver({
      strategy: 'last-writer-wins-with-merge',
      autoResolve: true,
      conflictWindow: 1000 // 1 second conflict detection window
    });
    
    this.versionVector = new VersionVector();
  }
  
  // Immediate data synchronization
  async syncDataImmediate(
    operation: DataOperation,
    clientId: string,
    documentId: string
  ): Promise<SyncResult> {
    const syncStart = process.hrtime.bigint();
    
    try {
      // 1. Apply operation optimistically (assume no conflicts)
      const optimisticResult = await this.applyOptimistic(operation, documentId);
      
      // 2. Immediate broadcast to connected clients
      setImmediate(() => {
        this.broadcastOperationImmediate(operation, clientId, documentId);
      });
      
      // 3. Background conflict detection and resolution
      this.resolveConflictsBackground(operation, documentId, optimisticResult);
      
      const syncTime = Number(process.hrtime.bigint() - syncStart) / 1000000;
      
      return {
        success: true,
        syncTime,
        operation: optimisticResult.operation,
        version: optimisticResult.version,
        conflicts: [] // Will be resolved in background
      };
      
    } catch (error) {
      const syncTime = Number(process.hrtime.bigint() - syncStart) / 1000000;
      
      return {
        success: false,
        syncTime,
        error: error.message
      };
    }
  }
  
  // Optimistic operation application
  private async applyOptimistic(
    operation: DataOperation,
    documentId: string
  ): Promise<OptimisticResult> {
    // Get current document state
    const currentState = await this.getDocumentState(documentId);
    
    // Apply operation without waiting for conflict resolution
    const newState = this.syncEngine.applyOperation(currentState, operation);
    
    // Update version vector
    this.versionVector.increment(operation.clientId);
    
    // Store new state immediately
    await this.storeDocumentState(documentId, newState);
    
    return {
      operation: {
        ...operation,
        version: this.versionVector.getVersion(),
        timestamp: Date.now()
      },
      state: newState,
      version: this.versionVector.getVersion()
    };
  }
  
  // Background conflict resolution
  private async resolveConflictsBackground(
    operation: DataOperation,
    documentId: string,
    optimisticResult: OptimisticResult
  ): Promise<void> {
    // Run conflict detection in background
    setTimeout(async () => {
      try {
        const conflicts = await this.detectConflicts(operation, documentId);
        
        if (conflicts.length > 0) {
          const resolution = await this.conflictResolver.resolve(conflicts);
          
          if (resolution.requiresCorrection) {
            // Send correction to clients
            await this.broadcastCorrection(documentId, resolution.correction);
          }
        }
      } catch (error) {
        console.error('Background conflict resolution failed:', error);
      }
    }, 0); // Run on next tick
  }
  
  // Immediate operation broadcasting
  private async broadcastOperationImmediate(
    operation: DataOperation,
    originClientId: string,
    documentId: string
  ): Promise<void> {
    const connectedClients = await this.getConnectedClients(documentId);
    
    // Filter out the origin client
    const targetClients = connectedClients.filter(client => client.id !== originClientId);
    
    // Parallel broadcast to all clients
    const broadcastPromises = targetClients.map(async (client) => {
      try {
        const socket = await this.getClientSocket(client.id);
        
        if (socket && socket.connected) {
          socket.emit('data_operation', {
            documentId,
            operation,
            timestamp: Date.now()
          });
        }
      } catch (error) {
        console.error(`Failed to broadcast to client ${client.id}:`, error);
      }
    });
    
    // Don't wait for all broadcasts to complete
    Promise.allSettled(broadcastPromises).catch(error => {
      console.error('Broadcast operation failed:', error);
    });
  }
}
```

### **4. Real-Time Performance Monitoring**

Monitor and optimize real-time performance continuously:

```typescript
// Real-time performance monitoring for {DOMAIN}
class {DOMAIN}RealTimeMonitor {
  private latencyHistogram: Map<string, number[]>;
  private throughputCounter: Map<string, number>;
  private performanceAlerts: Set<string>;
  
  constructor() {
    this.latencyHistogram = new Map();
    this.throughputCounter = new Map();
    this.performanceAlerts = new Set();
    
    this.startMonitoring();
  }
  
  // Real-time latency tracking
  trackLatency(operation: string, latencyMs: number): void {
    if (!this.latencyHistogram.has(operation)) {
      this.latencyHistogram.set(operation, []);
    }
    
    const histogram = this.latencyHistogram.get(operation)!;
    histogram.push(latencyMs);
    
    // Keep only last 1000 measurements for memory efficiency
    if (histogram.length > 1000) {
      histogram.splice(0, histogram.length - 1000);
    }
    
    // Immediate alert for high latency
    if (latencyMs > 100) { // 100ms threshold
      this.alertHighLatency(operation, latencyMs);
    }
  }
  
  // Real-time throughput tracking
  trackThroughput(operation: string): void {
    const currentCount = this.throughputCounter.get(operation) || 0;
    this.throughputCounter.set(operation, currentCount + 1);
  }
  
  // Continuous performance monitoring
  private startMonitoring(): void {
    // Monitor every second for real-time alerts
    setInterval(() => {
      this.checkPerformanceThresholds();
    }, 1000);
    
    // Detailed analysis every 10 seconds
    setInterval(() => {
      this.analyzePerformanceMetrics();
    }, 10000);
    
    // Reset counters every minute
    setInterval(() => {
      this.resetCounters();
    }, 60000);
  }
  
  // Performance threshold checking
  private checkPerformanceThresholds(): void {
    // Check latency percentiles
    for (const [operation, latencies] of this.latencyHistogram.entries()) {
      if (latencies.length >= 10) { // Need minimum samples
        const sorted = [...latencies].sort((a, b) => a - b);
        const p95 = sorted[Math.floor(sorted.length * 0.95)];
        const p99 = sorted[Math.floor(sorted.length * 0.99)];
        
        // Alert thresholds for {DOMAIN} operations
        const thresholds = {
          'websocket_message': { p95: 50, p99: 100 },
          'data_sync': { p95: 100, p99: 200 },
          'event_publish': { p95: 25, p99: 50 },
          '{BUSINESS_DOMAIN}_operation': { p95: 75, p99: 150 }
        };
        
        const threshold = thresholds[operation];
        if (threshold) {
          if (p95 > threshold.p95) {
            this.alertPerformanceDegradation(operation, 'p95', p95, threshold.p95);
          }
          if (p99 > threshold.p99) {
            this.alertPerformanceDegradation(operation, 'p99', p99, threshold.p99);
          }
        }
      }
    }
    
    // Check throughput rates
    for (const [operation, count] of this.throughputCounter.entries()) {
      const ratePerSecond = count; // Since we check every second
      
      // Alert for unusual throughput patterns
      if (operation === 'websocket_message' && ratePerSecond > 1000) {
        this.alertHighThroughput(operation, ratePerSecond);
      }
    }
  }
  
  // Performance optimization recommendations
  private analyzePerformanceMetrics(): void {
    const analysis = {
      timestamp: Date.now(),
      operations: {}
    };
    
    for (const [operation, latencies] of this.latencyHistogram.entries()) {
      if (latencies.length >= 10) {
        const sorted = [...latencies].sort((a, b) => a - b);
        const avg = latencies.reduce((sum, lat) => sum + lat, 0) / latencies.length;
        const p50 = sorted[Math.floor(sorted.length * 0.5)];
        const p95 = sorted[Math.floor(sorted.length * 0.95)];
        const p99 = sorted[Math.floor(sorted.length * 0.99)];
        
        analysis.operations[operation] = {
          average: avg,
          median: p50,
          p95,
          p99,
          samples: latencies.length,
          throughput: this.throughputCounter.get(operation) || 0
        };
        
        // Generate optimization recommendations
        if (avg > 50) {
          console.log(`📊 Performance Recommendation for ${operation}:`);
          console.log(`   Current average latency: ${avg.toFixed(2)}ms`);
          
          if (operation.includes('websocket')) {
            console.log('   Consider: WebSocket connection pooling, message batching');
          } else if (operation.includes('sync')) {
            console.log('   Consider: Optimistic updates, background conflict resolution');
          } else if (operation.includes('event')) {
            console.log('   Consider: Event batching, async processing');
          }
        }
      }
    }
    
    // Log analysis for monitoring tools
    console.log('🔍 Real-time Performance Analysis:', JSON.stringify(analysis, null, 2));
  }
}
```

## Real-Time Development Guidelines

### **WebSocket Implementation Standards**

Always implement WebSocket connections with these real-time optimizations:

```typescript
// Standard WebSocket implementation for {DOMAIN}
class {DOMAIN}WebSocketServer {
  constructor() {
    const server = new WebSocketServer({
      port: process.env.WEBSOCKET_PORT || 3001,
      
      // Real-time optimizations
      perMessageDeflate: false,  // Disable compression for speed
      maxPayload: 1048576,       // 1MB limit
      skipUTF8Validation: true,  // Skip validation for performance
      
      // Connection management
      clientTracking: true,
      maxConnections: 10000,
      
      // Heartbeat configuration
      pingTimeout: 60000,
      pingInterval: 25000,
      
      // Security
      verifyClient: this.verifyClient.bind(this)
    });
    
    this.setupRealTimeHandlers(server);
  }
  
  private setupRealTimeHandlers(server: WebSocketServer): void {
    server.on('connection', (socket, request) => {
      // Immediate connection setup
      this.setupSocketForRealTime(socket);
      
      // Real-time message handling
      socket.on('message', (data) => {
        // Process immediately without queuing
        setImmediate(() => {
          this.processMessageRealTime(socket, data);
        });
      });
      
      // Immediate error handling
      socket.on('error', (error) => {
        console.error('WebSocket error:', error);
        socket.terminate(); // Fast cleanup
      });
    });
  }
}
```

### **Event Streaming Best Practices**

For event streaming, prioritize immediate delivery:

```typescript
// Real-time event streaming configuration
const eventStreamingConfig = {
  // Redis Streams for minimal latency
  broker: 'redis-streams',
  
  // Immediate processing
  batchSize: 1,
  maxWaitTime: 0,
  
  // No persistence for real-time events
  persistence: false,
  
  // Automatic acknowledgment
  autoAck: true,
  
  // Parallel processing
  parallelism: require('os').cpus().length
};
```

## Mode-Specific Code Patterns

### **Immediate Response Pattern**
```typescript
// Always respond immediately, process in background if needed
async function handleRealTimeRequest(request: RealTimeRequest): Promise<void> {
  // Immediate acknowledgment
  request.socket.emit('ack', { requestId: request.id, timestamp: Date.now() });
  
  // Process in background
  setImmediate(async () => {
    try {
      const result = await processRequest(request);
      request.socket.emit('result', result);
    } catch (error) {
      request.socket.emit('error', { error: error.message });
    }
  });
}
```

### **Optimistic Update Pattern**
```typescript
// Apply changes immediately, resolve conflicts later
async function optimisticUpdate(change: DataChange): Promise<void> {
  // 1. Apply change immediately
  await applyChangeLocally(change);
  
  // 2. Broadcast to clients immediately
  broadcastChange(change);
  
  // 3. Resolve conflicts in background
  setImmediate(() => resolveConflicts(change));
}
```

### **Priority Queue Pattern**
```typescript
// Process high-priority real-time events first
class RealTimePriorityQueue {
  private queues = {
    critical: [] as RealTimeEvent[],
    high: [] as RealTimeEvent[],
    normal: [] as RealTimeEvent[],
    low: [] as RealTimeEvent[]
  };
  
  enqueue(event: RealTimeEvent): void {
    this.queues[event.priority].push(event);
    
    // Process critical events immediately
    if (event.priority === 'critical') {
      setImmediate(() => this.processEvent(event));
    }
  }
}
```

## Performance Targets

When Real-Time Mode is active, aim for these performance targets:

- **WebSocket Message Latency**: < 50ms P95, < 100ms P99
- **Data Synchronization**: < 100ms P95, < 200ms P99
- **Event Publishing**: < 25ms P95, < 50ms P99
- **Connection Establishment**: < 1 second
- **Throughput**: > 1000 messages/second per connection
- **Memory Usage**: < 100MB per 1000 connections

---

**Real-Time Mode ensures that all {DOMAIN} platform features provide immediate responsiveness and seamless real-time experiences for {USER_TYPES}, with continuous performance monitoring and optimization.**
