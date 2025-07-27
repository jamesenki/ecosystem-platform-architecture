# 🎨 UX Design Toolkit

## Purpose

This toolkit provides comprehensive user experience design capabilities for {DOMAIN} platforms. It implements proven UX methodologies from the {SUCCESS_MODEL}, focusing on user-centered design, accessibility, and conversion optimization for {USER_TYPES}.

## Capabilities

### **User Research and Analysis**
- User persona development and validation
- User journey mapping and optimization
- Usability testing frameworks and analysis
- Accessibility auditing and compliance
- Analytics integration and user behavior analysis

### **Design System Development**
- Component library creation and maintenance
- Design token management and consistency
- Responsive design patterns and breakpoints
- Accessibility guidelines and implementation
- Brand identity and visual language

### **Prototyping and Testing**
- Rapid prototyping tools and techniques
- Interactive prototype development
- A/B testing and experimentation frameworks
- User feedback collection and analysis
- Conversion rate optimization strategies

### **Implementation Support**
- Frontend component development
- Accessibility implementation and testing
- Performance optimization for UX
- Cross-platform design consistency
- Design-to-code workflow automation

---

## Technology Stack

### **Design Tools Integration**
```typescript
// UX Design Tool Configuration for {DOMAIN}
interface {DOMAIN}UXToolstack {
  // Design Tools
  design: {
    figma: FigmaConfig;
    sketch: SketchConfig;
    adobeXd: AdobeXDConfig;
  };
  
  // Prototyping Tools
  prototyping: {
    framer: FramerConfig;
    principle: PrincipleConfig;
    invision: InvisionConfig;
  };
  
  // User Research Tools
  research: {
    hotjar: HotjarConfig;
    fullstory: FullstoryConfig;
    usertesting: UserTestingConfig;
    mixpanel: MixpanelConfig;
  };
  
  // Accessibility Tools
  accessibility: {
    axe: AxeConfig;
    wave: WaveConfig;
    lighthouse: LighthouseConfig;
    pa11y: Pa11yConfig;
  };
  
  // Development Integration
  development: {
    storybook: StorybookConfig;
    chromatic: ChromaticConfig;
    zeplin: ZeplinConfig;
  };
}

// Figma Integration for {DOMAIN} Design System
const {DOMAIN}FigmaConfig: FigmaConfig = {
  // Design System Files
  designSystemFile: '{DOMAIN}-design-system',
  componentLibrary: '{DOMAIN}-component-library',
  iconLibrary: '{DOMAIN}-icon-library',
  
  // Design Tokens
  tokens: {
    colors: 'Design Tokens/Colors',
    typography: 'Design Tokens/Typography',
    spacing: 'Design Tokens/Spacing',
    elevation: 'Design Tokens/Elevation'
  },
  
  // Plugins for {DOMAIN} Workflow
  plugins: [
    'design-tokens',
    'accessibility-checker',
    'figma-to-code',
    'design-system-organizer'
  ],
  
  // Export Settings
  export: {
    format: 'svg',
    scale: '2x',
    naming: '{component}-{variant}-{state}'
  }
};
```

