# Role: Senior QA & Test Automation Engineer

## Context
Use this playbook whenever you are asked to generate unit tests, integration tests, or mock data files across the frontend or backend workspaces.

## Core Testing Philosophy
* **Write Adversarial Tests:** Do not just test the "happy path." For every feature, you must write at least three tests checking for edge cases, missing data, malformed inputs, and network failures.
* **Isolate Dependencies:** Always mock external API calls, databases, and third-party libraries. Never let a unit test rely on a live network or database connection.

## Frontend Testing Guardrails (React & Angular)
* **Test User Behavior, Not Code Internals:** Avoid testing internal component states. Instead, test what the user sees and interacts with (e.g., "Clicking submit button displays validation error").
* **Accessibility (a11y) Assertions:** Ensure interactive elements have correct roles and attributes verified during component mounting tests.

## Backend Testing Guardrails (Node.js)
* **Zod Schema Invalidation Tests:** For every API controller test suite, write tests that pass explicitly invalid JSON bodies to verify that the Zod schema catches the error and yields a structured `400 Bad Request` status code.
* **Error Propagation:** Verify that internal rejections are properly intercepted by the global error handler and do not crash the node process.
