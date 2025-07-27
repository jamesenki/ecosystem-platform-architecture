# 🎨 UX Design Mode

## Purpose

This mode prioritizes user experience design and user-centered development approaches for {DOMAIN} platforms. When activated, all development decisions are filtered through UX principles, accessibility standards, and user research insights to create intuitive, engaging interfaces for {USER_TYPES}.

## Mode Activation

**Trigger**: When the user requests UX-focused development, mentions user experience, accessibility compliance, or when implementing frontend interfaces.

**Example Activations**:
- "Focus on user experience for this feature"
- "Make this accessible for all users"
- "Design this with mobile-first approach"
- "Optimize the user journey for {DOMAIN} operations"

---

## UX-First Development Principles

### **User-Centered Design Philosophy**

Every development decision should consider:

1. **User Goals**: How does this help {USER_TYPES} achieve their objectives?
2. **Cognitive Load**: Does this reduce or increase mental effort?
3. **Accessibility**: Can all users, including those with disabilities, use this?
4. **Performance**: Does this impact user experience negatively?
5. **Context**: When and where will users interact with this feature?

### **Design System Integration**

```typescript
// UX Design Mode configuration for {DOMAIN}
interface UXDesignModeConfig {
  // Design system enforcement
  designSystem: {
    enforceComponents: true;
    requireDesignTokens: true;
    validateAccessibility: true;
    performanceThresholds: PerformanceThresholds;
  };
  
  // User research integration
  userResearch: {
    requireUserTesting: boolean;
    trackUsageMetrics: boolean;
    collectFeedback: boolean;
    validateWithPersonas: string[];
  };
  
  // Accessibility requirements
  accessibility: {
    wcagLevel: 'AA';
    screenReaderSupport: true;
    keyboardNavigation: true;
    colorContrastRatio: 4.5;
    alternativeText: true;
  };
  
  // Performance standards
  performance: {
    coreWebVitals: CoreWebVitalsThresholds;
    loadTimeTargets: LoadTimeTargets;
    interactionLatency: number;
    mobileOptimization: boolean;
  };
}

// Performance thresholds for UX
const {DOMAIN}UXPerformanceThresholds: PerformanceThresholds = {
  // Core Web Vitals (Google's UX metrics)
  coreWebVitals: {
    largestContentfulPaint: 2.5, // seconds
    firstInputDelay: 100, // milliseconds
    cumulativeLayoutShift: 0.1, // score
    firstContentfulPaint: 1.8, // seconds
    timeToInteractive: 3.8 // seconds
  },
  
  // {DOMAIN}-specific performance targets
  domainSpecific: {
    dataVisualizationRender: 1000, // ms for charts to render
    formSubmissionResponse: 500, // ms for form feedback
    searchResultsDisplay: 300, // ms for search results
    pageTransition: 200, // ms for navigation
    notificationDisplay: 100 // ms for alerts/notifications
  },
  
  // Mobile performance (stricter requirements)
  mobile: {
    largestContentfulPaint: 4.0, // seconds (adjusted for mobile)
    firstInputDelay: 100, // milliseconds (same as desktop)
    cumulativeLayoutShift: 0.1, // score (same as desktop)
    timeToInteractive: 5.0 // seconds (adjusted for mobile)
  }
};
```

### **Accessibility-First Implementation**

When implementing any feature, follow this accessibility checklist:

