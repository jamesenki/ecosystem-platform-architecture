# Integration Mode

## Purpose

Integration Mode optimizes GitHub Copilot for designing, implementing, and maintaining integration patterns, API connections, event-driven architectures, and service orchestration across {DOMAIN} platforms. This mode prioritizes seamless connectivity, data flow, and service coordination to ensure optimal interoperability for {USER_TYPES}.

## Mode Activation

**Trigger**: When working with integration patterns, API development, service orchestration, event-driven architectures, or inter-service communication.

**Context Indicators**:
- API endpoint development or consumption
- Service-to-service communication
- Event publishing/subscribing
- Workflow orchestration
- Data synchronization
- Message queue implementation
- Service mesh configuration
- External system integration

## Core Principles

### **1. Integration-First Architecture**

Design with connectivity and interoperability as primary concerns:

```typescript
// Integration-first design patterns for {DOMAIN}
interface IntegrationFirstArchitecture {
  serviceDesign: {
    apiFirst: {
      specification: 'OpenAPI 3.0' | 'GraphQL Schema' | 'gRPC Proto';
      mockFirst: 'Generate mocks before implementation';
      contractTesting: 'Consumer-driven contract testing';
      versionStrategy: 'Backward-compatible evolution';
    };
    
    eventDriven: {
      eventSourcing: 'Events as source of truth';
      eventStorming: 'Domain event identification';
      sagaPattern: 'Long-running transactions';
      eventualConsistency: 'Accept eventual consistency';
    };
    
    looseCoupling: {
      asyncFirst: 'Prefer asynchronous communication';
      circuitBreakers: 'Prevent cascading failures';
      bulkheads: 'Isolate failures';
      timeouts: 'Define communication timeouts';
    };
  };
  
  dataFlow: {
    streaming: {
      realTime: 'Real-time data streaming';
      eventTime: 'Event-time processing';
      watermarks: 'Handle late-arriving data';
      windowing: 'Time-based aggregations';
    };
    
    batch: {
      etl: 'Extract, Transform, Load pipelines';
      scheduling: 'Automated pipeline execution';
      monitoring: 'Pipeline health monitoring';
      recovery: 'Failure recovery mechanisms';
    };
    
    hybrid: {
      lambda: 'Lambda architecture pattern';
      kappa: 'Kappa architecture pattern';
      polyglot: 'Multiple data storage technologies';
      federation: 'Data federation strategies';
    };
  };
  
  orchestration: {
    workflow: {
      bpmn: 'Business process modeling';
      stateMachines: 'State machine orchestration';
      choreography: 'Event choreography';
      compensation: 'Compensating transactions';
    };
    
    coordination: {
      distributed: 'Distributed coordination';
      consensus: 'Consensus mechanisms';
      leader: 'Leader election patterns';
      coordination: 'Service coordination';
    };
  };
}

// Integration architecture guidelines
const integrationArchitectureGuidelines = {
  design: {
    contracts: 'Design contracts before implementation',
    evolution: 'Plan for API evolution and versioning',
    discovery: 'Implement service discovery mechanisms',
    governance: 'Establish API governance policies'
  },
  
  implementation: {
    resilience: 'Build resilience into all integrations',
    observability: 'Comprehensive integration monitoring',
    security: 'Secure communication channels',
    testing: 'Test integration points thoroughly'
  },
  
  operation: {
    monitoring: 'Monitor integration health continuously',
    alerting: 'Alert on integration failures',
    debugging: 'Provide integration debugging tools',
    documentation: 'Maintain up-to-date integration docs'
  }
};
```

### **2. Event-Driven Patterns**

Implement comprehensive event-driven communication:

