# 🔒 Security Toolkit

## Purpose

This toolkit provides comprehensive security implementation and assessment capabilities for {DOMAIN} platforms. It implements enterprise-grade security practices aligned with {INDUSTRY_STANDARDS}, focusing on zero-trust architecture, data protection, and compliance requirements for {BUSINESS_DOMAIN} operations.

## Capabilities

### **Security Architecture and Design**
- Zero-trust security model implementation
- Threat modeling and risk assessment
- Security-by-design principles
- Compliance framework alignment ({INDUSTRY_STANDARDS})
- Incident response planning and automation

### **Authentication and Authorization**
- Multi-factor authentication (MFA) implementation
- Role-based access control (RBAC) systems
- OAuth 2.0 / OpenID Connect integration
- API security and token management
- Single sign-on (SSO) solutions

### **Data Protection and Privacy**
- Data encryption at rest and in transit
- Personal data protection and GDPR compliance
- Data classification and handling policies
- Secure data backup and recovery
- Data loss prevention (DLP) strategies

### **Application Security**
- Secure coding practices and guidelines
- Vulnerability assessment and penetration testing
- Security code review and static analysis
- Runtime application self-protection (RASP)
- Container and infrastructure security

---

## Technology Stack

### **Security Framework Configuration**
```typescript
// Security Framework Configuration for {DOMAIN}
interface {DOMAIN}SecurityFramework {
  // Authentication Framework
  authentication: AuthenticationConfig;
  
  // Authorization Framework
  authorization: AuthorizationConfig;
  
  // Data Protection
  dataProtection: DataProtectionConfig;
  
  // Security Monitoring
  monitoring: SecurityMonitoringConfig;
  
  // Compliance Framework
  compliance: ComplianceConfig;
  
  // Incident Response
  incidentResponse: IncidentResponseConfig;
}

// Zero-Trust Security Architecture for {DOMAIN}
const {DOMAIN}ZeroTrustConfig: ZeroTrustSecurityConfig = {
  // Identity Verification
  identity: {
    // Multi-factor Authentication
    mfa: {
      required: true,
      methods: ['totp', 'sms', 'email', 'biometric'],
      backup_codes: true,
      session_timeout: 3600, // 1 hour
      refresh_interval: 900   // 15 minutes
    },
    
    // Single Sign-On Configuration
    sso: {
      provider: 'azure-ad', // or 'okta', 'auth0'
      protocol: 'oidc',
      scopes: ['openid', 'profile', 'email', '{DOMAIN}_access'],
      token_lifetime: 3600,
      refresh_token_lifetime: 86400 // 24 hours
    },
    
    // Role-Based Access Control
    rbac: {
      roles: [
        {
          name: '{DOMAIN}_admin',
          permissions: [
            '{DOMAIN}:*',
            'system:read',
            'system:write',
            'users:manage'
          ]
        },
        {
          name: '{DOMAIN}_operator',
          permissions: [
            '{DOMAIN}:read',
            '{DOMAIN}:execute',
            'system:read'
          ]
        },
        {
          name: '{DOMAIN}_viewer',
          permissions: [
            '{DOMAIN}:read',
            'system:read'
          ]
        }
      ],
      inheritance: true,
      session_validation: true
    }
  },
  
  // Device Trust
  device: {
    // Device Registration
    registration: {
      required: true,
      certificate_based: true,
      device_fingerprinting: true,
      trust_score_threshold: 0.8
    },
    
    // Device Monitoring
    monitoring: {
      continuous_assessment: true,
      behavioral_analysis: true,
      anomaly_detection: true,
      compliance_checking: true
    }
  },
  
  // Network Security
  network: {
    // Network Segmentation
    segmentation: {
      micro_segmentation: true,
      vlan_isolation: true,
      firewall_rules: 'deny_by_default',
      traffic_inspection: true
    },
    
    // Encryption
    encryption: {
      tls_version: '1.3',
      cipher_suites: ['TLS_AES_256_GCM_SHA384', 'TLS_CHACHA20_POLY1305_SHA256'],
      certificate_pinning: true,
      hsts_enabled: true
    }
  },
  
  // Data Protection
  data: {
    // Classification
    classification: {
      levels: ['public', 'internal', 'confidential', 'restricted'],
      auto_classification: true,
      data_labeling: true,
      retention_policies: true
    },
    
    // Encryption
    encryption: {
      at_rest: {
        algorithm: 'AES-256',
        key_management: 'azure_key_vault', // or 'aws_kms', 'hashicorp_vault'
        key_rotation: 90 // days
      },
      in_transit: {
        algorithm: 'TLS 1.3',
        mutual_tls: true,
        certificate_validation: true
      },
      in_use: {
        homomorphic_encryption: false, // Enable for sensitive computations
        secure_enclaves: true,
        confidential_computing: true
      }
    }
  }
};
```

