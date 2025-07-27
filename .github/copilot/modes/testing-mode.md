# 🧪 Testing Mode

## Purpose

This mode prioritizes comprehensive testing strategies and quality assurance for {DOMAIN} platforms. When activated, all development follows test-driven approaches, includes extensive test coverage, and implements automated quality gates to ensure reliable, maintainable code that meets {SUCCESS_MODEL} requirements.

## Mode Activation

**Trigger**: When the user requests testing-focused development, mentions quality assurance, test coverage, or when implementing critical functionality.

**Example Activations**:
- "Write comprehensive tests for this feature"
- "Implement TDD for this component"
- "Add integration tests for the {DOMAIN} workflow"
- "Set up automated testing pipeline"

---

## Testing-First Development Principles

### **Testing Pyramid Strategy**

```typescript
// Testing architecture for {DOMAIN} platform
interface {DOMAIN}TestingArchitecture {
  // Unit Tests (70% of total tests)
  unitTests: {
    framework: 'jest' | 'vitest';
    coverage: {
      statements: 90;
      branches: 85;
      functions: 90;
      lines: 90;
    };
    patterns: UnitTestPatterns;
    mocking: MockingStrategy;
  };
  
  // Integration Tests (20% of total tests)
  integrationTests: {
    framework: 'jest' | 'cypress';
    database: 'testcontainers';
    api: 'supertest';
    realTime: 'websocket-testing';
    patterns: IntegrationTestPatterns;
  };
  
  // End-to-End Tests (10% of total tests)
  e2eTests: {
    framework: 'playwright' | 'cypress';
    browsers: ['chromium', 'firefox', 'webkit'];
    devices: ['desktop', 'tablet', 'mobile'];
    patterns: E2ETestPatterns;
  };
  
  // Specialized Testing
  specializedTests: {
    performance: 'lighthouse-ci';
    accessibility: 'axe-core';
    visual: 'chromatic';
    security: 'owasp-zap';
    mutation: 'stryker';
  };
}

// Test configuration for {DOMAIN}
const {DOMAIN}TestConfig: TestConfiguration = {
  // Test environment setup
  environment: {
    database: {
      type: 'mongodb-memory-server',
      config: {
        binary: { version: '6.0.0' },
        instance: { dbName: '{DOMAIN_ENTITY_LOWERCASE}_test' },
        replSet: { count: 3, storageEngine: 'wiredTiger' }
      }
    },
    
    redis: {
      type: 'redis-memory-server',
      config: { port: 6380 }
    },
    
    messageQueue: {
      type: 'mqtt-memory-broker',
      config: { port: 1884 }
    },
    
    externalServices: {
      mockMode: true,
      wiremock: {
        port: 8089,
        mappings: './test/fixtures/wiremock'
      }
    }
  },
  
  // Test data management
  testData: {
    factories: '{DOMAIN}TestDataFactories',
    fixtures: './test/fixtures',
    seedData: './test/seeds',
    cleanup: 'automatic'
  },
  
  // Parallel execution
  parallel: {
    enabled: true,
    workers: 4,
    timeout: 30000,
    retries: 2
  },
  
  // Reporting
  reporting: {
    coverage: ['text', 'html', 'lcov', 'json'],
    junit: true,
    allure: true,
    dashboard: 'test-results-dashboard'
  }
};
```

### **Test-Driven Development (TDD) Implementation**

