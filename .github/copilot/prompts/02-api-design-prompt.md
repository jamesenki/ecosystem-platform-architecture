# 🔌 API Design Prompt

## Purpose

This prompt provides comprehensive guidance for designing GraphQL APIs optimized for {DOMAIN} platforms. It implements proven API patterns from the {SUCCESS_MODEL}, focusing on developer experience, performance, and enterprise integration capabilities.

## Scope

### **Core API Design**
- GraphQL schema design for {DOMAIN} entities
- Query optimization and performance patterns
- Mutation design for {BUSINESS_DOMAIN} operations
- Subscription implementation for real-time {DOMAIN} updates
- Input validation and error handling strategies

### **Integration Patterns**
- Enterprise system API integration
- Third-party service connectivity
- Authentication and authorization layers
- Rate limiting and security controls
- API versioning and evolution strategies

### **Developer Experience**
- Interactive API documentation
- SDK generation and client tooling
- Testing and debugging capabilities
- Performance monitoring and analytics
- Error reporting and diagnostics

---

## Implementation Guidance

### **GraphQL Schema Architecture**

Design GraphQL schemas that reflect {DOMAIN} business logic and follow {SUCCESS_MODEL} patterns:

#### **Core {DOMAIN} Types**
```graphql
# Primary {DOMAIN} Entity Types
type {DOMAIN}Entity {
  """Unique identifier for the {DOMAIN} entity"""
  id: ID!
  
  """Business-specific fields based on {SUCCESS_MODEL} patterns"""
  name: String!
  description: String
  status: {DOMAIN}EntityStatus!
  
  """User relationships for {USER_TYPES}"""
  owner: User!
  collaborators: [User!]!
  
  """Enterprise integration fields"""
  externalIds: ExternalIdMapping!
  syncStatus: EnterpriseSyncStatus!
  
  """Audit and compliance fields for {INDUSTRY_STANDARDS}"""
  createdAt: DateTime!
  updatedAt: DateTime!
  createdBy: User!
  updatedBy: User!
  version: Int!
  
  """Extensible metadata for {DOMAIN} customization"""
  metadata: {DOMAIN}Metadata
  
  """Related entities and associations"""
  related{DOMAIN}Entities: [{DOMAIN}Entity!]!
  dependencies: [Dependency!]!
}

enum {DOMAIN}EntityStatus {
  DRAFT
  ACTIVE
  SUSPENDED
  ARCHIVED
  # Add {DOMAIN}-specific statuses
}

type {DOMAIN}Metadata {
  """Custom fields for {BUSINESS_DOMAIN} requirements"""
  customFields: JSON
  
  """Integration metadata"""
  tags: [String!]!
  categories: [String!]!
  
  """Performance and analytics data"""
  metrics: {DOMAIN}Metrics
}
```

#### **Query Patterns for {DOMAIN}**
```graphql
type Query {
  """Get single {DOMAIN} entity with user context"""
  {DOMAIN_ENTITY_LOWERCASE}(
    id: ID!
    includeRelated: Boolean = false
  ): {DOMAIN}Entity
  
  """List {DOMAIN} entities with advanced filtering"""
  {DOMAIN_ENTITY_LOWERCASE}s(
    filter: {DOMAIN}EntityFilter
    sort: {DOMAIN}EntitySort
    pagination: PaginationInput
  ): {DOMAIN}EntityConnection!
  
  """Search {DOMAIN} entities with full-text search"""
  search{DOMAIN}Entities(
    query: String!
    filter: {DOMAIN}EntityFilter
    pagination: PaginationInput
  ): {DOMAIN}EntitySearchResult!
  
  """Get {DOMAIN} analytics and metrics"""
  {DOMAIN_ENTITY_LOWERCASE}Analytics(
    entityId: ID
    dateRange: DateRange!
    metrics: [{DOMAIN}MetricType!]!
  ): {DOMAIN}Analytics!
  
  """Enterprise integration queries"""
  enterprise{DOMAIN}Data(
    systemId: String!
    entityType: String!
    externalId: String!
  ): EnterpriseDataResult!
}

# Advanced filtering for {DOMAIN} entities
input {DOMAIN}EntityFilter {
  """Basic filters"""
  ids: [ID!]
  status: [{DOMAIN}EntityStatus!]
  
  """User-based filters"""
  ownerId: ID
  collaboratorId: ID
  
  """Date range filters"""
  createdAt: DateRangeFilter
  updatedAt: DateRangeFilter
  
  """Text search filters"""
  nameContains: String
  descriptionContains: String
  
  """Metadata filters"""
  tags: [String!]
  categories: [String!]
  customFields: JSONFilter
  
  """{DOMAIN}-specific filters based on {SUCCESS_MODEL}"""
  {DOMAIN_SPECIFIC_FILTERS}
}

# Connection pattern for pagination
type {DOMAIN}EntityConnection {
  edges: [{DOMAIN}EntityEdge!]!
  pageInfo: PageInfo!
  totalCount: Int!
  
  """Aggregations for {DOMAIN} analytics"""
  aggregations: {DOMAIN}EntityAggregations
}

type {DOMAIN}EntityEdge {
  node: {DOMAIN}Entity!
  cursor: String!
}
```