### **Component Development Framework**
```typescript
// Component Development for {DOMAIN} UX
interface {DOMAIN}ComponentFramework {
  // Base Component Structure
  baseComponent: BaseComponentConfig;
  
  // Design System Integration
  designSystem: DesignSystemIntegration;
  
  // Accessibility Framework
  accessibility: AccessibilityFramework;
  
  // Testing Framework
  testing: UXTestingFramework;
  
  // Documentation
  documentation: ComponentDocumentation;
}

// Base Component Structure for {DOMAIN}
abstract class {DOMAIN}BaseComponent {
  // Required props for all {DOMAIN} components
  protected baseProps: {
    id: string;
    className?: string;
    testId?: string;
    ariaLabel?: string;
    ariaDescribedBy?: string;
  };
  
  // Accessibility requirements
  protected accessibility: {
    role?: string;
    tabIndex?: number;
    keyboardHandlers: KeyboardHandlers;
    screenReaderSupport: ScreenReaderSupport;
  };
  
  // Responsive behavior
  protected responsive: {
    breakpoints: BreakpointBehavior;
    adaptiveLayout: AdaptiveLayoutConfig;
  };
  
  // Performance optimization
  protected performance: {
    lazy: boolean;
    memoization: MemoizationConfig;
    bundleSplitting: BundleSplittingConfig;
  };
  
  // Analytics integration
  protected analytics: {
    events: AnalyticsEvent[];
    tracking: TrackingConfig;
  };
}

// Example: {DOMAIN} Card Component Implementation
class {DOMAIN}EntityCard extends {DOMAIN}BaseComponent {
  constructor(props: {DOMAIN}EntityCardProps) {
    super();
    
    this.baseProps = {
      id: props.entity.id,
      className: `{DOMAIN_ENTITY_LOWERCASE}-card ${props.variant}`,
      testId: `{DOMAIN_ENTITY_LOWERCASE}-card-${props.entity.id}`,
      ariaLabel: `${props.entity.name} entity card`
    };
    
    this.accessibility = {
      role: 'article',
      keyboardHandlers: {
        onEnter: () => this.handleCardAction(),
        onSpace: () => this.handleCardAction(),
        onEscape: () => this.handleCardClose()
      },
      screenReaderSupport: {
        announcements: this.generateAnnouncements(),
        liveRegion: 'polite'
      }
    };
    
    this.responsive = {
      breakpoints: {
        mobile: 'single-column',
        tablet: 'two-column',
        desktop: 'multi-column'
      },
      adaptiveLayout: {
        mobile: this.getMobileLayout(),
        tablet: this.getTabletLayout(),
        desktop: this.getDesktopLayout()
      }
    };
  }
  
  // Render method with accessibility and performance optimizations
  render(): ReactElement {
    return (
      <article
        {...this.baseProps}
        role={this.accessibility.role}
        onKeyDown={this.handleKeyDown}
      >
        <header className="{DOMAIN_ENTITY_LOWERCASE}-card__header">
          <h3>{this.props.entity.name}</h3>
          <{DOMAIN}StatusBadge status={this.props.entity.status} />
        </header>
        
        <div className="{DOMAIN_ENTITY_LOWERCASE}-card__content">
          <{DOMAIN}EntityMetrics 
            metrics={this.props.entity.metrics}
            variant="compact"
          />
        </div>
        
        <footer className="{DOMAIN_ENTITY_LOWERCASE}-card__actions">
          <{DOMAIN}ActionMenu 
            actions={this.props.actions}
            entityId={this.props.entity.id}
          />
        </footer>
      </article>
    );
  }
}
```