### **Security Monitoring and Detection**
```typescript
// Security Information and Event Management (SIEM) for {DOMAIN}
interface {DOMAIN}SecurityMonitoring {
  // Log Management
  logging: SecurityLoggingConfig;
  
  // Threat Detection
  threatDetection: ThreatDetectionConfig;
  
  // Incident Response
  incidentResponse: IncidentResponseConfig;
  
  // Compliance Monitoring
  compliance: ComplianceMonitoringConfig;
}

// Threat Detection System for {DOMAIN}
const {DOMAIN}ThreatDetection: ThreatDetectionConfig = {
  // Real-time Monitoring
  realTime: {
    // Authentication Anomalies
    authentication: {
      failed_login_threshold: 5,
      unusual_location_detection: true,
      impossible_travel_detection: true,
      device_anomaly_detection: true,
      time_based_anomalies: true
    },
    
    // API Security Monitoring
    api: {
      rate_limiting: {
        requests_per_minute: 1000,
        burst_capacity: 2000,
        ddos_protection: true
      },
      suspicious_patterns: {
        sql_injection_detection: true,
        xss_detection: true,
        path_traversal_detection: true,
        command_injection_detection: true
      },
      data_exfiltration: {
        large_response_monitoring: true,
        unusual_data_access: true,
        bulk_download_detection: true
      }
    },
    
    // Network Monitoring
    network: {
      intrusion_detection: true,
      malware_detection: true,
      botnet_detection: true,
      lateral_movement_detection: true,
      dns_monitoring: true
    },
    
    // Data Access Monitoring
    dataAccess: {
      privilege_escalation: true,
      unauthorized_access: true,
      data_modification_tracking: true,
      export_monitoring: true,
      sharing_anomalies: true
    }
  },
  
  // Machine Learning Detection
  machineLearning: {
    // User Behavior Analytics (UBA)
    userBehavior: {
      baseline_establishment: 30, // days
      anomaly_threshold: 2.5, // standard deviations
      learning_updates: 'continuous',
      risk_scoring: true
    },
    
    // Network Traffic Analysis
    networkTraffic: {
      traffic_classification: true,
      anomaly_detection: true,
      protocol_analysis: true,
      bandwidth_monitoring: true
    },
    
    // Application Behavior
    application: {
      performance_anomalies: true,
      error_rate_monitoring: true,
      resource_usage_tracking: true,
      workflow_deviation: true
    }
  },
  
  // Threat Intelligence Integration
  threatIntelligence: {
    feeds: [
      'cisa_known_exploited_vulnerabilities',
      'mitre_attack_framework',
      'commercial_threat_feeds',
      'industry_specific_threats'
    ],
    correlation: true,
    automated_blocking: false, // Require manual review
    indicator_sharing: true
  }
};

// Incident Response Automation for {DOMAIN}
const {DOMAIN}IncidentResponse: IncidentResponseConfig = {
  // Automated Response Actions
  automation: {
    // Level 1: Immediate Response
    immediate: {
      account_lockout: {
        failed_login_threshold: 5,
        lockout_duration: 300, // 5 minutes
        progressive_lockout: true
      },
      
      ip_blocking: {
        suspicious_activity_threshold: 10,
        block_duration: 3600, // 1 hour
        whitelist_override: true
      },
      
      session_termination: {
        anomaly_detection: true,
        privilege_escalation: true,
        geo_impossible: true
      }
    },
    
    // Level 2: Investigation and Containment
    containment: {
      system_isolation: {
        infected_system: true,
        network_segmentation: true,
        service_quarantine: true
      },
      
      evidence_preservation: {
        memory_dump: true,
        disk_imaging: true,
        log_preservation: true,
        network_capture: true
      },
      
      communication: {
        stakeholder_notification: true,
        regulatory_reporting: true,
        customer_communication: true
      }
    }
  },
  
  // Manual Response Procedures
  manual: {
    // Severity Classification
    severity: {
      critical: {
        response_time: 15, // minutes
        escalation: ['ciso', 'ceo', 'legal'],
        communication: 'immediate'
      },
      high: {
        response_time: 60, // minutes
        escalation: ['security_team', 'it_manager'],
        communication: 'within_hour'
      },
      medium: {
        response_time: 240, // minutes
        escalation: ['security_analyst'],
        communication: 'next_business_day'
      },
      low: {
        response_time: 1440, // minutes (24 hours)
        escalation: ['security_analyst'],
        communication: 'weekly_report'
      }
    },
    
    // Investigation Playbooks
    playbooks: {
      data_breach: 'incident_response/data_breach.md',
      malware_infection: 'incident_response/malware.md',
      insider_threat: 'incident_response/insider_threat.md',
      ddos_attack: 'incident_response/ddos.md',
      account_compromise: 'incident_response/account_compromise.md'
    }
  }
};
```