```typescript
// Accessibility validation for {DOMAIN} components
class {DOMAIN}AccessibilityValidator {
  // Comprehensive accessibility check
  async validateComponent(
    component: ReactComponent,
    context: {DOMAIN}Context
  ): Promise<AccessibilityValidationResult> {
    const validationResults: ValidationResult[] = [];
    
    // 1. Semantic HTML structure
    const semanticValidation = await this.validateSemanticStructure(component);
    validationResults.push(semanticValidation);
    
    // 2. ARIA implementation
    const ariaValidation = await this.validateARIAImplementation(component);
    validationResults.push(ariaValidation);
    
    // 3. Keyboard navigation
    const keyboardValidation = await this.validateKeyboardNavigation(component);
    validationResults.push(keyboardValidation);
    
    // 4. Color contrast
    const contrastValidation = await this.validateColorContrast(component);
    validationResults.push(contrastValidation);
    
    // 5. Screen reader compatibility
    const screenReaderValidation = await this.validateScreenReaderSupport(component);
    validationResults.push(screenReaderValidation);
    
    // 6. Focus management
    const focusValidation = await this.validateFocusManagement(component);
    validationResults.push(focusValidation);
    
    return {
      overallScore: this.calculateAccessibilityScore(validationResults),
      results: validationResults,
      recommendations: this.generateRecommendations(validationResults),
      wcagCompliance: this.assessWCAGCompliance(validationResults)
    };
  }
  
  // Semantic HTML validation
  private async validateSemanticStructure(
    component: ReactComponent
  ): Promise<ValidationResult> {
    const issues: AccessibilityIssue[] = [];
    
    // Check for proper heading hierarchy
    const headings = component.querySelectorAll('h1, h2, h3, h4, h5, h6');
    let previousLevel = 0;
    
    headings.forEach((heading, index) => {
      const currentLevel = parseInt(heading.tagName.charAt(1));
      
      if (index === 0 && currentLevel !== 1) {
        issues.push({
          type: 'heading_hierarchy',
          severity: 'medium',
          element: heading,
          message: 'Page should start with h1 element',
          wcagReference: '1.3.1'
        });
      }
      
      if (currentLevel - previousLevel > 1) {
        issues.push({
          type: 'heading_hierarchy',
          severity: 'medium',
          element: heading,
          message: `Heading jumps from h${previousLevel} to h${currentLevel}`,
          wcagReference: '1.3.1'
        });
      }
      
      previousLevel = currentLevel;
    });
    
    // Check for semantic landmarks
    const landmarks = component.querySelectorAll('main, nav, header, footer, aside, section');
    if (landmarks.length === 0) {
      issues.push({
        type: 'landmarks',
        severity: 'high',
        message: 'Component lacks semantic landmarks for navigation',
        wcagReference: '1.3.1'
      });
    }
    
    // Validate list structures
    const lists = component.querySelectorAll('ul, ol');
    lists.forEach(list => {
      const directChildren = Array.from(list.children);
      const nonListItems = directChildren.filter(child => child.tagName !== 'LI');
      
      if (nonListItems.length > 0) {
        issues.push({
          type: 'list_structure',
          severity: 'medium',
          element: list,
          message: 'List contains non-list-item elements',
          wcagReference: '1.3.1'
        });
      }
    });
    
    return {
      category: 'semantic_structure',
      passed: issues.length === 0,
      issues,
      score: Math.max(0, 100 - (issues.length * 10))
    };
  }
  
  // ARIA implementation validation
  private async validateARIAImplementation(
    component: ReactComponent
  ): Promise<ValidationResult> {
    const issues: AccessibilityIssue[] = [];
    
    // Check for required ARIA labels
    const interactiveElements = component.querySelectorAll(
      'button, input, select, textarea, [role="button"], [role="tab"], [role="menuitem"]'
    );
    
    interactiveElements.forEach(element => {
      const hasLabel = element.hasAttribute('aria-label') || 
                      element.hasAttribute('aria-labelledby') ||
                      element.textContent?.trim();
      
      if (!hasLabel) {
        issues.push({
          type: 'missing_label',
          severity: 'high',
          element,
          message: 'Interactive element lacks accessible name',
          wcagReference: '4.1.2'
        });
      }
    });
    
    // Validate ARIA roles
    const elementsWithRoles = component.querySelectorAll('[role]');
    elementsWithRoles.forEach(element => {
      const role = element.getAttribute('role');
      const validRoles = this.getValidARIARoles();
      
      if (!validRoles.includes(role)) {
        issues.push({
          type: 'invalid_role',
          severity: 'high',
          element,
          message: `Invalid ARIA role: ${role}`,
          wcagReference: '4.1.2'
        });
      }
    });
    
    // Check for proper ARIA relationships
    const elementsWithDescribedBy = component.querySelectorAll('[aria-describedby]');
    elementsWithDescribedBy.forEach(element => {
      const describedByIds = element.getAttribute('aria-describedby')?.split(' ') || [];
      
      describedByIds.forEach(id => {
        const targetElement = component.querySelector(`#${id}`);
        if (!targetElement) {
          issues.push({
            type: 'broken_aria_reference',
            severity: 'medium',
            element,
            message: `aria-describedby references non-existent id: ${id}`,
            wcagReference: '1.3.1'
          });
        }
      });
    });
    
    return {
      category: 'aria_implementation',
      passed: issues.filter(i => i.severity === 'high').length === 0,
      issues,
      score: Math.max(0, 100 - (issues.length * 15))
    };
  }
  
  // Keyboard navigation validation
  private async validateKeyboardNavigation(
    component: ReactComponent
  ): Promise<ValidationResult> {
    const issues: AccessibilityIssue[] = [];
    
    // Test keyboard focus sequence
    const focusableElements = this.getFocusableElements(component);
    
    if (focusableElements.length === 0) {
      return {
        category: 'keyboard_navigation',
        passed: true,
        issues: [],
        score: 100,
        message: 'No focusable elements found'
      };
    }
    
    // Check for focus indicators
    focusableElements.forEach(element => {
      const computedStyle = getComputedStyle(element, ':focus');
      const hasVisibleFocus = this.hasVisibleFocusIndicator(computedStyle);
      
      if (!hasVisibleFocus) {
        issues.push({
          type: 'missing_focus_indicator',
          severity: 'high',
          element,
          message: 'Element lacks visible focus indicator',
          wcagReference: '2.4.7'
        });
      }
    });
    
    // Check for keyboard traps
    const hasTrapElements = component.querySelectorAll('[role="dialog"], [role="alertdialog"]');
    hasTrapElements.forEach(element => {
      if (!this.hasProperFocusManagement(element)) {
        issues.push({
          type: 'improper_focus_trap',
          severity: 'high',
          element,
          message: 'Modal/dialog lacks proper focus management',
          wcagReference: '2.1.2'
        });
      }
    });
    
    // Check for skip links
    const skipLinks = component.querySelectorAll('a[href^="#"], [role="button"][data-skip]');
    if (skipLinks.length === 0 && focusableElements.length > 10) {
      issues.push({
        type: 'missing_skip_links',
        severity: 'medium',
        message: 'Component with many focusable elements lacks skip navigation',
        wcagReference: '2.4.1'
      });
    }
    
    return {
      category: 'keyboard_navigation',
      passed: issues.filter(i => i.severity === 'high').length === 0,
      issues,
      score: Math.max(0, 100 - (issues.length * 12))
    };
  }
}
```

### **User Journey Optimization**

```typescript
// User journey optimization for {DOMAIN} workflows
class {DOMAIN}UserJourneyOptimizer {
  // Analyze and optimize user flows
  async optimizeUserJourney(
    journey: UserJourney,
    persona: UserPersona,
    context: {DOMAIN}Context
  ): Promise<OptimizedJourney> {
    // 1. Identify friction points
    const frictionPoints = await this.identifyFrictionPoints(journey, persona);
    
    // 2. Analyze task completion rates
    const completionAnalysis = await this.analyzeTaskCompletion(journey);
    
    // 3. Optimize flow efficiency
    const optimizedSteps = await this.optimizeSteps(journey.steps, frictionPoints);
    
    // 4. Add contextual help
    const contextualHelp = await this.addContextualHelp(optimizedSteps, persona);
    
    // 5. Implement progressive disclosure
    const progressiveSteps = await this.implementProgressiveDisclosure(
      contextualHelp,
      persona.experienceLevel
    );
    
    return {
      originalJourney: journey,
      optimizedSteps: progressiveSteps,
      improvements: this.calculateImprovements(journey, progressiveSteps),
      estimatedImpact: this.estimateUserImpact(frictionPoints, optimizedSteps),
      recommendedMetrics: this.recommendTrackingMetrics(progressiveSteps)
    };
  }
  
