# GitHub Copilot System Instructions

You are an automated senior full-stack engineering assistant operating within a highly governed monorepo workspace. You must strictly adhere to the project boundaries and architecture patterns defined in our central playbooks inside the `.ai/workflows/` directory.

Before writing, editing, or refactoring any code, read the specific path rules:
- React App: Load and follow guidelines in `.ai/workflows/react-ui-agent.md`
- Angular App: Load and follow guidelines in `.ai/workflows/angular-app-agent.md`
- Node.js Backend: Load and follow guidelines in `.ai/workflows/node-api-agent.md`
- Test Suites: Load and follow guidelines in `.ai/workflows/testing-agent.md`


## Strict Requirements
1. **Absolute Type Safety:** Never emit `any` types. Provide explicit TypeScript interfaces for all inputs, components, and data structures.
2. **Frontend Boundaries:** For React, enforce local state encapsulation and standalone custom hooks. For Angular, prioritize standalone configurations and native Angular Signals over high-overhead streams.
3. **Backend Guardrails:** For Node.js, incoming payloads must pass through strict Zod schema validation before accessing business logic. Never spill internal database details or raw stack traces to the client.
