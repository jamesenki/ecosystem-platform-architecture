# 🔒 Security Mode

## Purpose

This mode prioritizes security-first development and comprehensive threat mitigation for {DOMAIN} platforms. When activated, all development decisions are evaluated through security lenses, implementing defense-in-depth strategies, zero-trust principles, and {INDUSTRY_STANDARDS} compliance to protect {USER_TYPES} and their data.

## Mode Activation

**Trigger**: When the user requests security-focused development, mentions threat protection, compliance requirements, or when handling sensitive data.

**Example Activations**:
- "Implement this with security-first approach"
- "Ensure this meets {INDUSTRY_STANDARDS} compliance"
- "Add comprehensive security controls"
- "Protect against common vulnerabilities"

---

## Security-First Development Principles

### **Zero-Trust Architecture**

Every component, request, and operation must be verified and authorized:

```typescript
// Security-first configuration for {DOMAIN}
interface {DOMAIN}SecurityConfig {
  // Identity and Access Management
  identity: {
    multiFactorAuth: MFAConfig;
    sessionManagement: SessionConfig;
    roleBasedAccess: RBACConfig;
    privilegedAccess: PAMConfig;
  };
  
  // Data Protection
  dataProtection: {
    encryptionAtRest: EncryptionConfig;
    encryptionInTransit: TLSConfig;
    dataClassification: ClassificationConfig;
    dataLossPrevention: DLPConfig;
  };
  
  // Application Security
  applicationSecurity: {
    inputValidation: ValidationConfig;
    outputEncoding: EncodingConfig;
    sqlInjectionPrevention: SQLInjectionConfig;
    xssPrevention: XSSPreventionConfig;
    csrfProtection: CSRFConfig;
  };
  
  // Infrastructure Security
  infrastructure: {
    networkSecurity: NetworkSecurityConfig;
    containerSecurity: ContainerSecurityConfig;
    secretsManagement: SecretsConfig;
    vulnerabilityManagement: VulnerabilityConfig;
  };
  
  // Monitoring and Response
  monitoring: {
    securityInformationEventManagement: SIEMConfig;
    threatDetection: ThreatDetectionConfig;
    incidentResponse: IncidentResponseConfig;
    forensics: ForensicsConfig;
  };
}

// Security implementation for {DOMAIN} operations
const {DOMAIN}SecurityImplementation: SecurityImplementationConfig = {
  // Authentication configuration
  authentication: {
    // Multi-factor authentication
    mfa: {
      enabled: true,
      requiredForRoles: ['admin', 'operator'],
      methods: ['totp', 'webauthn', 'sms'],
      backupCodes: true,
      sessionTimeout: 3600, // 1 hour
      rememberDeviceDays: 30
    },
    
    // Password policy
    passwordPolicy: {
      minLength: 12,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
      preventCommonPasswords: true,
      preventPasswordReuse: 12,
      maxAge: 90 // days
    },
    
    // Account lockout
    accountLockout: {
      maxFailedAttempts: 5,
      lockoutDuration: 900, // 15 minutes
      progressiveLockout: true,
      notifyOnLockout: true
    }
  },
  
  // Authorization configuration
  authorization: {
    // Role-based access control
    rbac: {
      roles: [
        {
          name: '{DOMAIN}_admin',
          permissions: [
            '{DOMAIN}:*',
            'user:manage',
            'system:configure',
            'audit:read'
          ],
          restrictions: {
            ipWhitelist: ['10.0.0.0/8', '192.168.0.0/16'],
            timeRestrictions: '09:00-17:00',
            maxConcurrentSessions: 2
          }
        },
        {
          name: '{DOMAIN}_operator',
          permissions: [
            '{DOMAIN}:read',
            '{DOMAIN}:update',
            'system:read'
          ],
          restrictions: {
            maxConcurrentSessions: 5,
            dataAccess: 'facility_based'
          }
        },
        {
          name: '{DOMAIN}_viewer',
          permissions: [
            '{DOMAIN}:read',
            'dashboard:view'
          ],
          restrictions: {
            maxConcurrentSessions: 10,
            dataAccess: 'read_only'
          }
        }
      ],
      
      // Attribute-based access control
      abac: {
        enabled: true,
        policies: [
          {
            name: 'facility_access_policy',
            rule: 'user.facilities.includes(resource.facilityId)',
            effect: 'allow'
          },
          {
            name: 'time_based_access',
            rule: 'time.hour >= 6 && time.hour <= 22',
            effect: 'allow'
          },
          {
            name: 'sensitive_data_access',
            rule: 'user.clearanceLevel >= resource.classificationLevel',
            effect: 'allow'
          }
        ]
      }
    }
  },
  
  // Data encryption configuration
  encryption: {
    // Encryption at rest
    atRest: {
      algorithm: 'AES-256-GCM',
      keyManagement: 'azure-key-vault', // or 'aws-kms', 'hashicorp-vault'
      keyRotation: 90, // days
      envelopeEncryption: true
    },
    
    // Encryption in transit
    inTransit: {
      tlsVersion: '1.3',
      cipherSuites: [
        'TLS_AES_256_GCM_SHA384',
        'TLS_CHACHA20_POLY1305_SHA256'
      ],
      certificatePinning: true,
      hstsEnabled: true,
      hstsMaxAge: 31536000 // 1 year
    },
    
    // Application-level encryption
    application: {
      sensitiveFields: [
        'personalData',
        'financialData',
        'credentials',
        'apiKeys'
      ],
      fieldLevelEncryption: true,
      searchableEncryption: false // Enable if needed for encrypted search
    }
  }
};
```