### **Compliance and Governance**
```typescript
// Compliance Framework for {DOMAIN}
interface {DOMAIN}ComplianceFramework {
  // Regulatory Compliance
  regulatory: RegulatoryComplianceConfig;
  
  // Industry Standards
  standards: IndustryStandardsConfig;
  
  // Data Governance
  dataGovernance: DataGovernanceConfig;
  
  // Audit and Reporting
  audit: AuditReportingConfig;
}

// Regulatory Compliance Configuration
const {DOMAIN}RegulatoryCompliance: RegulatoryComplianceConfig = {
  // GDPR Compliance (if applicable)
  gdpr: {
    enabled: true, // Enable if processing EU personal data
    
    // Data Subject Rights
    dataSubjectRights: {
      right_to_access: {
        response_time: 30, // days
        automated_response: true,
        data_export_format: ['json', 'csv', 'pdf']
      },
      
      right_to_rectification: {
        response_time: 30, // days
        automated_correction: false, // Require manual review
        verification_required: true
      },
      
      right_to_erasure: {
        response_time: 30, // days
        automated_deletion: false, // Require manual review
        exceptions_documented: true
      },
      
      right_to_portability: {
        response_time: 30, // days
        structured_format: true,
        machine_readable: true
      }
    },
    
    // Privacy by Design
    privacyByDesign: {
      data_minimization: true,
      purpose_limitation: true,
      storage_limitation: true,
      accuracy_requirement: true,
      integrity_confidentiality: true,
      accountability: true
    },
    
    // Consent Management
    consent: {
      explicit_consent: true,
      granular_consent: true,
      consent_withdrawal: true,
      consent_tracking: true,
      cookie_consent: true
    }
  },
  
  // HIPAA Compliance (if applicable)
  hipaa: {
    enabled: false, // Enable if processing health information
    
    // Administrative Safeguards
    administrative: {
      assigned_security_responsibility: true,
      workforce_training: true,
      information_access_management: true,
      security_awareness: true,
      contingency_plan: true
    },
    
    // Physical Safeguards
    physical: {
      facility_access_controls: true,
      workstation_use: true,
      device_controls: true,
      media_controls: true
    },
    
    // Technical Safeguards
    technical: {
      access_control: true,
      audit_controls: true,
      integrity: true,
      person_authentication: true,
      transmission_security: true
    }
  },
  
  // SOC 2 Type II Compliance
  soc2: {
    enabled: true,
    
    // Trust Service Criteria
    criteria: {
      security: {
        logical_access: true,
        network_security: true,
        data_transmission: true,
        system_monitoring: true
      },
      
      availability: {
        system_availability: 99.9, // percentage
        capacity_planning: true,
        system_monitoring: true,
        incident_response: true
      },
      
      processing_integrity: {
        data_validation: true,
        error_handling: true,
        data_processing_controls: true
      },
      
      confidentiality: {
        data_classification: true,
        encryption_standards: true,
        access_controls: true,
        confidentiality_agreements: true
      },
      
      privacy: {
        notice_practices: true,
        choice_consent: true,
        collection_practices: true,
        use_retention: true,
        access_practices: true,
        disclosure_practices: true,
        quality_practices: true,
        monitoring_enforcement: true
      }
    }
  }
};

// Data Governance Framework
const {DOMAIN}DataGovernance: DataGovernanceConfig = {
  // Data Classification
  classification: {
    // Classification Levels
    levels: {
      public: {
        description: 'Information intended for public consumption',
        protection_level: 'basic',
        sharing_restrictions: 'none',
        retention_period: 'indefinite'
      },
      
      internal: {
        description: 'Information for internal {DOMAIN} use',
        protection_level: 'standard',
        sharing_restrictions: 'employees_only',
        retention_period: '7_years'
      },
      
      confidential: {
        description: 'Sensitive {DOMAIN} information',
        protection_level: 'enhanced',
        sharing_restrictions: 'need_to_know',
        retention_period: '7_years'
      },
      
      restricted: {
        description: 'Highly sensitive {DOMAIN} information',
        protection_level: 'maximum',
        sharing_restrictions: 'authorized_personnel_only',
        retention_period: 'legal_requirement'
      }
    },
    
    // Auto-Classification Rules
    autoClassification: {
      patterns: [
        {
          pattern: 'credit_card_number',
          classification: 'restricted',
          confidence: 0.95
        },
        {
          pattern: 'social_security_number',
          classification: 'restricted',
          confidence: 0.98
        },
        {
          pattern: 'personal_email',
          classification: 'confidential',
          confidence: 0.85
        },
        {
          pattern: '{DOMAIN}_proprietary_data',
          classification: 'confidential',
          confidence: 0.90
        }
      ],
      
      machine_learning: {
        enabled: true,
        training_data: 'classified_samples',
        confidence_threshold: 0.8,
        human_review_required: true
      }
    }
  },
  
  // Data Lifecycle Management
  lifecycle: {
    // Data Creation
    creation: {
      data_quality_checks: true,
      metadata_tagging: true,
      classification_assignment: true,
      owner_assignment: true
    },
    
    // Data Processing
    processing: {
      purpose_validation: true,
      consent_verification: true,
      processing_logs: true,
      quality_monitoring: true
    },
    
    // Data Storage
    storage: {
      encryption_requirements: 'classification_based',
      backup_requirements: true,
      geographic_restrictions: true,
      access_logging: true
    },
    
    // Data Retention
    retention: {
      policy_enforcement: 'automated',
      retention_schedules: 'classification_based',
      legal_hold_support: true,
      deletion_verification: true
    },
    
    // Data Disposal
    disposal: {
      secure_deletion: true,
      destruction_verification: true,
      disposal_logging: true,
      certificate_generation: true
    }
  }
};
```