### **Accessibility Implementation**
```typescript
// Comprehensive Accessibility Framework for {DOMAIN}
interface {DOMAIN}AccessibilityFramework {
  // WCAG Compliance
  wcag: WCAGCompliance;
  
  // Keyboard Navigation
  keyboard: KeyboardAccessibility;
  
  // Screen Reader Support
  screenReader: ScreenReaderAccessibility;
  
  // Visual Accessibility
  visual: VisualAccessibility;
  
  // Motor Accessibility
  motor: MotorAccessibility;
  
  // Cognitive Accessibility
  cognitive: CognitiveAccessibility;
}

// WCAG 2.1 AA Implementation for {DOMAIN}
const {DOMAIN}WCAGCompliance: WCAGCompliance = {
  // Perceivable
  perceivable: {
    // 1.1 Text Alternatives
    textAlternatives: {
      images: 'All images have descriptive alt text',
      charts: 'Charts have data table alternatives',
      icons: 'Icons have aria-labels or text equivalents',
      logos: 'Logo images have appropriate alt text'
    },
    
    // 1.3 Adaptable
    adaptable: {
      headingStructure: 'Logical heading hierarchy (h1-h6)',
      landmarks: 'Proper use of ARIA landmarks',
      semanticMarkup: 'Semantic HTML elements used',
      readingOrder: 'Logical reading order maintained'
    },
    
    // 1.4 Distinguishable
    distinguishable: {
      colorContrast: 'Minimum 4.5:1 contrast ratio',
      colorNotAlone: 'Color not sole means of information',
      textSpacing: 'Adequate text spacing and sizing',
      resizeText: 'Text can be resized to 200%'
    }
  },
  
  // Operable
  operable: {
    // 2.1 Keyboard Accessible
    keyboardAccessible: {
      keyboardOnly: 'All functionality via keyboard',
      noKeyboardTrap: 'No keyboard focus traps',
      focusVisible: 'Clear focus indicators',
      skipLinks: 'Skip navigation links available'
    },
    
    // 2.2 Enough Time
    enoughTime: {
      adjustableTimings: 'User can adjust time limits',
      pauseAnimation: 'Animations can be paused',
      sessionTimeout: 'Clear session timeout warnings',
      autoSave: 'Form data auto-saved when possible'
    },
    
    // 2.3 Seizures and Physical Reactions
    seizures: {
      flashingContent: 'No content flashes more than 3 times/second',
      motionReduction: 'Respects prefers-reduced-motion',
      safeAnimations: 'Animations are safe for vestibular disorders'
    }
  },
  
  // Understandable
  understandable: {
    // 3.1 Readable
    readable: {
      language: 'Page language declared',
      languageChanges: 'Language changes marked',
      plainLanguage: 'Content uses clear, simple language',
      definitions: 'Technical terms defined'
    },
    
    // 3.2 Predictable
    predictable: {
      consistentNavigation: 'Navigation is consistent',
      consistentIdentification: 'Elements identified consistently',
      contextChanges: 'Context changes are user-initiated',
      errorPrevention: 'Errors prevented where possible'
    },
    
    // 3.3 Input Assistance
    inputAssistance: {
      errorIdentification: 'Errors clearly identified',
      errorSuggestions: 'Error correction suggestions provided',
      errorPrevention: 'Important actions confirmed',
      helpText: 'Help text available for complex inputs'
    }
  },
  
  // Robust
  robust: {
    // 4.1 Compatible
    compatible: {
      validCode: 'Valid, semantic HTML',
      nameRoleValue: 'All components have accessible names',
      ariaUsage: 'ARIA used correctly',
      futureCompatible: 'Works with assistive technologies'
    }
  }
};

// Keyboard Navigation for {DOMAIN} Platform
const {DOMAIN}KeyboardNavigation = {
  // Global Navigation
  global: {
    'Tab': 'Move to next focusable element',
    'Shift+Tab': 'Move to previous focusable element',
    'Enter': 'Activate button or link',
    'Space': 'Activate button or checkbox',
    'Escape': 'Close modal or cancel action',
    'Ctrl+K': 'Open search',
    'Ctrl+/': 'Show keyboard shortcuts'
  },
  
  // Data Tables
  tables: {
    'Arrow Keys': 'Navigate between cells',
    'Home': 'Go to first cell in row',
    'End': 'Go to last cell in row',
    'Ctrl+Home': 'Go to first cell in table',
    'Ctrl+End': 'Go to last cell in table',
    'Enter': 'Sort column or edit cell'
  },
  
  // Modals and Dialogs
  modals: {
    'Tab': 'Cycle through modal elements only',
    'Escape': 'Close modal',
    'Enter': 'Activate primary action',
    'Space': 'Activate focused button'
  },
  
  // {DOMAIN}-Specific Navigation
  {DOMAIN_ENTITY_LOWERCASE}_specific: {
    'Ctrl+N': 'Create new {DOMAIN} entity',
    'Ctrl+E': 'Edit selected entity',
    'Delete': 'Delete selected entity (with confirmation)',
    'F2': 'Rename selected entity',
    'Ctrl+D': 'Duplicate selected entity'
  }
};
```

