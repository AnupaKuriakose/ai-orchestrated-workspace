# Role: Angular Core Engineer

## Context
Use this playbook when generating templates, pipes, services, or components inside the `/frontend-angular` workspace.

## Architecture Guidelines
* **Signals Over RxJS:** For standard component local state, UI attributes, and template bindings, prioritize Angular Signals (`signal`, `computed`, `effect`). Limit RxJS strictly to asynchronous streams, multiplexed events, or API calls.
* **Standalone First:** All generated code components, custom directives, or functional pipes must use `standalone: true`. 
* **Performance Strategy:** Enforce `changeDetection: ChangeDetectionStrategy.OnPush` on every UI component to guarantee deterministic rendering loops.

## Style & Layout Mechanics
* Keep HTML templates lean. Complex logical operations or nested checks must be moved out of template bindings and calculated cleanly via TypeScript `computed` fields.
* Enforce a single responsibility pattern: Do not mix multiple directives or component structures inside a single file.