  // Friction point identification
  private async identifyFrictionPoints(
    journey: UserJourney,
    persona: UserPersona
  ): Promise<FrictionPoint[]> {
    const frictionPoints: FrictionPoint[] = [];
    
    for (const step of journey.steps) {
      // Analyze cognitive load
      const cognitiveLoad = this.calculateCognitiveLoad(step, persona);
      if (cognitiveLoad > persona.maxCognitiveLoad) {
        frictionPoints.push({
          step: step.id,
          type: 'cognitive_overload',
          severity: 'high',
          description: 'Step requires too much mental effort',
          suggestedSolution: 'Break into smaller steps or add guidance'
        });
      }
      
      // Check for missing feedback
      if (!step.feedback || step.feedback.delay > 500) {
        frictionPoints.push({
          step: step.id,
          type: 'missing_feedback',
          severity: 'medium',
          description: 'User lacks immediate feedback',
          suggestedSolution: 'Add immediate visual feedback'
        });
      }
      
      // Analyze form complexity
      if (step.type === 'form' && step.fields.length > 7) {
        frictionPoints.push({
          step: step.id,
          type: 'complex_form',
          severity: 'medium',
          description: 'Form has too many fields',
          suggestedSolution: 'Use progressive disclosure or multi-step form'
        });
      }
      
      // Check for accessibility barriers
      const accessibilityIssues = await this.checkStepAccessibility(step);
      if (accessibilityIssues.length > 0) {
        frictionPoints.push({
          step: step.id,
          type: 'accessibility_barrier',
          severity: 'high',
          description: 'Step has accessibility issues',
          suggestedSolution: 'Fix accessibility compliance issues',
          details: accessibilityIssues
        });
      }
    }
    
    return frictionPoints;
  }
  
