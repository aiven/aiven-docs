---
title: Aiven plugin for AI coding agents
sidebar_label: Aiven plugin
description: >-
  Install the Aiven plugin to use Aiven MCP and agent skills to create
  and manage Aiven services from your AI coding agent.
keywords: [Aiven plugin, AI coding agent, agent skills, Aiven skills, MCP, Claude Code plugin, Codex plugin, ChatGPT plugin, Antigravity plugin, PostgreSQL, Postgres]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RelatedPages from "@site/src/components/RelatedPages";
import McpClientTabLabel from "@site/src/components/McpClientTabLabel";
import ClaudeCodeIcon from "@site/static/images/icons/claude-code.svg";
import ChatGPTIcon from "@site/static/images/icons/chatgpt.svg";
import OtherClientIcon from "@site/static/images/icons/mcp-client-other.svg";

Use the Aiven plugin to create and manage Aiven services, connect
applications to databases, and work with data from your AI coding agent.

The plugin includes the Aiven MCP server and Aiven agent skills in a
single installation.

If you don't have an Aiven account, your agent can
[create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql).

## What the plugin includes

- **[Aiven MCP server](/docs/tools/mcp-server)**: Provides tools to
  create and manage Aiven services and work with data.
  For the available tools, see
  [Aiven MCP tools](/docs/tools/mcp-server/available-tools).
- **`aiven-getting-started` skill**: Guides your agent through
  connecting to your Aiven account and creating services. Without an
  account, your agent can create a temporary PostgreSQL project that
  you claim to keep. Creating other service types requires an account.
- **`aiven-postgresql` skill**: Guides your agent through the following tasks:
  - Create PostgreSQL services
  - Connect applications using TLS and save connection details to `.env`
  - Run schema migrations with your project's migration tool
  - Query data and inspect slow queries
  - Enable extensions, such as pgvector
  - Upgrade services from the Free plan to a paid plan

The skills instruct your agent to save connection strings, passwords, and
certificates in local files excluded from version control, and to keep them
out of the chat.

## Prerequisites

To install the plugin, you need one of the following AI coding agents:

- Claude Code
- ChatGPT
- Codex
- Antigravity

To connect to the Aiven MCP server, you also need:

- An [Aiven account](https://console.aiven.io/signup).
- MCP connections enabled for your organization.

For more information, see the
[Aiven MCP prerequisites](/docs/tools/mcp-server#prerequisites).

You don't need an Aiven account to install the plugin or create a
claimable PostgreSQL project.

If your agent doesn't support plugins, you can
[install agent skills separately](#install-agent-skills-separately).

## Install the plugin

Select your AI coding agent to view the installation instructions.
If you don't have an Aiven account, skip the authentication steps and
[create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql).

{/* TODO: Confirm that users can skip MCP authentication and still create
   a claimable PostgreSQL project in every supported plugin client. */}

<Tabs groupId="client">
<TabItem value="claude-code" label={<McpClientTabLabel icon={ClaudeCodeIcon} label="Claude Code" />} default>

To install the plugin in Claude Code:

1. Add the Aiven plugin marketplace:

   ```text
   /plugin marketplace add aiven/aiven-ai-plugins
   ```

1. Install the plugin:

   ```text
   /plugin install aiven@aiven-ai-plugins
   ```

To connect your Aiven account to Claude Code:

1. Run `/mcp`.
1. Choose the Aiven MCP server.
1. Sign in to Aiven in your browser.

For more information, see the
[Claude Code plugin documentation](https://code.claude.com/docs/en/plugins).

</TabItem>
{/* TODO: Restore the Cursor tab when the plugin is listed in the
Cursor Marketplace. Also:
- Restore Cursor in the prerequisites, description, keywords, and the
  ai-features.md table.
- Restore the import:
  import CursorIcon from "@site/static/images/icons/cursor.svg";
- Replace the hidden steps with the Marketplace installation procedure.
  The hidden steps follow the "Local development" section of the
  aiven-ai-plugins README.

<TabItem value="cursor" label={<McpClientTabLabel icon={CursorIcon} label="Cursor" />}>

The plugin isn't listed in the Cursor Marketplace yet. Until it is,
load the plugin from the GitHub repository.

To install the plugin in Cursor:

1. Open a terminal.
1. Clone the repository:

   ```bash
   git clone https://github.com/aiven/aiven-ai-plugins
   ```

1. In Cursor, open the `aiven-ai-plugins` directory. Cursor detects the
   `.cursor-plugin` directory and loads the Aiven MCP server.
1. Go to **Plugins** and confirm the Aiven plugin appears as **Imported**.

To connect your Aiven account:

1. Go to **Settings** > **Tools & MCP**.
1. Enable the **aiven** plugin MCP server.
1. Click **Connect** and sign in to Aiven in your browser.

</TabItem>
*/}
<TabItem value="chatgpt-codex" label={<McpClientTabLabel icon={ChatGPTIcon} label="ChatGPT and Codex" />}>

ChatGPT and Codex share a plugin directory.

{/* TODO: Confirm whether the Aiven plugin listed in the ChatGPT plugin
   directory is the same bundle that includes both documented skills. If it
   is, add a separate "Install using the plugin directory" procedure for
   ChatGPT, so that ChatGPT users don't need the Codex CLI. If it isn't,
   document the difference. */}

To install the plugin using the Codex CLI:

1. Open a terminal.
1. Add the Aiven plugin marketplace:

   ```bash
   codex plugin marketplace add aiven/aiven-ai-plugins
   ```

1. Install the plugin:

   ```bash
   codex plugin add aiven@aiven
   ```

You can also access the marketplace from the Plugins Directory in
Codex or in Work mode in the ChatGPT desktop app.

To connect your Aiven account to ChatGPT or Codex, sign in when prompted.
If you're not prompted, open the Aiven plugin in the Plugins Directory
and connect your account.

</TabItem>
<TabItem value="antigravity" label={<McpClientTabLabel icon={OtherClientIcon} label="Antigravity" />}>

To install the plugin using the Antigravity CLI:

1. Open a terminal.
1. Install the plugin:

   ```bash
   agy plugin install https://github.com/aiven/aiven-ai-plugins
   ```

To connect your Aiven account to Antigravity, sign in to Aiven in your browser.
If the browser doesn't open, find the Aiven plugin under
**Customizations** and sign in from there.

</TabItem>
</Tabs>

## Start using the plugin

In your AI coding agent, enter the following prompt:

```text
Help me get started with Aiven.
```

Your agent checks whether it has access to your Aiven account and
guides you through the next steps.

If you connected your Aiven account, verify access with the following
prompt:

```text
List my Aiven projects.
```

Your agent lists the projects you can access.

If you don't have an Aiven account, see
[Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql).

{/* TODO: Confirm whether there is a reliable way to verify that the
   Aiven skills are available independently of account authentication.
   Don't document an untested prompt, such as asking which Aiven skills
   are available, until it is verified in each supported client. */}

## Install agent skills separately

To use Aiven agent skills without the plugin, install them using the
[skills CLI](https://skills.sh):

```bash
npx skills add aiven/aiven-ai-plugins
```

Follow the prompts to select the skills and AI coding agents.

The skills can use the Aiven MCP server or Aiven CLI to create and
manage services. For PostgreSQL operations, they can also use a direct
database connection.

The `aiven-getting-started` skill can create a claimable PostgreSQL
project without an Aiven account, the Aiven MCP server, or the Aiven CLI.

To use the Aiven MCP server without the plugin, see
[Set up Aiven MCP](/docs/tools/mcp-server#configure-aiven-mcp).
To install and authenticate the Aiven CLI, see [Aiven CLI](/docs/tools/cli).

## Update the plugin or skills

The following instructions cover plugins installed in Claude Code and skills installed
using the skills CLI.

<Tabs groupId="installation-method">
<TabItem value="claude-code" label="Claude Code" default>

1. Update the Aiven plugin marketplace:

   ```text
   /plugin marketplace update aiven-ai-plugins
   ```

1. Run `/plugin` and update the installed Aiven plugin.

</TabItem>
<TabItem value="skills-cli" label="Skills CLI">

If you installed the skills using the skills CLI, run:

```bash
npx skills update
```

</TabItem>
</Tabs>

{/* TODO: Confirm and document the plugin update procedures for
Cursor, ChatGPT, Codex, and Antigravity. If confirmed, add context that
some AI coding agents don't update plugins or skills automatically.
Don't document "run the install command again" unless it is verified
for each client. */}

<RelatedPages/>

- [Build with AI agents](/docs/ai-features/agent-setup)
- [Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql)
- [Aiven MCP server](/docs/tools/mcp-server)
- [Aiven MCP tools](/docs/tools/mcp-server/available-tools)
- [Aiven CLI](/docs/tools/cli)
- [AI on Aiven](/docs/ai-features)
- [aiven-ai-plugins repository](https://github.com/aiven/aiven-ai-plugins) on GitHub
