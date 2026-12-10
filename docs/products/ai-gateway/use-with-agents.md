---
title: Use AI gateway with coding agents
sidebar_label: Use with coding agents
limited: true
---

import RequirementsPanel from "@site/src/components/RequirementsPanel";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import AIGatewayModelInfo from "@site/src/components/AIGatewayModelInfo";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CliSetupNote from "@site/static/includes/ai-gateway-cli-setup-note.md";

Connect Claude Code, Codex, Pi, OpenCode, or OMP to Aiven AI gateway with your API key.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`project:ai_gateway_keys:write`', '`project:ai_gateway_keys:read`', '`role:project:admin`', '`role:project:manager`'],
    },
  ]}
/>

## Prerequisites

- AI gateway [enabled for your organization](/docs/products/ai-gateway).
- An [API key](/docs/products/ai-gateway/api-keys).

## Set up with the AI gateway CLI

The Aiven AI gateway launcher configures and starts Claude Code, Codex, Pi, OpenCode,
and OMP with the AI gateway.

<Tabs groupId="install">
<TabItem value="npm" label="npm" default>

1. To install with npm, run:

         ```bash
         npm install -g @aivenio/ai-gateway
         ```

1. Start the setup process by running:

   ```bash
   avn-aig setup
   ```

1. Enter your API key.

1. Choose the coding tools to set up and defaults.

   <CliSetupNote/>

1. To start a session, run:
   ```bash
   avn-aig launch
   ```

   To launch a specific tool, add the name to the command, for example:

   ```bash
   avn-aig claude
   ```

