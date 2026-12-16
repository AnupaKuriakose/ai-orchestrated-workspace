# AI-Orchestrated Workspace (React + Angular + Node.js)

[![CI](https://github.com/AnupaKuriakose/ai-orchestrated-workspace/actions/workflows/ci.yml/badge.svg)](https://github.com/AnupaKuriakose/ai-orchestrated-workspace/actions/workflows/ci.yml)

An example full-stack workspace that routes AI coding tools through shared playbooks for React, Angular, and Node.js, with backend and React tests run by GitHub Actions.

## 🛠️ Multi-Engine Governance Layer
To ensure team-wide consistency regardless of a developer's chosen IDE setup, this project features cross-compatible entry paths targeting the market's primary foundational AI models:

* **`.cluaderules`**: Core execution rules for Anthropic's **Claude Code** and CLI tools.
* **`.gptrules`**: Architecture guardrails for custom **GPT** integrations and OpenAI agents.
* **`.geminirules`**: Structural prompt context for Google's **Gemini** developer ecosystem and coding extensions.

## 🚀 The Architecture & Playbooks
All tool config entry points point directly to a central source of truth inside `.ai/workflows/` to keep code clean and eliminate "AI slop":

* **`react-ui-agent.md`**: Enforces strict state localization, accessible semantic HTML (a11y), and standalone custom hooks.
* **`angular-app-agent.md`**: Controls Angular structures, mandating Standalone Components and native Angular Signals over raw RxJS streams.
* **`node-api-agent.md`**: Dictates Express backend routing, requiring absolute type safety and runtime schema validations via Zod.

```text
AI coding tools
      │
      ▼
Tool-specific instruction files
      │ reference
      ▼
.ai/workflows/ playbooks
   ├── React ────> frontend-react/
   ├── Angular ──> frontend-angular/
   └── Node.js ──> backend-node/

CI (push/PR) runs backend-node + frontend-react tests
```

## What the Guardrails Change

For example, without the Angular playbook a generated counter might rely on mutable component state and omit explicit standalone and change-detection settings:

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `<button (click)="count++">{{ count }}</button>`,
})
export class CounterComponent {
  count = 0;
}
```

With the playbook, the same component uses a signal for local state and explicitly follows the standalone and `OnPush` requirements:

```ts
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<button type="button" (click)="increment()">Count: {{ count() }}</button>`,
})
export class CounterComponent {
  readonly count = signal(0);

  increment(): void {
    this.count.update(count => count + 1);
  }
}
```

---

## 🧪 Dual-Framework Verification Suite

To prove the validity of this orchestrated workflow, the workspace features an ultra-lightweight, zero-dependency testing pipeline utilizing cutting-edge runtime execution layers:
* **Native Node.js Test Runner (node:test): Fully eliminates heavy, high-overhead frameworks (like Jest or Vitest) to run tests instantly using built-in system libraries.
* **Direct Runtime Execution (--experimental-strip-types): Bypasses slow build steps by natively stripping TypeScript typing structures at execution time, allowing for lightning-fast feedback loops.
* **`backend-node/controllers/_tests_/user.controller.test.mjs`**: Validates backend endpoints against defensive, adversarial inputs to ensure Zod validation schemas intercept structural failures early.
* **`frontend-react/components/_tests_/UserProfile.test.tsx`**: Audits frontend UI component structures to guarantee strict interface definitions and semantic HTML accessibility markers remain completely intact during AI code modifications.

The GitHub Actions CI workflow runs the backend and React package test suites on every push and pull request. Angular is not included because it does not yet have a configured test suite.

**Measured QA signal:** The backend suite verifies that Zod rejects 3 invalid payloads: an invalid email, a too-short username, and a missing request body.
----

### 🎙️ Reference / Cheat Sheet
**Why did I build this repository?**

To prove that production-grade code speed doesn't come from typing prompts into a browser—it comes from building cross-engine context guardrails. By engineering files like .cluaderules, .gptrules, .geminirules, and .github/copilot-instructions.md to reference a single set of team guidelines, I've created an architecture-agnostic pipeline. Whether I use Claude, GPT, Gemini, or Copilot, the engine is structurally forced to write clean, type-safe code that matches our design standards, cutting debugging time significantly.