### **Security Testing and Assessment**
```typescript
// Security Testing Framework for {DOMAIN}
interface {DOMAIN}SecurityTesting {
  // Static Application Security Testing (SAST)
  sast: SASTConfig;
  
  // Dynamic Application Security Testing (DAST)
  dast: DASTConfig;
  
  // Interactive Application Security Testing (IAST)
  iast: IASTConfig;
  
  // Penetration Testing
  penetrationTesting: PenetrationTestingConfig;
  
  // Vulnerability Management
  vulnerabilityManagement: VulnerabilityManagementConfig;
}

// Security Testing Pipeline for {DOMAIN}
const {DOMAIN}SecurityTestingPipeline: SecurityTestingConfig = {
  // Continuous Security Testing
  continuous: {
    // Pre-commit Security Checks
    preCommit: {
      secret_scanning: {
        tools: ['truffleHog', 'git-secrets', 'detect-secrets'],
        block_commits: true,
        whitelist_support: true
      },
      
      dependency_scanning: {
        tools: ['npm-audit', 'snyk', 'whitesource'],
        vulnerability_threshold: 'high',
        auto_fix: 'low_risk_only'
      },
      
      code_scanning: {
        tools: ['eslint-security', 'bandit', 'brakeman'],
        custom_rules: true,
        false_positive_learning: true
      }
    },
    
    // Build-time Security Testing
    buildTime: {
      sast: {
        tools: ['sonarqube', 'checkmarx', 'veracode'],
        coverage_threshold: 80, // percentage
        quality_gate: true
      },
      
      container_scanning: {
        tools: ['trivy', 'clair', 'aqua'],
        base_image_scanning: true,
        layer_analysis: true,
        malware_detection: true
      },
      
      infrastructure_scanning: {
        tools: ['checkov', 'terrascan', 'tfsec'],
        policy_as_code: true,
        compliance_checks: true
      }
    },
    
    // Runtime Security Testing
    runtime: {
      dast: {
        tools: ['owasp-zap', 'burp-suite', 'netsparker'],
        authenticated_scanning: true,
        api_testing: true,
        schedule: 'daily'
      },
      
      rasp: {
        enabled: true,
        attack_blocking: true,
        vulnerability_shielding: true,
        real_time_monitoring: true
      },
      
      penetration_testing: {
        frequency: 'quarterly',
        scope: 'full_application',
        methodology: 'owasp_testing_guide',
        external_vendor: true
      }
    }
  },
  
  // Vulnerability Management Process
  vulnerabilityManagement: {
    // Discovery
    discovery: {
      automated_scanning: 'daily',
      asset_inventory: 'real_time',
      network_discovery: 'weekly',
      cloud_resource_discovery: 'continuous'
    },
    
    // Assessment
    assessment: {
      risk_scoring: {
        base_score: 'cvss_3.1',
        environmental_factors: true,
        business_impact: true,
        exploitability: true
      },
      
      prioritization: {
        criteria: ['severity', 'exploitability', 'asset_criticality', 'exposure'],
        sla_matrix: {
          critical: '24_hours',
          high: '7_days',
          medium: '30_days',
          low: '90_days'
        }
      }
    },
    
    // Remediation
    remediation: {
      automated_patching: {
        enabled: true,
        test_environment_first: true,
        rollback_capability: true,
        maintenance_windows: true
      },
      
      compensating_controls: {
        waf_rules: true,
        network_segmentation: true,
        monitoring_enhancement: true,
        access_restriction: true
      },
      
      tracking: {
        ticket_integration: 'jira',
        progress_monitoring: true,
        verification_testing: true,
        closure_validation: true
      }
    }
  }
};
```

