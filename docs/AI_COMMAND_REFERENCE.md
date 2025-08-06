# 🤖 AI Command Reference: Architecture Package Generation

## 📋 Overview
This reference provides ready-to-use AI commands for generating comprehensive architecture packages following our **20-category Definition of Done** standards. These commands transform product briefs into complete, production-ready development packages with accelerated AI assistance.

---

## 🏗️ **Core Package Generation Commands**

### **🎯 Primary Generation Command**
Use this for complete architecture package generation from a product brief:

```
@workspace Use the architecture package generator to create a complete architecture package following the 20-category definition of done.

Product Brief:
**Project Name**: Your platform name
**Domain**: Industry/business area (e.g., E-commerce, Healthcare, FinTech)
**Platform Type**: Type of platform (e.g., Customer Portal, Marketplace, Analytics Dashboard)

**Primary Users**:
- User Type 1 (e.g., Customers, Patients, Traders)
- User Type 2 (e.g., Administrators, Doctors, Analysts)

**Key Features**:
- Feature 1 (e.g., User authentication and profiles)
- Feature 2 (e.g., Real-time notifications)
- Feature 3 (e.g., Payment processing)

**Enterprise Integrations**:
- System 1 (e.g., Salesforce CRM)
- System 2 (e.g., SAP ERP)

**Technology Preferences**:
- Frontend: [Framework preference]
- Backend: [Technology stack]
- Database: [Database choice]

**Compliance Requirements**:
- [Regulatory standards needed]

**Performance Requirements**:
- Expected Users: [Concurrent user count]
- Response Time: [Performance targets]
- Availability: [Uptime requirements]
```

### **🧭 Guided Generation Command**
Use this when you want AI to guide you through requirements gathering:

```
@workspace I want to create an architecture package for a new platform. Please guide me through the requirements gathering process and generate a comprehensive package following the 20-category definition of done.
```

### **📋 Reference-Based Generation Command**
Use this to adapt an existing successful platform for your needs:

```
@workspace Create an architecture package based on [Reference Platform Name/Description]. Adapt the architecture for our new [Domain] platform following the 20-category definition of done.

Our reference platform:
- [Description of successful platform]
- [Key success factors]
- [Architecture patterns that worked well]

Adapt this for our new [Domain] platform with these changes:
- [Change 1]
- [Change 2]
- [Change 3]
```

---

## 🎯 **Domain-Specific Generation Templates**

### **🛒 E-commerce Platform**
```
@workspace Generate a comprehensive e-commerce architecture package following the 20-category definition of done.

Product Brief:
**Project Name**: [Your e-commerce platform name]
**Domain**: E-commerce/Retail
**Platform Type**: B2C/B2B Marketplace

**Key Features**:
- Product catalog and search
- Shopping cart and checkout
- Payment processing
- Order management
- Customer reviews and ratings
- Inventory management

**Enterprise Integrations**:
- Payment gateway (Stripe/PayPal)
- Inventory management system
- CRM system
- Analytics platform

**Compliance Requirements**:
- PCI DSS for payment processing
- GDPR for customer data

**Performance Requirements**:
- 10,000+ concurrent users during peak
- <200ms page load times
- 99.9% uptime
```

### **🏥 Healthcare Platform**
```
@workspace Generate a comprehensive healthcare architecture package following the 20-category definition of done.

Product Brief:
**Project Name**: [Your healthcare platform name]
**Domain**: Healthcare
**Platform Type**: Patient Portal/Clinical Management

**Key Features**:
- Patient registration and profiles
- Appointment scheduling
- Electronic health records (EHR)
- Telemedicine capabilities
- Prescription management
- Insurance verification

**Enterprise Integrations**:
- EHR system (Epic/Cerner)
- Insurance verification services
- Pharmacy systems
- Lab result systems

**Compliance Requirements**:
- HIPAA compliance
- Patient data protection
- Audit trail requirements

**Performance Requirements**:
- 50,000+ registered patients
- <100ms API response times
- 99.95% uptime
```

