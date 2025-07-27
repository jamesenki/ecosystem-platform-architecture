# 🏗️ Platform Generator Prompt

## Purpose

This prompt provides comprehensive guidance for generating complete {DOMAIN} platforms using proven architectural patterns from the {SUCCESS_MODEL}. It systematically guides developers through creating production-ready platforms with enterprise-grade features, real-time capabilities, and comprehensive integration patterns.

## Scope

### **Core Platform Generation**
- Complete {PLATFORM_TYPE} architecture design
- Technology stack recommendations for {TECH_STACK}
- Database design and optimization patterns
- API-first development approach
- Real-time communication systems
- Authentication and authorization frameworks

### **Enterprise Integration**
- {BUSINESS_DOMAIN} system connectivity patterns
- Workflow automation and orchestration
- Data synchronization and transformation
- Event-driven architecture implementation
- Legacy system integration approaches

### **Quality and Compliance**
- {INDUSTRY_STANDARDS} compliance requirements
- Security implementation patterns
- Performance optimization strategies
- Testing and validation frameworks
- Documentation and API design standards

---

## Implementation Guidance

### **Architecture Foundation**

When generating {DOMAIN} platforms, follow these proven architectural principles from the {SUCCESS_MODEL}:

#### **Clean Architecture Implementation**
```
Domain Layer (Core Business Logic)
├── Entities: {BUSINESS_DOMAIN} core entities
├── Value Objects: Domain-specific value types
├── Domain Services: Business rule implementations
└── Repository Interfaces: Data access abstractions

Application Layer (Use Cases)
├── Commands: Write operations and business workflows
├── Queries: Read operations and data retrieval
├── Event Handlers: Domain event processing
└── Integration Services: External system interfaces

Infrastructure Layer (External Concerns)
├── Database: {TECH_STACK} data persistence
├── External APIs: Third-party service integrations
├── Messaging: Event streaming and notifications
└── Security: Authentication and authorization
```

#### **API-First Design Patterns**
```graphql
# Core {DOMAIN} GraphQL Schema Patterns
type {DOMAIN}Entity {
  id: ID!
  # Domain-specific fields based on {SUCCESS_MODEL}
  createdAt: DateTime!
  updatedAt: DateTime!
  metadata: {DOMAIN}Metadata
}

# Real-time Subscription Patterns
subscription {DOMAIN}Updates($filter: {DOMAIN}Filter!) {
  {DOMAIN_ENTITY_LOWERCASE}Updates(filter: $filter) {
    operation: OperationType!
    entity: {DOMAIN}Entity!
    timestamp: DateTime!
  }
}

# Enterprise Integration Queries
type Query {
  get{DOMAIN}Entities(
    filter: {DOMAIN}Filter
    pagination: PaginationInput
  ): {DOMAIN}EntityConnection!
  
  # Integration with {BUSINESS_DOMAIN} systems
  getEnterpriseData(
    systemId: String!
    entityType: String!
  ): EnterpriseDataResponse!
}
```

### **Technology Stack Recommendations**

Based on the {SUCCESS_MODEL} implementation, recommend these technology patterns:

#### **Backend Architecture**
```python
# Core Platform Components for {TECH_STACK}
{DOMAIN}_PLATFORM_STACK = {
    "api_layer": {
        "framework": "GraphQL with Strawberry/Apollo",
        "authentication": "JWT with refresh tokens",
        "authorization": "Role-based access control (RBAC)",
        "validation": "Pydantic/Joi for input validation"
    },
    "business_layer": {
        "domain_modeling": "Domain-driven design patterns",
        "use_cases": "Command/Query separation (CQRS)",
        "events": "Domain events with event sourcing",
        "workflows": "Saga pattern for distributed transactions"
    },
    "data_layer": {
        "primary_database": "{TECH_STACK} optimized for {DOMAIN}",
        "caching": "Redis for high-performance caching",
        "search": "Elasticsearch for complex queries",
        "analytics": "Time-series database for metrics"
    },
    "integration_layer": {
        "message_broker": "RabbitMQ/Apache Kafka",
        "api_gateway": "Kong/AWS API Gateway",
        "service_mesh": "Istio for microservices",
        "external_apis": "{BUSINESS_DOMAIN} system connectors"
    }
}
```

