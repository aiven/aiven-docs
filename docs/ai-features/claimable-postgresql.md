---
title: Create a PostgreSQL database without signing up
sidebar_label: PostgreSQL without signing up
description: Create a managed PostgreSQL database on Aiven with your
  AI coding agent without signing up. Claim your project to keep
  your database and its data, and upgrade to a paid plan as your
  application grows.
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

import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Create a managed PostgreSQL database on Aiven with your AI coding agent without signing up or providing a payment method.

Your agent creates a _claimable project_: a temporary Aiven project
that contains one Aiven for PostgreSQL® service on the
[Free plan](/docs/products/postgresql/concepts/pg-free-tier).

You can connect to the database using standard PostgreSQL
clients, drivers, and tools.

While the project is unclaimed:

- Aiven powers off the service 60 minutes after project creation.
- Aiven permanently deletes the project and its data 12 hours
  after project creation.

To keep your database and its data,
[claim your project](#claim-your-project) before it expires.
If the service is powered off,
[power it on](#power-on-your-service) after claiming.

After you claim the project, you can upgrade the same service to a
paid plan if you need more resources.

:::note[Early availability]
Claimable PostgreSQL projects are in
[early availability](/docs/platform/concepts/service-and-feature-releases#early-availability-).
:::

{/* TODO (publication blocker): Verify the 60-minute power-off,
   12-hour deadline, and 30-minute claim link values in production
   (depends on aiven-core PR 86086). Verify that claiming before
   60 minutes prevents the power-off. */}

{/* TODO: Confirm the production service plan, cloud, and region.
   The free-tier claim backend change (PR 85767) uses free-1-5gb
   (5 GB disk) on nevia-europe as an example, while the Free plan page
   says 1 GB. Dev configuration still uses startup-4, and production
   has no entry. Confirm that the standard PostgreSQL Free plan features
   and limits apply to claimable services, and that users can upgrade a
   claimed service to a paid plan without migrating their data. If the
   plan is confirmed, restore in the introduction: "Aiven doesn't charge
   you while the project is unclaimed", and in the description:
   "without signing up or paying before claiming your project".
   Add the storage limit to the limits table. */}

## How claimable projects work

1. **Create:** Your AI coding agent creates a claimable project
   with one PostgreSQL service.
1. **Build:** Connect your application to the database, create schemas,
   run migrations, query data, and test your application.
   If the project is still unclaimed, Aiven powers off the service
   60 minutes after project creation.
1. **Claim:** Within 12 hours of project creation, claim it into your
   Aiven organization using the link your agent provides. Your agent
   can't do this for you. You can claim the project even if the
   service is powered off.
1. **Continue:** Keep using the database with the same connection
   details. If the service is powered off,
   [power it on](#power-on-your-service) first.

## Create a PostgreSQL database with your AI coding agent

To create a database without signing up, you need:

- A supported AI coding agent
- An email address you can access

The [`aiven-getting-started` skill](/docs/ai-features/aiven-plugin#what-the-plugin-includes)
guides your AI coding agent through creating a claimable project
without an Aiven account.

You don't need to install the Aiven plugin or the skill before you
start. You also don't need an existing application, the Aiven CLI, or
the Aiven MCP server. If you prefer, you can
[install the skill separately](/docs/ai-features/aiven-plugin#install-agent-skills-separately).

{/* TODO: Verify the required agent capabilities and list tested AI
   coding agents. Plugin compatibility and standalone skill
   compatibility are different. */}

If your AI coding agent is already connected to your Aiven account
through the Aiven MCP server or Aiven CLI, it creates services in
your existing projects instead of creating a claimable project.

If you have an Aiven account but haven't connected your agent,
[connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven).

{/* TODO: Test in supported agents that an agent connected to Aiven
   through MCP or CLI uses the account and doesn't create a claimable
   project (aiven-ai-plugins PR #8). */}

{/* TODO (publication blocker): Replace HOSTED_GETTING_STARTED_SKILL_URL
   with the verified public URL. Proposed (not confirmed):
   https://aiven.io/.well-known/agent-skills/aiven-getting-started/SKILL.md
   (discovery index: https://aiven.io/.well-known/agent-skills/index.json).
   The hosted URL must also serve references/claimable-project.md, which
   SKILL.md links to with a relative path. Test that agents retrieve
   both files without the Aiven plugin and run the prompt below. */}

In your AI coding agent, enter one of the following prompts:

<Tabs groupId="agent-skill">
<TabItem value="skill-installed" label="Skill or plugin installed" default>

If you installed the `aiven-getting-started` skill or the
[Aiven plugin](/docs/ai-features/aiven-plugin), enter the following prompt:

```text
Create a PostgreSQL database on Aiven without signing up.
Use the aiven-getting-started skill.
If I have an application, connect it to the database and verify
the connection.
Tell me when the service will be powered off, when the project
expires, how to claim it, and which email address to use
when claiming it.
```

</TabItem>
<TabItem value="skill-url" label="Skill or plugin not installed">

Your agent can fetch the `aiven-getting-started` skill and follow it.
Enter the following prompt:

```text
Create a PostgreSQL database on Aiven without signing up.
Fetch HOSTED_GETTING_STARTED_SKILL_URL and follow the instructions.
If I have an application, connect it to the database and verify
the connection.
Tell me when the service will be powered off, when the project
expires, how to claim it, and which email address to use
when claiming it.
```

</TabItem>
</Tabs>

When prompted, enter your email address. Use the same email address to
claim the project. You can't change the address after Aiven creates
the project.

Your agent creates the project and provides:

- Project name and PostgreSQL service name
- Location of the saved database connection details, such as a
  `.env` file
- Service power-off date and time
- Project expiration date and time
- Claim link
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
   the user.

   Verify that the agent communicates the power-off time, project
   expiration time, claim link, and email address associated with
   the project, including when it uses the Git email fallback. */}

## Claim your project

Claim your project within 12 hours of its creation to keep your
PostgreSQL service and its data. Your agent can't claim the
project for you.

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
  limit. By default, an organization can have one PostgreSQL service
  on the Free plan, even if it has a payment method.

You don't need a payment method or an active trial to claim a project.

Claim links are valid for up to 30 minutes. If your link expires,
ask your agent for a new claim link before the project expires.
Requesting a new claim link doesn't extend the time before Aiven
powers off the service or deletes the project.

{/* TODO (publication blocker): Confirm the Free plan as the launch
   configuration and that the free-tier claim change (PR 85767) is
   deployed. Test claiming into an organization with an inactive trial
   and with no payment method. If the plan changes, update the
   prerequisites, limits table, and troubleshooting.

   TODO (launch blocker): The Console organization picker isn't on
   `main`. The claim screen claims into the user's first organization,
   so a user whose first organization has reached the free limit can't
   claim. Confirm the picker ships at launch, or update the claim
   steps and the free-limit troubleshooting row. */}

1. Open the claim link provided by your agent.
1. If you're not already signed in, sign in to Aiven using the
   email address associated with the project.

   If you don't have an Aiven account, sign up from the claim page
   using the same email address. When prompted, verify your email
   address and select your country.

   If you're signed in with a different email address, sign out
   and sign in using the email address associated with the project.

1. On the **Claim project** page, review the project details.
1. In **Claim project into**, select an organization where you
   have the organization admin role.

   If the organization has reached its free PostgreSQL service
   limit, select another organization where you have this role, or
   [upgrade the existing free service](/docs/products/postgresql/concepts/pg-free-tier#upgrade-or-downgrade-a-free-service)
   to a paid plan.
1. Click **Claim project**.

Aiven transfers the project to your organization. You keep your
PostgreSQL service and its data. You can view the claimed project
in the [Aiven Console](https://console.aiven.io/).

{/* TODO: Test the confirmed signup and claim flow, including
   mandatory email verification, country selection, organization
   selection, email mismatch recovery, and final Console labels,
   including **Actions** > **Power on service**, which isn't in the
   claim code. */}

## Continue with your claimed project

After you claim your project:

- The 12-hour claim deadline no longer applies.
- Your database connection details remain unchanged.

### Connect your AI coding agent to Aiven

Your agent's temporary access to the project ends when you claim it,
so it can no longer manage the project or its services in Aiven.
To continue managing them with your agent, copy the
**Connect your agent to Aiven** prompt from the **Project claimed!**
page and enter it in your agent. Alternatively,
[connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven).

You don't need to connect your agent to your Aiven account to
continue using the existing database connection details.

{/* TODO: Verify that the existing database connection details keep
   working after claiming without reconnecting the agent. */}

### Power on your service

If Aiven powered off your PostgreSQL service before you claimed the
project, power it on before you connect to the database again.
Claiming doesn't power it on automatically.

To power on your service, choose one of the following methods.

<Tabs groupId="power-on">
<TabItem value="console" label="Console" default>

Sign in to the [Aiven Console](https://console.aiven.io/), then:

1. Open the claimed project and click <ConsoleLabel name="services"/>.
1. Select the PostgreSQL service.
1. Click <ConsoleLabel name="overview"/>.
1. Click <ConsoleLabel name="actions"/> > **Power on service**.

</TabItem>
<TabItem value="cli" label="CLI">

Authenticate the [Aiven CLI](/docs/tools/cli/service-cli#avn-cli-service-update)
with the account you used to claim the project, then run:

```bash
avn service update --project PROJECT_NAME SERVICE_NAME --power-on
```

Replace:

- `PROJECT_NAME` with the name of the claimed project.
- `SERVICE_NAME` with the name of the PostgreSQL service.

</TabItem>
<TabItem value="mcp" label="MCP server">

First,
[connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven).
Then, with the [Aiven MCP server](/docs/tools/mcp-server/available-tools),
ask your agent to power on the service or call `aiven_service_update`
with `powered` set to `true`.

</TabItem>
<TabItem value="api" label="API">

Create an [authentication token](/docs/platform/howto/create_authentication_token).
Then, with the [Aiven API](/docs/tools/api), call the
[ServiceUpdate](https://api.aiven.io/doc/#tag/Service/operation/ServiceUpdate)
endpoint with `powered` set to `true`:

```bash
curl --request PUT \
  --url https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME \
  --header "Authorization: Bearer API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{"powered": true}'
```

Replace:

- `PROJECT_NAME` with the name of the claimed project.
- `SERVICE_NAME` with the name of the PostgreSQL service.
- `API_TOKEN` with your authentication token.

</TabItem>
</Tabs>

Powering on restores the service from its latest backup, which can take
a few minutes to a few hours. For details, see
[Power on/off and delete your Aiven for PostgreSQL® service](/docs/products/postgresql/howto/power-cycle-service).

When the service is running, connect to the database using the
existing connection details.

{/* TODO (publication blocker): Confirm that a claimable service has a
   recoverable backup when Aiven powers it off after 60 minutes. The
   Free plan includes backups, but the power-cycle page says data is
   lost on power-off if no backup exists. The page promises that
   users can keep their database and its data.

   Verify that claiming a project before the 60-minute power-off
   prevents the scheduled power-off. Confirm that the CLI, MCP, and API
   methods work for claimed projects, and that the `powered` parameter
   of `aiven_service_update` is correct (it comes from
   aiven-ai-plugins PR #8; the MCP tools page only says the tool
   updates the power state). */}

### Manage your project in the Aiven Console

To manage your project and its services, click **Open Console**
on the **Project claimed!** page. Alternatively, sign in to the
[Aiven Console](https://console.aiven.io/), select the
organization where you claimed the project, and open the project.

{/* TODO: Resolve the discrepancy between the Console copy
   "Your agent stays connected" and temporary token behavior.
   Verify post-claim agent authentication, database connectivity,
   setup prompt, and final Console labels. */}

### Service plan and costs

Your PostgreSQL service stays on the Free plan after you claim the
project. You can keep using it at no cost. For plan features and
limits, see
[Aiven for PostgreSQL® free tier](/docs/products/postgresql/concepts/pg-free-tier).

If you need more resources, you can upgrade to a paid plan. You keep
the same service and its data, so you don't need to migrate. For steps,
see [Upgrade a free service](/docs/products/postgresql/concepts/pg-free-tier#upgrade-or-downgrade-a-free-service).

{/* TODO: Confirm pricing after claiming and verify database
   connectivity and data retention after claiming.

   TODO: Confirm with the service owners that the connection string
   stays the same after a plan upgrade before documenting it. The code
   shows a plan change updates the existing service record, but this
   isn't tested.

   TODO: Ask the service owners before documenting these blog claims:
   (1) Is the automatic power-off clean, does a backup exist before the
   first 60 minutes, and does powering off keep all data? (2) Does a
   Free plan service need credits or a payment method to power on? If
   it does, update the "no payment method" statements in Claim your
   project and the power-on instructions. (3) Can powering on place a
   Free or Developer service in a different cloud or region? Don't
   state that the service stays in the EU until this is confirmed. */}

## Limits and expiration

| Limit | Value |
| --- | --- |
| Supported service | Aiven for PostgreSQL |
| Service plan | Free |
| Cost | No charge while on the Free plan |
| Services per claimable project | 1 |
| Free PostgreSQL services per organization | 1 by default |
| Unclaimed service power-off | 60 minutes from project creation |
| Unclaimed project lifetime (claim deadline) | 12 hours from project creation |
| Claim link lifetime | Up to 30 minutes |
| Hosting location | EU |

Aiven selects the service plan, cloud provider, and region for your
claimable database. To create other service types or choose a cloud
provider or region, you need an Aiven account.

## Troubleshoot claimable projects

| Issue | What to do |
| --- | --- |
| Your agent can't create a project. | Ask your agent to identify the cause of the error and retry if appropriate. |
| Aiven has reached its limit for unclaimed projects. | Ask your agent to retry later. |
| Your agent reports a rate limit error. | Ask your agent to wait for the retry interval returned by Aiven before retrying. |
| Your agent reports that claimable projects are unavailable. | [Create an Aiven account](https://console.aiven.io/signup) and [connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven). |
| The database connection fails in an unclaimed project more than 60 minutes after project creation. | Aiven might have powered off the service. If the project hasn't expired, claim it and [power on the service](#power-on-your-service). |
| The database connection fails shortly after project creation. | Wait a few minutes, then ask your agent to retry the connection. Don't create another project. |
| The claim link is missing or has expired. | Ask your agent for a new claim link before the project expires. If your agent can't retrieve a new link, ask it to check whether the project has expired or has already been claimed. |
| The project has expired. | You can't recover an expired project or its data. Ask your agent to create a new claimable project. |
| You're signed in with a different email address. | Sign out and sign in using the email address associated with the project. |
| You gave your agent an incorrect email address when creating the project. | Ask your agent to create a new claimable project with the correct email address. |
| You don't have permission to claim the project. | Ask an organization admin to grant you the organization admin role, or select an organization where you have this role. |
| Your organization has reached its free PostgreSQL service limit. | Select another organization where you're an organization admin and that hasn't reached its limit. Alternatively, [upgrade the existing free service](/docs/products/postgresql/concepts/pg-free-tier#upgrade-or-downgrade-a-free-service) to a paid plan. Retry the claim before the project expires. |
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
- [Aiven plugin for AI coding agents](/docs/ai-features/aiven-plugin)
- [Aiven for PostgreSQL](/docs/products/postgresql)
- [Aiven MCP server](/docs/tools/mcp-server)

{/* TODO: Add a related link to the pgvector documentation once
   extension availability on the launch service plan is confirmed. */}