#### **Mutation Patterns for {DOMAIN} Operations**
```graphql
type Mutation {
  """Create new {DOMAIN} entity"""
  create{DOMAIN}Entity(
    input: Create{DOMAIN}EntityInput!
  ): Create{DOMAIN}EntityResult!
  
  """Update existing {DOMAIN} entity"""
  update{DOMAIN}Entity(
    id: ID!
    input: Update{DOMAIN}EntityInput!
  ): Update{DOMAIN}EntityResult!
  
  """Bulk operations for {DOMAIN} entities"""
  bulk{DOMAIN}Operations(
    operations: [Bulk{DOMAIN}Operation!]!
  ): Bulk{DOMAIN}OperationResult!
  
  """Enterprise integration mutations"""
  sync{DOMAIN}EntityToEnterprise(
    entityId: ID!
    targetSystems: [String!]!
  ): EnterpriseSyncResult!
  
  """{DOMAIN}-specific business operations"""
  {DOMAIN_SPECIFIC_MUTATIONS}
}

# Input types with validation
input Create{DOMAIN}EntityInput {
  """Required fields"""
  name: String! @constraint(minLength: 1, maxLength: 255)
  
  """Optional fields with defaults"""
  description: String @constraint(maxLength: 2000)
  status: {DOMAIN}EntityStatus = DRAFT
  
  """User assignments"""
  collaboratorIds: [ID!]! = []
  
  """Enterprise integration"""
  externalIds: ExternalIdMappingInput
  
  """Extensible metadata"""
  metadata: {DOMAIN}MetadataInput
  
  """{DOMAIN}-specific fields"""
  {DOMAIN_SPECIFIC_FIELDS}
}

# Result types with comprehensive error handling
type Create{DOMAIN}EntityResult {
  success: Boolean!
  entity: {DOMAIN}Entity
  errors: [ValidationError!]!
  
  """Operation metadata"""
  operationId: String!
  timestamp: DateTime!
  
  """Enterprise integration results"""
  enterpriseSync: EnterpriseSyncResult
}

type ValidationError {
  field: String!
  code: String!
  message: String!
  suggestedFix: String
}
```

#### **Real-time Subscription Patterns**
```graphql
type Subscription {
  """{DOMAIN} entity updates for user context"""
  {DOMAIN_ENTITY_LOWERCASE}Updates(
    filter: {DOMAIN}EntitySubscriptionFilter!
  ): {DOMAIN}EntityUpdate!
  
  """Real-time analytics for {DOMAIN} dashboards"""
  {DOMAIN_ENTITY_LOWERCASE}Analytics(
    entityIds: [ID!]!
    metrics: [{DOMAIN}MetricType!]!
  ): {DOMAIN}AnalyticsUpdate!
  
  """Enterprise system notifications"""
  enterpriseNotifications(
    systems: [String!]!
    entityTypes: [String!]!
  ): EnterpriseNotification!
  
  """{DOMAIN}-specific real-time events"""
  {DOMAIN_SPECIFIC_SUBSCRIPTIONS}
}

type {DOMAIN}EntityUpdate {
  """Operation type"""
  operation: OperationType!
  
  """Updated entity"""
  entity: {DOMAIN}Entity!
  
  """Change metadata"""
  changeId: String!
  timestamp: DateTime!
  userId: ID!
  
  """Previous values for tracking changes"""
  previousValues: {DOMAIN}EntityPreviousValues
}

enum OperationType {
  CREATED
  UPDATED
  DELETED
  ARCHIVED
  # Add {DOMAIN}-specific operations
}
```