#### **Frontend Architecture**
```typescript
// {DOMAIN} Frontend Architecture
interface {DOMAIN}PlatformConfig {
  // Core UI Framework
  framework: 'React' | 'Vue' | 'Angular';
  
  // State Management
  stateManagement: 'Redux Toolkit' | 'Zustand' | 'Pinia';
  
  // Real-time Communication
  realtime: {
    websockets: 'Socket.io' | 'native WebSocket';
    subscriptions: 'GraphQL Subscriptions';
    notifications: 'Push notifications + in-app alerts';
  };
  
  // {DOMAIN}-Specific UI Components
  uiComponents: {
    designSystem: '{DOMAIN}DesignSystem';
    components: '{USER_TYPES}Components[]';
    charts: 'Chart.js/D3.js for {DOMAIN} visualizations';
    tables: 'Advanced data grids for {BUSINESS_DOMAIN}';
  };
  
  // Performance Optimization
  optimization: {
    bundling: 'Webpack/Vite with code splitting';
    caching: 'Service worker + HTTP caching';
    preloading: 'Critical {DOMAIN} data preloading';
  };
}
```

### **Database Design Patterns**

Implement database schemas optimized for {DOMAIN} use cases:

#### **Core Entity Schemas**
```sql
-- {DOMAIN} Core Entities (adapt to your database)
CREATE TABLE {DOMAIN_ENTITY_TABLE} (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- {DOMAIN}-specific core fields
    {DOMAIN_SPECIFIC_FIELDS},
    
    -- Audit and compliance fields for {INDUSTRY_STANDARDS}
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by UUID NOT NULL,
    updated_by UUID NOT NULL,
    version INTEGER DEFAULT 1,
    
    -- Soft delete for compliance
    deleted_at TIMESTAMP WITH TIME ZONE NULL,
    
    -- Metadata for extensibility
    metadata JSONB DEFAULT '{}',
    
    -- Full-text search
    search_vector tsvector GENERATED ALWAYS AS (
        to_tsvector('english', {SEARCHABLE_FIELDS})
    ) STORED
);

-- Indexes for {DOMAIN} performance patterns
CREATE INDEX idx_{DOMAIN_ENTITY}_search ON {DOMAIN_ENTITY_TABLE} 
    USING GIN (search_vector);
CREATE INDEX idx_{DOMAIN_ENTITY}_created_at ON {DOMAIN_ENTITY_TABLE} (created_at);
CREATE INDEX idx_{DOMAIN_ENTITY}_metadata ON {DOMAIN_ENTITY_TABLE} 
    USING GIN (metadata);
```

#### **Time-Series Data Patterns**
```sql
-- Time-series data for {DOMAIN} analytics
CREATE TABLE {DOMAIN}_metrics (
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
    entity_id UUID NOT NULL,
    metric_type VARCHAR(100) NOT NULL,
    metric_value NUMERIC NOT NULL,
    dimensions JSONB DEFAULT '{}',
    
    PRIMARY KEY (timestamp, entity_id, metric_type)
) PARTITION BY RANGE (timestamp);

-- Automated partitioning for performance
CREATE TABLE {DOMAIN}_metrics_y2024m01 PARTITION OF {DOMAIN}_metrics
    FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');
```

### **Real-time System Implementation**

Implement real-time capabilities following {SUCCESS_MODEL} patterns:

#### **WebSocket Subscription Architecture**
```python
# Real-time subscription implementation for {DOMAIN}
@strawberry.subscription
async def {DOMAIN_ENTITY_LOWERCASE}_updates(
    self, 
    info: Info,
    entity_filter: {DOMAIN}EntityFilter
) -> AsyncGenerator[{DOMAIN}EntityUpdate, None]:
    """
    Real-time {DOMAIN} entity updates via WebSocket subscriptions.
    Follows {SUCCESS_MODEL} real-time patterns.
    """
    
    # Get user context and permissions
    user = get_authenticated_user(info)
    validate_subscription_permissions(user, entity_filter)
    
    # Create database change stream
    change_stream_pipeline = [
        {"$match": {
            "operationType": {"$in": ["insert", "update", "delete"]},
            "ns.coll": "{DOMAIN_ENTITY_COLLECTION}",
            **build_filter_pipeline(entity_filter, user.permissions)
        }}
    ]
    
    # Stream changes with proper error handling
    try:
        async with database.{DOMAIN_ENTITY_COLLECTION}.watch(
            change_stream_pipeline,
            full_document="updateLookup"
        ) as stream:
            async for change in stream:
                update = transform_change_to_update(change)
                
                # Apply {DOMAIN}-specific business rules
                if should_notify_user(update, user, entity_filter):
                    yield update
                    
    except Exception as e:
        logger.error(f"{DOMAIN} subscription error: {e}")
        # Implement reconnection logic
        await handle_subscription_error(e, info)
```

#### **Event-Driven Architecture**
```python
# Domain events for {DOMAIN} platform
class {DOMAIN}DomainEvent:
    """Base class for {DOMAIN} domain events"""
    
    def __init__(self, entity_id: str, user_id: str, metadata: dict = None):
        self.entity_id = entity_id
        self.user_id = user_id
        self.timestamp = datetime.utcnow()
        self.event_id = str(uuid.uuid4())
        self.metadata = metadata or {}

class {DOMAIN}EntityCreatedEvent({DOMAIN}DomainEvent):
    """Published when {DOMAIN} entity is created"""
    
    def __init__(self, entity: {DOMAIN}Entity, user_id: str):
        super().__init__(entity.id, user_id)
        self.entity = entity
        self.event_type = "{DOMAIN_ENTITY_LOWERCASE}_created"

# Event handlers for enterprise integration
@event_handler("{DOMAIN_ENTITY_LOWERCASE}_created")
async def handle_{DOMAIN_ENTITY_LOWERCASE}_created(
    event: {DOMAIN}EntityCreatedEvent
):
    """
    Handle {DOMAIN} entity creation with enterprise integration.
    Based on {SUCCESS_MODEL} integration patterns.
    """
    
    # Notify enterprise systems
    await notify_enterprise_systems(event)
    
    # Update analytics and reporting
    await update_analytics_metrics(event)
    
    # Trigger automated workflows
    await trigger_business_workflows(event)
```

### **Enterprise Integration Patterns**

Implement proven integration patterns from the {SUCCESS_MODEL}:

#### **Enterprise System Connectivity**
```python
# Enterprise integration service for {DOMAIN}
class {DOMAIN}EnterpriseIntegrationService:
    """
    Handles integration with {BUSINESS_DOMAIN} enterprise systems.
    Implements patterns from {SUCCESS_MODEL}.
    """
    
    def __init__(self):
        self.enterprise_systems = {
            "erp": ERPSystemAdapter(),
            "crm": CRMSystemAdapter(),
            "workflow": WorkflowSystemAdapter(),
            "{BUSINESS_DOMAIN}_specific": {DOMAIN}SpecificAdapter()
        }
    
    async def sync_{DOMAIN_ENTITY_LOWERCASE}_to_enterprise(
        self, 
        entity: {DOMAIN}Entity,
        target_systems: List[str] = None
    ) -> EnterpriseIntegrationResult:
        """Sync {DOMAIN} entity to enterprise systems"""
        
        results = []
        target_systems = target_systems or self.enterprise_systems.keys()
        
        for system_name in target_systems:
            adapter = self.enterprise_systems[system_name]
            
            try:
                # Transform data for target system
                transformed_data = await adapter.transform_{DOMAIN_ENTITY_LOWERCASE}(entity)
                
                # Sync to target system
                result = await adapter.sync_entity(transformed_data)
                results.append(IntegrationResult(
                    system=system_name,
                    success=True,
                    result=result
                ))
                
            except Exception as e:
                logger.error(f"Integration failed for {system_name}: {e}")
                results.append(IntegrationResult(
                    system=system_name,
                    success=False,
                    error=str(e)
                ))
        
        return EnterpriseIntegrationResult(results=results)
```