```typescript
// TDD example for {DOMAIN} entity service
describe('{DOMAIN}EntityService', () => {
  let service: {DOMAIN}EntityService;
  let repository: jest.Mocked<{DOMAIN}EntityRepository>;
  let eventBus: jest.Mocked<EventBus>;
  let validator: jest.Mocked<EntityValidator>;
  
  beforeEach(() => {
    // Setup mocks with proper typing
    repository = createMockRepository();
    eventBus = createMockEventBus();
    validator = createMockValidator();
    
    // Create service with dependencies
    service = new {DOMAIN}EntityService(repository, eventBus, validator);
  });
  
  describe('createEntity', () => {
    it('should create a valid {DOMAIN} entity with all required fields', async () => {
      // Arrange
      const entityData = create{DOMAIN}EntityData({
        name: 'Test Entity',
        type: '{DOMAIN_TYPE_1}',
        configuration: { setting1: 'value1' }
      });
      
      const expectedEntity = create{DOMAIN}Entity({
        ...entityData,
        id: expect.any(String),
        status: 'active',
        createdAt: expect.any(Date),
        version: 1
      });
      
      validator.validate.mockResolvedValue({ isValid: true, errors: [] });
      repository.save.mockResolvedValue(expectedEntity);
      
      // Act
      const result = await service.createEntity(entityData);
      
      // Assert
      expect(result.success).toBe(true);
      expect(result.entity).toEqual(expectedEntity);
      expect(validator.validate).toHaveBeenCalledWith(entityData);
      expect(repository.save).toHaveBeenCalledWith(
        expect.objectContaining({
          name: entityData.name,
          type: entityData.type,
          status: 'active'
        })
      );
      expect(eventBus.publish).toHaveBeenCalledWith(
        expect.objectContaining({
          type: '{DOMAIN_ENTITY_LOWERCASE}_created',
          entityId: result.entity.id
        })
      );
    });
    
    it('should reject creation with invalid data', async () => {
      // Arrange
      const invalidData = create{DOMAIN}EntityData({
        name: '', // Invalid: empty name
        type: 'invalid_type' // Invalid: unknown type
      });
      
      const validationErrors = [
        { field: 'name', message: 'Name is required' },
        { field: 'type', message: 'Invalid entity type' }
      ];
      
      validator.validate.mockResolvedValue({
        isValid: false,
        errors: validationErrors
      });
      
      // Act
      const result = await service.createEntity(invalidData);
      
      // Assert
      expect(result.success).toBe(false);
      expect(result.errors).toEqual(validationErrors);
      expect(repository.save).not.toHaveBeenCalled();
      expect(eventBus.publish).not.toHaveBeenCalled();
    });
    
    it('should handle repository errors gracefully', async () => {
      // Arrange
      const entityData = create{DOMAIN}EntityData();
      const repositoryError = new Error('Database connection failed');
      
      validator.validate.mockResolvedValue({ isValid: true, errors: [] });
      repository.save.mockRejectedValue(repositoryError);
      
      // Act
      const result = await service.createEntity(entityData);
      
      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toBe('Failed to create entity');
      expect(eventBus.publish).not.toHaveBeenCalled();
    });
    
    it('should generate unique entity IDs', async () => {
      // Arrange
      const entityData1 = create{DOMAIN}EntityData({ name: 'Entity 1' });
      const entityData2 = create{DOMAIN}EntityData({ name: 'Entity 2' });
      
      validator.validate.mockResolvedValue({ isValid: true, errors: [] });
      repository.save.mockImplementation(async (entity) => ({
        ...entity,
        id: generateUniqueId(),
        createdAt: new Date()
      }));
      
      // Act
      const [result1, result2] = await Promise.all([
        service.createEntity(entityData1),
        service.createEntity(entityData2)
      ]);
      
      // Assert
      expect(result1.entity.id).not.toBe(result2.entity.id);
      expect(result1.entity.id).toMatch(/^[a-f0-9-]{36}$/); // UUID format
      expect(result2.entity.id).toMatch(/^[a-f0-9-]{36}$/); // UUID format
    });
  });
  
  describe('updateEntity', () => {
    it('should update entity with optimistic concurrency control', async () => {
      // Arrange
      const existingEntity = create{DOMAIN}Entity({ version: 1 });
      const updateData = { name: 'Updated Name' };
      const expectedVersion = 2;
      
      repository.findById.mockResolvedValue(existingEntity);
      repository.updateWithVersion.mockResolvedValue({
        ...existingEntity,
        ...updateData,
        version: expectedVersion,
        updatedAt: new Date()
      });
      
      // Act
      const result = await service.updateEntity(
        existingEntity.id,
        updateData,
        existingEntity.version
      );
      
      // Assert
      expect(result.success).toBe(true);
      expect(result.entity.version).toBe(expectedVersion);
      expect(repository.updateWithVersion).toHaveBeenCalledWith(
        existingEntity.id,
        updateData,
        existingEntity.version
      );
    });
    
    it('should reject updates with stale version', async () => {
      // Arrange
      const entityId = 'test-entity-id';
      const staleVersion = 1;
      const currentVersion = 3;
      const updateData = { name: 'Updated Name' };
      
      repository.updateWithVersion.mockRejectedValue(
        new ConcurrencyConflictError(`Expected version ${staleVersion}, but current version is ${currentVersion}`)
      );
      
      // Act
      const result = await service.updateEntity(entityId, updateData, staleVersion);
      
      // Assert
      expect(result.success).toBe(false);
      expect(result.error).toContain('Concurrency conflict');
      expect(result.currentVersion).toBe(currentVersion);
    });
  });
});
```

### **Integration Testing Patterns**

