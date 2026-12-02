# Repository guidance

## Efficient execution

1. Reuse conclusive results. Do not repeat commands, equivalent searches, directory listings or reads of unchanged files without a concrete reason.
2. Before repeating an operation, identify what changed or what new evidence it should provide. Valid reasons include relevant edits, incomplete output, changed external state, a diagnosed fix, a bounded transient retry or an explicitly required fresh check.
3. Read selectively. Use targeted `rg` searches and relevant file ranges. Exclude dependencies, build outputs and generated files unless needed. Broaden searches only when necessary.
4. Batch independent reads and searches. Group related edits before expensive validation. Keep dependent operations sequential.
5. Keep output bounded and useful. Avoid dumping entire files or logs. Preserve enough error information to diagnose failures; never conceal failures.
6. Diagnose failures instead of looping. Allow at most one unchanged retry for a plausibly transient failure. Further attempts require new evidence or a changed approach. Follow required permission procedures and never bypass access restrictions.
7. Reuse healthy development servers and running processes. Do not start duplicate servers, reinstall dependencies or restart processes without a diagnosed need. Avoid rapid polling.
8. Validate proportionately. Run focused checks during development and required checks after final relevant edits. Repeat passing checks only when relevant inputs changed, results became stale or fresh verification is required. Do not run a full build after every styling edit.
9. For visual work, inspect representative screens and changed states. Do not repeatedly capture unchanged screenshots.
10. Maintain a lightweight working record in the current context of completed checks, failures and running processes. Do not create verbose command-log files unless requested.
11. Communicate concisely. Give meaningful milestone updates, avoid narrating every command, and do not repeatedly restate plans or completed work. Final responses should summarise changes, verification and unresolved limitations.
12. Preserve scope and unrelated work. Avoid speculative refactors, unnecessary dependencies and unsolicited features. Use additional agents only when explicitly authorised and useful without duplicating effort.
13. Stop when the requested outcome is implemented and required verification passes. Begin another review or polish cycle only for a concrete unresolved issue.

These efficiency rules do not override correctness, security, required verification, higher-priority instructions or explicit user requirements.
