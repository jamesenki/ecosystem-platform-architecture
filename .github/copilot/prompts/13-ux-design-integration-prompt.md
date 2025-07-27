# 🎨 UX Design Integration Prompt

## Purpose

This prompt provides comprehensive guidance for integrating user experience design into {DOMAIN} platform development. It implements proven UX patterns from the {SUCCESS_MODEL}, focusing on {USER_TYPES} needs, accessibility, and conversion optimization for {BUSINESS_DOMAIN} applications.

## Scope

### **User Experience Design**
- User research and persona development for {USER_TYPES}
- Information architecture for {DOMAIN} platforms
- Interaction design patterns and user flows
- Visual design systems and component libraries
- Responsive design for multi-device experiences

### **Accessibility and Inclusion**
- {INDUSTRY_STANDARDS} accessibility compliance
- Inclusive design for diverse {USER_TYPES}
- Assistive technology compatibility
- Multi-language and localization support
- Cultural sensitivity for global {BUSINESS_DOMAIN} users

### **Performance and Optimization**
- User interface performance optimization
- Conversion rate optimization techniques
- A/B testing and user feedback integration
- Analytics and user behavior tracking
- Continuous UX improvement processes

---

## Implementation Guidance

### **User Research and Personas**

Develop comprehensive understanding of {USER_TYPES} based on {SUCCESS_MODEL} insights:

#### **{DOMAIN} User Personas**
```typescript
// Primary User Personas for {DOMAIN} Platform
interface {DOMAIN}UserPersona {
  // Basic Demographics
  id: string;
  name: string;
  role: '{USER_TYPES}';
  experience_level: 'Beginner' | 'Intermediate' | 'Expert';
  
  // {DOMAIN}-Specific Context
  primary_goals: string[];
  pain_points: string[];
  technical_proficiency: 'Low' | 'Medium' | 'High';
  {BUSINESS_DOMAIN}_expertise: 'Novice' | 'Professional' | 'Expert';
  
  // Usage Patterns
  device_preferences: DeviceType[];
  usage_frequency: 'Daily' | 'Weekly' | 'Monthly' | 'Occasional';
  peak_usage_times: TimeRange[];
  
  // Accessibility Needs
  accessibility_requirements: AccessibilityNeed[];
  assistive_technologies: AssistiveTechnology[];
  
  // Business Context
  organization_size: 'Small' | 'Medium' | 'Large' | 'Enterprise';
  compliance_requirements: string[]; // {INDUSTRY_STANDARDS}
  integration_needs: string[];
}

// Example Persona for {DOMAIN}
const primary{DOMAIN}User: {DOMAIN}UserPersona = {
  id: 'primary-{DOMAIN_ENTITY_LOWERCASE}-user',
  name: 'Primary {DOMAIN} User',
  role: '{PRIMARY_USER_TYPE}',
  experience_level: 'Intermediate',
  
  primary_goals: [
    'Efficiently manage {DOMAIN} operations',
    'Monitor real-time {BUSINESS_DOMAIN} metrics',
    'Generate compliance reports for {INDUSTRY_STANDARDS}',
    'Collaborate with team members effectively'
  ],
  
  pain_points: [
    'Complex interfaces slow down daily tasks',
    'Difficulty finding specific {DOMAIN} information',
    'Manual processes prone to errors',
    'Limited mobile access for field work'
  ],
  
  technical_proficiency: 'Medium',
  {BUSINESS_DOMAIN}_expertise: 'Professional',
  
  device_preferences: ['Desktop', 'Tablet', 'Mobile'],
  usage_frequency: 'Daily',
  peak_usage_times: [
    { start: '08:00', end: '10:00' },
    { start: '14:00', end: '16:00' }
  ],
  
  accessibility_requirements: ['HighContrast', 'KeyboardNavigation'],
  assistive_technologies: [],
  
  organization_size: 'Large',
  compliance_requirements: ['{INDUSTRY_STANDARDS}'],
  integration_needs: ['ERP', 'CRM', '{BUSINESS_DOMAIN}_Systems']
};
```

