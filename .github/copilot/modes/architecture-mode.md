# 🏗️ Architecture Mode - Universal Best Practices

## Purpose
This mode establishes foundational architectural principles and best practices that apply across all domains and platform types. It provides pre-configured standards that can be enhanced with domain-specific requirements.

## Mode Activation
**Trigger**: When beginning any architectural design, system planning, or foundational development work.

**Example Activations**:
- "Design the system architecture"
- "Plan the platform foundation"
- "Apply architectural best practices"
- "Set up the foundational structure"

---

## Universal Architecture Principles

### **SOLID Principles (Pre-Configured)**
```typescript
// Single Responsibility Principle
class UserService {
  // Only handles user-related operations
  async createUser(userData: UserData): Promise<User> {}
  async updateUser(userId: string, updates: UserUpdates): Promise<User> {}
}

class UserNotificationService {
  // Only handles user notifications
  async sendWelcomeEmail(user: User): Promise<void> {}
  async sendPasswordReset(user: User): Promise<void> {}
}

// Open/Closed Principle - Extensible without modification
interface PaymentProcessor {
  processPayment(amount: number, method: PaymentMethod): Promise<PaymentResult>;
}

class StripePaymentProcessor implements PaymentProcessor {
  async processPayment(amount: number, method: PaymentMethod): Promise<PaymentResult> {
    // Stripe-specific implementation
  }
}

// Dependency Inversion - Depend on abstractions
class OrderService {
  constructor(
    private paymentProcessor: PaymentProcessor, // Abstract interface
    private inventoryService: InventoryService,
    private notificationService: NotificationService
  ) {}
}
```

### **12-Factor App Methodology (Pre-Configured)**
```yaml
# Environment Configuration
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  # I. Codebase - One codebase tracked in revision control
  # II. Dependencies - Explicitly declare and isolate dependencies
  DATABASE_URL: "postgresql://user:pass@localhost:5432/dbname"
  REDIS_URL: "redis://localhost:6379"
  
  # III. Config - Store config in the environment
  JWT_SECRET: "${JWT_SECRET}"
  API_KEY: "${API_KEY}"
  
  # IV. Backing services - Treat backing services as attached resources
  PAYMENT_SERVICE_URL: "${PAYMENT_SERVICE_URL}"
  EMAIL_SERVICE_URL: "${EMAIL_SERVICE_URL}"
  
  # XI. Logs - Treat logs as event streams
  LOG_LEVEL: "info"
  LOG_FORMAT: "json"
```

### **API-First Design (Pre-Configured)**
```yaml
# OpenAPI 3.0 Specification Template
openapi: 3.0.3
info:
  title: Platform API
  version: 1.0.0
  description: RESTful API following best practices

paths:
  /api/v1/users:
    get:
      summary: List users
      parameters:
        - name: page
          in: query
          schema:
            type: integer
            default: 1
        - name: limit
          in: query
          schema:
            type: integer
            default: 20
            maximum: 100
      responses:
        '200':
          description: Successful response
          content:
            application/json:
              schema:
                type: object
                properties:
                  data:
                    type: array
                    items:
                      $ref: '#/components/schemas/User'
                  pagination:
                    $ref: '#/components/schemas/Pagination'

components:
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
  schemas:
    User:
      type: object
      required:
        - id
        - email
        - createdAt
      properties:
        id:
          type: string
          format: uuid
        email:
          type: string
          format: email
        createdAt:
          type: string
          format: date-time
```

### **Microservices Architecture (Pre-Configured)**
```typescript
// Service Decomposition Pattern
interface ServiceBoundary {
  domain: string;
  responsibilities: string[];
  dataOwnership: string[];
  apis: APIContract[];
}

// Example service boundaries
const USER_SERVICE: ServiceBoundary = {
  domain: "User Management",
  responsibilities: [
    "User authentication",
    "Profile management", 
    "User preferences"
  ],
  dataOwnership: ["users", "user_profiles", "user_sessions"],
  apis: ["/api/v1/users", "/api/v1/auth"]
};

const ORDER_SERVICE: ServiceBoundary = {
  domain: "Order Management",
  responsibilities: [
    "Order creation",
    "Order processing",
    "Order status tracking"
  ],
  dataOwnership: ["orders", "order_items", "order_status"],
  apis: ["/api/v1/orders"]
};

// Inter-service communication
class EventBus {
  async publish(event: DomainEvent): Promise<void> {
    // Async event publishing for loose coupling
  }
  
  async subscribe(eventType: string, handler: EventHandler): Promise<void> {
    // Event subscription for service coordination
  }
}
```