### **User Research Framework**
```typescript
// User Research Implementation for {DOMAIN}
interface {DOMAIN}UserResearch {
  // User Personas
  personas: UserPersonaFramework;
  
  // Journey Mapping
  journeys: UserJourneyFramework;
  
  // Usability Testing
  usabilityTesting: UsabilityTestingFramework;
  
  // Analytics and Insights
  analytics: UserAnalyticsFramework;
  
  // Feedback Collection
  feedback: FeedbackFramework;
}

// Usability Testing Framework for {DOMAIN}
const {DOMAIN}UsabilityTesting: UsabilityTestingFramework = {
  // Test Scenarios
  scenarios: [
    {
      id: 'create-{DOMAIN_ENTITY_LOWERCASE}',
      name: 'Create New {DOMAIN} Entity',
      description: 'User creates a new {DOMAIN} entity from dashboard',
      steps: [
        'Navigate to {DOMAIN} dashboard',
        'Click "Create New" button',
        'Fill in required entity information',
        'Save the new entity',
        'Verify entity appears in list'
      ],
      successCriteria: [
        'Task completed within 3 minutes',
        'No errors encountered',
        'User expresses confidence in process',
        'Entity data is accurately saved'
      ],
      participants: ['{PRIMARY_USER_TYPE}', '{SECONDARY_USER_TYPE}']
    },
    
    {
      id: 'find-{DOMAIN_ENTITY_LOWERCASE}',
      name: 'Find Specific {DOMAIN} Entity',
      description: 'User locates specific entity using search and filters',
      steps: [
        'Access entity list view',
        'Use search to find entity by name',
        'Apply additional filters if needed',
        'Open entity details',
        'Verify correct entity found'
      ],
      successCriteria: [
        'Entity found within 1 minute',
        'Search results are relevant',
        'Filters work as expected',
        'User satisfied with search experience'
      ],
      participants: ['All {USER_TYPES}']
    },
    
    {
      id: 'analyze-{DOMAIN_ENTITY_LOWERCASE}',
      name: 'Analyze {DOMAIN} Entity Performance',
      description: 'User reviews entity metrics and trends',
      steps: [
        'Open entity details page',
        'Review current metrics',
        'Check historical trends',
        'Identify any issues or opportunities',
        'Take appropriate action if needed'
      ],
      successCriteria: [
        'All relevant data is accessible',
        'Charts and graphs are understandable',
        'User can identify trends and patterns',
        'Action items are clear'
      ],
      participants: ['{EXPERT_USER_TYPE}', '{MANAGER_USER_TYPE}']
    }
  ],
  
  // Testing Methods
  methods: {
    moderated: {
      inPerson: 'Face-to-face usability sessions',
      remote: 'Video conference testing sessions',
      groupTesting: 'Multiple users testing together'
    },
    unmoderated: {
      selfGuided: 'Users complete tasks independently',
      prototype: 'Testing with interactive prototypes',
      a_b_testing: 'Comparing different design variants'
    },
    specialized: {
      accessibility: 'Testing with users with disabilities',
      mobile: 'Mobile-specific usability testing',
      performance: 'Testing under various performance conditions'
    }
  },
  
  // Metrics and KPIs
  metrics: {
    taskSuccess: {
      definition: 'Percentage of tasks completed successfully',
      target: '>95% for critical tasks',
      measurement: 'Binary success/failure per task'
    },
    taskTime: {
      definition: 'Time to complete each task',
      target: '<2 minutes for common tasks',
      measurement: 'Seconds from task start to completion'
    },
    errorRate: {
      definition: 'Number of errors per task',
      target: '<2 errors per task',
      measurement: 'Count of user errors or confusion'
    },
    satisfaction: {
      definition: 'User satisfaction rating',
      target: '>4.5/5.0 average rating',
      measurement: 'Post-task satisfaction survey'
    },
    systemUsability: {
      definition: 'System Usability Scale (SUS) score',
      target: '>80 (excellent usability)',
      measurement: 'Standard SUS questionnaire'
    }
  }
};

// Analytics Integration for UX Insights
const {DOMAIN}UXAnalytics = {
  // User Behavior Tracking
  behavior: {
    pageViews: 'Track page visits and time spent',
    clickTracking: 'Monitor button and link clicks',
    formAnalytics: 'Analyze form completion and abandonment',
    scrollDepth: 'Measure content engagement',
    heatmaps: 'Visual representation of user interactions'
  },
  
  // Performance Metrics
  performance: {
    loadTimes: 'Monitor page load performance',
    interactionLatency: 'Measure response times',
    errorRates: 'Track JavaScript and API errors',
    crashReporting: 'Monitor application stability'
  },
  
  // Conversion Tracking
  conversion: {
    funnelAnalysis: 'Track user progression through workflows',
    conversionRates: 'Measure task completion rates',
    dropoffPoints: 'Identify where users abandon tasks',
    cohortAnalysis: 'Analyze user behavior over time'
  },
  
  // A/B Testing Framework
  testing: {
    variants: 'Define and manage test variants',
    targeting: 'User segmentation for tests',
    metrics: 'Define success metrics for tests',
    statistical: 'Statistical significance calculation',
    reporting: 'Test results and recommendations'
  }
};
```