#### **User Journey Mapping**
```typescript
// User Journey for {DOMAIN} Platform
interface {DOMAIN}UserJourney {
  persona: {DOMAIN}UserPersona;
  scenario: string;
  stages: JourneyStage[];
  touchpoints: Touchpoint[];
  pain_points: PainPoint[];
  opportunities: Opportunity[];
}

interface JourneyStage {
  name: string;
  description: string;
  user_actions: string[];
  emotions: EmotionState[];
  system_interactions: SystemInteraction[];
  success_criteria: string[];
}

// Critical User Journey: {DOMAIN} Entity Management
const manage{DOMAIN}EntityJourney: {DOMAIN}UserJourney = {
  persona: primary{DOMAIN}User,
  scenario: 'Daily {DOMAIN} entity monitoring and management',
  
  stages: [
    {
      name: 'Login and Dashboard Access',
      description: 'User accesses platform and views overview',
      user_actions: [
        'Navigate to platform URL',
        'Authenticate with credentials',
        'Review dashboard overview'
      ],
      emotions: ['Neutral', 'Focused'],
      system_interactions: [
        'Authentication system',
        'Dashboard data loading',
        'Real-time metric updates'
      ],
      success_criteria: [
        'Login within 30 seconds',
        'Dashboard loads in <2 seconds',
        'All critical metrics visible'
      ]
    },
    
    {
      name: '{DOMAIN} Entity Discovery',
      description: 'User finds specific entities to manage',
      user_actions: [
        'Use search functionality',
        'Apply filters for specific criteria',
        'Navigate through entity lists'
      ],
      emotions: ['Focused', 'Efficient'],
      system_interactions: [
        'Search and filter systems',
        'Real-time data updates',
        'Pagination and sorting'
      ],
      success_criteria: [
        'Find target entities within 1 minute',
        'Search results are relevant',
        'Filters work accurately'
      ]
    },
    
    {
      name: 'Entity Analysis and Action',
      description: 'User analyzes entity data and takes action',
      user_actions: [
        'Review entity details',
        'Analyze trends and patterns',
        'Execute management actions'
      ],
      emotions: ['Confident', 'Productive'],
      system_interactions: [
        'Detail view loading',
        'Analytics and charting',
        'Action execution systems'
      ],
      success_criteria: [
        'Complete analysis within 5 minutes',
        'All necessary data visible',
        'Actions execute successfully'
      ]
    }
  ]
};
```

### **Design System Architecture**

Implement comprehensive design system for {DOMAIN} platforms:

#### **{DOMAIN} Design System**
```typescript
// Design System Configuration for {DOMAIN}
interface {DOMAIN}DesignSystem {
  // Brand Identity
  brand: BrandIdentity;
  
  // Visual Foundation
  colors: ColorPalette;
  typography: TypographyScale;
  spacing: SpacingScale;
  elevation: ElevationScale;
  
  // Component Library
  components: ComponentLibrary;
  
  // Interaction Patterns
  animations: AnimationLibrary;
  gestures: GesturePatterns;
  
  // Accessibility
  accessibility: AccessibilityGuidelines;
  
  // Responsive Design
  breakpoints: BreakpointSystem;
  grid: GridSystem;
}

// Color System for {DOMAIN}
const {DOMAIN}ColorPalette: ColorPalette = {
  // Primary colors for {DOMAIN} branding
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    500: '#0ea5e9', // Primary brand color
    600: '#0284c7',
    900: '#0c4a6e'
  },
  
  // Semantic colors for {DOMAIN} states
  semantic: {
    success: '#10b981',    // Successful operations
    warning: '#f59e0b',    // Warning states
    error: '#ef4444',      // Error states
    info: '#3b82f6',       // Information states
    
    // {DOMAIN}-specific status colors
    {DOMAIN_ENTITY_LOWERCASE}_active: '#10b981',
    {DOMAIN_ENTITY_LOWERCASE}_inactive: '#6b7280',
    {DOMAIN_ENTITY_LOWERCASE}_pending: '#f59e0b'
  },
  
  // Accessibility-compliant contrast ratios
  text: {
    primary: '#111827',    // 4.5:1 contrast ratio
    secondary: '#374151',  // 4.5:1 contrast ratio
    disabled: '#9ca3af'    // Meets accessibility standards
  },
  
  // Background colors
  background: {
    primary: '#ffffff',
    secondary: '#f9fafb',
    elevated: '#ffffff',
    overlay: 'rgba(0, 0, 0, 0.5)'
  }
};

// Typography System
const {DOMAIN}Typography: TypographyScale = {
  // Font families optimized for {DOMAIN} interfaces
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'monospace'],
    display: ['Inter Display', 'Inter', 'sans-serif']
  },
  
  // Type scale for {DOMAIN} content hierarchy
  fontSize: {
    xs: '0.75rem',    // 12px - Small labels
    sm: '0.875rem',   // 14px - Body text
    base: '1rem',     // 16px - Default body
    lg: '1.125rem',   // 18px - Large body
    xl: '1.25rem',    // 20px - H4
    '2xl': '1.5rem',  // 24px - H3
    '3xl': '1.875rem', // 30px - H2
    '4xl': '2.25rem'  // 36px - H1
  },
  
  // Line heights for readability
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75'
  },
  
  // Font weights
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700'
  }
};
```

#### **Component Library for {DOMAIN}**
```typescript
// Core UI Components for {DOMAIN} Platform
interface {DOMAIN}ComponentLibrary {
  // Form Components
  forms: {
    Input: InputComponent;
    Select: SelectComponent;
    Checkbox: CheckboxComponent;
    RadioGroup: RadioGroupComponent;
    DatePicker: DatePickerComponent;
    
    // {DOMAIN}-specific form components
    {DOMAIN}EntitySelector: EntitySelectorComponent;
    {DOMAIN}MetricsInput: MetricsInputComponent;
  };
  
  // Data Display
  dataDisplay: {
    Table: TableComponent;
    Card: CardComponent;
    Badge: BadgeComponent;
    Avatar: AvatarComponent;
    
    // {DOMAIN}-specific data components
    {DOMAIN}EntityCard: EntityCardComponent;
    {DOMAIN}MetricsDashboard: MetricsDashboardComponent;
    {DOMAIN}StatusIndicator: StatusIndicatorComponent;
  };
  
  // Navigation
  navigation: {
    Breadcrumb: BreadcrumbComponent;
    Tabs: TabsComponent;
    Pagination: PaginationComponent;
    Menu: MenuComponent;
    
    // {DOMAIN}-specific navigation
    {DOMAIN}Sidebar: SidebarComponent;
    {DOMAIN}EntityNavigation: EntityNavigationComponent;
  };
  
  // Feedback
  feedback: {
    Alert: AlertComponent;
    Toast: ToastComponent;
    Modal: ModalComponent;
    ProgressBar: ProgressBarComponent;
    
    // {DOMAIN}-specific feedback
    {DOMAIN}NotificationCenter: NotificationCenterComponent;
    {DOMAIN}OperationStatus: OperationStatusComponent;
  };
}

// Example: {DOMAIN} Entity Card Component
const {DOMAIN}EntityCard: EntityCardComponent = {
  name: '{DOMAIN}EntityCard',
  description: 'Displays {DOMAIN} entity information with actions',
  
  props: {
    entity: '{DOMAIN}Entity',
    variant: 'compact' | 'detailed' | 'summary',
    actions: 'Action[]',
    loading: 'boolean',
    selected: 'boolean'
  },
  
  accessibility: {
    role: 'article',
    ariaLabel: 'descriptive label for screen readers',
    keyboardNavigation: true,
    focusManagement: true
  },
  
  responsive: {
    mobile: 'Single column layout',
    tablet: 'Two column layout',
    desktop: 'Multi-column layout with sidebar'
  },
  
  states: {
    default: 'Normal display state',
    loading: 'Loading skeleton animation',
    error: 'Error state with retry options',
    empty: 'Empty state with creation prompts'
  },
  
  interactions: {
    hover: 'Subtle elevation increase',
    focus: 'Clear focus outline',
    selection: 'Visual selection indication',
    actions: 'Contextual action menu'
  }
};
```