---

## Implementation Guide

### **Security Infrastructure Setup**

1. **Authentication and Authorization**
   ```bash
   # Install authentication libraries
   npm install @azure/msal-node
   npm install passport passport-local passport-jwt
   npm install bcryptjs
   npm install express-rate-limit
   
   # Set up OAuth/OIDC integration
   npm install openid-client
   npm install node-oidc-provider
   ```

2. **Security Monitoring**
   ```bash
   # Install security monitoring tools
   npm install helmet
   npm install express-validator
   npm install cors
   npm install winston
   
   # Set up vulnerability scanning
   npm install audit-ci
   npm install snyk
   npm install retire
   ```

3. **Data Protection**
   ```bash
   # Install encryption libraries
   npm install crypto-js
   npm install @azure/keyvault-keys
   npm install node-forge
   npm install bcrypt
   
   # Set up secure session management
   npm install express-session
   npm install connect-redis
   npm install cookie-parser
   ```

### **Security Implementation Patterns**

1. **Secure API Development**
   ```typescript
   // Secure GraphQL resolver with comprehensive security
   @Resolver(FluidSystem)
   @UseGuards(JwtAuthGuard, RoleGuard)
   @Audit('fluid_system_access')
   export class SecureFluidSystemResolver {
     constructor(
       private readonly securityService: SecurityService,
       private readonly auditService: AuditService,
       private readonly encryptionService: EncryptionService
     ) {}
     
     @Query(() => FluidSystem)
     @RequirePermission('fluid_system:read')
     @RateLimit({ max: 100, windowMs: 60000 }) // 100 requests per minute
     async fluidSystem(
       @Args('id', ValidationPipe) id: string,
       @CurrentUser() user: AuthenticatedUser,
       @Ctx() context: GraphQLContext
     ): Promise<FluidSystem> {
       // Input validation and sanitization
       const sanitizedId = this.securityService.sanitizeInput(id);
       
       // Authorization check
       await this.securityService.verifyAccess(user, 'fluid_system', sanitizedId);
       
       // Audit logging
       await this.auditService.logAccess({
         user: user.id,
         resource: 'fluid_system',
         resourceId: sanitizedId,
         action: 'read',
         timestamp: new Date(),
         ipAddress: context.req.ip,
         userAgent: context.req.headers['user-agent']
       });
       
       try {
         // Fetch data with security context
         const fluidSystem = await this.fluidSystemService.findById(
           sanitizedId,
           { userId: user.id, permissions: user.permissions }
         );
         
         if (!fluidSystem) {
           throw new ForbiddenException('Resource not found or access denied');
         }
         
         // Data masking based on user permissions
         return this.securityService.maskSensitiveData(fluidSystem, user.permissions);
         
       } catch (error) {
         // Security incident logging
         await this.auditService.logSecurityEvent({
           type: 'unauthorized_access_attempt',
           user: user.id,
           resource: 'fluid_system',
           resourceId: sanitizedId,
           error: error.message,
           severity: 'medium'
         });
         
         throw error;
       }
     }
     
     @Mutation(() => FluidSystemResult)
     @RequirePermission('fluid_system:write')
     @ValidateInput(FluidSystemInputSchema)
     async updateFluidSystem(
       @Args('input') input: UpdateFluidSystemInput,
       @CurrentUser() user: AuthenticatedUser
     ): Promise<FluidSystemResult> {
       // Encrypt sensitive data before processing
       const encryptedInput = await this.encryptionService.encryptSensitiveFields(
         input,
         ['apiKeys', 'connectionStrings', 'secrets']
       );
       
       // Implement optimistic locking to prevent race conditions
       const result = await this.fluidSystemService.updateWithLock(
         encryptedInput,
         { userId: user.id, version: input.version }
       );
       
       return result;
     }
   }
   ```

