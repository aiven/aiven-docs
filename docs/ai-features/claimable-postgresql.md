---
title: Create a PostgreSQL database without signing up
sidebar_label: PostgreSQL without signing up
description: >-
  Create a managed PostgreSQL database on Aiven with your AI coding
  agent without an Aiven account or a payment method. Claim the project
  within 12 hours to keep your database.
keywords:
  - PostgreSQL
  - Postgres
  - PostgreSQL database
  - PostgreSQL without signing up
  - PostgreSQL without an account
  - temporary PostgreSQL database
  - AI coding agent
  - claimable project
  - Aiven for PostgreSQL
  - Aiven plugin
early: true
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Create a managed PostgreSQL database on Aiven with your AI coding agent without an Aiven account or a payment method.

Your agent creates a claimable project: a temporary Aiven project with
one Aiven for PostgreSQL® service on the
[Free plan](/docs/products/postgresql/concepts/pg-free-tier).
Aiven doesn't charge you while the project is unclaimed.

You can connect to the database using standard PostgreSQL clients,
drivers, and tools.

To keep your database, [claim your project](#claim-your-project) within
12 hours of creation.

If the project remains unclaimed, Aiven:

- Powers off the PostgreSQL service 60 minutes after project creation.
- Permanently deletes the project and its data 12 hours after project creation.

You can claim the project even if the service is powered off.

:::note[Early availability]
Claimable PostgreSQL projects are in
[early availability](/docs/platform/concepts/service-and-feature-releases#early-availability-).
:::

If you already have an Aiven account,
[connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven)
instead. Your agent can then create services in your own projects.

{/* TODO: Confirm the production service plan, region, pricing,
   and lifecycle limits (60 minutes, 12 hours, and 30 minutes)
   before publication. */}

## How claimable projects work

1. **Create:** Your AI coding agent creates a PostgreSQL database and
   saves the connection details.
1. **Build:** Connect your application, run migrations, query data,
   and test your application.
1. **Claim:** Use the link your agent provides to claim the project
   in your Aiven organization.

## Prerequisites

To create a database without signing up, you need:

- An AI coding agent that can make HTTP requests, save connection
  details to local files, and connect to a PostgreSQL database.
- An email address you can access.
- The `aiven-getting-started` skill, available through the
  [Aiven plugin](/docs/ai-features/aiven-plugin) or as a
  [standalone skill](/docs/ai-features/aiven-plugin#install-agent-skills-separately).

You don't need an existing application, an Aiven account,
the Aiven CLI, or an authenticated Aiven MCP connection.

{/* TODO: Verify the claimable PostgreSQL workflow in supported
   AI coding agents. */}

## Create a PostgreSQL database

{/* TODO: Confirm whether the Terms of Service acceptance
   introduced in PR 86226 needs to be documented. */}

Enter the following prompt in your AI coding agent:

```text
Create a PostgreSQL database on Aiven without signing up.

Use the aiven-getting-started skill.

Ask me which email address to use before creating the project.

Save the database connection details and temporary project
access token securely. Keep credentials out of the chat
and version control.

Verify the database connection using TLS. If I have an
application, connect it to the database and verify that
the application can connect.

Provide the following information:
- The project name and PostgreSQL service name
- Where you saved the connection details
- When the service powers off
- When the project expires
- The claim link
- When the claim link expires
- The email address to use when claiming the project

If you can't complete a step, explain why.
```

When prompted, enter your email address. Use the same email address
to claim the project. You can't change the email address after Aiven
creates the project.

Your agent creates the project, saves the database connection details
to local files excluded from version control, and tells you where
to find them. Your agent also provides the claim link and expiration
information.

The database can take a few minutes to start. Your agent verifies
that the database accepts connections before using it.

:::important[Important]
Aiven returns the database password only when it creates the project.

Keep your database connection details and temporary project access
token secure. Don't share them in the chat or commit them to version
control.

Keep your claim link secure.
:::

{/* TODO: Verify and document claimable PostgreSQL creation
   with agents that don't have the Aiven plugin or skill installed. */}

## Claim your project

Claim your project within 12 hours of creation to keep your PostgreSQL
service. Your agent can't claim the project for you.

To claim a project, you need:

- An Aiven account with the verified email address you used to
  create the project.
- The organization admin role in at least one Aiven organization.
- An organization that hasn't reached its Free plan service
  limit for PostgreSQL.

If you don't have an Aiven account, you can create one when
you claim the project.

You don't need a payment method or an active trial to claim a project
that contains only a PostgreSQL service on the Free plan.

You can claim the project even if the service is powered off.

Claim links are valid for up to 30 minutes. If your link expires,
ask your agent for a new one before the project expires.
A new link doesn't extend the project expiration time.

To claim your project:

1. Open the claim link your agent provides.
1. On the **Sign in or create an account** step, sign in or create
   an account using the email address associated with the project.

   If you're signed in with a different email address, sign out
   and sign in using the email address associated with the project.

1. On the **Claim project** page, review the project details.
   **Time left to claim** shows how long you have to claim the project.
1. Click **Claim project**.

Aiven transfers the project to an organization where you're an
organization admin.

On the **Project claimed!** page, click **Open Console** to
open the organization that contains your project and manage
its services.

{/* TODO: Verify the claim flow and Console labels in the release build.
   Update the claim procedure and organization-related troubleshooting
   if the organization picker becomes available. */}

## Continue with your claimed project

After you claim your project, the 12-hour deletion deadline
no longer applies. Your PostgreSQL service stays on the Free plan.

- **Database access:** Continue using the existing database connection
  details. If the service is powered off,
  [power it on](#power-on-your-service) first.
- **Project management:** To continue managing the project and its
  services with your agent,
  [connect your agent to Aiven](#connect-your-ai-coding-agent-to-aiven).

{/* TODO: Verify that database connection details remain unchanged
   after claiming and powering on. Test claims close to the
   automatic power-off deadline. */}

### Power on your service

If Aiven powered off your PostgreSQL service before you claimed
the project, power it on before connecting to the database.
Claiming the project doesn't power on the service.

To power on your service in the Aiven Console:

1. In your project, click <ConsoleLabel name="services"/>.
1. Select the PostgreSQL service.
1. Click <ConsoleLabel name="actions"/> > **Power on service**.

To power on the service with your AI coding agent,
[connect your agent to Aiven](#connect-your-ai-coding-agent-to-aiven)
using the account you used to claim the project, then enter
the following prompt:

```text
Power on the PostgreSQL service in my claimed Aiven project.
Check the service status and tell me when it's running.
```

When the service is running, connect to the database using
the existing connection details.

For CLI instructions and information about backup restoration, see
[Power on/off and delete your Aiven for PostgreSQL® service](/docs/products/postgresql/howto/power-cycle-service).

{/* TODO (publication blocker): Confirm backup availability and WAL
   archive behavior during automatic power-off. If data can be lost,
   document the risk before the database creation procedure.
   Verify payment requirements for powering on the service. */}

### Connect your AI coding agent to Aiven

Your agent's temporary project access token stops working when
you claim the project. Your database connection details remain
unchanged.

To continue managing your project and its services with your agent:

1. On the **Project claimed!** page, copy the
   **Connect your agent to Aiven** prompt.
1. Enter the prompt in your AI coding agent.
1. Follow your agent's instructions to authenticate with the
   account you used to claim the project.

Alternatively, follow the instructions in
[Connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven).

Make sure your agent removes the temporary project access token
without changing the database connection details.

To check that your agent can access the claimed project, see
[Verify your setup](/docs/ai-features/agent-setup#verify-your-setup).

### Service plan and costs

Your PostgreSQL service stays on the Free plan after you claim
the project. You can continue using it at no cost. For plan
features and limits, see
[Aiven for PostgreSQL® free tier](/docs/products/postgresql/concepts/pg-free-tier).

If you need more resources, you can upgrade to a paid plan.
For steps and billing requirements, see
[Upgrade a free service](/docs/products/postgresql/concepts/pg-free-tier#upgrade-or-downgrade-a-free-service).

{/* TODO: Verify data retention and connection details after
   upgrading a claimed service to a paid plan. */}

## Limits and expiration

{/* TODO: Add the service plan (Free) and region (EU) to the table
   after confirming the production configuration. */}

| Limit | Value |
| --- | --- |
| Service type | Aiven for PostgreSQL |
| Services per claimable project | 1 |
| Free PostgreSQL services per organization | 1 by default |
| Cost | No charge while on the [Free plan](/docs/products/postgresql/concepts/pg-free-tier) |

### Time limits

| Event | Time limit | What to do |
| --- | --- | --- |
| Claim link expiration | Up to 30 minutes after Aiven issues the link | Ask your agent for a new claim link before the project expires. |
| Unclaimed service power-off | 60 minutes after project creation | [Claim the project](#claim-your-project) and [power on the service](#power-on-your-service). |
| Unclaimed project deletion | 12 hours after project creation | [Claim the project](#claim-your-project) before it expires. You can't recover an expired project. |

## Troubleshoot claimable projects

### Create a project

| Issue | What to do |
| --- | --- |
| Your agent can't find the `aiven-getting-started` skill. | Install the [Aiven plugin](/docs/ai-features/aiven-plugin) or [install the skill separately](/docs/ai-features/aiven-plugin#install-agent-skills-separately), then retry. |
| Aiven has reached its limit for unclaimed projects. | Ask your agent to retry later. |
| Your agent reports a rate limit error. | Ask your agent to wait for the retry interval returned by Aiven before retrying. |
| Your agent reports that claimable projects are unavailable. | [Create an Aiven account](https://console.aiven.io/signup) and [connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven). |
| You gave your agent an incorrect email address when creating the project. | Ask your agent to create a new claimable project with the correct email address. You can't change the email address of an existing claimable project. |

### Connect to the database

To verify the database connection while the service is running,
enter the following prompt in your AI coding agent:

```text
Connect to the PostgreSQL database you created and run
the following query to verify the connection:

SELECT 1;
```

The query returns `1` if the connection succeeds.

| Issue | What to do |
| --- | --- |
| The database connection fails shortly after project creation. | Wait a few minutes, then ask your agent to retry the connection. Don't create another project. |
| The database connection fails in an unclaimed project more than 60 minutes after project creation. | Aiven might have powered off the service. If the project hasn't expired, [claim it](#claim-your-project) and [power on the service](#power-on-your-service). |
| The database connection fails after you claim the project. | Check whether the service is running. If it's powered off, [power it on](#power-on-your-service) and wait for it to start. |

### Claim a project

To get a new claim link, enter the following prompt in your
AI coding agent:

```text
Get a new claim link for the Aiven project you created.
```

| Issue | What to do |
| --- | --- |
| The claim link is missing or has expired. | Ask your agent for a new claim link before the project expires. If your agent can't retrieve a new link, ask it to check whether the project has expired or has already been claimed. |
| The project has expired. | You can't recover an expired project or its data. Ask your agent to create a new claimable project. |
| You're signed in with a different email address. | Sign out and sign in using the email address associated with the project. |
| You're not an organization admin in any organization. | Ask an organization admin to grant you the organization admin role. |
| The organization where Aiven claims your project has reached its Free plan service limit for PostgreSQL. | [Upgrade the existing free service](/docs/products/postgresql/concepts/pg-free-tier#upgrade-or-downgrade-a-free-service) in that organization to a paid plan, then retry the claim before the project expires. |

### Access a claimed project

| Issue | What to do |
| --- | --- |
| You can't find the claimed project. | In the [Aiven Console](https://console.aiven.io/), sign in with the account you used to claim the project. Check the organizations where you're an organization admin to find the project. |
| Your agent can't manage the claimed project. | [Connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven) using the account you used to claim the project. |

<RelatedPages/>

- [Build with AI agents](/docs/ai-features/agent-setup)
- [Aiven plugin for AI coding agents](/docs/ai-features/aiven-plugin)
- [Aiven for PostgreSQL](/docs/products/postgresql)
- [Aiven MCP server](/docs/tools/mcp-server)