### **Event-Driven Architecture (Pre-Configured)**
```typescript
// Domain Events
interface DomainEvent {
  id: string;
  type: string;
  aggregateId: string;
  version: number;
  timestamp: Date;
  data: any;
}

// Event Store Pattern
class EventStore {
  async saveEvents(aggregateId: string, events: DomainEvent[]): Promise<void> {
    // Store events for replay and audit
  }
  
  async getEvents(aggregateId: string): Promise<DomainEvent[]> {
    // Retrieve event history
  }
}

// Event Sourcing
class UserAggregate {
  private events: DomainEvent[] = [];
  
  createUser(userData: UserData): void {
    const event: DomainEvent = {
      id: generateId(),
      type: 'UserCreated',
      aggregateId: userData.id,
      version: 1,
      timestamp: new Date(),
      data: userData
    };
    this.events.push(event);
  }
}

// CQRS Pattern
interface CommandHandler<T> {
  handle(command: T): Promise<void>;
}

interface QueryHandler<T, R> {
  handle(query: T): Promise<R>;
}

class CreateUserCommandHandler implements CommandHandler<CreateUserCommand> {
  async handle(command: CreateUserCommand): Promise<void> {
    // Handle write operations
  }
}

class GetUserQueryHandler implements QueryHandler<GetUserQuery, User> {
  async handle(query: GetUserQuery): Promise<User> {
    // Handle read operations
  }
}
```

---

## Cloud-Native Patterns (Pre-Configured)

### **Containerization Standards**
```dockerfile
# Multi-stage Docker build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS runtime
WORKDIR /app

# Security: Run as non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Copy application
COPY --from=builder /app/node_modules ./node_modules
COPY . .

USER nextjs
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

CMD ["npm", "start"]
```

### **Kubernetes Deployment Pattern**
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: app-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: platform-app
  template:
    metadata:
      labels:
        app: platform-app
    spec:
      containers:
      - name: app
        image: platform-app:latest
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: app-service
spec:
  selector:
    app: platform-app
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
  type: ClusterIP
```

---

## Data Architecture Patterns (Pre-Configured)

### **Database Per Service**
```typescript
// Each service owns its data
class UserDatabase {
  private connection: DatabaseConnection;
  
  async createUser(user: User): Promise<void> {
    // User service owns user data
  }
}

class OrderDatabase {
  private connection: DatabaseConnection;
  
  async createOrder(order: Order): Promise<void> {
    // Order service owns order data
  }
}

// Cross-service data access via APIs only
class OrderService {
  constructor(
    private orderDatabase: OrderDatabase,
    private userApiClient: UserApiClient // API call, not direct DB access
  ) {}
  
  async createOrder(orderData: CreateOrderData): Promise<Order> {
    // Validate user exists via API
    const user = await this.userApiClient.getUser(orderData.userId);
    
    // Create order in own database
    return await this.orderDatabase.createOrder({
      ...orderData,
      userEmail: user.email
    });
  }
}
```

### **Saga Pattern for Distributed Transactions**
```typescript
// Orchestration-based Saga
class OrderSaga {
  async processOrder(orderData: OrderData): Promise<void> {
    try {
      // Step 1: Reserve inventory
      await this.inventoryService.reserveItems(orderData.items);
      
      // Step 2: Process payment
      await this.paymentService.processPayment(orderData.payment);
      
      // Step 3: Create order
      await this.orderService.createOrder(orderData);
      
      // Step 4: Send confirmation
      await this.notificationService.sendConfirmation(orderData.userId);
      
    } catch (error) {
      // Compensating actions
      await this.inventoryService.releaseReservation(orderData.items);
      await this.paymentService.refundPayment(orderData.payment);
      throw error;
    }
  }
}
```

---

## Security Architecture (Pre-Configured)

### **Zero-Trust Network**
```typescript
// Service-to-service authentication
class ServiceAuthenticator {
  async authenticateService(request: ServiceRequest): Promise<ServiceIdentity> {
    const token = request.headers.authorization;
    const serviceIdentity = await this.validateServiceToken(token);
    
    if (!serviceIdentity) {
      throw new UnauthorizedError('Invalid service token');
    }
    
    return serviceIdentity;
  }
  
  async authorizeAction(
    service: ServiceIdentity, 
    resource: string, 
    action: string
  ): Promise<boolean> {
    return await this.rbacService.hasPermission(
      service.id, 
      resource, 
      action
    );
  }
}

// API Gateway with authentication
class APIGateway {
  async routeRequest(request: Request): Promise<Response> {
    // 1. Authenticate request
    const user = await this.authService.authenticate(request);
    
    // 2. Authorize action
    const authorized = await this.authService.authorize(
      user, 
      request.path, 
      request.method
    );
    
    if (!authorized) {
      return new Response('Forbidden', { status: 403 });
    }
    
    // 3. Route to service
    return await this.routeToService(request);
  }
}
```

---

## Observability Architecture (Pre-Configured)

### **Structured Logging**
```typescript
// Structured logging configuration
const logger = winston.createLogger({
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: {
    service: process.env.SERVICE_NAME,
    version: process.env.SERVICE_VERSION,
    environment: process.env.NODE_ENV
  },
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/app.log' })
  ]
});

