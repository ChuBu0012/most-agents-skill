---
name: find-or-create-skill
description: >-
  Search, vet, and install Agent Skills from the open ecosystem (npx skills,
  skills.sh, GitHub, or platform Marketplaces) using the best method for the
  user's environment—or hand off to `skill-creator` to build a new skill when
  no suitable match exists. Trigger when the user asks to find, install, or
  get a skill (e.g. "หา skill", "ติดตั้ง skill", "มี skill สำหรับ X ไหม",
  "add skill", "skills.sh", "npx skills"), or wants the agent to handle a
  specialized domain or workflow better even without saying "skill" explicitly.
---

# Find or Create Skill

Discover, security-vet, and install an existing Agent Skill—or create a new
one via `skill-creator` when no suitable skill exists.

**Language rule:** Always respond in the same language the user used.

## Hard Rules

- **Never install or run scripts** from untrusted sources without warning the user.
- **Never overwrite** an existing skill without explicit user confirmation.
- **Never install multiple skills** in one batch without per-skill approval.
- **No match found / rejected:** State this honestly and ask to create a new
  skill with `skill-creator` (falling back to `npx skills init <skill-name>` or
  authoring `<skill-name>/SKILL.md` directly if `skill-creator` is absent).

## Workflow

### Step 1 — Understand the Request
1. Identify the target domain, language/framework, and task scope.
2. If ambiguous, ask **at most 1** clarifying question, then proceed.
3. Check already-installed skills first; if one already solves the need, report
   it and stop without reinstalling.

### Step 2 — Inspect Environment (Silently)
Check and record before searching or installing:
- `npx` / `node` (`npx --version`)
- `git` (`git --version`)
- `curl` (`curl --version`)
- Active Agent/IDE and its skill paths (`.agents/skills/`, `.claude/skills/`,
  `.cursor/skills/`, `~/.agents/skills/`, `~/.gemini/config/`)
- File-write permissions and outbound network access

### Step 3 — Search for Candidates (Priority Order)
1. **If `npx` is available:** Run `npx skills find <query>` with 2–3 related
   keywords.
2. **If `npx` is missing or results are thin:** Search `skills.sh` and GitHub
   (`SKILL.md` + keyword).
3. **If the platform has a Marketplace / Plugin Manager:** Suggest checking it
   for bundled skills (especially when Auth or MCP servers are involved).
4. **If no candidate fits (or user rejects results):** Report honestly and ask
   for confirmation to create a new skill instead:
   - **If `skill-creator` is installed** (Project or Global): Hand off to
     `skill-creator`, passing the context already gathered in Steps 1–2
     (target domain, language/framework, preferred scope, and active workspace
     rules such as Pure Markdown or catalog sync) so the user is not asked twice.
   - **If `skill-creator` is not installed:** Fall back to
     `npx skills init <skill-name>` or author `<skill-name>/SKILL.md` directly.

### Step 4 — Vet and Present Results
1. Present 3–5 top candidates in a short table:
   `Name | Source (owner/repo) | What it does | Caveats`
2. Recommend the **1 best option** with a brief reason.
3. **Before offering to install**, read the recommended candidate's `SKILL.md`
   (and any `scripts/`) against
   [references/vetting-checklist.md](references/vetting-checklist.md). If you
   spot suspicious commands, data exfiltration, or excessive permissions, warn
   the user clearly and do not recommend installing it.

### Step 5 — Request User Approval (Mandatory)
Ask the user to confirm before writing anything:
1. **Which skill** to install.
2. **Scope:** Project-level (recommended for team sharing) vs Global (`-g`,
   recommended for personal cross-project tools).

Use `-y` (skip prompts) **only after** the user confirms.

### Step 6 — Install (Fallback Order)
Consult [references/install-methods.md](references/install-methods.md) for exact
commands. Try in order; on failure, read the error, fall back to the next
method, and report what happened:

1. **`npx` available:** `npx skills add <owner/repo>` or
   `npx skills add <owner/repo>@<skill-name>` (add `-g` / `-y` as approved).
2. **No `npx`, `git` available:** `git clone <repo-url>` to a central folder and
   `ln -s` into the agent's skills directory (for `git pull` updates), or copy
   `<skill-name>/` into the project skills folder.
3. **No `npx` or `git`, `curl` available:** Download `SKILL.md` (and needed
   files) from raw URL or extract `.zip`/`.tar.gz` into `skills/`.
4. **Marketplace / Plugin Manager:** Guide the user to install/enable it in the
   UI (best when Auth or MCP servers are bundled).
5. **Blocked (no permissions / no network / sandbox):** Stop, explain the exact
   blocker, and provide Step 7.

Place files in the active agent's expected directory (`.agents/skills/`,
`.claude/skills/`, `.cursor/skills/`, etc.). Note for **Antigravity**:
project-level skills take higher priority than Global skills.

### Step 7 — Manual How-To (When Auto-Install Fails)
Provide copy-pasteable steps tailored to the user's OS and agent:
1. Exact commands and the directory where they must be run.
2. Exact destination path for their agent.
3. How to pick Global vs Project scope.
4. At least 1 offline/manual alternative (e.g., download files and place in the
   skills folder).

### Step 8 — Verify After Install
1. Confirm `<skill-name>/SKILL.md` exists in the active load path.
2. Check that YAML frontmatter (`name`, `description`) parses cleanly.
3. If installed via `npx`, run `npx skills check`.
4. Tell the user whether they need to reload/restart the agent or start a new
   session.
5. Note how to update later (`npx skills update` or `git pull` for symlinks).

### Step 9 — Final Summary
Report concisely: **what** was installed, **how**, **where** (exact path),
**how to invoke/use**, and **how to update**.