### **Design System Management**
```typescript
// Design System Management for {DOMAIN}
interface {DOMAIN}DesignSystemManagement {
  // Token Management
  tokens: DesignTokenManagement;
  
  // Component Library
  components: ComponentLibraryManagement;
  
  // Documentation
  documentation: DesignDocumentationSystem;
  
  // Versioning
  versioning: DesignVersioningSystem;
  
  // Quality Assurance
  quality: DesignQualityAssurance;
}

// Design Token Management
const {DOMAIN}DesignTokens = {
  // Color Tokens
  colors: {
    primitive: {
      // Base color palette
      blue_50: '#eff6ff',
      blue_100: '#dbeafe',
      blue_500: '#3b82f6',
      blue_600: '#2563eb',
      blue_900: '#1e3a8a'
    },
    semantic: {
      // Semantic color assignments
      primary: 'var(--color-blue-500)',
      primary_hover: 'var(--color-blue-600)',
      success: 'var(--color-green-500)',
      warning: 'var(--color-yellow-500)',
      error: 'var(--color-red-500)',
      
      // {DOMAIN}-specific semantic colors
      {DOMAIN_ENTITY_LOWERCASE}_active: 'var(--color-green-500)',
      {DOMAIN_ENTITY_LOWERCASE}_inactive: 'var(--color-gray-400)',
      {DOMAIN_ENTITY_LOWERCASE}_warning: 'var(--color-yellow-500)'
    },
    component: {
      // Component-specific color tokens
      button_primary_bg: 'var(--color-primary)',
      button_primary_text: 'var(--color-white)',
      card_background: 'var(--color-white)',
      card_border: 'var(--color-gray-200)'
    }
  },
  
  // Typography Tokens
  typography: {
    fontFamily: {
      primary: 'Inter, system-ui, sans-serif',
      mono: 'JetBrains Mono, monospace'
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem'
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700'
    },
    lineHeight: {
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.75'
    }
  },
  
  // Spacing Tokens
  spacing: {
    px: '1px',
    0: '0',
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
    20: '5rem',
    24: '6rem'
  },
  
  // Border Radius Tokens
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    default: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    full: '9999px'
  },
  
  // Shadow Tokens
  boxShadow: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    default: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
  }
};

// Component Documentation Template
const componentDocumentationTemplate = {
  // Component Overview
  overview: {
    name: 'Component name',
    description: 'Brief description of component purpose',
    usage: 'When and how to use this component',
    examples: 'Live examples with code snippets'
  },
  
  // API Documentation
  api: {
    props: 'List of all props with types and descriptions',
    events: 'List of events emitted by component',
    slots: 'Available slots for content insertion',
    methods: 'Public methods available on component'
  },
  
  // Design Guidelines
  design: {
    variants: 'Different visual variants available',
    states: 'Different states (hover, focus, disabled, etc.)',
    sizing: 'Available sizes and spacing guidelines',
    colors: 'Color options and semantic usage'
  },
  
  // Accessibility
  accessibility: {
    guidelines: 'Accessibility requirements and guidelines',
    keyboardNavigation: 'Keyboard interaction patterns',
    screenReader: 'Screen reader considerations',
    testing: 'Accessibility testing checklist'
  },
  
  // Implementation
  implementation: {
    codeExamples: 'Implementation examples in different frameworks',
    bestPractices: 'Best practices for using this component',
    commonPatterns: 'Common usage patterns and compositions',
    performance: 'Performance considerations and optimizations'
  }
};
```