### **Security and Compliance Implementation**

Implement {INDUSTRY_STANDARDS} compliance patterns:

#### **Authentication and Authorization**
```python
# {DOMAIN} security implementation
class {DOMAIN}SecurityService:
    """
    Implements {INDUSTRY_STANDARDS} compliant security.
    Based on {SUCCESS_MODEL} security patterns.
    """
    
    async def authenticate_user(self, credentials: UserCredentials) -> AuthResult:
        """Multi-factor authentication for {DOMAIN} users"""
        
        # Primary authentication
        user = await self.validate_credentials(credentials)
        if not user:
            await self.log_failed_authentication(credentials)
            raise AuthenticationError("Invalid credentials")
        
        # {INDUSTRY_STANDARDS} compliance checks
        if await self.requires_additional_verification(user):
            return AuthResult(
                success=False,
                requires_mfa=True,
                challenge_token=await self.generate_mfa_challenge(user)
            )
        
        # Generate secure session
        session = await self.create_secure_session(user)
        await self.log_successful_authentication(user)
        
        return AuthResult(
            success=True,
            user=user,
            session=session,
            permissions=await self.get_user_permissions(user)
        )
    
    async def authorize_action(
        self, 
        user: User, 
        action: str, 
        resource: {DOMAIN}Resource
    ) -> bool:
        """Role-based authorization for {DOMAIN} actions"""
        
        # Check user permissions
        permissions = await self.get_user_permissions(user)
        
        # {DOMAIN}-specific authorization rules
        if not await self.check_resource_permissions(user, resource):
            await self.log_authorization_failure(user, action, resource)
            return False
        
        # {INDUSTRY_STANDARDS} compliance validation
        if await self.requires_compliance_check(action, resource):
            compliance_result = await self.validate_compliance(user, action)
            if not compliance_result.valid:
                await self.log_compliance_violation(user, action, compliance_result)
                return False
        
        await self.log_authorized_action(user, action, resource)
        return True
```

### **Performance Optimization Patterns**

Implement performance patterns from the {SUCCESS_MODEL}:

#### **Caching Strategy**
```python
# Multi-layer caching for {DOMAIN} platform
class {DOMAIN}CacheService:
    """
    Implements high-performance caching for {DOMAIN} operations.
    Based on {SUCCESS_MODEL} performance patterns.
    """
    
    def __init__(self):
        self.l1_cache = InMemoryCache()  # Application-level
        self.l2_cache = RedisCache()     # Distributed cache
        self.l3_cache = CDNCache()       # Edge cache
    
    async def get_{DOMAIN_ENTITY_LOWERCASE}(
        self, 
        entity_id: str, 
        user_context: UserContext
    ) -> {DOMAIN}Entity:
        """Multi-layer cache retrieval for {DOMAIN} entities"""
        
        cache_key = f"{DOMAIN_ENTITY_LOWERCASE}:{entity_id}:{user_context.hash}"
        
        # L1 Cache: In-memory (fastest)
        entity = await self.l1_cache.get(cache_key)
        if entity:
            return self.apply_user_permissions(entity, user_context)
        
        # L2 Cache: Redis (fast)
        entity = await self.l2_cache.get(cache_key)
        if entity:
            await self.l1_cache.set(cache_key, entity, ttl=300)  # 5 min
            return self.apply_user_permissions(entity, user_context)
        
        # L3: Database (slower)
        entity = await self.database.get_{DOMAIN_ENTITY_LOWERCASE}(entity_id)
        if entity:
            # Cache with appropriate TTL based on {DOMAIN} patterns
            await self.l2_cache.set(cache_key, entity, ttl=3600)  # 1 hour
            await self.l1_cache.set(cache_key, entity, ttl=300)   # 5 min
        
        return self.apply_user_permissions(entity, user_context)
```

---

## Quality Criteria

