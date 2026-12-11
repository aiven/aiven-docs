---
title: Create a PostgreSQL database without signing up
sidebar_label: PostgreSQL without signing up
description: Create a managed PostgreSQL database on Aiven with your
  AI coding agent without signing up. Claim your project to keep
  your database and its data.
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

Create a managed PostgreSQL database on Aiven with your AI coding agent without signing up or providing a payment method.

Your agent creates a claimable project, a temporary Aiven project
with one Aiven for PostgreSQL® service hosted in the EU. You can
connect your application to the database using standard PostgreSQL
clients, drivers, and tools.

You have 12 hours from project creation to
[claim your project](#claim-your-project) and keep your database
and its data. Claiming transfers the project to your Aiven
organization. You can't claim an expired project.

{/* TODO: Verify the 12-hour claim deadline, 30-minute claim link
   lifetime, and EU hosting in the production configuration.
   PR #8 in aiven-ai-plugins documents the 12-hour deadline and EU
   hosting but describes the claim link lifetime as "a few minutes".
   Align the skill and documentation after verification. */}

{/* TODO: Confirm that users aren't charged before claiming,
   the production service plan, and pricing after claiming.
   Once confirmed, restore these statements:
   - Introduction: "Aiven doesn't charge you while the project is
     unclaimed."
   - Description: "without signing up or paying before claiming
     your project"
   - Limits table row: | Cost before claiming | No charge |
   If the service uses the Free plan, explicitly state this in
   the introduction, description, and limits table. */}

{/* TODO: Verify automatic deletion of expired projects and
   their data. Confirm whether data recovery is possible. */}

## How claimable projects work

1. **Create:** Your AI coding agent creates a claimable project
   with a managed PostgreSQL database on Aiven.
1. **Build:** Connect your application to the database, create schemas,
   run migrations, query data, and test your application.
1. **Claim:** Claim the project into your Aiven organization using
   the link provided by your agent to keep your database and its data.

## Create a PostgreSQL database with your AI coding agent

To create a database without signing up, you need:

- A supported AI coding agent
- An email address you can access

The `aiven-getting-started` skill guides your AI coding agent
through creating a claimable project without an Aiven account.

You don't need an existing application, the Aiven CLI, the
Aiven MCP server, or the Aiven plugin.

{/* TODO: Verify the required agent capabilities and list tested AI
   coding agents. Plugin compatibility and standalone skill
   compatibility are different. */}

If your AI coding agent already has access to your Aiven account
through the Aiven MCP server or Aiven CLI, the agent creates
services in your existing Aiven projects instead of creating a
claimable project.

If you have an Aiven account but haven't connected your agent,
[connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven).

{/* TODO: Test the authenticated provisioning behavior documented
   in aiven-ai-plugins PR #8 using both the Aiven MCP server and
   the Aiven CLI. Verify the behavior when an authenticated agent
   receives an explicit request to create a database without
   signing up. */}

{/* TODO (publication blocker): Replace HOSTED_GETTING_STARTED_SKILL_URL
   with the verified public URL.

   Proposed direct URL (not confirmed):
   https://aiven.io/.well-known/agent-skills/aiven-getting-started/SKILL.md

   Planned discovery index:
   https://aiven.io/.well-known/agent-skills/index.json

   Confirm whether the release publishes individual Markdown files
   or skill packages. Verify that agents can retrieve the skill and
   its referenced files without installing the Aiven plugin or
   skills. Test the prompt in each supported agent. */}

1. In your AI coding agent, enter the following prompt:

   ```text
   Create a PostgreSQL database on Aiven without signing up.
   Fetch HOSTED_GETTING_STARTED_SKILL_URL and follow the instructions.
   If I have an application, connect it to the database and verify the connection.
   Tell me how to claim the project, when it expires, and which email
   address I need to use to claim it.
   ```

1. When prompted, provide your email address.

   You must use the email address associated with the project
   to claim it. You can't change this address after the project
   is created.

Your agent creates the project and provides the following information:

- Project name and PostgreSQL service name
- Location of the saved database connection details
- Claim link
- Project expiration date and time
- Email address required to claim the project

The database might take a few minutes to start. Your agent checks
whether the database accepts connections before using it.

Aiven returns the database password only when the project is
created. Keep your database connection details and claim link
secure and accessible for later use.

{/* TODO: Test the behavior documented in aiven-ai-plugins PR #8,
   including secure storage of database credentials and temporary
   access tokens, exclusion from version control, TLS connectivity,
   database connectivity checks, and the information returned to
   the user. Verify that the agent communicates the email address
   associated with the project, including when it uses the Git
   email fallback. */}

## Claim your project

Claim your project before it expires to keep your PostgreSQL service
and its data. You must claim the project yourself.

Before deploying your application to production, claim the project
and review the service plan's limits in the Aiven Console.

To claim a project, you need:

- An Aiven account with the verified email address associated with
  the project
- The organization admin role in the organization where you want
  to claim the project

You don't need a payment method or an active trial to claim a project.

{/* TODO (publication blocker): Verify the implementation against the
   product requirement confirmed by Cara on December 10. The current
   backend rejects claims when the organization has neither a valid
   payment method nor an active trial. If this behavior remains at
   launch, update the prerequisites and troubleshooting accordingly. */}

Claim links are valid for up to 30 minutes. If your link expires,
ask your agent for a new claim link before the project expires.
Requesting a new claim link doesn't extend the project lifetime.

1. Open the claim link provided by your agent.
1. Sign in to Aiven using the email address associated with the project,
   if you're not already signed in.

   If you don't have an Aiven account, sign up from the claim page
   using the same email address. Verify your email address and
   select your country when prompted.

   If you're signed in with a different email address, sign out
   and sign in using the email address associated with the project.

1. On the **Claim your agent's project** page, review the project details.
1. If prompted, select the organization to claim the project.
1. Click **Claim project**.

Aiven transfers the project to your organization. You keep your
PostgreSQL service and its data. You can view the claimed project
in the [Aiven Console](https://console.aiven.io/).

{/* TODO: Test the confirmed signup and claim flow, including
   mandatory email verification, country selection, organization
   selection, email mismatch recovery, and final Console labels. */}

## Continue with your claimed project

After you claim your project, the 12-hour claim deadline no longer
applies. You can continue using your database with the existing
connection details without updating your application's configuration.

Aiven bills any applicable service charges to your organization's
default billing group.

{/* TODO: Confirm pricing after claiming and verify database
   connectivity and data retention after claiming.

   Confirm whether users can change their service plan without
   migrating their data. If supported, add a link to
   /docs/platform/howto/scale-services. */}

To manage your project and its services:

- **AI coding agent:** Your agent's temporary access to project
  management ends when you claim the project. To continue managing it,
  copy the setup prompt from the claim confirmation page and enter it
  in your AI coding agent, or
  [connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven).
- **Aiven Console:** On the claim confirmation page, click
  **Open Console** to manage your PostgreSQL service or create
  additional Aiven services.

{/* TODO: Resolve the discrepancy between the Console copy
   "Your agent stays connected" and temporary token behavior.
   Verify post-claim agent authentication, database connectivity,
   setup prompt, and final Console labels. */}

## Limits and expiration

| Limit | Value |
| --- | --- |
| Supported service | Aiven for PostgreSQL |
| Services per claimable project | 1 |
| Project claim deadline | 12 hours from project creation |
| Claim link lifetime | Up to 30 minutes |
| Hosting location | EU |

Aiven selects the service plan, cloud provider, and region for your
claimable database.

To create other Aiven service types or choose a specific cloud
provider or region, you need an Aiven account.
[Connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven)
to create services in your Aiven projects.

{/* TODO: Confirm whether the proposed 60-minute build window applies
   at launch. Add the launch service plan and link to its specifications
   and pricing once confirmed. */}

## Troubleshoot claimable projects

| Issue | What to do |
| --- | --- |
| Your agent can't create a project. | Ask your agent to check the error before retrying. |
| Aiven has reached its limit for unclaimed projects. | Ask your agent to retry after the interval specified by Aiven. |
| Claimable projects are unavailable. | [Create an Aiven account](https://console.aiven.io/signup) and [connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven). |
| The database connection fails while the service is starting. | Ask your agent to retry the connection without creating another project. |
| The claim link is missing or has expired. | Ask your agent for a new claim link before the project expires. |
| Your agent can't retrieve a claim link. | Ask your agent to check whether the project has expired or has already been claimed. |
| The project has expired. | You can't claim an expired project. Ask your agent to create a new claimable project. |
| You're signed in with a different email address. | Sign in using the email address associated with the project. |
| You provided an incorrect email address when creating the project. | Ask your agent to create a project with the correct email address. |
| You don't have permission to claim the project. | Verify that you have the organization admin role in the organization where you want to claim the project. |
| You can't find the claimed project. | In the [Aiven Console](https://console.aiven.io/), sign in with the account you used to claim the project and select the organization where you claimed it. |
| Your agent can't manage the claimed project. | [Connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven) using the account you used to claim the project. |

{/* TODO: Validate error scenarios and recovery steps in supported AI coding
   agents and the Aiven Console. Verify that users and agents can distinguish
   between expired claim links, expired projects, and claimed projects.

   Verify the retry interval returned when Aiven reaches its limit for
   unclaimed projects. PR #8 instructs the agent to wait one minute,
   whereas the backend review identified a Retry-After value of 300
   seconds. Align the skill with the API behavior.

   Verify the recovery behavior for expired projects, including whether
   their data is permanently deleted. */}

<RelatedPages/>

- [Build with AI agents](/docs/ai-features/agent-setup)
- [Aiven for PostgreSQL](/docs/products/postgresql)
- [Aiven MCP server](/docs/tools/mcp-server)

{/* TODO: Add a related link to the pgvector documentation once
   extension availability on the launch service plan is confirmed. */}