2. **Security Middleware Implementation**
   ```typescript
   // Comprehensive security middleware for {DOMAIN}
   export class SecurityMiddleware {
     // Request security validation
     static validateRequest() {
       return [
         helmet({
           contentSecurityPolicy: {
             directives: {
               defaultSrc: ["'self'"],
               styleSrc: ["'self'", "'unsafe-inline'"],
               scriptSrc: ["'self'"],
               imgSrc: ["'self'", "data:", "https:"],
               connectSrc: ["'self'", "wss:", "https:"],
               fontSrc: ["'self'"],
               objectSrc: ["'none'"],
               mediaSrc: ["'self'"],
               frameSrc: ["'none'"]
             }
           },
           crossOriginEmbedderPolicy: false
         }),
         
         // Rate limiting
         rateLimit({
           windowMs: 15 * 60 * 1000, // 15 minutes
           max: 1000, // limit each IP to 1000 requests per windowMs
           message: 'Too many requests from this IP',
           standardHeaders: true,
           legacyHeaders: false
         }),
         
         // Input validation and sanitization
         (req: Request, res: Response, next: NextFunction) => {
           // Sanitize all input parameters
           req.body = this.sanitizeObject(req.body);
           req.query = this.sanitizeObject(req.query);
           req.params = this.sanitizeObject(req.params);
           
           next();
         },
         
         // Security headers
         (req: Request, res: Response, next: NextFunction) => {
           res.setHeader('X-Content-Type-Options', 'nosniff');
           res.setHeader('X-Frame-Options', 'DENY');
           res.setHeader('X-XSS-Protection', '1; mode=block');
           res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
           res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
           
           next();
         }
       ];
     }
     
     // Authentication middleware
     static authenticate() {
       return async (req: Request, res: Response, next: NextFunction) => {
         try {
           const token = this.extractToken(req);
           
           if (!token) {
             return res.status(401).json({ error: 'Authentication required' });
           }
           
           // Verify token and extract user information
           const user = await this.verifyToken(token);
           
           // Check if user session is still valid
           const isSessionValid = await this.validateSession(user.sessionId);
           
           if (!isSessionValid) {
             return res.status(401).json({ error: 'Session expired' });
           }
           
           // Add user to request context
           req.user = user;
           next();
           
         } catch (error) {
           // Log security event
           await this.logSecurityEvent({
             type: 'authentication_failure',
             ip: req.ip,
             userAgent: req.headers['user-agent'],
             error: error.message
           });
           
           return res.status(401).json({ error: 'Invalid authentication' });
         }
       };
     }
     
     // Authorization middleware
     static authorize(requiredPermissions: string[]) {
       return async (req: Request, res: Response, next: NextFunction) => {
         try {
           const user = req.user;
           
           if (!user) {
             return res.status(401).json({ error: 'Authentication required' });
           }
           
           // Check if user has required permissions
           const hasPermission = requiredPermissions.every(permission =>
             user.permissions.includes(permission)
           );
           
           if (!hasPermission) {
             // Log authorization failure
             await this.logSecurityEvent({
               type: 'authorization_failure',
               user: user.id,
               requiredPermissions,
               userPermissions: user.permissions,
               resource: req.path
             });
             
             return res.status(403).json({ error: 'Insufficient permissions' });
           }
           
           next();
           
         } catch (error) {
           return res.status(500).json({ error: 'Authorization check failed' });
         }
       };
     }
   }
   ```