### **💰 Financial Services Platform**
```
@workspace Generate a comprehensive financial services architecture package following the 20-category definition of done.

Product Brief:
**Project Name**: [Your fintech platform name]
**Domain**: Financial Services
**Platform Type**: Trading/Banking/Investment Platform

**Key Features**:
- Account management
- Transaction processing
- Real-time market data
- Risk management
- Compliance reporting
- Portfolio management

**Enterprise Integrations**:
- Core banking systems
- Market data providers
- Regulatory reporting systems
- KYC/AML services

**Compliance Requirements**:
- SOX compliance
- Financial regulations (SEC, FINRA)
- Anti-money laundering (AML)

**Performance Requirements**:
- <10ms transaction processing
- 100,000+ concurrent users
- 99.99% uptime
```

### **🏭 Manufacturing/IoT Platform**
```
@workspace Generate a comprehensive manufacturing IoT architecture package following the 20-category definition of done.

Product Brief:
**Project Name**: [Your IoT platform name]
**Domain**: Manufacturing/Industrial IoT
**Platform Type**: Industrial Management/Monitoring

**Key Features**:
- Device management and monitoring
- Real-time data collection
- Predictive maintenance
- Production analytics
- Quality control
- Supply chain integration

**Enterprise Integrations**:
- SCADA systems
- MES (Manufacturing Execution Systems)
- ERP systems
- Maintenance management systems

**Compliance Requirements**:
- Industrial safety standards
- Data security regulations
- Environmental compliance

**Performance Requirements**:
- 10,000+ connected devices
- Real-time data processing (<1s)
- 99.9% uptime
```

---

## 🔧 **Package Customization Commands**

### **⚙️ Fine-Tuning Generated Package**
Use these commands after initial generation to refine specific aspects:

```
@workspace Customize the generated architecture package to include:
- [Specific technology change, e.g., GraphQL instead of REST]
- [Additional integration, e.g., integrate with Salesforce]
- [Enhanced security requirement, e.g., add multi-factor authentication]
- [Performance enhancement, e.g., add edge caching]
- [Compliance addition, e.g., add SOC 2 Type II requirements]
```

### **🏢 Enterprise-Specific Customization**
```
@workspace Add our company-specific patterns to the architecture package:
- Use our standard microservices naming convention: [describe convention]
- Include our custom monitoring dashboard templates
- Add integration patterns for our legacy system: [system name]
- Apply our specific security policies: [describe policies]
- Include our compliance framework: [framework details]
```

### **🔒 Security Enhancement**
```
@workspace Enhance the security architecture with additional requirements:
- Add [specific compliance standard] compliance patterns
- Include [geographic] data residency requirements
- Add specific audit logging for [business function]
- Implement [specific security framework] controls
- Add threat modeling for [specific threats]
```

### **📈 Performance Optimization**
```
@workspace Optimize the performance architecture for our specific requirements:
- Add edge computing patterns for [geographic distribution]
- Include specific caching strategies for [data patterns]
- Enhance load testing scenarios for [specific events]
- Update capacity planning for [scaling requirements]
- Add monitoring for [specific metrics]
```

---

## 🎭 **Behavioral Mode Commands**

### **🏗️ Architecture Mode Activation**
```
@workspace Activate architecture mode for enterprise-grade design patterns and governance frameworks. Apply comprehensive architectural best practices across all 20 categories.
```

### **🛡️ Security Mode Activation**
```
@workspace Activate security mode for security-by-design development approach. Ensure all generated components include comprehensive security controls and threat mitigation.
```

### **⚡ Performance Mode Activation**
```
@workspace Activate performance mode for performance-first development patterns. Optimize all generated components for high-scale performance and efficiency.
```

### **🔗 Integration Mode Activation**
```
@workspace Activate integration mode for enterprise system connectivity patterns. Ensure all generated components include robust integration patterns and error handling.
```

---

## 📊 **Validation and Quality Commands**

### **✅ Package Completeness Validation**
```
@workspace Validate that the generated architecture package includes all 20 categories from our definition of done:
1. Core Architecture Artifacts (DDD, C4, Data, Integration)
2. Security & Compliance (Security Architecture, Compliance Framework)
3. Development & Deployment (Workflow, Infrastructure, Performance)
4. Technical Specifications (APIs, Testing, Quality)
5. Documentation & Guidelines (ADRs, Standards, Developer Enablement)
6. Business Alignment (BDD, Operational Excellence)
7. Success Metrics & Validation
8. Maintenance & Evolution

Provide a checklist showing completion status for each category.
```

