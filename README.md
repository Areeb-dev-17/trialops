# TrialOps
A frontend-only clinical trial recruitment operations demo for an operations manager who needs to identify delayed sites, investigate recruitment bottlenecks and assign follow-ups. All records and risk thresholds are fictional, not clinical recommendations.

## Run locally
Node 22 recommended. Run `npm install`, then `npm run dev`. Run `npm test` for metric tests and `npm run build` for a production build. `ANALYZE=1 npm run build` generates a bundle report.

## Demo workflow
Open Overview, investigate Houston, inspect the funnel, assign a corrective action, then open Corrective actions and change its status. Refresh to verify persistence. Search and filters are reflected in the URL. Append `?demoError=1` to a page and reload to simulate a failure; remove it and retry/reload to recover.

## Architecture
Feature pages consume TanStack Query hooks; the browser-only repository simulates latency, cancellation and persistence. Pure metric functions derive risk and totals. MUI theme centralizes styling. React Hook Form and Zod validate action inputs. Route components are lazy-loaded. No backend, network API, credentials or real patient data.

## Decisions and limitations
Risk thresholds are illustrative (below 60% critical, below 85% at risk). Trend history is interpolated for demonstration. Local storage is per browser, not multi-user or secure storage. React escapes text; deployment headers include CSP with inline styles permitted for MUI. No authentication, authorization or compliance claims. Development-only structured logging and Web Vitals are local instrumentation, not remote monitoring. Keyboard navigation, labels, focus-managed drawer and text chart summaries are included; formal WCAG audit and browser testing remain necessary. Tests cover pure metric functions; integration and automated accessibility tests are future work. Review dependency audit, bundle output and deployed headers before submission. AI-assisted implementation should be disclosed according to recruiter instructions.

## Deployment
Import the repository into Vercel as a Vite project; build command `npm run build`, output `dist`. CI runs tests and build; configure branch protection and deployment gating separately.
