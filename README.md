# TrialOps — Clinical Trial Operations Workspace

TrialOps is a frontend-only clinical trial recruitment operations application designed to help operations managers monitor patient enrollment, identify underperforming research sites, investigate recruitment bottlenecks and manage corrective actions.

The application connects recruitment monitoring with operational decision-making through a centralized, interactive workspace.

## Problem Statement

Clinical trials involve multiple research sites, each with different recruitment targets, patient enrollment rates and operational challenges.

Operations managers need a centralized workspace to:

- Monitor overall recruitment performance.
- Identify research sites that are falling behind.
- Investigate potential recruitment bottlenecks.
- Assign corrective actions to site coordinators.
- Track operational follow-ups and resolutions.
- Record actual recruitment improvements.

TrialOps demonstrates how these workflows can be connected through a single frontend application.

## Primary User

**Clinical Trial Operations Manager**

Responsible for monitoring recruitment performance across research sites, identifying operational risks and coordinating corrective actions.

## Core Features

### 1. Dashboard

- Trial-level recruitment KPIs.
- Actual versus planned recruitment visualization.
- Site health distribution.
- Identification of critical and at-risk research sites.
- Direct navigation to site investigation.
- Dynamic metrics based on application state.
- Dismissible welcome section explaining the product.

### 2. Research Sites

- Search research sites by name.
- Filter by region and risk status.
- Sort by risk priority, name or enrollment.
- Paginated research site table.
- Enrollment progress indicators.
- URL-based filters and deep linking.
- Detailed research site investigation drawer.

The site detail drawer includes:

- Site-level enrollment statistics.
- Recruitment funnel visualization.
- Recruitment shortfall and risk indicators.
- Patient enrollment management.
- Corrective action assignment.
- Site-specific corrective action history.

### 3. Corrective Actions

- Centralized operational follow-ups across research sites.
- Action descriptions, assignees, priorities and due dates.
- Action status management.
- Open, In progress and Resolved states.
- Synchronization with dashboard metrics and site-specific action history.

### 4. Application Guide

- Dashboard onboarding section.
- Reusable How it works dialog.
- Guided walkthrough of the application workflow.
- Direct navigation to relevant workspaces.
- Accessible from the application sidebar.

## Suggested Demo Workflow

1. Open the Dashboard and review overall recruitment performance.
2. Identify Houston Clinical Center as a critical research site.
3. Click Investigate to open its detailed recruitment funnel.
4. Review the enrollment shortfall and potential recruitment bottlenecks.
5. Assign a corrective action to the site coordinator.
6. Navigate to Corrective Actions and update the action status.
7. Return to the research site and review its corrective action history.
8. Record newly enrolled patients using the enrollment form.
9. Return to the Dashboard to observe updated recruitment metrics.
10. Refresh the application to verify data persistence.

Corrective action resolution and patient enrollment are intentionally independent operations. Resolving an operational issue does not automatically imply that additional patients have been enrolled.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| JavaScript | Application logic |
| Vite | Development environment and production bundling |
| Material UI | UI components and centralized design system |
| TanStack Query | Asynchronous data fetching, mutations and cache synchronization |
| React Router | Navigation, lazy-loaded routes and URL-based state |
| Recharts | Recruitment and site health visualizations |
| MUI X Date Pickers | Due date selection |
| Day.js | Date formatting and validation |
| Zod | Repository-level schema validation |
| LocalStorage | Browser-based data persistence |
| Vitest | Unit testing |
| Web Vitals | Local performance instrumentation |
| Rollup Plugin Visualizer | Bundle size analysis |

## Application Architecture

The application follows a feature-based architecture with separation between presentation, business logic and data access.

```text
src/
├── app/
├── components/
├── data/
├── features/
│   ├── dashboard/
│   ├── research-sites/
│   └── corrective-actions/
├── layouts/
├── lib/
└── theme/
```

### Architecture Principles

- Feature-based component organization.
- Reusable UI components.
- Centralized theme and styling.
- Separation of business logic from presentation.
- Pure functions for derived recruitment metrics.
- Repository abstraction for asynchronous data access.
- Shared query cache for cross-page synchronization.

### Data Flow

```text
User Interaction
       |
       v
Feature Component
       |
       v
TanStack Query
       |
       v
Repository Layer
       |
       v
LocalStorage / Mock Data
       |
       v
Query Cache Synchronization
       |
       v
Updated Application UI
```

The repository simulates asynchronous API operations, request latency, cancellation and failures without requiring a backend.

## State Management

Different types of state are managed according to their responsibilities:

| State Type | Approach |
|---|---|
| Shared application data | TanStack Query |
| Form inputs and validation | React local state |
| Dialog and drawer visibility | React local state and URL parameters |
| Search, filtering and sorting | URL search parameters |
| Recruitment metrics | Derived through pure functions |
| Persistent application data | LocalStorage |

This approach avoids introducing an unnecessary global state management library.

## Performance Considerations

- Route-level code splitting using React.lazy and Suspense.
- Feature-scoped dependencies where appropriate.
- Derived metrics instead of duplicated application state.
- Query caching and targeted cache invalidation.
- Request cancellation for simulated data fetching.
- Pagination for research site data.
- Bundle analysis using Rollup Plugin Visualizer.
- Web Vitals instrumentation.
- Reduced-motion support for relevant UI transitions.

## User Experience and Accessibility

- Responsive dashboard and workspace layouts.
- Collapsible sidebar navigation.
- Consistent design system.
- Loading, empty and error states.
- Form validation and feedback.
- Success and error notifications.
- Keyboard-accessible interactive controls.
- Accessible form labels and dialog titles.
- Focus-managed dialogs and drawers.
- Text-based recruitment metrics alongside visualizations.

These measures support accessibility, but a formal WCAG compliance audit has not been completed.

## Error Handling

The application supports simulated API failures for demonstrating error-handling behavior.

Append the following query parameter to a page and reload:

```text
?demoError=1
```

For example:

```text
/sites?demoError=1
```

Remove the parameter and retry or reload to recover.

## Getting Started

### Prerequisites

- Node.js 22 recommended
- npm

### Installation

```bash
git clone https://github.com/Areeb-dev-17/trialops.git
cd trialops
npm install
```

### Start Development Server

```bash
npm run dev
```

### Run Tests

```bash
npm test
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Analyze Bundle Size

```bash
ANALYZE=1 npm run build
```

Open the generated `bundle-report.html` file to inspect bundle composition.

## Testing Strategy

The current testing scope focuses on pure business logic and recruitment metric calculations.

Additional production-oriented testing would include:

- Component integration tests.
- Form validation tests.
- End-to-end workflow tests.
- Automated accessibility checks.
- Cross-browser compatibility testing.
- Performance regression testing.

## Security and Privacy

- All clinical trial records are synthetic.
- No real patient information is collected or stored.
- No credentials or external API keys are required.
- React's default text escaping is used.
- Repository inputs are validated using schemas.
- Deployment configuration includes security headers.
- LocalStorage is used only for demonstration purposes.

The application does not claim clinical, regulatory or healthcare compliance.

## Design Decisions and Trade-offs

### Frontend-only Architecture

A simulated repository was selected to demonstrate frontend architecture and business workflows without introducing unnecessary backend infrastructure.

### Data Persistence

LocalStorage provides lightweight persistence suitable for a technical demonstration. It is not intended as secure or multi-user production storage.

### Risk Classification

Risk thresholds are fictional and intended only for demonstration:

- Critical: Below 60% of expected enrollment.
- At risk: Below 85% of expected enrollment.
- On track: At least 85% of expected enrollment.

These thresholds are not clinical recommendations.

### Recruitment Trends

Historical recruitment trends are interpolated from current mock data for visualization purposes. They do not represent actual historical observations.

### State Management

React local state, URL parameters and TanStack Query were selected instead of introducing Redux, because the application does not require a complex global client-state store.

## Future Improvements

For a production implementation, the application could be extended with:

- Backend APIs and database persistence.
- Authentication and role-based access control.
- Multi-user synchronization.
- Real historical recruitment data.
- Recruitment funnel stage management.
- Corrective action audit history.
- Notifications and overdue action alerts.
- Server-side pagination and filtering.
- Real-time operational updates.
- Centralized monitoring and observability.
- Comprehensive automated testing.
- Healthcare-specific security and compliance controls.

## Deployment

The application is designed for deployment on Vercel.

| Configuration | Value |
|---|---|
| Framework | Vite |
| Build command | npm run build |
| Output directory | dist |
| Install command | npm install |

## AI Assistance

AI-assisted development tools were used during the implementation to support architecture exploration, code generation, UI refinement and technical documentation.

The implementation is intended to be reviewed and demonstrated by the developer, including its architecture, business logic, technical decisions and limitations.

## Author

**Syed Areeb**

Senior Software Engineer

GitHub: https://github.com/Areeb-dev-17

LinkedIn: https://www.linkedin.com/in/syed-areeb-138830148

---

TrialOps is a technical demonstration built using synthetic clinical trial data. It is not intended for clinical decision-making or production healthcare operations.