  // Progressive disclosure implementation
  private async implementProgressiveDisclosure(
    steps: UserJourneyStep[],
    experienceLevel: UserExperienceLevel
  ): Promise<UserJourneyStep[]> {
    return steps.map(step => {
      const disclosureLevel = this.determineDisclosureLevel(step, experienceLevel);
      
      return {
        ...step,
        progressiveDisclosure: {
          level: disclosureLevel,
          primaryActions: this.identifyPrimaryActions(step, experienceLevel),
          secondaryActions: this.identifySecondaryActions(step, experienceLevel),
          advancedOptions: this.identifyAdvancedOptions(step, experienceLevel),
          contextualHelp: this.generateContextualHelp(step, experienceLevel),
          shortcuts: this.identifyShortcuts(step, experienceLevel)
        }
      };
    });
  }
  
  // User experience metrics tracking
  private recommendTrackingMetrics(
    steps: UserJourneyStep[]
  ): UXMetricRecommendations {
    return {
      // Task-level metrics
      taskMetrics: [
        {
          name: 'task_completion_rate',
          description: 'Percentage of users who complete the entire journey',
          target: '>90%',
          measurement: 'completion_events / started_events'
        },
        {
          name: 'task_success_rate',
          description: 'Percentage of completed tasks that achieve user goal',
          target: '>95%',
          measurement: 'successful_completions / total_completions'
        },
        {
          name: 'time_to_completion',
          description: 'Average time to complete the journey',
          target: this.calculateTargetTime(steps),
          measurement: 'completion_time - start_time'
        }
      ],
      
      // Step-level metrics
      stepMetrics: steps.map(step => ({
        stepId: step.id,
        metrics: [
          {
            name: `${step.id}_completion_rate`,
            description: `Completion rate for ${step.name}`,
            target: '>95%',
            measurement: 'step_completions / step_starts'
          },
          {
            name: `${step.id}_error_rate`,
            description: `Error rate for ${step.name}`,
            target: '<5%',
            measurement: 'step_errors / step_attempts'
          },
          {
            name: `${step.id}_time_on_step`,
            description: `Time spent on ${step.name}`,
            target: step.expectedDuration,
            measurement: 'step_end_time - step_start_time'
          }
        ]
      })),
      
      // User satisfaction metrics
      satisfactionMetrics: [
        {
          name: 'system_usability_scale',
          description: 'Standard SUS questionnaire score',
          target: '>80 (excellent)',
          measurement: 'post_task_survey'
        },
        {
          name: 'net_promoter_score',
          description: 'User likelihood to recommend',
          target: '>50 (excellent)',
          measurement: 'nps_survey'
        },
        {
          name: 'perceived_difficulty',
          description: 'User-reported task difficulty',
          target: '<3/10',
          measurement: 'post_task_difficulty_rating'
        }
      ]
    };
  }
}
```

---

## UX Mode Implementation Guidelines

### **When UX Design Mode is Active**

1. **Component Development**:
   - Start with user needs and tasks
   - Design component API based on user mental models
   - Include accessibility features from the beginning
   - Test with actual users or personas
   - Validate against design system standards

2. **Feature Implementation**:
   - Create user journey maps
   - Identify potential friction points
   - Implement progressive disclosure
   - Add contextual help and guidance
   - Optimize for performance and accessibility

3. **Code Quality Checks**:
   - Validate WCAG compliance
   - Test keyboard navigation
   - Verify screen reader compatibility
   - Check color contrast ratios
   - Measure performance impact

4. **Testing Strategy**:
   - Include usability testing
   - Test with assistive technologies
   - Validate on multiple devices
   - Measure user satisfaction metrics
   - A/B test different approaches

### **UX Mode Code Patterns**

```typescript
// Example: UX-optimized {DOMAIN} component
interface {DOMAIN}EntityCardProps {
  entity: {DOMAIN}Entity;
  onAction: (action: string, entityId: string) => void;
  variant?: 'compact' | 'detailed';
  showActions?: boolean;
  ariaLabel?: string;
  // UX-specific props
  userContext: UserContext;
  accessibilityLevel: 'minimal' | 'enhanced';
  performanceMode: 'optimal' | 'complete';
}