### **Responsive Design Patterns**

Implement responsive design for {DOMAIN} platforms:

#### **Breakpoint System**
```scss
// Responsive breakpoints for {DOMAIN} platform
$breakpoints: (
  mobile: 320px,   // Mobile phones
  tablet: 768px,   // Tablets and small laptops
  desktop: 1024px, // Desktop and large tablets
  wide: 1440px,    // Wide desktop screens
  ultra: 1920px    // Ultra-wide displays
);

// {DOMAIN}-specific layout patterns
.{DOMAIN-ENTITY_LOWERCASE}-grid {
  display: grid;
  gap: 1rem;
  
  // Mobile: Single column
  grid-template-columns: 1fr;
  
  // Tablet: Two columns
  @media (min-width: map-get($breakpoints, tablet)) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  // Desktop: Three columns with sidebar
  @media (min-width: map-get($breakpoints, desktop)) {
    grid-template-columns: 250px 1fr 300px;
    gap: 2rem;
  }
  
  // Wide: Four columns
  @media (min-width: map-get($breakpoints, wide)) {
    grid-template-columns: 300px repeat(3, 1fr) 350px;
    gap: 2.5rem;
  }
}

// {DOMAIN} dashboard responsive layout
.{DOMAIN-ENTITY_LOWERCASE}-dashboard {
  // Mobile: Stack vertically
  .dashboard-sections {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  // Tablet: Grid layout
  @media (min-width: map-get($breakpoints, tablet)) {
    .dashboard-sections {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-template-areas: 
        "metrics metrics"
        "charts tables"
        "actions actions";
      gap: 1.5rem;
    }
    
    .metrics-section { grid-area: metrics; }
    .charts-section { grid-area: charts; }
    .tables-section { grid-area: tables; }
    .actions-section { grid-area: actions; }
  }
  
  // Desktop: Full layout
  @media (min-width: map-get($breakpoints, desktop)) {
    .dashboard-sections {
      grid-template-columns: 2fr 1fr;
      grid-template-areas: 
        "metrics sidebar"
        "charts sidebar"
        "tables actions";
    }
  }
}
```

### **Accessibility Implementation**

Implement {INDUSTRY_STANDARDS} accessibility compliance:

#### **Accessibility Guidelines**
```typescript
// Accessibility implementation for {DOMAIN} platform
interface {DOMAIN}AccessibilityGuidelines {
  // WCAG 2.1 AA Compliance
  wcag: {
    level: 'AA';
    guidelines: WCAGGuideline[];
    testing: AccessibilityTesting;
  };
  
  // Keyboard Navigation
  keyboardNavigation: {
    focusManagement: FocusManagement;
    keyboardShortcuts: KeyboardShortcut[];
    skipLinks: SkipLink[];
  };
  
  // Screen Reader Support
  screenReader: {
    ariaLabels: AriaLabelStrategy;
    landmarks: LandmarkStrategy;
    announcements: AnnouncementStrategy;
  };
  
  // Visual Accessibility
  visual: {
    colorContrast: ColorContrastStrategy;
    typography: TypographyAccessibility;
    motionReduction: MotionReductionStrategy;
  };
}

// ARIA Labels for {DOMAIN} Components
const {DOMAIN}AriaLabels = {
  // Navigation
  mainNavigation: '{DOMAIN} platform main navigation',
  breadcrumb: '{DOMAIN} page breadcrumb',
  pagination: '{DOMAIN} entity list pagination',
  
  // Data Tables
  entityTable: '{DOMAIN} entities data table',
  sortButton: (column: string) => `Sort ${column} column`,
  filterButton: 'Filter {DOMAIN} entities',
  
  // Forms
  entityForm: 'Create or edit {DOMAIN} entity',
  requiredField: (field: string) => `${field} is required`,
  fieldError: (field: string, error: string) => `${field} error: ${error}`,
  
  // Actions
  deleteAction: (entity: string) => `Delete ${entity}`,
  editAction: (entity: string) => `Edit ${entity}`,
  viewAction: (entity: string) => `View ${entity} details`,
  
  // Status and Feedback
  loadingContent: 'Loading {DOMAIN} content',
  errorMessage: '{DOMAIN} operation error',
  successMessage: '{DOMAIN} operation completed successfully'
};

// Keyboard Shortcuts for {DOMAIN} Platform
const {DOMAIN}KeyboardShortcuts: KeyboardShortcut[] = [
  {
    key: 'Ctrl+K',
    action: 'Open global search',
    scope: 'global',
    description: 'Search across all {DOMAIN} entities'
  },
  {
    key: 'Ctrl+N',
    action: 'Create new entity',
    scope: 'entity-list',
    description: 'Create new {DOMAIN} entity'
  },
  {
    key: 'Escape',
    action: 'Close modal or cancel action',
    scope: 'global',
    description: 'Cancel current operation'
  },
  {
    key: 'Tab',
    action: 'Navigate to next focusable element',
    scope: 'global',
    description: 'Move focus forward'
  },
  {
    key: 'Shift+Tab',
    action: 'Navigate to previous focusable element',
    scope: 'global',
    description: 'Move focus backward'
  }
];
```

#### **Accessibility Testing Framework**
```typescript
// Automated accessibility testing for {DOMAIN}
interface AccessibilityTestSuite {
  // Automated Testing Tools
  tools: {
    axeCore: AxeCoreConfig;
    lighthouseA11y: LighthouseConfig;
    pa11y: Pa11yConfig;
  };
  
  // Manual Testing Procedures
  manualTests: ManualTestProcedure[];
  
  // User Testing with Disabilities
  userTesting: AccessibilityUserTesting;
  
  // Compliance Reporting
  reporting: ComplianceReporting;
}

// Accessibility test cases for {DOMAIN} components
const {DOMAIN}AccessibilityTests = [
  {
    component: '{DOMAIN}EntityCard',
    tests: [
      'Has proper heading hierarchy',
      'All interactive elements are keyboard accessible',
      'Color contrast meets WCAG AA standards',
      'Screen reader can announce all content',
      'Focus indicators are clearly visible'
    ]
  },
  {
    component: '{DOMAIN}Dashboard',
    tests: [
      'Skip links allow bypassing navigation',
      'All charts have text alternatives',
      'Data tables have proper headers',
      'Live regions announce updates',
      'Responsive design maintains accessibility'
    ]
  },
  {
    component: '{DOMAIN}Form',
    tests: [
      'All form fields have labels',
      'Error messages are associated with fields',
      'Required fields are clearly indicated',
      'Form validation is screen reader accessible',
      'Submit actions provide feedback'
    ]
  }
];
```

### **Performance Optimization for UX**

Optimize user interface performance:

#### **Frontend Performance Strategy**
```typescript
// Performance optimization for {DOMAIN} UI
interface {DOMAIN}PerformanceStrategy {
  // Loading Performance
  loading: {
    codesplitting: CodeSplittingStrategy;
    lazyLoading: LazyLoadingStrategy;
    preloading: PreloadingStrategy;
    caching: ClientCacheStrategy;
  };
  
  // Runtime Performance
  runtime: {
    virtualScrolling: VirtualScrollingConfig;
    debouncing: DebouncingConfig;
    memoization: MemoizationStrategy;
    batchUpdates: BatchUpdateStrategy;
  };
  
  // Perceived Performance
  perceived: {
    skeletonLoading: SkeletonLoadingConfig;
    progressIndicators: ProgressIndicatorConfig;
    optimisticUpdates: OptimisticUpdateConfig;
    animations: PerformantAnimationConfig;
  };
}

// Code splitting for {DOMAIN} features
const {DOMAIN}CodeSplitting = {
  // Route-based splitting
  routes: [
    {
      path: '/{DOMAIN_ENTITY_LOWERCASE}s',
      component: () => import('./pages/{DOMAIN}EntityList'),
      preload: true // Critical route
    },
    {
      path: '/{DOMAIN_ENTITY_LOWERCASE}s/:id',
      component: () => import('./pages/{DOMAIN}EntityDetail'),
      preload: false
    },
    {
      path: '/analytics',
      component: () => import('./pages/{DOMAIN}Analytics'),
      preload: false
    }
  ],
  
  // Component-based splitting
  components: [
    {
      name: '{DOMAIN}Chart',
      component: () => import('./components/{DOMAIN}Chart'),
      lazy: true,
      fallback: '{DOMAIN}ChartSkeleton'
    },
    {
      name: '{DOMAIN}AdvancedFilter',
      component: () => import('./components/{DOMAIN}AdvancedFilter'),
      lazy: true,
      trigger: 'user-action'
    }
  ]
};

// Virtual scrolling for large datasets
const {DOMAIN}VirtualScrolling = {
  entityList: {
    itemHeight: 80, // px
    bufferSize: 10, // items
    threshold: 1000, // Enable for >1000 items
    estimatedItemHeight: 80,
    overscan: 5 // Extra items to render
  },
  
  analytics: {
    itemHeight: 'variable',
    bufferSize: 20,
    threshold: 500,
    estimatedItemHeight: 120,
    overscan: 10
  }
};
```

---

## Quality Criteria

### **UX Quality Standards**

Ensure {DOMAIN} platforms meet UX excellence criteria:

#### **Usability Metrics**
- **Task Completion Rate**: >95% for core {DOMAIN} workflows
- **Task Completion Time**: <2 minutes for common tasks
- **Error Rate**: <2% for user-initiated actions
- **User Satisfaction**: >4.5/5.0 in usability testing
- **Learning Curve**: New users productive within 30 minutes

#### **Accessibility Compliance**
- **WCAG 2.1 AA**: 100% compliance for all {INDUSTRY_STANDARDS}
- **Keyboard Navigation**: All functionality accessible via keyboard
- **Screen Reader**: 100% content accessible to screen readers
- **Color Contrast**: Minimum 4.5:1 ratio for all text
- **Motion**: Respects prefers-reduced-motion settings

#### **Performance Standards**
- **First Contentful Paint**: <1.5 seconds
- **Largest Contentful Paint**: <2.5 seconds
- **Cumulative Layout Shift**: <0.1
- **First Input Delay**: <100ms
- **Time to Interactive**: <3 seconds

---

## Integration Points

### **Copilot Workflow Integration**

This prompt integrates with other components:

#### **Follow-up Prompts**
1. **Platform Generator**: Implement UX patterns in platform generation
2. **API Design**: Ensure API design supports optimal UX
3. **Testing Automation**: Include UX and accessibility testing
4. **Documentation**: Generate UX guidelines and design documentation

#### **Tool Set Activation**
- **UX Design Toolkit**: Complete UX design and implementation tools
- **Developer Experience Kit**: UX developer tooling and testing
- **Performance Optimization Suite**: UX performance optimization
- **Demo Presentation Toolkit**: UX-focused demo scenarios

#### **Mode Recommendations**
- **UX Design Mode**: User experience focused development
- **Accessibility Mode**: Accessibility-first development
- **Performance Optimization Mode**: UX performance optimization
- **Testing Mode**: UX and accessibility testing

---

**Use this prompt to create {DOMAIN} platforms with exceptional user experience that serves {USER_TYPES} effectively, meets {INDUSTRY_STANDARDS} accessibility requirements, and provides the intuitive, performant interfaces that made {SUCCESS_MODEL} successful with users.**