### **Resolver Implementation Patterns**

Implement GraphQL resolvers following {SUCCESS_MODEL} clean architecture:

#### **Query Resolvers**
```python
@strawberry.type
class {DOMAIN}QueryResolver:
    """
    GraphQL query resolver for {DOMAIN} entities.
    Implements patterns from {SUCCESS_MODEL}.
    """
    
    @strawberry.field
    async def {DOMAIN_ENTITY_LOWERCASE}(
        self, 
        info: Info,
        id: str,
        include_related: bool = False
    ) -> Optional[{DOMAIN}Entity]:
        """Get single {DOMAIN} entity with authorization"""
        
        # Get user context and validate permissions
        user = await self.get_authenticated_user(info)
        await self.validate_read_permission(user, id)
        
        # Get domain service through dependency injection
        service = await self.get_{DOMAIN_ENTITY_LOWERCASE}_service()
        
        # Fetch entity with user context
        domain_entity = await service.get_entity(
            entity_id=id,
            user_context=user,
            include_related=include_related
        )
        
        if not domain_entity:
            return None
        
        # Transform domain entity to GraphQL type
        return self.map_domain_to_graphql(domain_entity)
    
    @strawberry.field
    async def {DOMAIN_ENTITY_LOWERCASE}s(
        self,
        info: Info,
        filter: Optional[{DOMAIN}EntityFilter] = None,
        sort: Optional[{DOMAIN}EntitySort] = None,
        pagination: Optional[PaginationInput] = None
    ) -> {DOMAIN}EntityConnection:
        """List {DOMAIN} entities with filtering and pagination"""
        
        user = await self.get_authenticated_user(info)
        service = await self.get_{DOMAIN_ENTITY_LOWERCASE}_service()
        
        # Apply user-specific filters for security
        user_filter = await self.apply_user_filter(filter, user)
        
        # Execute query with domain service
        result = await service.list_entities(
            filter=user_filter,
            sort=sort or {DOMAIN}EntitySort.UPDATED_AT_DESC,
            pagination=pagination or PaginationInput(first=20)
        )
        
        # Transform to GraphQL connection type
        return {DOMAIN}EntityConnection(
            edges=[
                {DOMAIN}EntityEdge(
                    node=self.map_domain_to_graphql(entity),
                    cursor=entity.cursor
                )
                for entity in result.entities
            ],
            page_info=PageInfo(
                has_next_page=result.has_next_page,
                has_previous_page=result.has_previous_page,
                start_cursor=result.start_cursor,
                end_cursor=result.end_cursor
            ),
            total_count=result.total_count,
            aggregations=await self.calculate_aggregations(result)
        )
```

#### **Mutation Resolvers**
```python
@strawberry.type
class {DOMAIN}MutationResolver:
    """
    GraphQL mutation resolver for {DOMAIN} operations.
    Implements business logic from {SUCCESS_MODEL}.
    """
    
    @strawberry.mutation
    async def create_{DOMAIN_ENTITY_LOWERCASE}(
        self,
        info: Info,
        input: Create{DOMAIN}EntityInput
    ) -> Create{DOMAIN}EntityResult:
        """Create new {DOMAIN} entity with validation"""
        
        user = await self.get_authenticated_user(info)
        await self.validate_create_permission(user)
        
        try:
            # Validate input according to {INDUSTRY_STANDARDS}
            validation_result = await self.validate_input(input, user)
            if not validation_result.valid:
                return Create{DOMAIN}EntityResult(
                    success=False,
                    errors=validation_result.errors
                )
            
            # Get domain service
            service = await self.get_{DOMAIN_ENTITY_LOWERCASE}_service()
            
            # Create entity through domain service
            create_command = Create{DOMAIN}EntityCommand(
                **input.__dict__,
                user_id=user.id,
                operation_id=str(uuid.uuid4())
            )
            
            domain_entity = await service.create_entity(create_command)
            
            # Enterprise integration
            enterprise_result = await self.sync_to_enterprise_systems(
                domain_entity, input.enterprise_systems or []
            )
            
            # Publish domain event
            await self.publish_entity_created_event(domain_entity, user)
            
            return Create{DOMAIN}EntityResult(
                success=True,
                entity=self.map_domain_to_graphql(domain_entity),
                errors=[],
                operation_id=create_command.operation_id,
                timestamp=datetime.utcnow(),
                enterprise_sync=enterprise_result
            )
            
        except ValidationError as e:
            return Create{DOMAIN}EntityResult(
                success=False,
                errors=[ValidationError(
                    field=e.field,
                    code=e.code,
                    message=e.message,
                    suggested_fix=e.suggested_fix
                )]
            )
        except Exception as e:
            logger.error(f"Failed to create {DOMAIN} entity: {e}")
            return Create{DOMAIN}EntityResult(
                success=False,
                errors=[ValidationError(
                    field="general",
                    code="INTERNAL_ERROR",
                    message="An unexpected error occurred",
                    suggested_fix="Please try again or contact support"
                )]
            )
```