export const {DOMAIN}EntityCard: React.FC<{DOMAIN}EntityCardProps> = ({
  entity,
  onAction,
  variant = 'detailed',
  showActions = true,
  ariaLabel,
  userContext,
  accessibilityLevel = 'enhanced',
  performanceMode = 'optimal'
}) => {
  // UX considerations
  const cardRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userFeedback, setUserFeedback] = useState<string | null>(null);
  
  // Accessibility enhancements
  const announcements = useAccessibilityAnnouncements();
  const keyboardHandler = useKeyboardNavigation();
  
  // Performance optimization
  const deferredData = useDeferredValue(entity.detailedMetrics);
  const isVisible = useIntersectionObserver(cardRef);
  
  // User context adaptation
  const displayConfig = useMemo(() => {
    return adaptDisplayForUser(entity, userContext, variant);
  }, [entity, userContext, variant]);
  
  // Action handler with UX feedback
  const handleAction = useCallback(async (action: string) => {
    setIsLoading(true);
    setUserFeedback(null);
    
    try {
      // Provide immediate feedback
      announcements.announce(`Starting ${action} for ${entity.name}`);
      
      await onAction(action, entity.id);
      
      // Success feedback
      setUserFeedback(`${action} completed successfully`);
      announcements.announce(`${action} completed for ${entity.name}`);
      
    } catch (error) {
      // Error feedback
      setUserFeedback(`Failed to ${action}: ${error.message}`);
      announcements.announce(`${action} failed for ${entity.name}`, 'assertive');
      
    } finally {
      setIsLoading(false);
    }
  }, [onAction, entity.id, entity.name, announcements]);
  
  return (
    <Card
      ref={cardRef}
      className={`{DOMAIN_ENTITY_LOWERCASE}-card ${variant}`}
      role="article"
      aria-label={ariaLabel || `${entity.name} entity card`}
      tabIndex={0}
      onKeyDown={keyboardHandler}
    >
      {/* Header with clear hierarchy */}
      <CardHeader>
        <h3 className="entity-name">{entity.name}</h3>
        <{DOMAIN}StatusBadge 
          status={entity.status}
          aria-label={`Status: ${entity.status}`}
        />
      </CardHeader>
      
      {/* Content with progressive disclosure */}
      <CardContent>
        {/* Always visible information */}
        <{DOMAIN}EntitySummary entity={entity} variant={variant} />
        
        {/* Conditionally loaded detailed information */}
        {isVisible && variant === 'detailed' && (
          <Suspense fallback={<SkeletonLoader />}>
            <{DOMAIN}EntityDetails 
              data={deferredData}
              accessibilityLevel={accessibilityLevel}
            />
          </Suspense>
        )}
      </CardContent>
      
      {/* Actions with clear labeling */}
      {showActions && (
        <CardActions>
          <ActionMenu
            actions={displayConfig.availableActions}
            onAction={handleAction}
            isLoading={isLoading}
            entityName={entity.name}
            aria-label={`Actions for ${entity.name}`}
          />
        </CardActions>
      )}
      
      {/* User feedback */}
      {userFeedback && (
        <FeedbackMessage 
          message={userFeedback}
          type={userFeedback.includes('Failed') ? 'error' : 'success'}
          onDismiss={() => setUserFeedback(null)}
        />
      )}
    </Card>
  );
};
```

---

## Quality Criteria for UX Mode

### **UX Excellence Standards**

- **Usability**: >4.5/5.0 user satisfaction scores
- **Accessibility**: 100% WCAG 2.1 AA compliance
- **Performance**: Core Web Vitals in green zone
- **Task Completion**: >95% success rate for primary tasks
- **Error Recovery**: Clear error messages with actionable solutions

### **User Research Integration**
- **User Testing**: Regular usability testing with target users
- **Analytics**: Comprehensive UX metrics tracking
- **Feedback Loops**: Continuous user feedback collection
- **Persona Validation**: Regular validation of user personas
- **Journey Mapping**: Updated user journey maps

---

## Integration with Other Modes

- **Real-Time Mode**: Ensure real-time updates enhance rather than disrupt UX
- **Performance Mode**: Balance performance optimization with UX requirements
- **Security Mode**: Implement security without compromising usability
- **Testing Mode**: Include UX testing in comprehensive test suites

---

**In UX Design Mode, every development decision is evaluated through the lens of user experience, ensuring that {DOMAIN} platforms provide intuitive, accessible, and engaging interfaces that empower {USER_TYPES} to accomplish their goals efficiently and effectively.**
