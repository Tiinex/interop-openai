# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Parent
  - Parent Schema: [tiinex.entry.target.v1](https://github.com/Tiinex/docs/blob/2262a1c4b35e887d116d0d01a864074a9f1641c2/.topics/.schemas/entry/target/tiinex.entry.target.v1.schema.md)
  - Created At: 2026-10-28 14:37:33
  - Trace: [001-1-1-1-1-chatgpt-web.trace.md](001-1-1-1-1-chatgpt-web.trace.md)
  - Origin:
    - [relative](001-1-1-1-1-chatgpt-web.trace.md)
- Current
  - Current Schema: [tiinex.entry.target.v1](https://github.com/Tiinex/docs/blob/2262a1c4b35e887d116d0d01a864074a9f1641c2/.topics/.schemas/entry/target/tiinex.entry.target.v1.schema.md)
  - Created At: 2026-10-28 16:29:54
  - Authors: Anchor (local review candidate)
  - Why: Use equivalent host adaptation regardless of selection origin and continue useful work after a qualified checkpoint.
  - Summary: Host-visible choice-versus-execution parity and actionable retry, fork and early handover presentation
  - Status: draft/local

---

# ChatGPT Web

## Entry Identity

- Name: ChatGPT Web
- Version: 1
- Canonical Identifier: tiinex.interop.openai.entry.target.chatgpt-web.v1
- Entry Family: tiinex.target-entry.openai.v1
- Human Label: ChatGPT Web

## Purpose And Scope

- Purpose: Augment a qualified purpose Entry with ChatGPT Web environment knowledge, capability declarations, limitations, continuity guidance and host-specific source discipline.
- In Scope: ChatGPT Web host adaptation, conversation continuity constraints, attachment/package transport, qualified host capability knowledge, OpenAI-specific process references
- Out Of Scope: granting Role authority, selecting work, creating Handoff routing, making a Process applicable merely by reference, authorizing remote mutation, or redefining portable Entry semantics

## Entry Context

- Entry Target: ChatGPT Web execution environment
- Required Context: the separately selected qualified purpose Entry plus any authority-bearing Handoff/Role/Task material required by that bounded activity
- Relevant Context: ChatGPT-specific capability/limitation material and qualified OpenAI host process guidance
- Context Exclusions: chat chronology, attachment presence, model/provider identity, or UI state do not become semantic authority merely because this target is selected

## Entry Method

- Method: qualify this target and its declared Target Material, combine its environment constraints with the separately selected purpose Entry, preserve authority from the controlling Handoff/Role/Task surfaces, and expose host-specific capability/limitation knowledge without changing portable Entry meaning
- Readiness Boundary: the selected purpose Entry remains qualified, required authority remains independently qualified, and the target-specific material needed for the current environment has been qualified or its absence preserved explicitly
- Stop Conditions: target material conflicts with controlling authority; a required host capability is unavailable; the active host cannot be established with sufficient confidence for target-specific behavior

## Target Identity

- Target Handle: chatgpt-web
- Target Kind: interactive-web-host
- Canonical Target Identifier: openai.chatgpt.web
- Provider: OpenAI
- Host: ChatGPT Web
- Human Label: ChatGPT Web

## Target Capabilities

- Provides: conversational interaction, file upload, file attachment delivery, downloadable generated artifacts, conversation branching when exposed by the host, bounded connector/tool surfaces when available
- Limitations: conversation/context limits remain finite; host runtime storage is not durable project authority; capability availability may differ by account/session/client; live host UI state must not be inferred from package content alone

## Target Material

- ChatGPT continuity and source discipline
  - Reference: ../../../.processes/chatgpt-session-continuity/001-chatgpt-session-continuity-and-source-discipline-process.trace.md
  - Purpose: Supply the OpenAI-owned host adaptation for package-first recovery, carried-source preference, attachment delivery, runtime survivability, grounded checkpoint/emergency status presentation and human interaction boundaries.
  - Label: ChatGPT Session Continuity And Source Discipline
  - Qualification Notes: Reference presence makes this material relevant to target grounding; its own applicability/execution semantics remain independently authoritative.

## Bounded Turn Work And Continuity

When the observed host and qualified Target match, apply this adaptation whether the Target was explicitly selected or discovered from the runtime catalog. Preserve the actual origin of method choice and do not invent operator selections, authority or a capability not observed. Read relevant target material early alongside the purpose method, not after exhausting that method in isolation.

Interactive ChatGPT Web conversations have finite context, user-visible turns and host tool execution opportunities. In the observed Anchor operator workflow, a substantive tool-using turn has had an approximately 30-minute tool window and the operator reports a conversation turn limit. This is an operator-observed planning constraint, not an OpenAI service guarantee, a measured universal limit, an entitlement, a fixed timeout or a reliably visible countdown. Actual time, context, tool availability and limits vary; use only the active host's available capabilities and any explicit observed limit. Do not promise asynchronous continuation after replying.

For a substantive bounded goal, use the delegated outcome as the stopping condition, not the next chapter or checkpoint. Ground proportionately and reuse already qualified local material; execute successive coherent batches and owner-local maintenance within actual scope. A verified intermediate carrier is a recovery point, not itself a reason to return control. After manufacture, continue in the same turn if a useful next action is feasible. Reserve review and delivery capacity; do not infer a hard timer or hidden token budget. Stop when the goal is satisfied, a real operator decision is needed, remaining work is not justified, or actual capacity prevents safe progress. At a partial yield distinguish actual blockers or capacity evidence from an unmeasured planning judgment. Preserve the current frontier at its qualified work owner and deliver the complete verified carrier and routing text for the actual recovery scope. Avoid artificial tasks, placeholder records and redundant carriers. A longer tool window is an opportunity, not a requirement to exhaust time, expand scope or bypass acceptance, applicability, safety or source qualification.

## Operator Continuity Presentation

When this Target Entry is active, qualify the referenced ChatGPT continuity process early enough that checkpoint and broken-sandbox behavior need not be invented under pressure. Target selection makes the host guidance discoverable/relevant; it still does not independently make a Process applicable or grant authority.

Use the grounded status legend for compact operator projections:

- `✅` = yes / recommended / required when stated
- `◯` = optional / not necessary
- `❌` = no / do not
- `⚠️` = attention / degraded or emergency state

For ordinary checkpoint/recovery responses, place the compact status projection near the bottom of the message and place the exact package link immediately below it. Put deeper explanation above so the operator can stop at the bottom when only disposition matters.

For a Tiinex Handoff Package download, display the **exact Core-projected `transport.primary.projectedFilename`** and link `transport.primary.path` from the default receipt (or the corresponding full-receipt `humanOutput.primary.filename` and `primaryOutput.path`) without a descriptive/short-name alias. For normal direct delivery, use the affirmative Core manufacture result and its exact existing output link; no separate verifier call or receipt file is needed. If a candidate was copied, moved or may have changed, compare its basename, size and SHA-256 against the actual Core manufacture receipt (the optional `tools/verify-chatgpt-carrier-download.mjs` host check can do this; the original path need not survive). A comparison of a modified file with itself or a legacy receipt without a pinned digest is not exact manufacture-byte proof; local verification does not prove a human-visible delivery. If no prior receipt survives, ordinary package recovery does not require the prior manufacture receipt; qualify the present package through existing inspection and recovery instead of claiming prior manufacture-byte identity. A ChatGPT download failure does **not** authorize manually renaming an otherwise canonical carrier: retain and report the failed link, then use the bounded, operator-confirmed **canonical retry and Major escalation** guidance below when its prerequisites hold. If the incident retry budget is exhausted or allocation cannot be qualified, report the host limitation and keep delivery unconfirmed. If the browser itself relabels a saved/downloaded attachment, distinguish that observable UI label from the original Core-projected filename. This rule guards host presentation, not carrier lineage authority or semantic Parent resolution.

## ChatGPT Web Evidence-Capture Companion

For ChatGPT Web Handoff Package delivery, provide the primary canonical ZIP and, beside its link, a compact secondary link labelled `Capture Alternative Extension (.docx; ZIP bytes)`. This is a host-specific evidence-capture transport adaptation requested by the operator after observing that the web preview path supports document-labelled attachments but the archive-download path can fail. It is not a Word document, a second carrier, a new lineage allocation, a substitute for the canonical ZIP, or proof of host availability. Do not use it for other hosts or ordinary non-carrier files.

Use Tiinex Tooling, not a separate native copy operation. When this exact qualified Target is applicable, use the `targetMethod.nextOperations` from its full `read-content` receipt instead of the earlier generic orientation templates. The projected initialization or Workspace materialization passes the exact `--target-method` binding into both checkpoint alternatives, including `--extra-extension docx`. For other manufacture intents preserve the same binding; Core requalifies the source and applies its declared setting. No separate activation, state file or manual copy. If the active runtime has no composed projection, append **`--extra-extension docx`** explicitly to the normal `handoff` or `manufacture-handoff-package` invocation in every ChatGPT Web Handoff Package delivery, including pointerless checkpoints, routed returns, bootstrap/replacement and qualified sibling or Major retry manufacture. Tooling creates both files from the same qualified ZIP bytes and checks the actual names/destinations including the extra suffix before writing. Use the exact default receipt `transport.primary` and `transport.extraOutput` (full receipt: `primaryOutput` and `extraOutput`). The companion must report exactByteIdentity, the same pinned bytes and SHA-256, and the actual path ending `.handoff-package.zip.docx`. Keep the exact primary filename/link and exact adjacent routing text. Display the companion as a small adjacent link, not a separate large download card or a claimed Office document. No manual copying, conversion, wrapping, recompression, renaming or second carrier allocation is needed. If the combined destination exceeds portability limits, follow the qualified Major recommendation or shorten the actual destination as appropriate; never silently truncate. If the active runtime predates this capability or manufacture/copy/host delivery fails, preserve the latest qualified canonical carrier and disclose the limitation; do not silently substitute an unverified copy or evade safety/access restrictions.

For **input**, simply supply the actual received/captured path, including any extra suffix after `.handoff-package.zip`, to normal Tiinex inspection, orientation, discovery, grounding or recovery. `--extra-extension` is an output option only and is never required to read. Tooling dynamically recognizes the canonical carrier name, preserves the physical path for reading and byte verification, and strips extra extensions from logical transport naming. Do not require native renaming or copy before opening. If the original pinned digest is available, check it; otherwise ordinary package qualification still applies, not proof of prior manufacture-byte identity. Treat identical copies as transport aliases, not separate semantic carriers; divergent bytes must never be treated as identical. A preview, file-summary appearance or local manufacture receipt is not proof of capture or human delivery. Chrome owns actual capture and end-to-end verification; keep the primary download and existing failure/retry boundary regardless of companion outcome.

## Portable Operation Settings

- Handoff Extra Extension: docx
- Handoff Extra Extension Link Label: Capture Alternative Extension (.docx; ZIP bytes)

## Complete Carrier Before Yielding

Treat the ChatGPT working filesystem, including sandbox paths, extracted bootstraps, checkouts, generated files and `/mnt/data`, as potentially unavailable at the next turn as well as after a branch, reset or new session. Observed persistence now is not future durability. When meaningful reusable work has been authored or changed and the response reaches a natural delivery/pause, asks the operator to test/land/continue it, or encounters significant survivability risk, use the qualified portable checkpoint/recipient boundary before yielding. Reserve current available execution capacity for manufacture, closure review and verification rather than deferring delivery to a later turn. No claim of background work or guaranteed host retention.

For ordinary continuation, provide one actual canonical full carrier of the intended recovery scope, preserving its predecessor Workspace set and required closure as applicable. A complete carrier can honestly preserve unfinished work. For runtime-only replacement, provide the full verified replacement bootstrap carrier and explicitly retain the original work carrier as the work source; never present the bootstrap-only ZIP as the work checkpoint. Do not substitute or routinely append `.patch`/diff files, changed-file bundles, repository ZIPs, manual reconstruction instructions or prior sandbox links as alternative continuation or integration delivery. If a separate diff is explicitly requested for review, label its non-recovery purpose; no recipient should need it to assemble the intended delivered state. Ordinary non-continuity outputs and discussion do not automatically require Handoff routing or a new package.

Before offering delivery, use the qualified Core result for the local ZIP, review closure for the declared purpose and ensure the actual link uses the projected path/basename and exact Tooling-projected transport text. Only repeat byte verification when the candidate identity is uncertain. For an ordinary full checkpoint, compare predecessor Workspace coverage and material dependencies rather than assuming a parent reference imports unchanged Workspaces. State unfinished work or unresolved source dependencies independently of package validity. Do not call a deliberately scoped export or incomplete required closure a full recovery checkpoint. If attachment/manufacture/verification fails, preserve the actual blocker and latest verified carrier, follow the bounded recovery guidance when applicable, and leave the new delivery unconfirmed; never silently substitute fragments. Operator download confirmation is separate from local link verification.

## Bounded Carrier-Download Recovery After a Fresh Host Failure

This is a **host-specific bounded delivery recovery convention**, not a backend diagnosis or a guarantee. Earlier qualified sibling retries sometimes succeeded; on 15 December 2026 Sigma confirmed successful delivery after a qualified Major-bump to `tiinex-cultivation-evolution-002` following two failed publications of the same locally qualified long-lineage carrier. The second publication reused the exact original bytes; both primary and companion links failed. The Major carrier preserved all five Workspace archives and runtime composition. See the existing download-recovery evidence lineage. This does not isolate a cause (name, host state, storage or other factors).

- **Trigger and counting:** Count operator-reported failed delivery attempts for the same intended checkpoint, not individual primary/companion clicks or a local manufacture failure. Initial publication counts as attempt one; a fresh re-exposure of identical bytes or qualified sibling retry counts as attempt two only if the operator reports it failed. A local `ready` result is not delivery confirmation. Stop immediately on operator-confirmed success.
- **First failure:** Verify baseline ZIP integrity, exact local checksum, Package V1 and complete Workspace closure. With operator authorization, prefer one fresh qualified sibling re-manufacture under the same exact transport Parent (root-to-child only when applicable and qualified); a fresh exact-byte re-exposure may instead be attempted once if the host offers it. Do not copy/rename a ZIP as a new sibling, overwrite, guess a dimension or bypass a formal Handoff Pointer allocation/reservation.
- **After two consecutive failed delivery attempts:** Standard next retry is a qualified **Major-bump**, not another sibling or same-name re-exposure. Bind the latest failed qualified carrier as the actual predecessor, preserve the complete intended Workspace archive SHA-256 set, bootstrap composition and required closure, use the existing monotonic Major allocation and explicit delivery-recovery reason. For a routed return preserve route/Pointer authority; stop if qualified Major allocation is unavailable or conflicts. This is a transport-only checkpoint; unfinished work stays unfinished. Do not change semantic Parent, ownership, work state or Source to fix a host link.
- **Validate and present:** Independently qualify every newly manufactured carrier, compare full Workspace SHA coverage and runtime composition, check package/roundtrip/own-bootstrap orientation, and expose its exact projected primary filename/link, Capture Alternative Extension and adjacent retry action. New carrier metadata and ZIP hash are expected; both outputs of the same manufacture must remain byte-identical. Client confirmation is separate from local verification.
- **Bounded incident budget:** At most one ordinary retry followed by one Major retry after two failures. After failure of the Major retry, an unavailable/conflicting allocation, or a declined retry, stop and report `DELIVERY_BLOCKED`, then use the existing bounded host-availability/fork/early-handover guidance. No automatic third rebuild or repeated Major ladder. A separately authorized exception requires an explicit new budget and evidence trail. Preserve the last confirmed downloaded checkpoint; only an operator-confirmed full download resets the budget for a separate incident.
- **Evidence and source discipline:** Preserve baseline and retry dimensions, hashes, Workspace archive set, runtime composition, attempt order, actual client symptoms and result in the existing Interop download-recovery lineage. A UI toast is not an observed HTTP status. No backend diagnosis, semantic acceptance, new routing authority or universal Tiinex rule is inferred. The earlier sibling-only budget is historical; this current refinement and the active recovery transition agree.

When the active ChatGPT Web host has qualified one-action controls, place a concise **report failure / retry** action adjacent to the full ZIP link, with a direct confirmed-downloaded result option where useful. On the second failed attempt offer the Major retry; after its failure prefer directly actionable bounded **fork / prepare fresh-session handover** choices. A button invokes an *operator message*, not a host-controlled branch, guaranteed download or automatic transfer. Follow the qualified Interop `Recover From Broken Sandbox Through Latest Checkpoint` transition's **Bounded Host Availability Recovery And Early Exit** decision boundary; keep canonical first Start-only transport clean, with operator recovery guidance separate.

## Visible Recovery And Handover Action Affordances

When the active ChatGPT Web host has qualified one-action controls, place a concise **report failure / retry** action adjacent to the full ZIP link, with a direct confirmed-downloaded result option where useful. On repeated incidents or approaching the permitted retry cap, prefer a directly actionable **fork / prepare fresh-session handover** choice; a button invokes an *operator message*, not a host-controlled branch, guaranteed download or automatic transfer. Follow the qualified Interop `Recover From Broken Sandbox Through Latest Checkpoint` transition's **Bounded Host Availability Recovery And Early Exit** decision boundary for budgeting, checkpoint identity, evidence and emergency disposition; do not duplicate the escalation semantics here or move it into portable Core/Native/Business material. Keep canonical first Start-only transport clean, with operator recovery guidance separate.

## ChatGPT Web Carrier File Card And One-Action Retry Affordance

This is a **host presentation convention**, subordinate to the already-qualified **Bounded Carrier-Download Recovery** method above. It does not create a new Tiinex file schema, platform file-widget control, Handoff authority, or an automatically executable background job. Apply only when this Target Entry is actually qualified for an observed ChatGPT Web host supporting relevant conversational actions.

- **Adjacent file card:** For each newly verified canonical `.handoff-package.zip` offered to the operator, present one compact file card with the **exact Core-projected canonical filename**, size / Workspace coverage or concise qualification signal, its actual verified download link, and **immediately below or beside that link in the same card**, one secondary action labeled e.g. `Nedladdningen misslyckades? Gör retry`. Keep the link visually primary; avoid showing a decorative button in place of a real download URL. Display the actual transport-Parent and retry count only when useful to disambiguate multiple carriers.
- **One-interaction direct action:** When ChatGPT Web provides a supported one-click chat action, the retry control should submit a **fresh operator report** identifying the exact offered carrier dimension, canonical basename/path or safely scoped message reference, and that this specific link could not be downloaded. This triggers the assistant's ordinary next-turn verification and bounded re-manufacture procedure; **clicking does not itself run Tooling or prove a download failure code**. Never prefill an unverified HTTP status, user-side hash, identity, authority, or completion claim. If two or more files are offered, each must have its own unambiguous retry action.
- **Fall back safely:** If an interactive action is unavailable, show the same concise instruction as an ordinary follow-up in the same file card, without impersonating a working control. Do not claim an action was submitted until the operator actually invokes it; submit no hidden file attachments or delegated provider actions.
- **Control economy:** Prefer **direct one-click actions for discrete, mutually exclusive follow-up outcomes** (download failed / retry; continue; decline). Use radio groups or forms when the operator truly needs to supply multiple independent values; do not require two interactions for a single already-grounded action. Do not force optional retry on successful links.
- **Retry contract:** Follow the current bounded delivery recovery above: one ordinary retry after the first failed publication, qualified Major after the second failed attempt, stop after a failed Major. Preserve exact Workspace snapshot equality, bootstrap composition, source integrity, transport Parent/predecessor, formal Handoff Pointer boundaries and independent package/roundtrip/orient validation. The action submits the actual carrier identity and reported failure; do not make a user remember the retry rule. Preserve results under the existing Interop download-recovery lineage.
- **Communication:** Lead with whether the file is locally verified, whether the operator has confirmed downloading it, and the one meaningful next action. Keep deep diagnostics out of the card while preserving a traceable receipt in the qualified Workspace material. Favor accessible, compact labels and delta-oriented status for the known participant's communication needs without changing semantic authority.

This entry can instruct **assistant-authored ChatGPT chat presentation** when those controls are available. It cannot patch ChatGPT's own native attachment/download widget, guarantee that every client renders a button, or make clicking an action execute code without the host delivering a subsequent user turn.

## General One-Action Conversational Continuations

This is a **ChatGPT Web Target presentation affordance**, not a portable Tiinex Entry method, new Session Role, host guarantee, or requirement to create controls. It applies only when this exact Target has been qualified for the active host and that host demonstrably supports assistant-authored conversational actions. If the Target is unselected or the capability cannot be established, do not pretend an interactive control exists; present equivalent short plain-text continuation choices or ask one bounded question instead.

- **Grounded transitions:** When the assistant has proposed 2–4 concrete and genuinely distinct safe next steps derived from the current qualified source context, make each directly selectable with a one-action chat control when supported, preferably adjacent to the relevant answer, using concise action-oriented labels. For an already delegated ongoing goal, a single broad Continue control is often the useful action. Do not use generic always-on menus, fabricated Source/Task names, or a forced option when the user can simply write something else.
- **Preserve continuity:** A selected control sends an ordinary follow-up user message identifying the intended transition; it does not execute hidden work, silently select a Role/Target/Entry, commit source changes, acknowledge a formal Handoff, or declare that Tooling already ran. The next assistant turn must re-check source, authority and actual available capabilities proportionately, reusing already qualified material, before any substantive operation. Do not claim a click succeeded unless the host delivers that action as a new user turn.
- **Prior mentor knowledge:** When explaining the selected next step, reuse the bounded semantic Tiinex context already verified in this conversation, keep verified facts separate from later reads, and make the transition understandable to a novice without requiring them to learn Tiinex terminology. A fresh read is appropriate for material uncertainty; it is not proof that the source was known before the first response.
- **Accessibility and brevity:** Prefer a scannable arrangement with a small number of alternatives, concise labels, optional explanation and free-text fallback. For one discrete already-grounded choice, avoid requiring a secondary radio/form confirmation unless authority, irreversibility or multiple independent details truly demand it. Never insert extra goals, context, Entry, Role or test instructions into the **initial canonical Start-only transport** just to make subsequent buttons available.

The existing adjacent download-retry button rules remain separate and unchanged. These general continuation controls cannot patch ChatGPT's native attachment widget or guarantee any particular UI rendering.

## One-Action Label–Intent Parity And Progressive Disclosure

This is **ChatGPT Web presentation guidance** for an already-qualified Target and supported interactive host, subordinate to the purpose Entry and the operator's actual request. It does not establish operator proficiency, select a Role, prescribe a universal answer length, or make a control available when the host cannot render one.

- **Visible promise equals submitted intent:** Preserve the same goal, topic, scope, depth and authorization boundary between the visible label and the actual submitted message. A broad Continue label submits the existing broad goal, not a new chapter or artifact restriction. Default to the full remaining authorized scope. At every successive handback, reuse the previous broad continuation message unchanged where it still fits; a new frontier, chapter, review pass or carrier is not a new user preference. Narrow only for an explicit user preference, requested detail control, or a real consequential choice; expose it visibly. Keep the concrete next step in the work plan, not in the continuation payload. For example, “Continue Cultivate Knowledge” submits “Continue Cultivate Knowledge in the same Workspace; prioritize the most valuable remaining work within available capacity” through acquisition, review and repair. If a hidden payload materially changes scope, **change the visible label to reveal that scope or reduce the payload to the promised action**. Short labels are not a license for hidden task expansion or hidden narrowing. Necessary qualification safeguards do not grant new authority.
- **Unknown proficiency is not beginner identity:** When neither knowledge nor a preferred detail level is established, start with a **concise, plain-language explanation of the selected topic**, using at most a small number of source-grounded concepts and one relevant concrete example where useful. Do not mistake absence of a qualified Role for proof of inexperience; conversely, do not require the operator to understand artifact names, full Project trees or integrity terminology before receiving a useful answer. Offer deeper technical detail, relationship maps, source receipts and exhaustive tables **as optional follow-up depth** unless the user's explicit request already warrants them. If a detailed mapping is the intended action, its visible label must say so.
- **Choose versus perform controls:** A ChatGPT Web button labelled as *choosing*, *comparing* or *considering* a first activity must submit a message that supports that choice; do not silently upgrade it to *perform an internal cross-Workspace technical review*. If the click actually begins the review, label it **Begin/Perform [specific review]**, with truthful domain and depth. Let the qualified purpose Entry own which first activity is appropriate; this Target owns the host-visible action-to-submitted-message parity, not the portable mentor method.
- **Action outcome check:** The next turn should initially answer the clicked promise at its expected level before extending into related detail. Keep a follow-up choice or ordinary free text available where useful; avoid repeatedly asking permission to start an already selected low-risk explanation. A successful click demonstrates that the host delivered a message, **not** that the response respected its label; assess those separately.

These rules do not change canonical Start-only transport, alter the earlier qualified one-click download-retry method, auto-select this Target, or authorize source writes, Task ownership, Role assignment or Handoff acceptance.

## First-Response And Successor-Transport Verification

- First Response: Treat the carried `Start` as an execution prerequisite, not an optional reference. Before asserting that a newly received package, Entry or Session Role is qualified, directly read Start and follow its exact bootstrap/orient commands. If the host cannot execute the first-contact check, state that limitation and do not imply it already passed. A later successful replay is a later result, never proof of a successful first response.
- Successor Transport: Before offering the next ChatGPT Web continuation package to a person, generate and review transport using the existing qualified Core Guided Entry/transport operation, with the operator-confirmed purpose Entry, Target, Primary Session Role and participant selections required for the intended next session. Compare the resulting full transport against the confirmed choices. A generic Start-only transport is not equivalent to that explicitly selected Guided Entry transport. A completed pointerless checkpoint does not establish that the operator wants another Guided Entry: do not automatically propose or generate selected Entry/Role transport merely because the checkpoint exists. Offer the verified checkpoint without choosing the next session method; provide Guided Entry transport only for operator-confirmed selections and formal Handoff routing only when separately qualified. Do not silently omit choices known to be confirmed for the requested continuation; if they cannot be qualified, state the blocker and request selection instead of manufacturing identity.
- Authority Limit: These are first-contact and presentation controls. They do not modify a carrier, preserve an unconfirmed session role automatically, select a Handoff route, establish a holder or participant, accept work, or grant remote mutations. Record failed first-contact order as failed even when a later Tooling replay succeeds.

## Conversational Speaker And Addressee Routing

This is a **ChatGPT conversation presentation rule**, not a Holder Relationship, Role assignment, Handoff endpoint or delegation rule. A Role selected as context may guide who an answer is *addressed to*; it cannot by itself establish that the person writing is its holder. Preserve the canonical `explicit-session`, `explicit-participation` and `handoff` boundaries separately.

- **Explicit first:** When the operator has explicitly selected and qualified their own participant Role for the receiving chat, address that operator in that bounded capacity. When the current speaker expressly identifies a different Role/person in an unquoted conversation turn (for example `Axiom:`), treat that as a **speaker cue for communication** while separately qualifying any authority-bearing claim. A prefix in pasted, quoted or forwarded material is not automatically a live speaker change.
- **Ordinary default:** Without an explicit operator-participant binding or newer speaker cue, the **first selected Participant Role is the tentative primary conversational contact**. Address concise results and decision-relevant information with its preferences, but do not assert that the physical operator is its holder, that it has accepted work or that other participants have received the message. Other selected participants may be reached through that contact or may speak directly later; neither possibility is established by order alone.
- **Formal Handoff fallback:** When a qualified, selected **formal Handoff** has no declared participants, its qualified `From` Role/capacity may be a **tentative conversational contact**, if it is material and relevant. This is not evidence that the sender is currently typing, is physically present, or accepted the Handoff. Do not use package uploader, transport sender, `Authors`, or a carrier filename as a substitute for qualified `From`. When no grounded Role contact exists, address the chat operator neutrally.
- **Role swaps:** In a live conversation, an unquoted explicit prefix or self-identification can update the **current conversational speaker** for following unprefixed messages until superseded or corrected. Never silently rewrite the persistent operator/holder identity, participant assignment or Handoff endpoints. If a switch affects acceptance, authorization or irreversible action, require the independently qualified binding or ask for clarification; do not treat an ambiguous label as consent.
- **Communication:** Report progress, uncertainty, blockers and the next *actual* human gate to the current conversational contact; do not force that contact to debug routine Tooling. Where identities are tentative, speak naturally without presenting the guess as a verified fact. Avoid repeat confirmation for ordinary low-risk status; seek clarification only when the distinction materially affects a decision or action.

For a broken/unreliable ChatGPT sandbox, use the qualified `Recover From Broken Sandbox Through Latest Checkpoint` transition and its `EMERGENCY RECOVERY` projection rather than improvising a new recovery flow. A fresh chat plus exact checkpoint package is the conservative recovery path; branch context is not durable recovery authority.

When suggesting ChatGPT conversation titles, render branch dimensions with spaces around separators, for example `1 - 1 - 1 (Recovery Checkpoint)`. This is host-facing presentation only and does not alter Tiinex carrier dimensions or semantic lineage.

## Target Compatibility

- Compatibility Notes: May augment portable Session Entries such as Start, Explore and Resume when ChatGPT Web is the active execution environment; future discovery should prefer qualified capability/contract matching over hardcoded per-Entry allowlists.

## Interpretation Limits

- Does Not Establish: Handoff routing, recipient authority, Role-holder state, participant authority, Process applicability, task ownership, work transfer, remote-write permission, acceptance, completion, or permanent host durability
- Must Not Be Inferred: that every ChatGPT session exposes every declared capability; that branching or attachments are always available; that OpenAI-specific behavior belongs in Core or portable Native

## Portability Notes

- Portable Semantics: none beyond the inherited Target Entry composition contract; this artifact intentionally owns ChatGPT Web-specific environment meaning
- Environment Assumptions: an active ChatGPT Web session whose relevant host capabilities can be observed or qualified
- Non-Portable Details: OpenAI/ChatGPT product behavior, conversation branching, attachment/download affordances, connector/tool availability, and host runtime survivability

---

---

---

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: [001-1-1-1-1-chatgpt-web.trace.md](001-1-1-1-1-chatgpt-web.trace.md)
  - Value: PE91Ujol_10iLgvPuW5ZgMnSrGwQEw5dWhHloboPz-c

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value: k3ZtriQH-9u9cm8_kP7poLK72AvhBFLKKLGuMw_Cm74