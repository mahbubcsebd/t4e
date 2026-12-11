# Gemini instructions for think4ever-new

Read `CLAUDE.md` and `AGENTS.md` in this folder: they hold the project rules (stack, commands, structure).

## Translation and i18n (mandatory)

Before ANY task that adds or edits user-visible text, adds a language, or touches `dictionaries/`, `content/blog/`, `content/tutorials/`, `content/whats-new/`, `lib/i18n/`:

1. Read `.claude/skills/site-translation/SKILL.md` completely.
2. Read the files it points to:
   - `references/glossary.md`
   - your target language's section in `references/style.md`
   - `references/checklist.md`
3. Follow them exactly. Claude follows the same rules, so the two agents must produce the same terminology and structure.

Always run `npm run i18n:check -- <lang>` before you report a translation task as done.