---

## Quality Criteria

### **Security Excellence Standards**

- **Zero Trust Implementation**: 100% zero-trust architecture compliance
- **Vulnerability Management**: <24 hour response time for critical vulnerabilities
- **Compliance**: 100% compliance with {INDUSTRY_STANDARDS}
- **Incident Response**: <15 minute response time for critical incidents
- **Data Protection**: 100% encryption for data at rest and in transit

### **Security Testing Coverage**
- **SAST Coverage**: >90% code coverage with security scanning
- **DAST Testing**: 100% API endpoint security testing
- **Penetration Testing**: Quarterly comprehensive security assessments
- **Compliance Auditing**: Annual third-party security audits
- **Vulnerability Scanning**: Daily automated vulnerability assessments

---

## Integration Points

### **Copilot Workflow Integration**

#### **Follow-up Prompts**
1. **Security Implementation**: Apply security patterns to all development
2. **Compliance Integration**: Ensure regulatory compliance requirements
3. **Threat Modeling**: Conduct comprehensive threat analysis
4. **Incident Response**: Implement automated incident response

#### **Mode Activation**
- **Security Mode**: Security-first development approach
- **Compliance Mode**: Regulatory compliance focused implementation
- **Testing Mode**: Include comprehensive security testing
- **Monitoring Mode**: Implement security monitoring and alerting

---

**This toolkit ensures that {DOMAIN} platforms maintain enterprise-grade security standards, protecting {USER_TYPES} data and operations while meeting {INDUSTRY_STANDARDS} compliance requirements and providing comprehensive threat detection and response capabilities.**