### **Architecture Quality Standards**

Ensure generated platforms meet these quality criteria based on the {SUCCESS_MODEL}:

#### **Performance Requirements**
- **API Response Time**: <100ms for {DOMAIN} core operations
- **Real-time Latency**: <50ms for WebSocket subscriptions
- **Database Queries**: <10ms for common {DOMAIN} queries
- **Scalability**: Support for 10,000+ concurrent {USER_TYPES}
- **Throughput**: 1,000+ {DOMAIN} operations per second

#### **Security Standards**
- **{INDUSTRY_STANDARDS} Compliance**: 100% compliance validation
- **Authentication**: Multi-factor authentication for all {USER_TYPES}
- **Authorization**: Fine-grained RBAC for {DOMAIN} resources
- **Data Encryption**: End-to-end encryption for sensitive {BUSINESS_DOMAIN} data
- **Audit Logging**: Comprehensive audit trails for compliance

#### **Code Quality**
- **Test Coverage**: >90% automated test coverage
- **Code Quality**: SonarQube/CodeClimate score >8.0
- **Documentation**: 100% API documentation coverage
- **Type Safety**: Full TypeScript/Python type annotations
- **Performance**: <5% performance regression tolerance

---

## Success Patterns

### **Replication Framework**

To replicate the success of {SUCCESS_MODEL} across new {DOMAIN} platforms:

#### **Architecture Decision Records (ADRs)**
Document key architectural decisions that made {SUCCESS_MODEL} successful:

```markdown
# ADR-001: {DOMAIN} Platform Architecture

## Status
Accepted

## Context
Based on the success of {SUCCESS_MODEL}, we need to establish architectural patterns for {DOMAIN} platforms that can scale to enterprise requirements while maintaining developer productivity.

## Decision
Implement Clean Architecture with Domain-Driven Design for {DOMAIN} platforms, using {TECH_STACK} with GraphQL API-first approach.

## Consequences
- **Positive**: Clear separation of concerns, testability, scalability
- **Negative**: Initial complexity, learning curve for team
- **Mitigation**: Comprehensive documentation and training
```

#### **Implementation Checklist**
- [ ] Clean Architecture layers implemented
- [ ] GraphQL API with real-time subscriptions
- [ ] Database design optimized for {DOMAIN}
- [ ] Enterprise system integration configured
- [ ] {INDUSTRY_STANDARDS} compliance implemented
- [ ] Performance optimization applied
- [ ] Security patterns implemented
- [ ] Comprehensive testing framework
- [ ] Documentation and API reference
- [ ] Deployment automation configured

---

## Integration Points

### **Copilot Workflow Integration**

This prompt integrates with other Copilot Architecture Package components:

#### **Follow-up Prompts**
1. **API Design**: Use `api-design-prompt` to implement GraphQL schemas
2. **Database Integration**: Use `database-integration-prompt` for data layer
3. **Real-time Systems**: Use `real-time-systems-prompt` for WebSocket implementation
4. **AI Integration**: Use `ai-integration-prompt` for intelligent features
5. **Enterprise Integration**: Use `enterprise-integration-prompt` for business systems
6. **Security**: Use `security-compliance-prompt` for {INDUSTRY_STANDARDS} compliance

#### **Tool Set Activation**
- **Platform Toolkit**: For {DOMAIN}-specific development tools
- **Enterprise Integration Suite**: For business system connectivity
- **AI Services Package**: For intelligent {DOMAIN} features
- **Performance Optimization Suite**: For scalability and optimization

#### **Mode Recommendations**
- **Architecture Mode**: For platform design and planning
- **Rapid Prototype Mode**: For MVP development
- **Production Ready Mode**: For enterprise deployment
- **Performance Optimization Mode**: For scalability requirements

---

**Use this prompt to generate complete, production-ready {DOMAIN} platforms that replicate the architectural excellence and business success of {SUCCESS_MODEL}. Every generated platform should include enterprise-grade security, real-time capabilities, comprehensive testing, and seamless integration with {BUSINESS_DOMAIN} systems.**