#### **Subscription Resolvers**
```python
@strawberry.type
class {DOMAIN}SubscriptionResolver:
    """
    GraphQL subscription resolver for real-time {DOMAIN} updates.
    Implements real-time patterns from {SUCCESS_MODEL}.
    """
    
    @strawberry.subscription
    async def {DOMAIN_ENTITY_LOWERCASE}_updates(
        self,
        info: Info,
        filter: {DOMAIN}EntitySubscriptionFilter
    ) -> AsyncGenerator[{DOMAIN}EntityUpdate, None]:
        """Real-time {DOMAIN} entity updates"""
        
        user = await self.get_authenticated_user(info)
        await self.validate_subscription_permission(user, filter)
        
        # Create change stream pipeline with user filtering
        pipeline = await self.build_change_stream_pipeline(filter, user)
        
        try:
            # Monitor database changes
            async with self.database.{DOMAIN_ENTITY_COLLECTION}.watch(
                pipeline,
                full_document="updateLookup"
            ) as stream:
                async for change in stream:
                    # Transform change to domain event
                    domain_event = await self.transform_change_to_event(change)
                    
                    # Apply business rules
                    if await self.should_notify_user(domain_event, user, filter):
                        # Transform to GraphQL type
                        update = {DOMAIN}EntityUpdate(
                            operation=self.map_operation_type(change["operationType"]),
                            entity=self.map_domain_to_graphql(domain_event.entity),
                            change_id=change["_id"]["_data"],
                            timestamp=domain_event.timestamp,
                            user_id=domain_event.user_id,
                            previous_values=self.extract_previous_values(change)
                        )
                        
                        yield update
                        
        except Exception as e:
            logger.error(f"{DOMAIN} subscription error: {e}")
            await self.handle_subscription_error(e, info)
```

### **Performance Optimization**

Implement performance patterns from {SUCCESS_MODEL}:

#### **Query Optimization**
```python
# DataLoader pattern for N+1 query prevention
class {DOMAIN}DataLoader:
    """
    DataLoader implementation for {DOMAIN} entities.
    Prevents N+1 queries and optimizes database access.
    """
    
    def __init__(self, database: Database):
        self.database = database
        self.entity_loader = DataLoader(self.batch_load_entities)
        self.related_loader = DataLoader(self.batch_load_related)
    
    async def batch_load_entities(self, entity_ids: List[str]) -> List[{DOMAIN}Entity]:
        """Batch load {DOMAIN} entities"""
        
        # Single database query for multiple entities
        entities = await self.database.{DOMAIN_ENTITY_COLLECTION}.find({
            "id": {"$in": entity_ids}
        }).to_list()
        
        # Create lookup map
        entity_map = {entity["id"]: entity for entity in entities}
        
        # Return in same order as requested
        return [
            self.map_document_to_domain(entity_map.get(id))
            for id in entity_ids
        ]
    
    async def batch_load_related(
        self, 
        entity_ids: List[str]
    ) -> List[List[{DOMAIN}Entity]]:
        """Batch load related entities"""
        
        # Single aggregation query for all related entities
        pipeline = [
            {"$match": {"parent_id": {"$in": entity_ids}}},
            {"$group": {
                "_id": "$parent_id",
                "related": {"$push": "$$ROOT"}
            }}
        ]
        
        results = await self.database.{DOMAIN_ENTITY_COLLECTION}.aggregate(
            pipeline
        ).to_list()
        
        # Create lookup map
        related_map = {result["_id"]: result["related"] for result in results}
        
        # Return in same order as requested
        return [
            [self.map_document_to_domain(doc) for doc in related_map.get(id, [])]
            for id in entity_ids
        ]
```