### **Secure Coding Patterns**

```typescript
// Security-first implementation for {DOMAIN} services
class Secure{DOMAIN}Service {
  private readonly auditLogger: AuditLogger;
  private readonly accessController: AccessController;
  private readonly inputValidator: InputValidator;
  private readonly outputSanitizer: OutputSanitizer;
  private readonly rateLimiter: RateLimiter;
  
  constructor(
    auditLogger: AuditLogger,
    accessController: AccessController,
    inputValidator: InputValidator,
    outputSanitizer: OutputSanitizer,
    rateLimiter: RateLimiter
  ) {
    this.auditLogger = auditLogger;
    this.accessController = accessController;
    this.inputValidator = inputValidator;
    this.outputSanitizer = outputSanitizer;
    this.rateLimiter = rateLimiter;
  }
  
  // Secure entity creation with comprehensive validation
  async createEntity(
    entityData: Create{DOMAIN}EntityInput,
    userContext: AuthenticatedUserContext
  ): Promise<SecureOperationResult<{DOMAIN}Entity>> {
    const operationId = generateOperationId();
    const startTime = Date.now();
    
    try {
      // 1. Rate limiting
      await this.rateLimiter.checkLimit(
        userContext.userId,
        'create_entity',
        { maxRequests: 10, windowMs: 60000 }
      );
      
      // 2. Authorization check
      const authResult = await this.accessController.checkPermission(
        userContext,
        'entity:create',
        { facilityId: entityData.facilityId }
      );
      
      if (!authResult.allowed) {
        await this.auditLogger.logSecurityEvent({
          type: 'authorization_failure',
          user: userContext.userId,
          action: 'create_entity',
          resource: 'entity',
          reason: authResult.reason,
          operationId,
          severity: 'medium'
        });
        
        throw new ForbiddenError('Insufficient permissions to create entity');
      }
      
      // 3. Input validation and sanitization
      const validationResult = await this.inputValidator.validate(
        entityData,
        {DOMAIN}EntityCreationSchema
      );
      
      if (!validationResult.isValid) {
        await this.auditLogger.logSecurityEvent({
          type: 'input_validation_failure',
          user: userContext.userId,
          action: 'create_entity',
          errors: validationResult.errors,
          operationId,
          severity: 'low'
        });
        
        throw new ValidationError('Invalid input data', validationResult.errors);
      }
      
      // 4. Sanitize input data
      const sanitizedData = await this.inputValidator.sanitize(entityData);
      
      // 5. Business logic validation
      const businessValidation = await this.validateBusinessRules(
        sanitizedData,
        userContext
      );
      
      if (!businessValidation.isValid) {
        throw new BusinessRuleViolationError(
          'Business rule validation failed',
          businessValidation.violations
        );
      }
      
      // 6. Create entity with encryption for sensitive data
      const entity = await this.createEntitySecurely(sanitizedData, userContext);
      
      // 7. Audit logging
      await this.auditLogger.logDataAccess({
        type: 'entity_created',
        user: userContext.userId,
        resource: 'entity',
        resourceId: entity.id,
        action: 'create',
        metadata: {
          facilityId: entity.facilityId,
          entityType: entity.type
        },
        operationId,
        duration: Date.now() - startTime
      });
      
      // 8. Sanitize output
      const sanitizedEntity = await this.outputSanitizer.sanitizeForUser(
        entity,
        userContext
      );
      
      return {
        success: true,
        data: sanitizedEntity,
        operationId
      };
      
    } catch (error) {
      // Security incident logging
      await this.auditLogger.logSecurityEvent({
        type: 'operation_failure',
        user: userContext.userId,
        action: 'create_entity',
        error: error.message,
        operationId,
        severity: this.classifyErrorSeverity(error),
        duration: Date.now() - startTime
      });
      
      // Don't expose internal error details
      if (error instanceof ValidationError || error instanceof BusinessRuleViolationError) {
        throw error;
      }
      
      throw new InternalSecurityError('Operation failed due to security policy');
    }
  }
  
  // Secure data retrieval with access control
  async getEntity(
    entityId: string,
    userContext: AuthenticatedUserContext
  ): Promise<SecureOperationResult<{DOMAIN}Entity>> {
    const operationId = generateOperationId();
    
    try {
      // 1. Input validation
      if (!this.isValidEntityId(entityId)) {
        throw new ValidationError('Invalid entity ID format');
      }
      
      // 2. Fetch entity (with minimal data for authorization check)
      const entityMetadata = await this.getEntityMetadata(entityId);
      
      if (!entityMetadata) {
        // Don't reveal if entity exists or not
        throw new NotFoundError('Entity not found or access denied');
      }
      
      // 3. Authorization check with resource context
      const authResult = await this.accessController.checkPermission(
        userContext,
        'entity:read',
        { 
          facilityId: entityMetadata.facilityId,
          entityType: entityMetadata.type,
          dataClassification: entityMetadata.classification
        }
      );
      
      if (!authResult.allowed) {
        await this.auditLogger.logSecurityEvent({
          type: 'unauthorized_data_access_attempt',
          user: userContext.userId,
          resource: 'entity',
          resourceId: entityId,
          operationId,
          severity: 'high'
        });
        
        throw new NotFoundError('Entity not found or access denied');
      }
      
      // 4. Fetch full entity data
      const entity = await this.getEntitySecurely(entityId);
      
      // 5. Apply data masking based on user permissions
      const maskedEntity = await this.applyDataMasking(entity, userContext);
      
      // 6. Audit successful access
      await this.auditLogger.logDataAccess({
        type: 'entity_accessed',
        user: userContext.userId,
        resource: 'entity',
        resourceId: entityId,
        action: 'read',
        metadata: {
          fieldsAccessed: this.getAccessedFields(maskedEntity),
          maskingApplied: maskedEntity !== entity
        },
        operationId
      });
      
      return {
        success: true,
        data: maskedEntity,
        operationId
      };
      
    } catch (error) {
      await this.auditLogger.logSecurityEvent({
        type: 'data_access_failure',
        user: userContext.userId,
        resource: 'entity',
        resourceId: entityId,
        error: error.message,
        operationId,
        severity: this.classifyErrorSeverity(error)
      });
      
      throw error;
    }
  }
  
  // Secure bulk operations with transaction support
  async updateEntitiesBatch(
    updates: BatchUpdate{DOMAIN}EntityInput[],
    userContext: AuthenticatedUserContext
  ): Promise<SecureOperationResult<BatchUpdateResult>> {
    const operationId = generateOperationId();
    const session = await this.startSecureTransaction();
    
    try {
      // 1. Validate batch size
      if (updates.length > 100) {
        throw new ValidationError('Batch size exceeds maximum allowed (100)');
      }
      
      // 2. Pre-authorize all operations
      const authResults = await Promise.all(
        updates.map(update =>
          this.accessController.checkPermission(
            userContext,
            'entity:update',
            { entityId: update.id }
          )
        )
      );
      
      const unauthorizedUpdates = authResults
        .map((result, index) => ({ result, index }))
        .filter(({ result }) => !result.allowed)
        .map(({ index }) => updates[index]);
      
      if (unauthorizedUpdates.length > 0) {
        await this.auditLogger.logSecurityEvent({
          type: 'batch_authorization_failure',
          user: userContext.userId,
          action: 'batch_update_entities',
          unauthorizedItems: unauthorizedUpdates.length,
          operationId,
          severity: 'high'
        });
        
        throw new ForbiddenError(
          `Access denied for ${unauthorizedUpdates.length} entities`
        );
      }
      
      // 3. Execute updates within transaction
      const results = [];
      
      for (const update of updates) {
        const updateResult = await this.updateEntitySecurely(
          update,
          userContext,
          session
        );
        
        results.push(updateResult);
      }
      
      // 4. Commit transaction
      await session.commitTransaction();
      
      // 5. Audit batch operation
      await this.auditLogger.logDataAccess({
        type: 'batch_entity_update',
        user: userContext.userId,
        action: 'batch_update',
        metadata: {
          entitiesUpdated: results.length,
          successfulUpdates: results.filter(r => r.success).length
        },
        operationId
      });
      
      return {
        success: true,
        data: {
          totalUpdates: updates.length,
          successfulUpdates: results.filter(r => r.success).length,
          results
        },
        operationId
      };
      
    } catch (error) {
      await session.abortTransaction();
      
      await this.auditLogger.logSecurityEvent({
        type: 'batch_operation_failure',
        user: userContext.userId,
        action: 'batch_update_entities',
        error: error.message,
        operationId,
        severity: 'medium'
      });
      
      throw error;
      
    } finally {
      await session.endSession();
    }
  }
  
  // Data masking based on user permissions and data classification
  private async applyDataMasking(
    entity: {DOMAIN}Entity,
    userContext: AuthenticatedUserContext
  ): Promise<Partial<{DOMAIN}Entity>> {
    const maskedEntity = { ...entity };
    
    // Get user's data access level
    const accessLevel = await this.accessController.getUserDataAccessLevel(
      userContext.userId
    );
    
    // Apply field-level masking based on data classification
    if (entity.personalData && accessLevel < DataAccessLevel.SENSITIVE) {
      maskedEntity.personalData = this.maskPersonalData(entity.personalData);
    }
    
    if (entity.financialData && accessLevel < DataAccessLevel.RESTRICTED) {
      delete maskedEntity.financialData;
    }
    
    if (entity.technicalDetails && !userContext.permissions.includes('technical:read')) {
      maskedEntity.technicalDetails = this.maskTechnicalDetails(
        entity.technicalDetails
      );
    }
    
    // Apply geographic restrictions
    if (entity.geoRestrictedData && !this.isAccessAllowedFromLocation(
      userContext.location,
      entity.geoRestrictions
    )) {
      delete maskedEntity.geoRestrictedData;
    }
    
    return maskedEntity;
  }
  
  // Secure input validation with custom rules
  private async validateBusinessRules(
    data: Create{DOMAIN}EntityInput,
    userContext: AuthenticatedUserContext
  ): Promise<BusinessValidationResult> {
    const violations: BusinessRuleViolation[] = [];
    
    // 1. Check entity limits per user/facility
    const entityCount = await this.getEntityCountForUser(userContext.userId);
    const maxEntities = await this.getMaxEntitiesForUser(userContext);
    
    if (entityCount >= maxEntities) {
      violations.push({
        rule: 'entity_limit_exceeded',
        message: `Maximum entity limit (${maxEntities}) exceeded`,
        severity: 'high'
      });
    }
    
    // 2. Validate facility access
    const hasAccessToFacility = await this.accessController.checkFacilityAccess(
      userContext.userId,
      data.facilityId
    );
    
    if (!hasAccessToFacility) {
      violations.push({
        rule: 'facility_access_denied',
        message: 'No access to specified facility',
        severity: 'high'
      });
    }
    
    // 3. Check for duplicate entities
    const duplicateExists = await this.checkDuplicateEntity(
      data.name,
      data.facilityId
    );
    
    if (duplicateExists) {
      violations.push({
        rule: 'duplicate_entity',
        message: 'Entity with same name already exists in facility',
        severity: 'medium'
      });
    }
    
    // 4. Validate configuration against security policies
    const configValidation = await this.validateConfiguration(
      data.configuration,
      userContext
    );
    
    violations.push(...configValidation.violations);
    
    return {
      isValid: violations.length === 0,
      violations
    };
  }
}
```

