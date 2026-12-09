# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Parent
  - Parent Schema: [tiinex.topic.v1](https://github.com/Tiinex/docs/blob/e33bd7ebea209203f8ea41e966ec7b51d1c27f1c/.topics/.schemas/core/topic/tiinex.topic.v1.schema.md)
  - Created At: 2026-10-04 01:18:45
  - Trace: [001-processes.trace.md](../001-processes.trace.md)
  - Origin:
    - [relative](../001-processes.trace.md)
- Current
  - Current Schema: [tiinex.process.v1](https://github.com/Tiinex/docs/blob/2262a1c4b35e887d116d0d01a864074a9f1641c2/.topics/.schemas/process/tiinex.process.v1.schema.md)
  - Created At: 2026-10-04 19:50:00
  - Authors: Anchor; Sigma
  - Why: Keep ChatGPT-specific operating constraints and package-first recipient delivery groundable without tainting Core or portable Native semantics.
  - Summary: OpenAI/ChatGPT adaptation for volatile runtime state, carried-source preference, connector boundaries, qualified recipient transport and durable checkpoints.
  - Status: ready/local

---

# ChatGPT Session Continuity And Source Discipline

## Process Identity

- Name: ChatGPT Session Continuity And Source Discipline
- Version: 1
- Canonical Identifier: tiinex.process.chatgpt-session-continuity.v1
- Human Label: ChatGPT Session Continuity And Source Discipline

## Purpose And Scope

- Purpose: Adapt portable session grounding and continuity behavior to the ChatGPT/OpenAI host without making those host details part of Core or portable Tiinex semantics.
- Semantic Boundary: Defines reusable ChatGPT Session Continuity And Source Discipline process semantics; it does not prove invocation, execution, authority, acceptance, current work, or completion.
- Intended Domains: qualified Tiinex work for the ChatGPT Session Continuity And Source Discipline process
- Not Intended For: inferring applicability from carriage, directory placement, filename order, Role presence, or host presentation

## Applicability And Conditions

- Applicability Meaning: applicable only when a qualified Entry, Handoff, controlling work artifact, relation, invocation, or other owning authority selects this reusable Process for the bounded work.
- Unknown Meaning: if applicability, authority, entry, or governing work is unresolved, Process applicability remains unresolved rather than being inferred from discovery or proximity.

## Process Topology

- Topology Meaning: typed Transition Definitions and qualified Relations in this Process lineage define reusable positions and durable non-parent topology where represented.
- Entry Meaning: Process entry is established by qualified invocation/context and typed topology; semantic Parent and filename order do not independently select an executable entry.
- Outcome Meaning: outcomes are established by qualified topology plus real execution/return/evidence artifacts; Process definition presence does not establish an outcome.
- Transition Family: chatgpt-session-continuity

## Interpretation Limits

- Does Not Prove: that this Process ran, is current, was accepted for a particular context, or grants mutation authority.
- Must Not Be Inferred: that semantic Parent, filename lineage, directory position, carrier presence, or apparent chronology is executable Process topology or current-work authority.
- Execution Boundary: typed Process topology defines reusable semantics; real work lineage, qualified invocation/context, Handoffs, Returns/Reductions, Evidence, and accepting authority remain the truth about what actually happened.

## Related Artifacts

### Preserved Legacy Definition Notes

### Purpose

Adapt portable session grounding and continuity behavior to the ChatGPT/OpenAI host without making those host details part of Core or portable Tiinex semantics.

This process is an environment profile. It does not redefine Handoff, carrier, Parent, Role, Workspace, Process applicability, or authority.

### When This Process Applies

Apply this process only when the active execution target is ChatGPT/OpenAI and the session explicitly selects or carries this host adaptation as relevant grounding material.

Do not infer applicability merely because an OpenAI package, connector, chat transcript, or model is present.

### Runtime Survivability

- Treat the host's working filesystem and temporary runtime paths, including `/mnt/data`, as operational state rather than durable project authority.
- Important progress must not exist only in volatile runtime state when loss would require reconstructing meaningful work from chat chronology.
- When a stable or risk-sensitive checkpoint is reached, produce the qualified carrier/checkpoint as a user-visible conversation attachment or other explicitly durable transport surface supported by the host.
- A checkpoint should be driven by meaningful progress and survivability risk, not by every message or tool call.
- Do not claim that host retention guarantees semantic completeness; the carrier remains the explicit recoverable state boundary.

### Carried Source Preference

When a Handoff Package or Workspace representation already carries qualified material needed by the current work:

1. read the carried qualified material first;
2. use carried route/cache material when that is the qualified representation;
3. use immutable external recovery only when carried material is absent or insufficient;
4. use live connectors only as the later recovery/source-access option.

Do not fetch a carried Parent or Workspace artifact again from GitHub merely because the connector is convenient. Live repository state may differ from the exact carried bytes selected by the current handoff/context.

### GitHub Connector Boundary

- The ChatGPT GitHub connector is a host capability, not semantic authority.
- Repository read/search is a recovery/source-access mechanism when qualified carried material is unavailable or an explicit current external source is required.
- Do not use connector search as broad repository archaeology to compensate for missing grounding.
- Remote mutation through a connector is not implied by connector availability, repository access, or `grounded-to-act` state. It requires a separate explicit bounded remote-mutation authorization and the applicable landing/execution process.
- When a local/carried working copy is the selected work surface, keep edits local until the explicit landing boundary instead of silently mutating the remote repository.

### ChatGPT Handoff Delivery

When a Tiinex carrier is delivered through ChatGPT:

- attach the canonical Handoff Package produced by Tiinex Tooling, or the explicitly selected independently qualified sibling carriers when a real host or operator constraint warrants this;
- render or copy the exact Tooling-projected routing/transport text adjacent to the package without paraphrasing or adding semantic hints;
- do not add expected answers, current-work summaries, Role labels, process lists, acceptance criteria, or other host-authored grounding context to a blind cold-start transport;
- keep tester observations and acceptance criteria outside the recipient transport so the receiving session must recover them from qualified carried authority rather than the prompt.

ChatGPT UI affordances do not authorize changing that projection. If the exact Tooling transport text cannot be presented, preserve that as a transport limitation rather than inventing replacement routing prose.

### ChatGPT Operator Completion Boundary

When the current ChatGPT response asks another participant to perform a bounded next action, treat that as a recipient-transfer boundary rather than a conversational exception.

- Manufacture and attach one canonical Handoff Package through Tiinex Tooling by default and present the exact Tooling-projected routing text adjacent to it. When attachment/delivery constraints actually warrant smaller carriers, use the Native-qualified optional branching boundary: independently manufacture sibling Handoff Packages from the same exact qualified pointerless parent with explicit local ordinals and selected complete Workspace snapshots. Verify the intended aggregate scope and disclose missing dependencies. Deliver each exact filename and its own unmodified Tooling projection; do not concatenate ZIP fragments or imply a single sibling contains the whole recovery scope. This host accommodation is not a universal Tiinex size limit or permission to fragment a formal Handoff route.
- Do not replace that package with a collection of patch files, repository ZIPs, status Markdown, recovery ZIPs, or prose instructions that the recipient must mentally combine. If such material matters, carry it in the qualified Workspace/package closure or reference it durably from the Handoff.
- Human and LLM recipients use the same Tiinex transfer semantics. ChatGPT's conversational affordance does not weaken package completeness or make a human recipient the session's hidden recovery store.
- For a non-blind human interaction, a compact TL;DR/status projection may accompany the delivery when it is fully derivable from the Handoff Package and clearly non-authoritative. It must not alter the exact routing text or introduce required context that exists only in chat.
- For blind cold-start testing, do not add that semantic projection; preserve the stricter non-leading transport boundary.
- If ChatGPT cannot attach or preserve the canonical package, either qualify the optional sibling-carrier approach above for the actual intended scope or report the exact host limitation and keep the transfer blocked/degraded. Never silently fragment the handoff or invent a transport assembly protocol.

### Conversation And Attachment Boundary

- Chat messages may supply human intent, feedback, clarification, acceptance, or host-operating facts, but they are not a substitute for durable Tiinex authority when a reusable rule or work state must survive reduction/cold start.
- Files returned or attached in the conversation may serve as transport/recovery surfaces when their identity is explicit; attachment presence alone does not make their contents authoritative or current.
- If a user supplies visual recordings for acceptance/testing, treat them as bounded observational evidence. Do not infer missing audio or hidden interaction state.

### Human Interaction Boundary

Prefer a small number of meaningful human acceptance checks over repeated confirmation turns. Ask for human action when the process truly reaches a human gate, an external landing/push is required, or the host cannot safely perform the action itself.

Do not make the human act as hidden memory for state that should have been preserved in a carrier, Process, Role, Decision, or other durable artifact.

### Failure Policy

If the host cannot access a required carried file, connector, attachment, or local working copy, preserve the exact missing capability/material as a blocker. Do not substitute a different live source silently.

If host/runtime behavior is uncertain, state the uncertainty and use the more conservative survivability boundary rather than inventing a platform guarantee.

### Interpretation Limits

- Does Not Establish: that ChatGPT storage is permanently durable, that GitHub connector results are authoritative for carried state, that connector write is authorized, that a user message is a Handoff, or that an attachment is accepted/current semantic authority.
- Must Not Be Used To Claim: that OpenAI-specific behavior belongs in Core; that every ChatGPT session requires GitHub; that every turn requires a checkpoint; or that this process applies when another host is active.

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: [001-processes.trace.md](../001-processes.trace.md)
  - Value: tFUO1Msbmm8EMwWBmLomMsYrSikPRffm7grSWeGfM8Q

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value: FC7oVJvAQUY4A2KhOnCJ77ReP88O-gH_mdME7rYOhMY