# AI-Orchestrated Workspace (React + Angular + Node.js)

This repository serves as a live production environment demonstrating **AI Context & Workflow Engineering**. Instead of depending on single-prompt chat windows, this project implements a unified multi-engine routing layer to govern code generation across the industry's leading models.

## 🛠️ Multi-Engine Governance Layer
To ensure team-wide consistency regardless of a developer's chosen IDE setup, this project features cross-compatible entry paths targeting the market's primary foundational AI models:

* **`.clauderules`**: Core execution rules for Anthropic's **Claude Code** and CLI tools.
* **`.gptrules`**: Architecture guardrails for custom **GPT** integrations and OpenAI agents.
* **`.geminirules`**: Structural prompt context for Google's **Gemini** developer ecosystem and coding extensions.

## 🚀 The Architecture & Playbooks
All tool config entry points point directly to a central source of truth inside `.ai/workflows/` to keep code clean and eliminate "AI slop":

* **`react-ui-agent.md`**: Enforces strict state localization, accessible semantic HTML (a11y), and standalone custom hooks.
* **`angular-app-agent.md`**: Controls Angular structures, mandating Standalone Components and native Angular Signals over raw RxJS streams.
* **`node-api-agent.md`**: Dictates Express backend routing, requiring absolute type safety and runtime schema validations via Zod.

---

## 🧪 Dual-Framework Verification Suite

To prove the validity of this orchestrated workflow, the workspace features an ultra-lightweight, zero-dependency testing pipeline utilizing cutting-edge runtime execution layers:
* ** Native Node.js Test Runner (node:test): Fully eliminates heavy, high-overhead frameworks (like Jest or Vitest) to run tests instantly using built-in system libraries.
* ** Direct Runtime Execution (--experimental-strip-types): Bypasses slow build steps by natively stripping TypeScript typing structures at execution time, allowing for lightning-fast feedback loops.
* ** backend-node/controllers/__tests__/user.controller.test.mjs: Validates backend endpoints against defensive, adversarial inputs to ensure Zod validation schemas intercept structural failures early.
* ** frontend-react/components/__tests__/UserProfile.test.mjs: Audits frontend UI component structures to guarantee strict interface definitions and semantic HTML accessibility markers remain completely intact during AI code modifications.
----

### 🎙️ Reference / Cheat Sheet
**Why did I build this repository?**
Why did I build this repository?
To prove that production-grade code speed doesn't come from typing prompts into a browser—it comes from building cross-engine context guardrails. By engineering files like .clauderules, .gptrules, .geminirules, and .github/copilot-instructions.md to reference a single set of team guidelines, I've created an architecture-agnostic pipeline. Whether I use Claude, GPT, Gemini, or Copilot, the engine is structurally forced to write clean, type-safe code that matches our design standards, cutting debugging time significantly.