```typescript
// Event-driven patterns for {DOMAIN} integrations
interface EventDrivenPatterns {
  eventDesign: {
    domainEvents: {
      naming: 'Use business-meaningful names';
      structure: 'Include all necessary context';
      immutability: 'Events are immutable facts';
      versioning: 'Support event schema evolution';
    };
    
    eventTypes: {
      commands: 'Intent to perform action';
      events: 'Facts about what happened';
      queries: 'Request for information';
      replies: 'Response to queries';
    };
    
    eventMetadata: {
      correlation: 'Correlation and causation IDs';
      timestamp: 'Event occurrence timestamp';
      source: 'Event source identification';
      version: 'Event schema version';
    };
  };
  
  messagingPatterns: {
    publishSubscribe: {
      topics: 'Topic-based event distribution';
      subscriptions: 'Durable subscriptions';
      filtering: 'Event filtering at source';
      ordering: 'Event ordering guarantees';
    };
    
    requestReply: {
      correlation: 'Correlation ID patterns';
      timeout: 'Request timeout handling';
      deadLetter: 'Dead letter queues';
      retry: 'Retry mechanisms';
    };
    
    streaming: {
      eventStreams: 'Continuous event streams';
      processing: 'Stream processing patterns';
      windowing: 'Time window operations';
      state: 'Stateful stream processing';
    };
  };
  
  eventSourcing: {
    eventStore: {
      append: 'Append-only event storage';
      partitioning: 'Event partitioning strategies';
      snapshotting: 'Aggregate snapshots';
      replay: 'Event replay capabilities';
    };
    
    projections: {
      realTime: 'Real-time view projections';
      batch: 'Batch projection updates';
      multiple: 'Multiple view projections';
      rebuilding: 'Projection rebuilding';
    };
    
    commands: {
      validation: 'Command validation logic';
      handling: 'Command processing patterns';
      idempotency: 'Idempotent command handling';
      authorization: 'Command authorization';
    };
  };
}

// Event-driven implementation
class {DOMAIN}EventDrivenIntegration {
  private eventBus: EventBus;
  private commandBus: CommandBus;
  private queryBus: QueryBus;
  private eventStore: EventStore;
  
  constructor(config: EventDrivenConfig) {
    this.eventBus = new EventBus({
      broker: config.messageBroker,
      serialization: config.serialization,
      partitioning: config.partitioning
    });
    
    this.commandBus = new CommandBus({
      handlers: config.commandHandlers,
      middleware: config.commandMiddleware,
      validation: config.commandValidation
    });
    
    this.queryBus = new QueryBus({
      handlers: config.queryHandlers,
      caching: config.queryCaching,
      timeout: config.queryTimeout
    });
    
    this.eventStore = new EventStore({
      storage: config.eventStorage,
      serialization: config.eventSerialization,
      partitioning: config.eventPartitioning
    });
  }
  
  // Publish domain events
  async publishEvent(event: DomainEvent): Promise<void> {
    try {
      await this.eventStore.append(event);
      await this.eventBus.publish(event);
    } catch (error) {
      throw new EventPublishError(`Failed to publish event: ${error.message}`, error);
    }
  }
  
  // Handle commands
  async handleCommand(command: Command): Promise<CommandResult> {
    try {
      return await this.commandBus.handle(command);
    } catch (error) {
      throw new CommandHandlingError(`Failed to handle command: ${error.message}`, error);
    }
  }
  
  // Execute queries
  async executeQuery(query: Query): Promise<QueryResult> {
    try {
      return await this.queryBus.execute(query);
    } catch (error) {
      throw new QueryExecutionError(`Failed to execute query: ${error.message}`, error);
    }
  }
}
```

### **3. Service Orchestration**

Implement workflow and service coordination:

```typescript
// Service orchestration for {DOMAIN}
interface ServiceOrchestrationPatterns {
  workflowPatterns: {
    sequential: {
      pattern: 'Execute services in sequence';
      errorHandling: 'Stop on first error or continue';
      compensation: 'Undo completed steps on failure';
      timeout: 'Overall workflow timeout';
    };
    
    parallel: {
      pattern: 'Execute services concurrently';
      synchronization: 'Wait for all or partial completion';
      errorHandling: 'Fail fast or collect all errors';
      resourceLimits: 'Control concurrent execution';
    };
    
    conditional: {
      pattern: 'Conditional service execution';
      branching: 'Complex branching logic';
      merging: 'Merge parallel branches';
      looping: 'Iterative execution patterns';
    };
    
    eventDriven: {
      pattern: 'Event-driven orchestration';
      choreography: 'Service choreography';
      saga: 'Saga transaction patterns';
      compensation: 'Compensating actions';
    };
  };
  
  coordinationPatterns: {
    centralized: {
      orchestrator: 'Central orchestration service';
      workflow: 'Workflow definition and execution';
      monitoring: 'Centralized monitoring';
      control: 'Centralized control flow';
    };
    
    decentralized: {
      choreography: 'Event-driven choreography';
      autonomy: 'Service autonomy';
      emergence: 'Emergent behavior';
      resilience: 'Distributed resilience';
    };
    
    hybrid: {
      mixed: 'Combined orchestration and choreography';
      bounded: 'Bounded contexts with different patterns';
      evolution: 'Pattern evolution over time';
      governance: 'Governance across patterns';
    };
  };
  
  transactionPatterns: {
    acid: {
      traditional: 'Traditional ACID transactions';
      distributed: 'Distributed transaction coordinators';
      twoPhase: 'Two-phase commit protocol';
      compensation: 'Compensating transactions';
    };
    
    saga: {
      orchestration: 'Orchestrated saga pattern';
      choreography: 'Choreographed saga pattern';
      compensation: 'Compensating actions';
      timeout: 'Saga timeout handling';
    };
    
    eventual: {
      consistency: 'Eventual consistency patterns';
      convergence: 'State convergence mechanisms';
      conflicts: 'Conflict resolution strategies';
      monitoring: 'Consistency monitoring';
    };
  };
}

// Workflow orchestration engine
class {DOMAIN}WorkflowOrchestrator {
  private workflowEngine: WorkflowEngine;
  private taskScheduler: TaskScheduler;
  private compensationHandler: CompensationHandler;
  
  constructor(config: WorkflowConfig) {
    this.workflowEngine = new WorkflowEngine({
      definition: config.workflowDefinition,
      persistence: config.persistence,
      monitoring: config.monitoring
    });
    
    this.taskScheduler = new TaskScheduler({
      executors: config.taskExecutors,
      concurrency: config.concurrency,
      timeout: config.timeout
    });
    
    this.compensationHandler = new CompensationHandler({
      compensations: config.compensations,
      strategy: config.compensationStrategy
    });
  }
  
  // Execute workflow
  async executeWorkflow(
    workflowId: string,
    input: WorkflowInput,
    context: WorkflowContext
  ): Promise<WorkflowResult> {
    const execution = await this.workflowEngine.start(
      workflowId,
      input,
      context
    );
    
    try {
      const result = await this.workflowEngine.execute(execution);
      return result;
    } catch (error) {
      await this.compensationHandler.compensate(execution);
      throw error;
    }
  }
}
```

## Mode-Specific Guidelines

### **API Development Standards**

```typescript
// API development standards for Integration Mode
const apiDevelopmentStandards = {
  design: {
    restful: {
      resources: 'Use noun-based resource URLs',
      methods: 'Use appropriate HTTP methods',
      status: 'Return meaningful HTTP status codes',
      headers: 'Use standard HTTP headers'
    },
    
    graphql: {
      schema: 'Design clear GraphQL schemas',
      queries: 'Efficient query structures',
      mutations: 'Atomic mutation operations',
      subscriptions: 'Real-time subscriptions'
    },
    
    grpc: {
      protobuf: 'Well-defined protocol buffers',
      services: 'Clear service definitions',
      streaming: 'Appropriate streaming patterns',
      errors: 'Structured error handling'
    }
  },
  
  implementation: {
    validation: 'Comprehensive input validation',
    authentication: 'Secure authentication mechanisms',
    authorization: 'Fine-grained authorization',
    versioning: 'Backward-compatible versioning'
  },
  
  documentation: {
    openapi: 'Complete OpenAPI specifications',
    examples: 'Comprehensive examples',
    testing: 'API testing documentation',
    migration: 'Version migration guides'
  }
};
```

### **Integration Testing Patterns**

