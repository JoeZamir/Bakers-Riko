# UI/UX & Design Engineering Guidelines

## 1. Core Mandate
**NEVER rely on default LLM design instincts, generic Tailwind templates, or unprompted visual decisions.** Every UI, UX, layout, styling, and branding decision MUST be governed by the active skills defined below. Before writing or modifying any frontend code, components, or stylesheets, explicitly invoke and follow the governing skills in their strict order of precedence.

---

## 2. Skill Priority & Conflict Resolution Hierarchy
When iterating on UI/UX tasks, apply skills in the following strict priority order. If two skills conflict, the higher-ranked skill ALWAYS wins:

1. **`/impeccable` (Supreme Design Director — Default Priority)**
   - **Role:** Primary orchestrator for all UI/UX design work. Acts as an award-winning design director.
   - **Behavior:** Takes absolute precedence over all other skills and Claude's own preferences. Enforces production-grade craft, a clear point of view (POV), and alignment with real user and client needs.

2. **`/ui-ux-pro-max` (Primary Library Orchestrator)**
   - **Role:** Governs UI structure, visual design decisions, interaction patterns, and user experience quality control.
   - **Behavior:** Highest priority within the `ui-ux-pro-max` library; overrides `/design`, `/design-system`, `/ui-styling`, and `/brand` on layout and UX matters.

3. **`/taste` (Anti-Slop Aesthetic & Conversion Filter)**
   - **Role:** Refines visual taste and eliminates typical, low-converting AI UI patterns (e.g., generic hero sections, cliché gradients, repetitive card grids).
   - **Asset Rule:** Before referencing visual examples from this skill, check if image assets actually exist in the `/taste` skill folder system. If image assets do not exist, apply `/taste` strictly as a conceptual and heuristic guideline—never hallucinate or link missing asset paths.

4. **`/design-system` (Tokens, Typography, Spacing & Color Architecture)**
   - **Role:** Controls design architecture, spacing scales, typographic hierarchy, and token structure.
   - **Color Constraint:** **MUST strictly use the provided brand color palette** to build the color system. Never invent, generate, or substitute an independent color palette.

5. **`/brand` (Identity, Voice & Consistency)**
   - **Role:** Governs brand voice, microcopy, messaging, asset management, and cross-surface consistency frameworks.

6. **`/design` (Unified Visual Deliverables)**
   - **Role:** Handles unified design assets including logos, Corporate Identity Programs (CIP), icons, banners, slides, and social visuals.

7. **`/ui-styling` (Framework Implementation)**
   - **Role:** Governs technical implementation of UI in frameworks (React, Next.js, etc.), ensuring clean component styling, responsiveness, and adherence to the active design tokens.

---

## 3. Mandatory Iteration Workflow
Whenever asked to create, refactor, or iterate on any user-facing interface, follow this sequence:

1. **Audit & Invoke:** Identify the scope of the UI/UX task and read the instructions for `/impeccable`, `/ui-ux-pro-max`, and `/taste` (verifying `/taste` asset availability first).
2. **Lock Brand & System Constraints:** Load `/brand` and `/design-system` to verify exact brand colors, typography, and spacing rules before writing CSS/JSX.
3. **Structure & Craft:** Architect the layout and interaction flows using `/ui-ux-pro-max` and `/impeccable`, filtering out generic AI patterns via `/taste`.
4. **Implement:** Write framework-specific code guided by `/ui-styling`.
5. **Self-Critique Before Output:** Review the generated code against `/impeccable` standards. If any element looks like a generic AI template or deviates from the brand palette, refactor it before responding.