### **🔍 Quality Assessment**
```
@workspace Assess the quality of the generated architecture package across:
- Completeness: All 20 categories covered
- Consistency: Patterns align across components
- Compliance: Industry standards properly applied
- Practicality: Implementation guidance is clear
- Maintainability: Package can be evolved over time

Provide recommendations for improvements.
```

### **🎯 Gap Analysis**
```
@workspace Perform a gap analysis on the generated architecture package:
- Identify missing components or documentation
- Check for inconsistencies across categories
- Validate enterprise integration completeness
- Assess compliance coverage
- Review operational readiness

Provide a prioritized list of gaps to address.
```

---

## 🔄 **Iteration and Improvement Commands**

### **📈 Package Enhancement**
```
@workspace Enhance the existing architecture package based on:
- Feedback from development teams: [specific feedback]
- New requirements discovered: [requirements]
- Technology updates needed: [updates]
- Additional compliance needs: [compliance]
- Performance improvements: [improvements]
```

### **🎯 Specific Category Updates**
```
@workspace Update the [specific category] section of the architecture package to include:
- [Specific requirement 1]
- [Specific requirement 2]
- [Specific requirement 3]

Ensure updates are consistent with the rest of the package.
```

### **🔄 Package Version Update**
```
@workspace Create an updated version of the architecture package that includes:
- [Major change 1]
- [Major change 2]
- [Breaking change if any]

Provide migration guidance from the previous version.
```

---

## 📚 **Documentation Generation Commands**

### **📖 Package Documentation**
```
@workspace Generate comprehensive documentation for the architecture package including:
- Executive summary for stakeholders
- Technical overview for architects
- Implementation guide for developers
- Operations guide for DevOps teams
- Compliance documentation for auditors
```

### **🎓 Training Materials**
```
@workspace Create training materials for the architecture package:
- Quick start guide for new developers
- Architecture overview presentation
- Hands-on workshop materials
- Best practices checklist
- Troubleshooting guide
```

### **📋 Implementation Checklist**
```
@workspace Generate implementation checklists for:
- Pre-development setup
- Development workflow validation
- Security implementation verification
- Performance optimization steps
- Production deployment readiness
- Post-deployment validation
```

---

## 🎯 **Quick Reference Commands**

### **⚡ Express Package Generation**
For rapid prototyping or demos:
```
@workspace Quick-generate a basic architecture package for [domain] with essential components only. Focus on core architecture and development workflow.
```

### **🔍 Package Analysis**
To understand an existing package:
```
@workspace Analyze the current architecture package and provide:
- Summary of current state
- Identified strengths and gaps
- Recommendations for improvement
- Migration path suggestions
```

### **📊 Metrics Dashboard**
To track package success:
```
@workspace Create a metrics dashboard for tracking the success of our architecture package including:
- Development velocity metrics
- Quality indicators
- Adoption rates
- Team satisfaction scores
```

---

## 💡 **Best Practices for Using Commands**

### **🎯 Command Structure**
1. **Start with context**: Always begin with `@workspace` 
2. **Be specific**: Include domain, platform type, and key requirements
3. **Reference standards**: Mention "20-category definition of done" for completeness
4. **Provide details**: Include specific technologies, compliance needs, and constraints

### **🔄 Iterative Approach**
1. **Generate base package** with primary command
2. **Validate completeness** with validation commands
3. **Customize specifics** with customization commands
4. **Enhance quality** with improvement commands

### **📈 Success Tips**
- **Be descriptive**: More detail in product briefs = better packages
- **Validate early**: Use completeness validation after generation
- **Iterate based on feedback**: Use enhancement commands for continuous improvement
- **Document everything**: Generate training materials for team adoption

---

**🚀 Ready to transform your architecture process? Start with the Primary Generation Command and watch AI create comprehensive, production-ready architecture packages with accelerated development!**
