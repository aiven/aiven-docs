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
early: true
---

import RelatedPages from "@site/src/components/RelatedPages";

Create a managed PostgreSQL database on Aiven with your AI coding agent without signing up or providing a payment method.

Your agent creates a _claimable project_: a temporary Aiven project
that contains one Aiven for PostgreSQL® service on the
[Free plan](/docs/products/postgresql/concepts/pg-free-tier),
hosted in the EU.

You can connect your application to the database using standard
PostgreSQL clients, drivers, and tools.

To keep your database and its data,
[claim the project](#claim-your-project) within 12 hours of its creation.
Claiming transfers the project to your Aiven organization.
Aiven permanently deletes unclaimed projects and their data after this time.

:::note
Claimable PostgreSQL projects are in
[early availability](/docs/platform/concepts/service-and-feature-releases#early-availability-).
:::

{/* TODO: Verify the 12-hour claim deadline, 30-minute claim link
   lifetime, and EU hosting in the production configuration.
   PR #8 in aiven-ai-plugins documents the 12-hour deadline and EU
   hosting but describes the claim link lifetime as "a few minutes".
   Align the skill and documentation after verification. */}

{/* TODO: Confirm the production service plan, cloud, and region.
   The free-tier claim backend change uses free-1-5gb on nevia-europe as
   an example. Confirm that the standard PostgreSQL Free plan features
   and limits apply to claimable services, and that users can upgrade a
   claimed service to a paid plan without migrating their data. If the
   plan is confirmed, restore in the introduction: "Aiven doesn't charge
   you while the project is unclaimed", and in the description:
   "without signing up or paying before claiming your project". */}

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
   signing up, and state in the paragraph above which behavior wins. */}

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

1. When prompted, enter your email address.

   Use the same email address to claim the project. You can't change
   the address after Aiven creates the project.

Your agent creates the project and provides the following information:

- Project name and PostgreSQL service name
- Location of the saved database connection details
- Claim link
- Project expiration date and time
- Email address to use when claiming the project

The database can take a few minutes to start. Your agent checks
whether the database accepts connections before using it.

Aiven returns the database password only when it creates the project.
Keep your database connection details and claim link secure and
accessible for later use.

{/* TODO: Test the behavior documented in aiven-ai-plugins PR #8,
   including secure storage of database credentials and temporary
   access tokens, exclusion from version control, TLS connectivity,
   database connectivity checks, and the information returned to
   the user. Verify that the agent communicates the email address
   associated with the project, including when it uses the Git
   email fallback. */}

## Claim your project

Claim your project before it expires to keep your PostgreSQL service
and its data. Your agent can't claim the project for you.

Before using the database in production, claim the project and
review whether the
[Free plan limits](/docs/products/postgresql/concepts/pg-free-tier)
meet your application's requirements.

To claim a project, you need:

- An Aiven account with the verified email address associated with
  the project
- The organization admin role in the organization where you want
  to claim the project
- An organization that hasn't reached its free PostgreSQL service
  limit

You don't need a payment method or an active trial to claim a project.

By default, an Aiven organization can have one PostgreSQL service on
the Free plan. If your organization has reached this limit, you can't
claim the project into it, even if the organization has a payment
method. Select another organization where you have the organization
admin role.

{/* TODO (publication blocker): Confirm the Free plan as the launch
   configuration, and that the free-tier claim backend change is merged
   and deployed. That change lets users claim a project with only free
   services without a payment method, and refuses a claim that would
   take the destination organization over its free service limit.
   Verify the implementation against the product requirement confirmed
   by Cara on December 10, and test claiming into an organization with
   an inactive trial and with no payment method. If the launch plan
   isn't the Free plan, update the prerequisites, limits table, and
   troubleshooting accordingly.

   Confirmed by Cara on December 14: users can select another
   organization in the Console when claiming fails because of the
   free service limit. Verify the Console behavior and note that
   the Console defaults to the first organization. */}

Claim links are valid for up to 30 minutes. If your link expires,
ask your agent for a new claim link before the project expires.
Requesting a new claim link doesn't extend the project lifetime.

1. Open the claim link provided by your agent.
1. If you're not already signed in, sign in to Aiven using the
   email address associated with the project.

   If you don't have an Aiven account, sign up from the claim page
   using the same email address. When prompted, verify your email
   address and select your country.

   If you're signed in with a different email address, sign out
   and sign in using the email address associated with the project.

1. On the **Claim your agent's project** page, review the project details.
1. If prompted, select the organization to claim the project into.
   If your first organization has reached its free PostgreSQL service
   limit, select another organization where you're an organization admin.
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

Your PostgreSQL service remains on the Free plan after you claim the
project, and you can continue using it at no cost. Free plan limits
apply. For details, see
[Aiven for PostgreSQL® free tier](/docs/products/postgresql/concepts/pg-free-tier).

To move to a paid plan, see
[upgrade a free service](/docs/products/postgresql/concepts/pg-free-tier#upgrade-or-downgrade-a-free-service).

{/* TODO: Confirm pricing after claiming and verify database
   connectivity and data retention after claiming. */}

To manage your project and its services:

- **AI coding agent:** Your agent's temporary access to project
  management ends when you claim the project. To continue managing
  the project, copy the setup prompt from the claim confirmation
  page and enter it in your AI coding agent, or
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
| Service plan | Free |
| Cost | No charge while on the Free plan |
| Services per claimable project | 1 |
| Free PostgreSQL services per organization | 1 by default |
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
| Your agent can't create a project. | Ask your agent to identify the cause of the error and retry if appropriate. |
| Aiven has reached its limit for unclaimed projects. | Ask your agent to retry later. |
| Your agent reports a rate limit error. | Ask your agent to wait for the retry interval returned by Aiven before retrying. |
| Your agent reports that claimable projects are unavailable. | [Create an Aiven account](https://console.aiven.io/signup) and [connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven). |
| The database connection fails shortly after project creation. | Wait a few minutes, then ask your agent to retry the connection. Don't create another project. |
| The claim link is missing or has expired. | Ask your agent for a new claim link before the project expires. |
| Your agent can't retrieve a claim link. | Ask your agent to check whether the project has expired or has already been claimed. |
| The project has expired. | You can't claim an expired project. Ask your agent to create a claimable project. |
| You're signed in with a different email address. | Sign out and sign in using the email address associated with the project. |
| You gave your agent an incorrect email address when creating the project. | Ask your agent to create a project with the correct email address. |
| You don't have permission to claim the project. | Ask an organization admin to grant you the organization admin role, or select an organization where you have this role. |
| Your organization has reached its free PostgreSQL service limit. | On the claim page, select another organization where you're an organization admin and that hasn't reached its limit. You can retry the claim before the project expires. |
| You can't find the claimed project. | In the [Aiven Console](https://console.aiven.io/), sign in with the account you used to claim the project and select the organization where you claimed it. |
| Your agent can't manage the claimed project. | [Connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven) using the account you used to claim the project. |

{/* TODO: Validate error scenarios and recovery steps in supported AI coding
   agents and the Aiven Console. Verify that users and agents can distinguish
   between expired claim links, expired projects, and claimed projects.

   Verify the retry interval returned when Aiven reaches its limit for
   unclaimed projects. PR #8 instructs the agent to wait one minute,
   whereas the backend review identified a Retry-After value of 300
   seconds. Align the skill with the API behavior.
 */}

<RelatedPages/>

- [Build with AI agents](/docs/ai-features/agent-setup)
- [Aiven for PostgreSQL](/docs/products/postgresql)
- [Aiven MCP server](/docs/tools/mcp-server)

{/* TODO: Add a related link to the pgvector documentation once
   extension availability on the launch service plan is confirmed. */}