```typescript
// Integration testing for {DOMAIN}
const integrationTestingPatterns = {
  contractTesting: {
    consumer: 'Consumer-driven contract tests',
    provider: 'Provider contract verification',
    evolution: 'Contract evolution testing',
    compatibility: 'Backward compatibility testing'
  },
  
  endToEnd: {
    scenarios: 'Real-world integration scenarios',
    data: 'Test data management',
    environment: 'Test environment isolation',
    cleanup: 'Test data cleanup'
  },
  
  performance: {
    load: 'Integration load testing',
    stress: 'Integration stress testing',
    latency: 'Integration latency testing',
    throughput: 'Integration throughput testing'
  },
  
  chaos: {
    failures: 'Network failure simulation',
    latency: 'Network latency injection',
    partitions: 'Network partition testing',
    dependencies: 'Dependency failure testing'
  }
};
```

## Mode-Specific Tools

### **Integration Development Tools**

When in Integration Mode, prioritize these tools and patterns:

- **API Design**: OpenAPI specifications, GraphQL schemas, gRPC protobuf
- **Message Brokers**: Kafka, RabbitMQ, Azure Service Bus configuration
- **Workflow Engines**: Camunda, Zeebe, Azure Logic Apps integration
- **Event Stores**: EventStore, Apache Kafka, custom event storage
- **Service Mesh**: Istio, Linkerd, Consul Connect configuration
- **API Gateways**: Azure API Management, Kong, Ambassador setup

### **Integration Monitoring**

```typescript
// Integration monitoring configuration
const integrationMonitoring = {
  apiMetrics: {
    latency: 'API response time monitoring',
    throughput: 'API request rate monitoring',
    errors: 'API error rate tracking',
    availability: 'API availability monitoring'
  },
  
  messageMetrics: {
    lag: 'Message consumer lag monitoring',
    throughput: 'Message throughput monitoring',
    errors: 'Message processing errors',
    deadLetters: 'Dead letter queue monitoring'
  },
  
  workflowMetrics: {
    duration: 'Workflow execution time',
    success: 'Workflow success rate',
    failures: 'Workflow failure analysis',
    compensation: 'Compensation execution tracking'
  },
  
  integration: {
    tracing: 'Distributed tracing across services',
    correlation: 'Request correlation tracking',
    dependencies: 'Service dependency monitoring',
    health: 'Integration health checks'
  }
};
```

## Implementation Priorities

### **High Priority**
1. **Service Contracts**: Define clear API contracts and schemas
2. **Event Design**: Design domain events and event schemas
3. **Error Handling**: Implement comprehensive error handling
4. **Resilience**: Build in circuit breakers, retries, and timeouts
5. **Monitoring**: Set up integration monitoring and alerting

### **Medium Priority**
1. **Performance**: Optimize integration performance
2. **Security**: Implement secure communication
3. **Testing**: Comprehensive integration testing
4. **Documentation**: Maintain integration documentation
5. **Versioning**: Plan for API and event evolution

### **Low Priority**
1. **Optimization**: Advanced performance optimizations
2. **Analytics**: Integration analytics and insights
3. **Automation**: Advanced automation features
4. **Governance**: Integration governance policies
5. **Compliance**: Regulatory compliance features

## Best Practices

### **Integration Design**
- Design APIs with consumers in mind
- Use event-driven patterns for loose coupling
- Implement comprehensive error handling
- Plan for API evolution and versioning
- Use correlation IDs for request tracing

### **Service Communication**
- Prefer asynchronous communication when possible
- Implement circuit breakers for resilience
- Use timeouts to prevent hanging requests
- Design for idempotency
- Monitor integration health continuously

### **Data Integration**
- Use schema registries for data contracts
- Implement data validation at boundaries
- Handle schema evolution gracefully
- Monitor data quality and lineage
- Implement proper error handling and retry logic

### **Workflow Orchestration**
- Design workflows for fault tolerance
- Use compensation patterns for rollback
- Implement proper timeout handling
- Monitor workflow execution and performance
- Use business-friendly workflow definitions

---

**Integration Mode ensures that all integration points are designed for reliability, performance, and maintainability while enabling seamless connectivity across your {DOMAIN} platform ecosystem.**
