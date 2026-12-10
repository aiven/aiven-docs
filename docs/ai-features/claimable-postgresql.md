---
title: Create a PostgreSQL database without signing up
sidebar_label: PostgreSQL without signing up
description: Create a PostgreSQL database on Aiven with your AI coding
  agent without signing up. Claim your project before it expires to keep your data.
keywords:
  - PostgreSQL
  - Postgres
  - PostgreSQL database
  - PostgreSQL without signing up
  - temporary PostgreSQL database
  - AI coding agent
  - claimable project
---

import RelatedPages from "@site/src/components/RelatedPages";

Create a PostgreSQL database on Aiven with your AI coding agent without signing up.

Your agent creates a claimable project, a temporary Aiven project with
one Aiven for PostgreSQL® service in the EU. You can connect your application
to the database and use it for up to 12 hours from project creation.
To keep your database and its data, claim the project before it expires.
Claiming transfers the project to your Aiven organization.

{/* TODO: Verify the 12-hour project lifetime and EU hosting in production.
   Both are documented in the proposed getting-started skill in PR #8. */}

You don't need an Aiven account, a payment method, the Aiven CLI,
the Aiven MCP server, or the Aiven plugin to get started.

{/* TODO: Confirm whether the database is free before claiming and whether
   the service uses the Free or Dev plan. State the cost of temporary usage
   here and link to the applicable plan under Limits and expiration. */}

:::warning[Claim your project]
Claim your project before it expires to keep your PostgreSQL service
and its data. You can't claim an expired project.
:::

{/* TODO: PR #8 documents deletion at project expiration.
   Confirm the production cleanup behavior and whether data
   recovery is possible before publishing. */}

## How it works

1. **Create:** Your agent creates a claimable project with a PostgreSQL database.
1. **Build:** Connect your application to the database, create schemas,
   run migrations, query data, and test your application.
1. **Claim:** Sign in to Aiven or create an account to claim the project
   using the link provided by your agent.

## Create a database with your AI agent

To create a database, you need a supported AI coding agent and
an email address you can access. You don't need an existing application.

{/* TODO: Confirm and list the supported AI coding agents. */}

If your agent is already connected to your Aiven account, it uses that
account to create services instead of creating a claimable project.
To connect an existing account,
[set up your AI agent for Aiven](/docs/ai-features/agent-setup#set-up-aiven-using-your-ai-agent).

{/* TODO: Replace HOSTED_GETTING_STARTED_SKILL_URL with the verified public URL.
   Proposed direct URL (not confirmed):
   https://aiven.io/.well-known/agent-skills/aiven-getting-started/SKILL.md
   Planned discovery index:
   https://aiven.io/.well-known/agent-skills/index.json
   Confirm whether the release publishes individual Markdown files or skill
   packages. Verify that agents can retrieve the main skill and its referenced
   files, including references/claimable-project.md, without installing the
   Aiven plugin or skills. Test the prompt in each supported agent. */}

1. Paste the following prompt into your AI coding agent:

   ```text
   Create a PostgreSQL database on Aiven without signing up.
   Fetch HOSTED_GETTING_STARTED_SKILL_URL and follow the instructions.
   If I have an application, connect it to the database and verify the connection.
   ```

1. When your agent asks, provide your email address.

   Use this email address to claim the project. You can't change it after
   your agent creates the project.

Your agent creates the project and provides the following information:

- Project and service names
- Location of the saved database connection details
- Claim link
- Project expiration time
- Email address associated with the project

The database might take a few minutes to start. Your agent checks whether
it accepts connections before using it.

Keep your database credentials, claim links, and access tokens secure.
Don't commit them to version control.

Before deploying an application that depends on the database to production,
[claim your project](#claim-your-project).

## Claim your project

Claim your project before it expires to keep your PostgreSQL service
and its data. Your agent can't claim the project for you.

To claim a project, you need:

- An Aiven account with the verified email address associated with the project
- The organization admin role in the destination organization

{/* TODO: The launch policy requires neither a payment method nor an active
   trial, but the backend test rejects a claim when the organization has
   neither. Verify this case with the launch plan before publishing. */}

Claim links are valid for up to 30 minutes. If your link expires,
ask your agent for another link before the project expires.

1. Open the claim link your agent gave you.
1. Review the project details and the time remaining to claim it.
1. Sign in to Aiven using the email address associated with the project.

   If you don't have an account, sign up from the claim page using the same
   email address. As part of signup, verify your email address and choose
   your country.

1. If you have multiple organizations, select the organization
   where you want to claim the project.
1. Click **Claim project**.

{/* TODO: Verify the return to the claim page after sign-in or signup,
   the onboarding flow, and the exact labels in the Aiven Console. */}

Aiven transfers the project to your organization. You keep your PostgreSQL
service and its data.

## Continue after claiming

You can continue using your database with the existing connection details
without updating your application's configuration.

Aiven bills any applicable service charges to your organization's
default billing group.

{/* TODO: Confirm pricing after claiming for the launch plan and verify
   the existing database connection in the end-to-end claim flow. */}

To manage your project and its services:

- **Aiven Console:** On the claim confirmation page, click
  **Open Console** to manage your PostgreSQL service or create
  additional Aiven services.
- **AI coding agent:** Your agent's temporary access to project
  management ends when you claim the project. To continue managing it,
  use the setup prompt on the claim confirmation page or
  [connect your agent to your Aiven account](/docs/ai-features/agent-setup#set-up-aiven-using-your-ai-agent).

{/* TODO: Verify the Console labels and setup prompt, and test
   post-claim authentication. */}

## Limits and expiration

The following limits apply to claimable projects.

| Limit | Value |
| --- | --- |
| Supported service | Aiven for PostgreSQL |
| Services per claimable project | 1 |
| Project lifetime | 12 hours from project creation |
| Claim link lifetime | Up to 30 minutes |
| Hosting region | EU |

{/* TODO: Confirm the production project lifetime and hosting region. Once
   confirmed, add the launch plan and link to its specifications and pricing. */}

Aiven selects the service plan, cloud provider, and region for your database.

## Troubleshooting

| Issue | What to do |
| --- | --- |
| Your agent can't create a project. | Ask your agent to check the error before retrying. If claimable projects are unavailable, [create an Aiven account](https://console.aiven.io/signup) and [set up your AI agent for Aiven](/docs/ai-features/agent-setup). |
| The database connection fails. | The service might still be starting. Ask your agent to retry the connection without creating another project. |
| The claim link is missing or has expired. | Ask your agent for a new claim link before the project expires. |
| Your agent can't generate a claim link, or the project appears to have expired. | If you've already claimed the project, open it in the [Aiven Console](https://console.aiven.io/). Otherwise, ask your agent to check whether the project has expired before creating a new one. |
| The email address doesn't match. | Sign in using the email address associated with the project. If you provided an incorrect address when creating the project, ask your agent to create a new project with the correct address. |
| You don't have permission to claim the project. | Verify that you have the organization admin role in the destination organization. |
| You can't find the claimed project. | In the [Aiven Console](https://console.aiven.io/), verify that you're signed in to the correct account and have selected the organization where you claimed the project. |

{/* TODO: Validate recovery steps in supported agents. */}

<RelatedPages/>

- [Build with AI agents](/docs/ai-features/agent-setup)
- [Aiven for PostgreSQL](/docs/products/postgresql)
- [Aiven MCP server](/docs/tools/mcp-server)