1. [Verify the request in the Aiven Console](#verify-requests-in-the-aiven-console).

</TabItem>
<TabItem value="go" label="Go">

1. To install with Go, run:

      ```bash
      go install github.com/aiven-open/ai-gateway-cli/cmd/aiven-ai-gateway@latest
      ```

1. Start the setup process by running:

   ```bash
   aiven-ai-gateway setup
   ```

1. Enter your API key.

1. Choose the coding tools to set up and defaults.

   <CliSetupNote/>

1. To start a session, run:

   ```bash
   aiven-ai-gateway launch
   ```

1. [Verify the request in the Aiven Console](#verify-requests-in-the-aiven-console).

</TabItem>
</Tabs>

:::tip[Tip]
   You can also pass native arguments to the coding agent, for example:
   `avn-aig codex resume`.
:::

## Set up with a prompt

The Aiven Console provides a setup prompt for coding agents.

1. Save your API key in `~/.config/aiven/ai-gateway-key`.
1. In your project, click <ConsoleLabel name="AI gateway"/>.
1. Click **Quick connect**.
1. Copy the setup prompt and paste it into your coding agent.

## Manually set up coding tools

<Tabs groupId="group1">
<TabItem value="claude" label="Claude Code" default>

1. Create a file at `~/.config/aiven/ai-gateway-key` and paste your API key there.

1. Set the key file permissions to allow only your user account to read or modify it:

   ```bash
   chmod 600 ~/.config/aiven/ai-gateway-key
   ```

1. In the `.claude/settings.local.json` file in your project, add the following
   settings. To use the gateway across all projects on your machine,
  add them to `~/.claude/settings.json`.

   ```json
   {
     "apiKeyHelper": "cat ~/.config/aiven/ai-gateway-key",
     "env": {
       "ANTHROPIC_BASE_URL": "https://ai.aiven.io",
       "ANTHROPIC_AUTH_TOKEN": "",
       "ANTHROPIC_API_KEY": "",
       "CLAUDE_CODE_USE_BEDROCK": "",
       "CLAUDE_CODE_USE_VERTEX": "",
       "CLAUDE_CODE_USE_FOUNDRY": "",
       "AWS_BEARER_TOKEN_BEDROCK": "",
       "ANTHROPIC_CUSTOM_HEADERS": "",
       "ANTHROPIC_MODEL": "claude-sonnet-5-5",
       "ANTHROPIC_DEFAULT_OPUS_MODEL": "claude-opus-5-5",
       "ANTHROPIC_DEFAULT_SONNET_MODEL": "claude-sonnet-5-5",
       "ANTHROPIC_DEFAULT_HAIKU_MODEL": "claude-haiku-5-5",
       "ANTHROPIC_DEFAULT_FABLE_MODEL": ""
     }
   }
   ```

   - `apiKeyHelper` reads your API key from the file.
   - The empty values for `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_API_KEY`,
     `CLAUDE_CODE_USE_BEDROCK`, and `AWS_BEARER_TOKEN_BEDROCK` stop other
     credentials in your environment from overriding the gateway settings.

    - <AIGatewayModelInfo variable="ANTHROPIC_MODEL" />

       Claude Code sends smaller jobs, such as session titles and some subagent work,
       to its Opus, Sonnet, and Haiku aliases. Set `ANTHROPIC_DEFAULT_OPUS_MODEL`,
       `ANTHROPIC_DEFAULT_SONNET_MODEL`, and `ANTHROPIC_DEFAULT_HAIKU_MODEL` to models
       available in your project.

1. To start Claude Code with the gateway, run:

    ```bash
    claude --settings .claude/settings.local.json
    ```

    If you configured the gateway for all projects, you can run `claude`
    without the `--settings` flag.

1. [Verify the request in the Aiven Console](#verify-requests-in-the-aiven-console).

</TabItem>
<TabItem value="codex" label="Codex">

1. Create a file at `~/.config/aiven/ai-gateway-key` and paste your API key there.

1. Set the key file permissions to allow only your user account to read or modify it:

   ```bash
   chmod 600 ~/.config/aiven/ai-gateway-key
   ```

1. In the `~/.codex/config.toml` file, add the `aiven` provider:

   ```toml
   [model_providers.aiven]
   base_url = "https://ai.aiven.io/v1"
   wire_api = "responses"
   requires_openai_auth = false

   [model_providers.aiven.auth]
   command = "/bin/sh"
   args = ["-c", "cat ~/.config/aiven/ai-gateway-key"]
   ```

1. Create the `~/.codex/aiven.config.toml` profile file and add the following:

   ```toml
   model_provider = "aiven"
   model = "gpt-6.1-sol"
   web_search = "disabled"
   ```

   - `web_search = "disabled"` stops Codex from offering its hosted web search tool,
   which AI gateway refuses on some models, such as Gemini.

    - <AIGatewayModelInfo variable="model" />

1. To start Codex with the gateway, run:

    ```bash
    codex -p aiven
    ```

1. [Verify the request in the Aiven Console](#verify-requests-in-the-aiven-console).

</TabItem>
<TabItem value="pi" label="Pi">

1. Create a file at `~/.config/aiven/ai-gateway-key` and paste your API key there.

1. Set the key file permissions to allow only your user account to read or modify it:

   ```bash
   chmod 600 ~/.config/aiven/ai-gateway-key
   ```

1. In the `~/.pi/agent/models.json` file, add `aiven` in the `providers` :

   ```json
   {
     "providers": {
       "aiven": {
         "baseUrl": "https://ai.aiven.io/v1",
         "api": "openai-completions",
         "apiKey": "!cat ~/.config/aiven/ai-gateway-key",
         "models": [
           {
             "id": "claude-sonnet-5-5",
             "name": "claude-sonnet-5-5",
             "api": "anthropic-messages",
             "baseUrl": "https://ai.aiven.io",
             "contextWindow": 1000000,
             "maxTokens": 64000,
             "reasoning": true,
             "input": ["text", "image"]
           },
           {
             "id": "gpt-6.1-sol",
             "name": "gpt-6.1-sol",
             "api": "openai-responses",
             "contextWindow": 272000,
             "maxTokens": 128000,
             "reasoning": true,
             "input": ["text", "image"]
           }
         ]
       }
     }
   }
   ```

   - Pi reads the API key from the file at startup.
   - You can add other models in `models`. Model names and details are available in the
   [model list](/docs/products/ai-gateway/model-catalog). To add models:
      - **Claude models**: Use `"api": "anthropic-messages"` and
        `"baseUrl": "https://ai.aiven.io"`.
      - **GPT models**: Use `"api": "openai-responses"` on `https://ai.aiven.io/v1`,
        except for `gpt-oss*` models.
      - **Other models**: Use the provider default `"openai-completions"`
        on `https://ai.aiven.io/v1`.

1. To start Pi with the gateway, run:

   ```bash
   pi --model aiven/MODEL_NAME
   ```

1. [Verify the request in the Aiven Console](#verify-requests-in-the-aiven-console).

</TabItem>
<TabItem value="opencode" label="OpenCode">

1. Create a file at `~/.config/aiven/ai-gateway-key` and paste your API key there.

1. Set the key file permissions to allow only your user account to read or modify it:

   ```bash
   chmod 600 ~/.config/aiven/ai-gateway-key
   ```

1. In the `~/.config/opencode/opencode.json` file, add `aiven` in `provider` block:

   ```json
   {
     "$schema": "https://opencode.ai/config.json",
     "provider": {
       "aiven": {
         "npm": "@ai-sdk/openai-compatible",
         "name": "Aiven AI gateway",
         "options": {
           "baseURL": "https://ai.aiven.io/v1",
           "apiKey": "{file:~/.config/aiven/ai-gateway-key}"
         },
         "models": {
           "claude-sonnet-5-5": {
             "limit": {
               "context": 1000000,
               "output": 64000
             }
           }
         }
       }
     }
   }
   ```

   You can add other models in `models`. Model names are available in the
   [model list](/docs/products/ai-gateway/model-catalog).

1. To start OpenCode with the gateway, run:

   ```bash
   opencode --model aiven/MODEL_NAME
   ```

1. [Verify the request in the Aiven Console](#verify-requests-in-the-aiven-console).

</TabItem>
</Tabs>

## Verify requests in the Aiven Console

1. In your project, click <ConsoleLabel name="AI gateway"/>.
1. To see the request, [view the usage metrics](/docs/products/ai-gateway/metrics)
   on the page for the API key you used.
   A new request can take about 15 minutes to appear.
