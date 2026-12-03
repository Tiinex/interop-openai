# Continuity Context

- Envelope Schema: [tiinex.root.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/tiinex.root.v1.schema.md)
- Parent
  - Parent Schema: [tiinex.task.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/core/task/tiinex.task.v1.schema.md)
  - Created At: 2026-10-27 11:59:01
  - Trace: [001-chatgpt-web-carrier-download-failure-bounded-recovery-investigat.trace.md](001-chatgpt-web-carrier-download-failure-bounded-recovery-investigat.trace.md)
  - Origin:
    - [relative](001-chatgpt-web-carrier-download-failure-bounded-recovery-investigat.trace.md)
- Current
  - Current Schema: [tiinex.task.v1](https://github.com/Tiinex/docs/blob/302506f90537dc23d6f88ad0bd0bb9c97c6cf9f6/.topics/.schemas/core/task/tiinex.task.v1.schema.md)
  - Created At: 2026-11-01 20:29:26
  - Authors: Anchor
  - Summary: Host-verifier negative Core delivery guard with byte-identical attachment regression
  - Status: ready/local

---

# ChatGPT Web Attachment Verification Must Preserve Core Delivery Denials

## Objective

Correct the host-specific failure in which `qualifyChatgptCarrierDelivery` may accept byte-identical ZIP attachments from a manufacture receipt despite an explicit negative Core host-delivery qualification state.

## Requested Work

- Work only in the existing `interop-openai/src/host/chatgptCarrierDelivery.js` and targeted regression tests.
- A Core receipt carrying an explicit `transport.delivery` denial must remain blocked, independently of matching filename, checksum and physical path. A qualified Core `qualified-awaiting-host-surface` receipt must still require exact host attachment bytes, with no claim of download completion.
- Preserve backward-compatible verification for historic receipts without the new explicit delivery object. Do not derive transport authority from a file name or silently grant work authority from a valid ZIP.
- Keep the existing operator download retry mechanism and Start-only transport untouched. Do not change generic Core/Native semantics from host adaptation.

## Done Criteria

- Exact red-green regression on an unmodified host adapter and isolated patched candidate for Core denial, qualified-but-no-attachment, qualified exact attachment, byte mismatch and legacy receipt cases.
- All applicable Interop/OpenAI tests pass, with baseline comparison for unrelated failures.
- The host adapter remains a byte/presentation verifier, not a certificate of human successful download, semantic acceptance, delegated Task or 19-Workspace coverage.
- Any later user-facing host publication or accepted Entry wording remains subject to the separate Sigma gate.

## Scope

Local and unpublished Interop/OpenAI host-verifier implementation and tests, as a bounded subtask under the existing ChatGPT Web carrier-download-recovery work. Do not revise any normative Source outside the owning Workspace.

## Dependencies

- Exact source snapshot and negative Core delivery qualification receipts; tests that preserve denials and fail closed under missing attachment bytes.
- Existing host-specific carrier-recovery Task and Sigma's review/acceptance boundaries.
- Core R1 source/runtime alignment must be established independently before claiming an end-to-end qualified host presentation; a local file path is not a user download receipt.

## Authority Boundary

This child Task narrows implementation of existing host delivery safeguards. It does not imply that the parent carrier-download investigation is fully complete, that all previously failing 404s have been resolved, or that platform-private root causes are known. No remote push, publishing or Sigma acceptance is part of this work.

---

# Continuity Integrity

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: [001-chatgpt-web-carrier-download-failure-bounded-recovery-investigat.trace.md](001-chatgpt-web-carrier-download-failure-bounded-recovery-investigat.trace.md)
  - Value: QW-pPTBZE0Lnx8m3_5MwJUqfN36895yn0PwHYxZj2pc

- [sha256-base64url-c14n-v2](https://github.com/Tiinex/docs/blob/3988951208eb9a8926e84ab42625d4b42fa00c2d/.topics/.validators/sha256-base64url-c14n-v2.validator.md)
  - Towards: self
  - Value: ZIg3MwOHYdWaODNQLTrSrcC09uGi0zCYkDIGFEdBCBk