#### **Caching Strategy**
```python
# GraphQL response caching
class {DOMAIN}ResponseCache:
    """
    Implements GraphQL response caching for {DOMAIN} queries.
    Based on {SUCCESS_MODEL} caching patterns.
    """
    
    def __init__(self, redis_client: Redis):
        self.redis = redis_client
        self.default_ttl = 300  # 5 minutes
    
    async def get_cached_response(
        self, 
        query_hash: str, 
        user_id: str
    ) -> Optional[dict]:
        """Get cached GraphQL response"""
        
        cache_key = f"{DOMAIN}:query:{query_hash}:{user_id}"
        cached_data = await self.redis.get(cache_key)
        
        if cached_data:
            return json.loads(cached_data)
        
        return None
    
    async def cache_response(
        self,
        query_hash: str,
        user_id: str,
        response: dict,
        ttl: Optional[int] = None
    ):
        """Cache GraphQL response with user context"""
        
        cache_key = f"{DOMAIN}:query:{query_hash}:{user_id}"
        ttl = ttl or self.default_ttl
        
        await self.redis.setex(
            cache_key,
            ttl,
            json.dumps(response, default=str)
        )
    
    async def invalidate_entity_cache(self, entity_id: str):
        """Invalidate cache when entity changes"""
        
        # Find all cache keys related to this entity
        pattern = f"{DOMAIN}:query:*"
        keys = await self.redis.keys(pattern)
        
        # Remove keys that might contain this entity
        if keys:
            await self.redis.delete(*keys)
```

---

## Quality Criteria

### **API Quality Standards**

Ensure APIs meet {SUCCESS_MODEL} quality standards:

#### **Performance Requirements**
- **Query Response Time**: <100ms for simple queries, <500ms for complex aggregations
- **Mutation Response Time**: <200ms for create/update operations
- **Subscription Latency**: <50ms for real-time updates
- **Cache Hit Rate**: >80% for frequently accessed data
- **Database Connections**: Efficient connection pooling and management

#### **Security Standards**
- **Authentication**: JWT tokens with refresh mechanism
- **Authorization**: Field-level permissions based on user roles
- **Input Validation**: Comprehensive validation for all inputs
- **Rate Limiting**: API rate limiting per user/IP
- **Audit Logging**: Complete audit trail for all mutations

#### **Developer Experience**
- **Schema Documentation**: 100% field documentation coverage
- **Error Messages**: Clear, actionable error messages
- **Type Safety**: Full TypeScript/Python type definitions
- **Testing**: Comprehensive test coverage for all resolvers
- **Monitoring**: Real-time API performance monitoring

---

## Integration Points

### **Copilot Workflow Integration**

This prompt integrates with other components:

#### **Follow-up Prompts**
1. **Real-time Systems**: Implement WebSocket subscriptions
2. **Database Integration**: Optimize database queries and schemas
3. **Security Compliance**: Implement {INDUSTRY_STANDARDS} security
4. **Testing Automation**: Create comprehensive API tests
5. **Documentation**: Generate interactive API documentation

#### **Tool Set Activation**
- **Platform Toolkit**: For {DOMAIN}-specific API patterns
- **Developer Experience Kit**: For API tooling and documentation
- **Performance Optimization Suite**: For API performance tuning
- **Security Toolkit**: For API security implementation

#### **Mode Recommendations**
- **Architecture Mode**: For API design decisions
- **Performance Optimization Mode**: For API optimization
- **Security Mode**: For security-focused API development
- **Testing Mode**: For comprehensive API testing

---

**Use this prompt to create GraphQL APIs that provide excellent developer experience, enterprise-grade performance, and seamless integration with {BUSINESS_DOMAIN} systems, following the proven patterns that made {SUCCESS_MODEL} successful.**
