# Skill Installation Methods Reference

Choose the method that matches the user's environment and update preference.

---

## 1. Skills CLI (`npx skills`) — Open Agent Skills Standard

Best for public skills hosted on GitHub or [skills.sh](https://skills.sh/).

```bash
# Search
npx skills find <query>

# Install (project-level, interactive)
npx skills add <owner/repo>
npx skills add <owner/repo>@<skill-name>

# Install globally without prompts (use -y only after user approval)
npx skills add <owner/repo>@<skill-name> -g -y

# Check & update
npx skills check
npx skills update

# Scaffold a new local skill
npx skills init <skill-name>
```

---

## 2. Platform Marketplace / Plugin Manager

Best when a capability bundles **Skills + Rules + MCP Servers + Auth** (e.g.,
Antigravity Plugins Manager, Claude Code/Cursor marketplaces).

- Search and enable directly from the IDE's Plugins/Marketplace UI.
- Updates and credentials are managed by the platform.

---

## 3. `git clone` + Symlink (`ln -s`)

Best for personal or team skill repositories where you want `git pull` updates
to propagate to every project automatically.

```bash
# 1. Clone once to a central directory
git clone <repo-url> ~/agent-skills
cd ~/agent-skills

# 2. Symlink a single skill globally
mkdir -p ~/.agents/skills
ln -s "$(pwd)/.agents/skills/<skill-name>" ~/.agents/skills/<skill-name>

# 3. Update later
cd ~/agent-skills && git pull
```

> **Windows:** Use `mklink /D` (Command Prompt as Admin / Developer Mode) instead
> of `ln -s`.

---

## 4. Direct Copy to Project (Team Sharing)

Best for locking a skill inside a repository so every teammate gets it on
`git clone`.

| Agent / IDE | Project Path | Global Path |
|---|---|---|
| Antigravity / Open Standard | `.agents/skills/<name>/` | `~/.agents/skills/<name>/` or `~/.gemini/config/skills/<name>/` |
| Claude Code | `.claude/skills/<name>/` | `~/.claude/skills/<name>/` |
| Cursor | `.cursor/skills/<name>/` | `~/.cursor/skills/<name>/` |

> **Antigravity precedence:** Project-level skills override Global skills with
> the same name.

---

## 5. Agent-Created or Migrated Skills

When no existing skill fits:
- **Scaffold:** `npx skills init <skill-name>`
- **Author directly:** Create `<skill-name>/SKILL.md` with YAML frontmatter
  (`name`, `description`) plus optional `references/` and `scripts/`.
- **Migrate:** Convert legacy workflows, Notion pages, or rules from other
  coding agents into the `SKILL.md` format.

---

## 6. Specialized / Restricted-Environment Methods

### Raw Download (`curl`)
Use when neither `npx` nor `git` is available:
```bash
mkdir -p .agents/skills/<skill-name>
curl -fsSL "<raw-url>/SKILL.md" -o .agents/skills/<skill-name>/SKILL.md
```
For multi-file skills, download and extract the repo tarball/zip, then move only
the target `<skill-name>/` directory into `skills/`.

### Git Submodule (Pinned Team Version)
```bash
git submodule add <repo-url> .agents/vendor/<repo-name>
```
Pinning to a commit hash prevents unexpected upstream changes.

### Declared JSON Config (`skills.json` / `plugins.json`)
In Antigravity, register skills stored in non-standard paths via `skills.json`
or `plugins.json` in the workspace instead of moving files.