```typescript
// Integration tests for {DOMAIN} GraphQL API
describe('{DOMAIN} GraphQL API Integration', () => {
  let app: Application;
  let dbContainer: StartedTestContainer;
  let redisContainer: StartedTestContainer;
  let graphqlClient: GraphQLClient;
  
  beforeAll(async () => {
    // Start test containers
    [dbContainer, redisContainer] = await Promise.all([
      startMongoDBContainer(),
      startRedisContainer()
    ]);
    
    // Configure application with test dependencies
    app = await createTestApplication({
      mongodb: {
        uri: dbContainer.getConnectionString(),
        dbName: '{DOMAIN_ENTITY_LOWERCASE}_integration_test'
      },
      redis: {
        host: redisContainer.getHost(),
        port: redisContainer.getMappedPort(6379)
      }
    });
    
    // Create GraphQL client
    graphqlClient = new GraphQLClient(`http://localhost:${app.port}/graphql`);
    
    // Seed test data
    await seedTestData();
  }, 60000);
  
  afterAll(async () => {
    await app.close();
    await Promise.all([
      dbContainer.stop(),
      redisContainer.stop()
    ]);
  });
  
  beforeEach(async () => {
    await cleanupTestData();
  });
  
  describe('Entity Management Workflow', () => {
    it('should complete full CRUD lifecycle for {DOMAIN} entity', async () => {
      const testUser = await createTestUser({ role: 'admin' });
      const authHeaders = await getAuthHeaders(testUser);
      
      // 1. Create entity
      const createMutation = gql`
        mutation Create{DOMAIN}Entity($input: Create{DOMAIN}EntityInput!) {
          create{DOMAIN}Entity(input: $input) {
            success
            entity {
              id
              name
              type
              status
              version
              createdAt
            }
            errors {
              field
              message
            }
          }
        }
      `;
      
      const createInput = {
        name: 'Integration Test Entity',
        type: '{DOMAIN_TYPE_1}',
        configuration: {
          setting1: 'value1',
          setting2: 42
        }
      };
      
      const createResult = await graphqlClient.request(
        createMutation,
        { input: createInput },
        authHeaders
      );
      
      expect(createResult.create{DOMAIN}Entity.success).toBe(true);
      expect(createResult.create{DOMAIN}Entity.entity).toMatchObject({
        name: createInput.name,
        type: createInput.type,
        status: 'active',
        version: 1
      });
      
      const entityId = createResult.create{DOMAIN}Entity.entity.id;
      
      // 2. Query entity
      const entityQuery = gql`
        query Get{DOMAIN}Entity($id: ID!) {
          {DOMAIN_ENTITY_LOWERCASE}Entity(id: $id) {
            id
            name
            type
            status
            configuration
            metrics {
              performanceScore
              healthStatus
            }
            version
          }
        }
      `;
      
      const queryResult = await graphqlClient.request(
        entityQuery,
        { id: entityId },
        authHeaders
      );
      
      expect(queryResult.{DOMAIN_ENTITY_LOWERCASE}Entity).toMatchObject({
        id: entityId,
        name: createInput.name,
        type: createInput.type
      });
      
      // 3. Update entity
      const updateMutation = gql`
        mutation Update{DOMAIN}Entity($input: Update{DOMAIN}EntityInput!) {
          update{DOMAIN}Entity(input: $input) {
            success
            entity {
              id
              name
              version
              updatedAt
            }
            errors {
              field
              message
            }
          }
        }
      `;
      
      const updateInput = {
        id: entityId,
        name: 'Updated Integration Test Entity',
        version: 1
      };
      
      const updateResult = await graphqlClient.request(
        updateMutation,
        { input: updateInput },
        authHeaders
      );
      
      expect(updateResult.update{DOMAIN}Entity.success).toBe(true);
      expect(updateResult.update{DOMAIN}Entity.entity).toMatchObject({
        id: entityId,
        name: updateInput.name,
        version: 2
      });
      
      // 4. Delete entity
      const deleteMutation = gql`
        mutation Delete{DOMAIN}Entity($id: ID!) {
          delete{DOMAIN}Entity(id: $id) {
            success
            message
          }
        }
      `;
      
      const deleteResult = await graphqlClient.request(
        deleteMutation,
        { id: entityId },
        authHeaders
      );
      
      expect(deleteResult.delete{DOMAIN}Entity.success).toBe(true);
      
      // 5. Verify deletion
      const verifyQuery = await graphqlClient.request(
        entityQuery,
        { id: entityId },
        authHeaders
      );
      
      expect(verifyQuery.{DOMAIN_ENTITY_LOWERCASE}Entity).toBeNull();
    });
    
    it('should handle concurrent entity updates correctly', async () => {
      // Create entity
      const entity = await create{DOMAIN}EntityInDB({
        name: 'Concurrent Test Entity',
        version: 1
      });
      
      const user1 = await createTestUser({ role: 'operator' });
      const user2 = await createTestUser({ role: 'operator' });
      
      const updateMutation = gql`
        mutation Update{DOMAIN}Entity($input: Update{DOMAIN}EntityInput!) {
          update{DOMAIN}Entity(input: $input) {
            success
            entity { version }
            errors { field message }
          }
        }
      `;
      
      // Simulate concurrent updates
      const [update1Promise, update2Promise] = [
        graphqlClient.request(
          updateMutation,
          {
            input: {
              id: entity.id,
              name: 'Update from User 1',
              version: 1
            }
          },
          await getAuthHeaders(user1)
        ),
        graphqlClient.request(
          updateMutation,
          {
            input: {
              id: entity.id,
              name: 'Update from User 2',
              version: 1
            }
          },
          await getAuthHeaders(user2)
        )
      ];
      
      const [result1, result2] = await Promise.allSettled([
        update1Promise,
        update2Promise
      ]);
      
      // One should succeed, one should fail with concurrency conflict
      const successCount = [result1, result2].filter(
        r => r.status === 'fulfilled' && r.value.update{DOMAIN}Entity.success
      ).length;
      
      const conflictCount = [result1, result2].filter(
        r => r.status === 'fulfilled' && 
             !r.value.update{DOMAIN}Entity.success &&
             r.value.update{DOMAIN}Entity.errors.some(e => 
               e.message.includes('version conflict')
             )
      ).length;
      
      expect(successCount).toBe(1);
      expect(conflictCount).toBe(1);
    });
  });
  
  describe('Real-time Subscriptions', () => {
    it('should receive real-time updates for {DOMAIN} entity changes', async () => {
      const testUser = await createTestUser({ role: 'viewer' });
      const authHeaders = await getAuthHeaders(testUser);
      
      // Set up subscription
      const subscription = gql`
        subscription {DOMAIN}EntityUpdates($facilityId: ID!) {
          {DOMAIN_ENTITY_LOWERCASE}EntityUpdates(facilityId: $facilityId) {
            type
            entity {
              id
              name
              status
              updatedAt
            }
          }
        }
      `;
      
      const facilityId = 'test-facility-1';
      const subscriptionClient = createSubscriptionClient();
      const updateEvents: any[] = [];
      
      // Start subscription
      const unsubscribe = subscriptionClient.subscribe(
        subscription,
        { facilityId },
        {
          next: (data) => updateEvents.push(data),
          error: (err) => console.error('Subscription error:', err),
          complete: () => console.log('Subscription complete')
        },
        authHeaders
      );
      
      // Wait for subscription to be established
      await wait(1000);
      
      // Trigger entity update
      const entity = await create{DOMAIN}EntityInDB({
        facilityId,
        name: 'Subscription Test Entity'
      });
      
      await update{DOMAIN}EntityInDB(entity.id, {
        name: 'Updated Subscription Test Entity'
      });
      
      // Wait for events to be received
      await wait(2000);
      
      // Verify subscription received updates
      expect(updateEvents).toHaveLength(1);
      expect(updateEvents[0].{DOMAIN_ENTITY_LOWERCASE}EntityUpdates).toMatchObject({
        type: 'updated',
        entity: {
          id: entity.id,
          name: 'Updated Subscription Test Entity'
        }
      });
      
      unsubscribe();
    });
  });
});
```

### **End-to-End Testing with Playwright**

```typescript
// E2E tests for {DOMAIN} platform user workflows
import { test, expect } from '@playwright/test';