// Request correlation
class RequestCorrelator {
  generateCorrelationId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  
  middleware(req: Request, res: Response, next: NextFunction): void {
    const correlationId = req.headers['x-correlation-id'] || this.generateCorrelationId();
    
    req.correlationId = correlationId;
    res.setHeader('x-correlation-id', correlationId);
    
    // Add to logger context
    logger.defaultMeta.correlationId = correlationId;
    
    next();
  }
}
```

### **Distributed Tracing**
```typescript
// OpenTelemetry configuration
import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';

const sdk = new NodeSDK({
  instrumentations: [getNodeAutoInstrumentations()],
  serviceName: process.env.SERVICE_NAME,
  serviceVersion: process.env.SERVICE_VERSION,
});

sdk.start();

// Custom spans
class UserService {
  async createUser(userData: UserData): Promise<User> {
    const span = trace.getActiveSpan();
    span?.setAttributes({
      'user.email': userData.email,
      'operation': 'create_user'
    });
    
    try {
      const user = await this.repository.create(userData);
      span?.setStatus({ code: SpanStatusCode.OK });
      return user;
    } catch (error) {
      span?.setStatus({ 
        code: SpanStatusCode.ERROR, 
        message: error.message 
      });
      throw error;
    }
  }
}
```

---

## Performance Architecture (Pre-Configured)

### **Caching Strategy**
```typescript
// Multi-level caching
class CacheManager {
  constructor(
    private l1Cache: MemoryCache,    // In-memory cache
    private l2Cache: RedisCache,     // Distributed cache
    private l3Cache: CDNCache        // Edge cache
  ) {}
  
  async get<T>(key: string): Promise<T | null> {
    // Try L1 cache first
    let value = await this.l1Cache.get<T>(key);
    if (value) return value;
    
    // Try L2 cache
    value = await this.l2Cache.get<T>(key);
    if (value) {
      await this.l1Cache.set(key, value, 300); // 5 min TTL
      return value;
    }
    
    return null;
  }
  
  async set<T>(key: string, value: T, ttl: number): Promise<void> {
    await Promise.all([
      this.l1Cache.set(key, value, Math.min(ttl, 300)),
      this.l2Cache.set(key, value, ttl)
    ]);
  }
}

// Query optimization
class Repository {
  async findUsers(filters: UserFilters): Promise<User[]> {
    const cacheKey = `users:${JSON.stringify(filters)}`;
    
    let users = await this.cache.get<User[]>(cacheKey);
    if (users) return users;
    
    // Optimized query with proper indexing
    users = await this.db.query(`
      SELECT u.id, u.email, u.created_at
      FROM users u
      WHERE u.status = $1
      AND u.created_at >= $2
      ORDER BY u.created_at DESC
      LIMIT $3 OFFSET $4
    `, [filters.status, filters.since, filters.limit, filters.offset]);
    
    await this.cache.set(cacheKey, users, 300);
    return users;
  }
}
```

---

## Domain-Specific Customization Points

When applying this architecture mode, customize these areas based on your specific domain:

### **Technology Stack Selection**
```typescript
// Customize based on requirements
interface TechnologyStack {
  frontend: 'React' | 'Vue' | 'Angular' | 'Svelte';
  backend: 'Node.js' | '.NET' | 'Java' | 'Python' | 'Go';
  database: 'PostgreSQL' | 'MySQL' | 'MongoDB' | 'DynamoDB';
  cache: 'Redis' | 'Memcached' | 'In-Memory';
  messageQueue: 'RabbitMQ' | 'Apache Kafka' | 'Azure Service Bus';
  monitoring: 'Application Insights' | 'Datadog' | 'New Relic';
}
```

### **Compliance Overlays**
```typescript
// Add industry-specific compliance
interface ComplianceConfig {
  dataProtection: 'GDPR' | 'CCPA' | 'HIPAA' | 'PCI-DSS';
  auditRequirements: string[];
  dataRetention: RetentionPolicy;
  encryptionStandards: EncryptionConfig;
}
```

### **Integration Patterns**
```typescript
// Customize for enterprise systems
interface IntegrationConfig {
  enterpriseSystems: ('SAP' | 'ServiceNow' | 'Salesforce' | 'Oracle')[];
  authenticationMethods: ('OAuth2' | 'SAML' | 'API-Key' | 'Certificate')[];
  dataFormats: ('JSON' | 'XML' | 'EDI' | 'HL7-FHIR')[];
}
```

This architecture mode provides a solid foundation of best practices that can be enhanced with domain-specific requirements while maintaining consistency across all projects.
