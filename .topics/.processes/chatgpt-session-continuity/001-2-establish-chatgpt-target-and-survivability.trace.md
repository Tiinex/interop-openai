# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Parent
  - Parent Schema: [tiinex.process.v1](https://github.com/Tiinex/docs/blob/2262a1c4b35e887d116d0d01a864074a9f1641c2/.topics/.schemas/process/tiinex.process.v1.schema.md)
  - Created At: 2026-10-04 19:50:00
  - Trace: [001-chatgpt-session-continuity-and-source-discipline-process.trace.md](001-chatgpt-session-continuity-and-source-discipline-process.trace.md)
  - Origin:
    - [relative](001-chatgpt-session-continuity-and-source-discipline-process.trace.md)
- Current
  - Current Schema: [tiinex.transition.definition.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/transition/definition/tiinex.transition.definition.v1.schema.md)
  - Created At: 2026-10-05 20:29:06
  - Authors: Anchor (local review candidate)
  - Why: Clarify the actual local working location when bounded local work is qualified; preserve source and authority boundaries.
  - Summary: Establish ChatGPT Web as the qualified environment target and apply host survivability assumptions without redefining portable Tiinex semantics.
  - Status: draft/local

---

# Establish ChatGPT Target And Survivability

## Transition Identity

- Name: Establish ChatGPT Target And Survivability
- Version: 1
- Canonical Identifier: tiinex.interop.openai.process.chatgpt-continuity.establish-target-survivability.v1
- Transition Family: chatgpt-session-continuity
- Human Label: Establish ChatGPT Target And Survivability
- Related Definition: [Establish ChatGPT Target And Survivability](001-1-establish-chatgpt-target-and-survivability.trace.md)

## Purpose And Scope

- Purpose: Establish ChatGPT Web as the qualified environment target and apply host survivability assumptions without redefining portable Tiinex semantics.
- Semantic Boundary: ChatGPT host selection changes environment adaptation only; it does not create work transfer, Role authority, Process execution state, acceptance or remote-write authority.
- Intended Domains: bounded session grounding, recovery and continuity according to the owning Process
- Not Intended For: hidden execution state, authority inference from presence, or provider-specific semantics outside the semantically owning Process

## Input Roles

- portable grounding context
  - Meaning: the already grounded portable Entry/work context being adapted to ChatGPT Web
  - Minimum Count: 1
  - Maximum Count: 1
  - Acquisition Policy: invocation-provided
  - Target Kind: non-artifact

## Output Roles

- chatgpt survivability boundary
  - Meaning: the qualified target identity plus conservative host-storage/checkpoint assumptions for the bounded session
  - Minimum Count: 1
  - Maximum Count: 1
  - Target Kind: non-artifact

## Lifecycle And Continuity Effects

### Lifecycle Effects

- produce chatgpt survivability boundary
  - Target Binding: chatgpt survivability boundary
  - Effect: create-new
  - Logical Continuity: no-subject-effect

### Parent Effects

- none

## Relation Effects

- none

## Applicability And Conditions

- Applicability Meaning: applicable only when ChatGPT Web or an equivalent explicit OpenAI host target is selected as relevant environment material
- Unknown Meaning: if target identity or required host capability is uncertain, preserve the host limitation instead of applying ChatGPT-specific behavior by model/provider guess

## Authoring Bindings

- none

## Placement Intent

### Destination Bindings

- none

### Output Placements

- chatgpt survivability boundary
  - Output Binding: chatgpt survivability boundary
  - Placement Intent: no-materialization

## Examples

**Host working location.** When the qualified host can perform local file work, select a real writable directory for the requested result, separate from immutable received carriers and their verified source copies. If useful files already exist in a suitable local directory with no conflicting Workspace identity, use that same directory with the available qualified `init-workspace` operation; do not copy the work into a second documentation tree. When the selected Core runtime exposes `materialize-carried-member`, use an exact carried Workspace coordinate and an explicit new local file in a source area to obtain byte-identical input without JSON reconstruction. Use the actual host/runtime-projected invocation, confirm local availability, and retain the member and archive identity. The source copy is not authority and must not silently become a new canonical artifact or overwrite the original. Before exposing a reusable result, use the actual working files and applicable recovery qualification, not a parallel placeholder record. Host file storage, command discovery and attachment delivery remain distinct; no automatic host hooks or guaranteed retention are assumed.

## Interpretation Limits

- Does Not Prove: durable project authority, acceptance, Process applicability or guaranteed host retention
- Must Not Be Inferred: that model/provider identity alone proves ChatGPT Web is the active target
- Execution Boundary: the Transition Definition is reusable Process topology; concrete grounding truth remains in qualified Entry/Handoff/Role/Task/material and the actual host/runtime observations.

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: [001-chatgpt-session-continuity-and-source-discipline-process.trace.md](001-chatgpt-session-continuity-and-source-discipline-process.trace.md)
  - Value: FC7oVJvAQUY4A2KhOnCJ77ReP88O-gH_mdME7rYOhMY

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value: kaziFpBONhTLrEj6Xn-ZJrIBmerycc2g7e5cRFC3T78