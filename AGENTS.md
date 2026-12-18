# Agent guide for Studio Model Review

Read README.md and HANDOVER.md. This checkout is public deployment output. Check git status, the current branch and remote before working.

- For modeling, viewer behavior, tests or build changes, open the private Studio source project. If unavailable, explain what access is missing. This checkout still supports static preview, inspection and release diagnosis.
- Maintain these Markdown files here. Generate runtime files from Studio. Preserve .nojekyll, documentation and unrelated local changes. Never mirror a directory with deletion enabled.
- Keep source, credentials, personal notes, test profiles and unapproved artwork out of this repository. Embedded content is public. Review the complete generated diff before publishing.
- Only publish when the user has authorized a release. A push to main updates the live app. Verify version.json and a model page after deployment. Never clear a reviewer's browser data to diagnose a cache issue.