### **Threat Detection and Response**

```typescript
// Real-time threat detection for {DOMAIN} platform
class {DOMAIN}ThreatDetectionEngine {
  private readonly anomalyDetector: AnomalyDetector;
  private readonly riskAssessor: RiskAssessor;
  private readonly responseOrchestrator: ResponseOrchestrator;
  private readonly threatIntelligence: ThreatIntelligenceService;
  
  // Continuous security monitoring
  async monitorSecurityEvents(
    eventStream: AsyncIterable<SecurityEvent>
  ): Promise<void> {
    for await (const event of eventStream) {
      try {
        // 1. Classify event
        const classification = await this.classifySecurityEvent(event);
        
        // 2. Assess risk level
        const riskAssessment = await this.riskAssessor.assessRisk(
          event,
          classification
        );
        
        // 3. Check against threat intelligence
        const threatIntelMatch = await this.threatIntelligence.checkEvent(event);
        
        // 4. Detect patterns and anomalies
        const anomalyResult = await this.anomalyDetector.analyze(event);
        
        // 5. Determine response action
        const responseAction = await this.determineResponse(
          event,
          riskAssessment,
          threatIntelMatch,
          anomalyResult
        );
        
        // 6. Execute response
        if (responseAction.immediate) {
          await this.executeImmediateResponse(responseAction);
        }
        
        if (responseAction.investigation) {
          await this.initiateInvestigation(event, responseAction);
        }
        
      } catch (error) {
        // Log monitoring errors but don't stop processing
        console.error('Security monitoring error:', error);
      }
    }
  }
  
  // Anomaly detection for user behavior
  private async detectUserBehaviorAnomalies(
    userId: string,
    action: string,
    context: ActionContext
  ): Promise<AnomalyDetectionResult> {
    // Get user's historical behavior patterns
    const userProfile = await this.getUserBehaviorProfile(userId);
    
    // Analyze current action against profile
    const anomalies: DetectedAnomaly[] = [];
    
    // 1. Time-based anomalies
    const currentHour = new Date().getHours();
    if (!userProfile.typicalHours.includes(currentHour)) {
      anomalies.push({
        type: 'unusual_time',
        severity: 'medium',
        confidence: 0.8,
        details: `User typically active during ${userProfile.typicalHours.join(', ')}`
      });
    }
    
    // 2. Location-based anomalies
    if (context.location && 
        !this.isLocationTrusted(context.location, userProfile.trustedLocations)) {
      const distance = this.calculateDistance(
        context.location,
        userProfile.lastKnownLocation
      );
      
      if (distance > 1000) { // Suspicious if >1000km from last location
        anomalies.push({
          type: 'impossible_travel',
          severity: 'high',
          confidence: 0.95,
          details: `Travel distance: ${distance}km in short time`
        });
      }
    }
    
    // 3. Action frequency anomalies
    const actionFrequency = await this.getActionFrequency(userId, action);
    if (actionFrequency.current > actionFrequency.average * 3) {
      anomalies.push({
        type: 'unusual_activity_volume',
        severity: 'medium',
        confidence: 0.7,
        details: `Action frequency ${actionFrequency.current}x higher than average`
      });
    }
    
    // 4. Data access pattern anomalies
    if (action.includes('data_access')) {
      const dataAccessPattern = await this.analyzeDataAccessPattern(
        userId,
        context.resourcesAccessed
      );
      
      if (dataAccessPattern.isUnusual) {
        anomalies.push({
          type: 'unusual_data_access',
          severity: 'high',
          confidence: dataAccessPattern.confidence,
          details: dataAccessPattern.description
        });
      }
    }
    
    return {
      anomaliesDetected: anomalies.length > 0,
      anomalies,
      riskScore: this.calculateRiskScore(anomalies),
      recommendedAction: this.recommendAction(anomalies)
    };
  }
  
  // Automated incident response
  private async executeAutomatedResponse(
    incident: SecurityIncident
  ): Promise<ResponseResult> {
    const responseActions: ResponseAction[] = [];
    
    switch (incident.severity) {
      case 'critical':
        // Immediate containment actions
        responseActions.push(
          { type: 'isolate_user_session', userId: incident.userId },
          { type: 'block_ip_address', ipAddress: incident.sourceIP },
          { type: 'escalate_to_security_team', incident },
          { type: 'notify_stakeholders', incident }
        );
        break;
        
      case 'high':
        responseActions.push(
          { type: 'increase_monitoring', userId: incident.userId },
          { type: 'require_additional_auth', userId: incident.userId },
          { type: 'notify_security_team', incident }
        );
        break;
        
      case 'medium':
        responseActions.push(
          { type: 'log_for_investigation', incident },
          { type: 'update_user_risk_score', userId: incident.userId }
        );
        break;
        
      case 'low':
        responseActions.push(
          { type: 'log_event', incident }
        );
        break;
    }
    
    // Execute response actions
    const results = await Promise.allSettled(
      responseActions.map(action => this.executeResponseAction(action))
    );
    
    // Track response effectiveness
    await this.trackResponseEffectiveness(incident, responseActions, results);
    
    return {
      incident,
      actionsExecuted: responseActions,
      results,
      timestamp: new Date()
    };
  }
  
  // Security metrics and reporting
  async generateSecurityMetrics(
    timeRange: TimeRange
  ): Promise<SecurityMetricsReport> {
    const [
      threatMetrics,
      vulnerabilityMetrics,
      incidentMetrics,
      complianceMetrics
    ] = await Promise.all([
      this.calculateThreatMetrics(timeRange),
      this.calculateVulnerabilityMetrics(timeRange),
      this.calculateIncidentMetrics(timeRange),
      this.calculateComplianceMetrics(timeRange)
    ]);
    
    return {
      period: timeRange,
      
      // Threat landscape
      threats: {
        totalThreatsDetected: threatMetrics.total,
        threatsBlocked: threatMetrics.blocked,
        falsePositiveRate: threatMetrics.falsePositiveRate,
        topThreatTypes: threatMetrics.topTypes,
        threatTrends: threatMetrics.trends
      },
      
      // Vulnerability management
      vulnerabilities: {
        totalVulnerabilities: vulnerabilityMetrics.total,
        criticalVulnerabilities: vulnerabilityMetrics.critical,
        vulnerabilitiesRemediated: vulnerabilityMetrics.remediated,
        averageRemediationTime: vulnerabilityMetrics.avgRemediationTime,
        vulnerabilityTrends: vulnerabilityMetrics.trends
      },
      
      // Incident response
      incidents: {
        totalIncidents: incidentMetrics.total,
        averageResponseTime: incidentMetrics.avgResponseTime,
        averageResolutionTime: incidentMetrics.avgResolutionTime,
        incidentsByCategory: incidentMetrics.byCategory,
        escalationRate: incidentMetrics.escalationRate
      },
      
      // Compliance status
      compliance: {
        overallComplianceScore: complianceMetrics.overallScore,
        controlsCompliant: complianceMetrics.compliantControls,
        controlsNonCompliant: complianceMetrics.nonCompliantControls,
        complianceByFramework: complianceMetrics.byFramework,
        remediationRequired: complianceMetrics.remediationItems
      },
      
      // Recommendations
      recommendations: await this.generateSecurityRecommendations([
        threatMetrics,
        vulnerabilityMetrics,
        incidentMetrics,
        complianceMetrics
      ])
    };
  }
}
```

---

## Quality Criteria for Security Mode

### **Security Excellence Standards**

- **Zero Trust Implementation**: 100% zero-trust architecture compliance
- **Vulnerability Management**: <24 hour response time for critical vulnerabilities
- **Incident Response**: <15 minute response time for critical security incidents
- **Compliance**: 100% compliance with {INDUSTRY_STANDARDS}
- **Encryption**: 100% encryption for data at rest and in transit

### **Security Testing and Validation**
- **Penetration Testing**: Quarterly comprehensive security assessments
- **Vulnerability Scanning**: Daily automated vulnerability assessments
- **Security Code Review**: 100% code review with security focus
- **Threat Modeling**: Comprehensive threat models for all components
- **Compliance Auditing**: Annual third-party security audits

---

## Integration with Other Modes

- **Real-Time Mode**: Implement real-time threat detection and response
- **Performance Mode**: Balance security controls with performance requirements
- **Testing Mode**: Include comprehensive security testing in all test suites
- **UX Mode**: Implement security without compromising user experience

---

**In Security Mode, every development decision prioritizes security, ensuring that {DOMAIN} platforms provide comprehensive protection for {USER_TYPES} data and operations while maintaining {INDUSTRY_STANDARDS} compliance and enabling secure business processes.**