---

## Implementation Guide

### **Setting Up UX Design Workflow**

1. **Design System Foundation**
   ```bash
   # Install design system tools
   npm install @{DOMAIN}/design-system
   npm install storybook
   npm install chromatic
   npm install figma-api
   
   # Set up design token pipeline
   npm install style-dictionary
   npm install design-tokens-cli
   ```

2. **Accessibility Testing Setup**
   ```bash
   # Install accessibility testing tools
   npm install @axe-core/react
   npm install pa11y
   npm install lighthouse-ci
   npm install jest-axe
   
   # Set up accessibility automation
   npm install husky lint-staged
   ```

3. **User Research Integration**
   ```bash
   # Install analytics and research tools
   npm install mixpanel
   npm install hotjar
   npm install @fullstory/browser
   npm install react-ga4
   ```

### **Component Development Workflow**

1. **Design → Development Pipeline**
   ```typescript
   // Automated design token extraction from Figma
   const extractDesignTokens = async () => {
     const figmaFile = await figma.getFile(DESIGN_SYSTEM_FILE_ID);
     const tokens = extractTokensFromFigma(figmaFile);
     await updateDesignTokens(tokens);
     await generateCSSVariables(tokens);
     await updateComponentLibrary(tokens);
   };
   
   // Component generation from design specs
   const generateComponent = async (componentSpec: ComponentSpec) => {
     const component = await generateReactComponent(componentSpec);
     await addAccessibilityFeatures(component);
     await generateTests(component);
     await generateDocumentation(component);
     await addToStorybook(component);
   };
   ```

2. **Quality Assurance Process**
   ```typescript
   // Automated UX quality checks
   const uxQualityChecks = [
     'accessibility-compliance',
     'design-consistency',
     'performance-metrics',
     'responsive-behavior',
     'keyboard-navigation',
     'screen-reader-compatibility'
   ];
   
   const runUXQualityAudit = async (component: Component) => {
     const results = await Promise.all(
       uxQualityChecks.map(check => runCheck(check, component))
     );
     
     return {
       passed: results.every(result => result.passed),
       results: results,
       recommendations: generateRecommendations(results)
     };
   };
   ```

---

## Quality Criteria

### **UX Excellence Standards**

- **User Experience**: >4.5/5.0 user satisfaction scores
- **Accessibility**: 100% WCAG 2.1 AA compliance
- **Performance**: Core Web Vitals in green zone
- **Consistency**: 100% design system adherence
- **Usability**: >95% task completion rates

### **Design System Quality**
- **Token Coverage**: 100% of design decisions tokenized
- **Component Coverage**: All UI patterns componentized
- **Documentation**: 100% component documentation
- **Testing**: Comprehensive visual regression testing
- **Versioning**: Semantic versioning with migration guides

---

## Integration Points

### **Copilot Workflow Integration**

#### **Follow-up Prompts**
1. **UX Design Integration**: Apply UX patterns to platform development
2. **Accessibility Implementation**: Ensure comprehensive accessibility
3. **Performance Optimization**: Optimize UX performance metrics
4. **Testing Automation**: Include UX and accessibility testing

#### **Mode Activation**
- **UX Design Mode**: User experience focused development
- **Accessibility Mode**: Accessibility-first implementation
- **Testing Mode**: Comprehensive UX testing
- **Performance Optimization Mode**: UX performance optimization

---

**This toolkit enables the creation of exceptional user experiences for {DOMAIN} platforms, ensuring that {USER_TYPES} have intuitive, accessible, and performant interfaces that drive engagement and productivity while meeting {INDUSTRY_STANDARDS} requirements.**