test.describe('{DOMAIN} Platform E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Set up test user and navigate to application
    await page.goto('/login');
    await page.fill('[data-testid="email"]', 'test@{DOMAIN_ENTITY_LOWERCASE}.com');
    await page.fill('[data-testid="password"]', 'testpassword');
    await page.click('[data-testid="login-button"]');
    
    // Wait for dashboard to load
    await page.waitForSelector('[data-testid="dashboard"]');
  });
  
  test('should complete {DOMAIN} entity creation workflow', async ({ page }) => {
    // Navigate to entity creation
    await page.click('[data-testid="create-entity-button"]');
    await page.waitForSelector('[data-testid="entity-form"]');
    
    // Fill entity form
    await page.fill('[data-testid="entity-name"]', 'E2E Test Entity');
    await page.selectOption('[data-testid="entity-type"]', '{DOMAIN_TYPE_1}');
    
    // Configure entity settings
    await page.click('[data-testid="advanced-settings-toggle"]');
    await page.fill('[data-testid="setting-value"]', 'test-value');
    
    // Submit form
    await page.click('[data-testid="submit-entity"]');
    
    // Wait for success message
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
    await expect(page.locator('[data-testid="success-message"]')).toContainText(
      'Entity created successfully'
    );
    
    // Verify entity appears in list
    await page.goto('/entities');
    await expect(page.locator('[data-testid="entity-list"]')).toContainText(
      'E2E Test Entity'
    );
  });
  
  test('should handle form validation errors correctly', async ({ page }) => {
    await page.click('[data-testid="create-entity-button"]');
    
    // Try to submit empty form
    await page.click('[data-testid="submit-entity"]');
    
    // Check for validation errors
    await expect(page.locator('[data-testid="name-error"]')).toBeVisible();
    await expect(page.locator('[data-testid="name-error"]')).toContainText(
      'Name is required'
    );
    
    // Fill name but leave type empty
    await page.fill('[data-testid="entity-name"]', 'Test Entity');
    await page.click('[data-testid="submit-entity"]');
    
    await expect(page.locator('[data-testid="type-error"]')).toBeVisible();
    await expect(page.locator('[data-testid="type-error"]')).toContainText(
      'Type is required'
    );
    
    // Complete form correctly
    await page.selectOption('[data-testid="entity-type"]', '{DOMAIN_TYPE_1}');
    await page.click('[data-testid="submit-entity"]');
    
    // Verify success
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
  });
  
  test('should support keyboard navigation', async ({ page }) => {
    // Test tab navigation through entity list
    await page.goto('/entities');
    
    // Focus first entity card
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-testid="entity-card"]:first-child')).toBeFocused();
    
    // Navigate to next card
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('[data-testid="entity-card"]:nth-child(2)')).toBeFocused();
    
    // Open entity with Enter key
    await page.keyboard.press('Enter');
    await page.waitForSelector('[data-testid="entity-details"]');
    
    // Test action menu navigation
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab'); // Navigate to actions menu
    await page.keyboard.press('Enter'); // Open menu
    
    await expect(page.locator('[data-testid="action-menu"]')).toBeVisible();
    
    // Navigate menu items with arrow keys
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    
    // Verify action was triggered
    await expect(page.locator('[data-testid="action-confirmation"]')).toBeVisible();
  });
  
  test('should work correctly on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto('/entities');
    
    // Verify mobile layout
    await expect(page.locator('[data-testid="mobile-menu-button"]')).toBeVisible();
    await expect(page.locator('[data-testid="desktop-sidebar"]')).not.toBeVisible();
    
    // Test mobile navigation
    await page.click('[data-testid="mobile-menu-button"]');
    await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible();
    
    // Navigate to entity creation on mobile
    await page.click('[data-testid="mobile-create-entity"]');
    await page.waitForSelector('[data-testid="entity-form"]');
    
    // Verify form is mobile-optimized
    const form = page.locator('[data-testid="entity-form"]');
    await expect(form).toHaveCSS('width', '100%');
    
    // Test form submission on mobile
    await page.fill('[data-testid="entity-name"]', 'Mobile Test Entity');
    await page.selectOption('[data-testid="entity-type"]', '{DOMAIN_TYPE_1}');
    
    // Submit with mobile keyboard
    await page.click('[data-testid="submit-entity"]');
    
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
  });
});
```

---

## Quality Criteria for Testing Mode

### **Test Coverage Standards**

- **Unit Test Coverage**: >90% statement coverage, >85% branch coverage
- **Integration Test Coverage**: 100% API endpoint coverage
- **E2E Test Coverage**: 100% critical user journey coverage
- **Mutation Test Score**: >80% mutant kill rate
- **Performance Test Coverage**: All performance-critical paths tested

### **Test Quality Metrics**
- **Test Reliability**: <2% flaky test rate
- **Test Performance**: Unit tests <5s, Integration tests <30s, E2E tests <2min
- **Test Maintainability**: Clear test naming, DRY principles, proper test data management
- **Continuous Testing**: Tests run on every commit, blocking deployments on failure

---

## Integration with Other Modes

- **Real-Time Mode**: Include real-time system testing with WebSocket and event testing
- **Performance Mode**: Add performance testing and load testing automation
- **Security Mode**: Include security testing, vulnerability scanning, and penetration testing
- **UX Mode**: Integrate accessibility testing, usability testing, and user journey validation

---

**In Testing Mode, every feature is developed with comprehensive test coverage, ensuring that {DOMAIN} platforms are reliable, maintainable, and meet quality standards that support {USER_TYPES} in their critical {BUSINESS_DOMAIN} operations.**
