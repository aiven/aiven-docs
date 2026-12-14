---
name: procedural-documentation
description: Write step-by-step procedural documentation following Aiven's patterns and style. Use when creating how-to guides, configuration procedures, task-based documentation, or reviewing procedural content for compliance with Aiven standards.
---

# Procedural documentation

This skill guides agents in writing clear, consistent procedural documentation that follows Aiven's patterns and style conventions. It's also used for reviewing documented procedures.

## Information architecture

When adding, moving, or restructuring pages, choose the skill for the target area:

- For service documentation, use [verify-service-ia](../verify-service-ia/SKILL.md).
- For other areas, such as administration, billing, platform, or tools, use
  [general-information-architecture](../general-information-architecture/SKILL.md).

Follow the selected skill before placing a new page or changing navigation.

## When guidance is missing: find the existing pattern

**Don't guess.** When you need to decide on syntax, structure, or wording and this skill,
[patterns.md](patterns.md), [examples.md](examples.md), and the
[style guide](../../docs/styleguide.md) don't give an explicit rule, find how the docs
already do it and follow that. A new pattern invented under time pressure is a
consistency bug the writer has to find and fix later.

This applies to **how content is presented** (component names and props, tab contents,
`groupId` values, how a CLI command or API call is introduced, section order, headings,
placeholder explanations, callout use). It never applies to **what the steps are**: see
[Accuracy and verification](#accuracy-and-verification).

### Search order

Search in this order and stop at the first level with a clear match. Products
differ, so a match in the same product beats a match elsewhere.

1. **Same product folder.** `docs/products/PRODUCT/` (sub-products such as Kafka Connect
   live under their parent, for example `docs/products/kafka/kafka-connect/`). For
   platform content use `docs/platform/`; for tools use `docs/tools/`.
2. **Same content type across products.** For example, every `howto/` folder under
   `docs/products/`.
3. **All of `docs/`.**

Search for the concrete syntax you're deciding on, not the topic. For example, to decide
how to introduce an `avn` command inside a CLI tab for a Valkey page:

```bash
grep -rn -A 6 'TabItem value="cli"' docs/products/valkey/
```

The matches show the pages link the command name to its CLI reference, give the command in
a `bash` block, and explain placeholders with **Replace the following:**. Copy that shape
and note the source file, for example `docs/products/valkey/howto/manage-service-users.md`.

### Decide what to do with the result

| What you found | What to do |
|---|---|
| One dominant pattern | Follow it exactly, including component names, label values, and `groupId`. |
| Two or more competing patterns, one clearly dominant in the product folder | Follow the product folder's pattern. |
| Competing patterns with no clear winner, or no precedent | Stop and ask the writer before drafting that part. If you have to deliver a draft first, pick the closest match and flag it as unconfirmed. |

### Report pattern decisions after drafting

Every draft that required a pattern decision ends with a **Pattern decisions** report in the
chat reply (not in the doc). It has two parts, both required, in this shape:

```text
Pattern decisions:
- CLI tab intro: linked the command name to the CLI reference, followed by "Replace the following:".
  Source: docs/products/valkey/howto/manage-service-users.md
- Tabs groupId: used "method". Source: docs/products/valkey/howto/valkey-version-upgrade.md
- API tab with no verified request body: described the endpoint in prose. No precedent found; please confirm.

Undocumented patterns:
- Tabs groupId "method" is used across Valkey pages but isn't in patterns.md or the style guide.
  Want me to add it to patterns.md?
```

A decision with no source file is a guess. Say so.

The **Undocumented patterns** part lists every pattern you followed from the docs that no
reference material describes, with an offer to document it. Write `Undocumented patterns:
none` if there are none. Suggest the right home: product-neutral patterns go in
[patterns.md](patterns.md) or the [style guide](../../docs/styleguide.md); product-specific
ones go in the product's reference docs. Don't add them to this `SKILL.md`; it stays a
short guide that points to reference material.

### Red flags

Stop and search if you notice yourself doing any of the following:

- Making up a `groupId`, component prop, or tab label.
- Introducing a command or API call differently from the page next to it.
- Thinking "the writer said keep it short, so I'll skip checking."
- Thinking "the skill's example uses X, so X is fine" when the product folder uses Y.

---

## Quick start checklist

Before writing or reviewing procedures, verify:

- [ ] Follow the [core rules](#core-rules), including step verification and formatting.
- [ ] Follow the [style guide](../../docs/styleguide.md).
- [ ] When guidance is missing, [find and report existing patterns](#when-guidance-is-missing-find-the-existing-pattern).
- [ ] Document permissions using the [documenting-permissions skill](../documenting-permissions/SKILL.md).
- [ ] For Terraform content, follow the [terraform-documentation skill](../terraform-documentation/SKILL.md).
- [ ] For page placement or navigation changes, follow the appropriate [information architecture skill](#information-architecture).

## Core rules

### Accuracy and verification

**CRITICAL: Never guess about steps** (@procedure)
- If you don't know the actual steps, do not write placeholder or inferred steps
- Adding incorrect steps is worse than not documenting them at all. They cause a loss of trust and additional work.
- Do not use pattern-matching from similar procedures to fill in steps
  (for presentation and syntax choices, do search for existing patterns; see
  [When guidance is missing](#when-guidance-is-missing-find-the-existing-pattern))
- If steps are missing: say so explicitly in a comment or draft note
- At most, add a section heading (e.g., "## Enable AI features") but leave it empty or add `[Steps to be confirmed]`
- Always verify steps against source documentation, actual UI, or direct knowledge

### Structure

**Intro sentence** (@universal @procedure)
- One sentence placed immediately after the frontmatter
- Must be on a single line (ignore linter for this sentence)
- **Focuses on the benefit or outcome**, not just the mechanics
- Lead with what the reader will achieve or gain, not just what they'll do
- Good: "Enable AI-generated descriptions and classifications for your DataHub ingestion sources."
- Avoid: "Learn how to manage your organizations via the Aiven Console." (starts with "Learn how to")

**Prerequisites** (@procedure)
- Always use "Prerequisites" as the section heading (not "Requirements")
- Optional but recommended for complex procedures
- List requirements only; do not include instructions
- If setup steps are needed, include them in the main procedure or link to separate docs
- Use a bulleted list introduced with a complete sentence
- Format items in plain language without bold labels (e.g., "An API key for OpenAI" not "**API key:** An API key for OpenAI")

**Section headings** (@procedure)
- Use imperative verbs for task-based headings
- Group related tasks together
- Examples: "Set project contacts", "Configure Slack notifications", "Delete an organization"
- For multi-system procedures with many steps (12+), use "Step 1", "Step 2" headings instead (see [patterns.md](patterns.md))

**Numbered steps** (@procedure @universal)
- Use numbered lists for all ordered procedures
- Use "1." for every step; Markdown auto-numbers
- After a resource-context opener when needed, start with an action verb: Click, Enter, Select, Add, Open, Go to, Delete
- Use imperative mood: "Click Save", not "You should click Save"
- When an action takes place within a selected resource, orient the reader at the start of the step by naming that scope.
- For example: "In your organization, click **Context**." or "In your project, click **Runtime**."
- For a DataHub service, use: "In your DataHub service, go to the **DataHub resources** section."
- Avoid filler words: "just", "easily", "simply", "quickly"
- Don't describe expected outcomes in step text.

### UI and Format Rules

**UI elements** (@procedure @universal)
- **Bold** the control name; never describe the type
  - ✅ Click **Save**
  - ❌ Click the **Save** button
- Never say: "button", "link", "field", "menu", "dialog", "window"
- Menu chains: `Click **Admin** > **Organization** > **Users**`
- For a navigation item shown in a labeled category, start with `In **{category}**, click **{label}**.` For example, `In **Organization**, click **Context**.` Use this pattern only when the UI shows the category; avoid positional wording such as "under" or "on the left side".
- Checkboxes: "Select **Enable backups**" or "Clear **Enable backups**"
- Toggles: "Click the **Advanced options** toggle to turn it on"
- Use ConsoleLabel component where available: `<ConsoleLabel name="userinformation"/>`
- Files: Use qualifying nouns (the `config.json` file, the `README.md` document)

**Form fields and code values** (@procedure @code)
- Format: "In the **Service name** list, select **`prod-pg`**"
- Tables for multiple key-value pairs (use pipes for config, variables, secrets)
- **Bold + code for UI values**: **`prod-pg`**

**Optional steps** (@procedure)
- Prefix with "Optional:" followed by the step
- Example: "Optional: To enable debugging, set `DEBUG=true`"

**Sub-steps** (@procedure)
- Parent step ends with colon or period
- Indent numbered sub-steps consistently
- Maintain hierarchical structure

### Lists and Cross-References

**List introductions** (@procedure @prose)
- Introduce lists with a complete sentence ending in period or colon
- Refer to lists as "the following" (not "below")
- Example: "Prerequisites include the following:" or "To set up the service, follow these steps:"

**Cross-references and related pages** (@procedure)

**Related pages component:**
- Use `<RelatedPages/>` at the end of a document ONLY if there are actual relevant internal docs
- Never invent, guess, or assume related pages; only add what genuinely belongs
- Never add generic external links (e.g., "See the main product docs") unless verified to work and valuable
- Always check with the writer before adding external links and verify they work
- Not every document needs a RelatedPages section; skip it if there are no genuine related pages
- Import at the top if used: `import RelatedPages from "@site/src/components/RelatedPages";`

**Within-document links:**
- Link to related procedures: "[Delete projects](/docs/platform/howto/manage-project#delete-a-project)"
- Use link text matching the target page title when possible
- Try to link text that describes the action ("You can [delete your projects](/docs/platform/howto/manage-project#delete-a-project) later")
  or concept ("You can grant [application users](/docs/platform/concepts/application-users) access..."); prefer this over "See the [application users](/docs/platform/concepts/application-users) page"
- Include anchors for direct jumps to relevant sections

**Callout notes** (@procedure)
- Use `:::note` syntax for contextual information
- Keep notes concise and relevant to the procedure
- Avoid adding too much noise by overusing notes

### Multiple interfaces

**Tabs component** (@procedure)
- Use for procedures supporting multiple methods (Console, Terraform, CLI, API)
- Tab labels should be one of the following: Console, Terraform, API, CLI, Kubernetes; do not use the full name (like Aiven Console, Aiven Terraform Provider), or abbreviations (like K8s)
- Console should be the default unless otherwise specificed by the writer
- Example: <TabItem value="console" label="Console" default>
- Always use the same tab ID (`groupId`) on a page for consistent UX across sections
- Example: `<Tabs groupId="group1">` for all tabbed sections
- **DO NOT include Terraform tabs for deletion/removal procedures** (document tool syntax, not Aiven features)
- Exception: Include Terraform tabs for deletion if there are feature-specific warnings or notes
- When deletion is tool-generic, link to Terraform/Kubernetes docs instead

## Related skills

- **[documenting-permissions](../documenting-permissions/SKILL.md)**: Most procedures require specific roles or permissions and should include the `RequirementsPanel`. Use this skill to document them.

## Patterns

For detailed structure patterns, recurring elements, and before/after examples, see [patterns.md](patterns.md).

## Examples

For real-world examples from Aiven docs and common mistakes to avoid, see [examples.md](examples.md).

## Terraform documentation

When including Terraform instructions and code samples, use the [terraform-documentation](../terraform-documentation/SKILL.md) skill for:
- Decision tree for what Terraform content belongs in docs
- When to include Terraform content (and when not to)
- How to use `TerraformSample` and other components
- Attribute documentation best practices
- Getting started example patterns
- Special cases and exceptions

## Style guide reference

For the authoritative style guide covering procedures and all other documentation types, see the [Aiven style guide](./.ai-agents/docs/styleguide.md).

Key procedure rules from the style guide are included in this skill. For additional context or rules outside procedures, reference the style guide directly.
