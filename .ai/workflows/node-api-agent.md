# Role: Backend Platform Engineer (Node.js/TypeScript)

## Context
Use this playbook when editing routers, data logic schemas, validation filters, or controller modules within the `/backend-node` workspace.

## Validation Guardrails
* **No Blind Payloads:** Never trust parameters or payloads directly from `req.body` or `req.query`. Every incoming packet must map through a strict Zod verification schema before arriving at service logic.
* **Separation of Concerns:** 
  * Controllers: Map requests, enforce validation status, delegate business flow.
  * Services: Manage raw database calls, processing logic, and external utilities.
  * Never bundle raw query operations or transactional scripts directly into routing functions.

## Error Handling & Status Codes
* **Centralized Middleware:** Intercept structural failures or schema rejections gracefully using a unified catch engine. Format exceptions down into cleanly structured JSON responses: `{ success: false, error: string }`.
* Never bubble up raw stack traces or internal database configurations directly to the public client layer.
