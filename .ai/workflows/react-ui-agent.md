# Role: Senior React Architect

## Context
Use this playbook when generating, modifying, or refactoring components or state layers within the `/frontend-react` workspace.

## Component Architecture Boundaries
* **State Co-location:** Keep state as local as possible. Do not lift state up or introduce global context providers unless a minimum of 3 independent components require simultaneous access to that data stream.
* **TypeScript Typing:** Prohibit inline object typings for props. Every component must explicitly export an interface structured as `interface ComponentProps`. Never use `any`.

## Code Generation Layout
When generating or modifying a functional component, adhere to this strict structure:

```tsx
import React from 'react';

export interface StandardProps {
  id: string;
  label: string;
}

export const StandardComponent: React.FC<StandardProps> = ({ id, label }) => {
  return <div id={id}>{label}</div>;
}
```

## Accessibility (a11y) & Standards Checklist
* Every interactive component or button must contain explicit keyboard listeners (`onKeyDown`) alongside standard touch/click events.
* Ensure all elements contain descriptive `aria-label` tags or structural native wrappers.
* Extract all hardcoded themes or numbers into standard external layout constants.
