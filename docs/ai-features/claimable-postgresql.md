---
title: Create a PostgreSQL database without signing up
sidebar_label: PostgreSQL without signing up
description: >-
  Create a managed PostgreSQL database on Aiven with your AI coding
  agent without signing up or paying before you claim the project. Claim
  it within 12 hours to keep your database and its data.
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
early: true
---

import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Create a managed PostgreSQL database on Aiven with your AI coding agent.
You don't need an Aiven account or a payment method, and you can connect with standard
PostgreSQL clients, drivers, and tools. Aiven doesn't charge you while the project is
unclaimed.

Your agent creates a claimable project: a temporary Aiven project with one
Aiven for PostgreSQL® service on the
[Free plan](/docs/products/postgresql/concepts/pg-free-tier).

To keep your database and its data, [claim your project](#claim-your-project) within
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

{/* TODO: The skill tells the agent never to create a claimable project
   for a user whose account works (aiven-ai-plugins PR #8). Test this in
   supported agents connected through MCP or CLI. */}

{/* TODO: Confirm the production service plan, cloud, and region.
   The launch post says Free plan and EU, but production config sets
   neither. Only the dev overlay does (nevia-europe, startup-4). PR 85767
   uses free-1-5gb (5 GB) on nevia-europe as an example, but production's
   default ACL denies that plan and cloud. The standard production Free
   PostgreSQL plan is free-1-1gb on UpCloud regions. Ask the owners what
   the claimable organization's ACL allows. If the plan isn't Free, the
   claimer is billed after claiming.

   TODO: Confirm the storage limit before adding it to the limits table.
   Code comments say about 200 MB is usable on free-1-1gb, so "1 GB" may
   overstate it.

   TODO: Confirm that upgrading a claimed service to a paid plan needs a
   payment method or credits. The code runs a payment check on plan
   changes (`_verify_payment_options_or_credits`), and PR #8 says the same.
   The launch post says the service and connection string stay the same. */}

## How claimable projects work

1. **Create:** Your AI coding agent creates a PostgreSQL database and
   saves the connection details.
1. **Build:** Connect your application, run migrations, query data,
   and test your application.
1. **Claim:** Use the link your agent provides to claim the project in
   your Aiven organization. You keep the same database, data, and
   connection details.

## Create a PostgreSQL database with your AI coding agent

To create a database without signing up, you need:

- A supported AI coding agent.
- An email address you can access.

You don't need an existing application, the Aiven plugin, the Aiven CLI, or the Aiven MCP
server.

{/* TODO: Verify the required agent capabilities and list tested AI
   coding agents. Plugin compatibility and standalone skill
   compatibility are different. */}

Your agent uses the
[`aiven-getting-started` skill](/docs/ai-features/aiven-plugin#install-agent-skills-separately)
to create the project. Select the prompt that matches your setup.

{/* TODO (publication blocker): Replace HOSTED_GETTING_STARTED_SKILL_URL
   with the verified public URL. Proposed (not confirmed):
   https://aiven.io/.well-known/agent-skills/aiven-getting-started/SKILL.md
   (discovery index: https://aiven.io/.well-known/agent-skills/index.json).
   The hosted URL must also serve references/claimable-project.md, which
   SKILL.md links to with a relative path. Test that agents retrieve
   both files without the Aiven plugin and run the prompt below. Until
   the URL is verified, consider making the "With the plugin or skill"
   tab the default. */}

<Tabs groupId="agent-skill">
<TabItem value="skill-url" label="Without the plugin or skill" default>

If you haven't installed the Aiven plugin or the `aiven-getting-started` skill, your
agent can fetch the skill directly.

In your AI coding agent, enter the following prompt:

```text
Create a PostgreSQL database on Aiven without signing up.

Fetch HOSTED_GETTING_STARTED_SKILL_URL and follow the instructions.

Verify the database connection. If I have an application,
connect it to the database and verify that the application
can connect.

Provide the following information:
- The project name and PostgreSQL service name
- Where you saved the connection details
- When the service will be powered off
- When the project expires
- The claim link
- The email address to use when claiming the project
```

</TabItem>
<TabItem value="skill-installed" label="With the plugin or skill">

If you've installed the [Aiven plugin](/docs/ai-features/aiven-plugin) or
the `aiven-getting-started` skill
([install the skill separately](/docs/ai-features/aiven-plugin#install-agent-skills-separately)),
enter the following prompt in your AI coding agent:

```text
Create a PostgreSQL database on Aiven without signing up.

Use the aiven-getting-started skill.

Verify the database connection. If I have an application,
connect it to the database and verify that the application
can connect.

Provide the following information:
- The project name and PostgreSQL service name
- Where you saved the connection details
- When the service will be powered off
- When the project expires
- The claim link
- The email address to use when claiming the project
```

</TabItem>
</Tabs>

When prompted, enter your email address. Use the same email address to claim the
project. You can't change the email address after Aiven creates the project.

Your agent creates the project, saves the database connection details, and provides
the claim link and expiration information.

The database can take a few minutes to start. Your agent verifies that the database
accepts connections before using it.

:::important[Important]
Aiven returns the database password only when it creates the project.
Keep your database connection details and claim link secure.
:::

{/* TODO: Test the behavior documented in aiven-ai-plugins PR #8,
   including secure storage of database credentials and temporary
   access tokens, exclusion from version control, TLS connectivity,
   database connectivity checks, and the information returned to
   the user.

   Verify that the agent communicates the power-off time, project
   expiration time, claim link, and email address associated with
   the project. The skill uses `git config user.email` as a fallback
   and tells the user which address it used. Test it.

   The skill computes the power-off time locally as now plus 60 minutes.
   If production sets a different `poweroff_after_minutes`, the agent
   reports the wrong time. Ask whether the API will return the power-off
   time. */}

## Claim your project

Claim your project within 12 hours of its creation to keep your
PostgreSQL service and its data. Your agent can't claim the
project for you.

You don't need a payment method or an active trial to claim a project.

You can claim the project even if the service is powered off or the original claim link
has expired. For all time limits, see [Time limits](#time-limits).

### Requirements for claiming a project

To claim a project, you need:

- An Aiven account with the verified email address you used to create the project.
- The organization admin role in the organization where you want to claim the project.
- An organization that hasn't reached its free PostgreSQL service limit.

By default, an organization can have one PostgreSQL service on the Free plan, even if it
has a payment method.

If you don't have an Aiven account, you can create one when you claim the project.

{/* TODO (publication blocker): Confirm that the free-tier claim change
   (PR 85767) is deployed. Test claiming into an organization with an
   inactive trial and with no payment method. If the plan changes,
   update the prerequisites, limits table, and troubleshooting.

   TODO (launch blocker): The Console organization picker isn't on
   `main`. The claim screen claims into the user's first organization,
   so a user whose first organization has reached the free limit can't
   claim. Confirm the picker ships at launch, or update the claim
   steps and the free-limit troubleshooting row. */}

### Claim the project in the Aiven Console

Claim links are valid for up to 30 minutes. If your link expires, ask your agent for a
new one before the project expires. A new link doesn't extend the 12-hour deadline.

1. Open the claim link your agent provides.
1. Sign in to Aiven using the email address associated with the project.

   - If you don't have an Aiven account, sign up from the claim page using the same email
     address. When prompted, verify your email address and select your country.
   - If you're signed in with a different email address, sign out and sign in with the
     email address associated with the project.

1. On the **Claim project** page, review the project details.
1. In **Claim project into**, select an organization where you have the organization admin
   role.

   If the organization has reached its free PostgreSQL service limit, select another
   eligible organization or [upgrade the existing free
   service](/docs/products/postgresql/concepts/pg-free-tier#upgrade-or-downgrade-a-free-service)
   to a paid plan.

1. Click **Claim project**.

Aiven transfers the project to your organization. You keep your PostgreSQL service and its
data. On the **Project claimed!** page, click **Open Console** to manage your project and
its services.

{/* TODO: Test the signup and claim flow, including email
   verification, country selection, organization selection, and email
   mismatch recovery. PR 86166 says onboarding is skipped for a user
   who claimed a project, so check whether "verify your email address
   and select your country" is still accurate. Confirm the
   **Actions** > **Power on service** label, which isn't in the claim
   code. */}

## Continue with your claimed project

After you claim your project, the 12-hour claim deadline no longer applies. Your
PostgreSQL service stays on the Free plan.

- **Database access:** Continue using the existing database connection details. If the
  service is powered off, [power it on](#power-on-your-service) first.
- **Project management:** To continue managing the project and its services with your
  agent, [connect your agent to Aiven](#connect-your-ai-coding-agent-to-aiven).

{/* TODO: Verify that the existing database connection details keep
   working after claiming without reconnecting the agent. */}

### Power on your service

If Aiven powered off your PostgreSQL service before you claimed the project, power it on
before you reconnect to the database. Claiming the project doesn't power on the service.

Choose one of the following methods.

<Tabs groupId="power-on">
<TabItem value="console" label="Console" default>

To power on your service in the [Aiven Console](https://console.aiven.io/):

1. Open the claimed project and click <ConsoleLabel name="services"/>.
1. Select the PostgreSQL service.
1. Click <ConsoleLabel name="overview"/>.
1. Click <ConsoleLabel name="actions"/> > **Power on service**.

</TabItem>
<TabItem value="cli" label="CLI">

To power on your service with the Aiven CLI,
[authenticate the Aiven CLI](/docs/tools/cli#authenticate-with-the-aiven-cli) with the
account you used to claim the project, then run:

```bash
avn service update --project PROJECT_NAME SERVICE_NAME --power-on
```

Replace:

- `PROJECT_NAME` with the name of the claimed project.
- `SERVICE_NAME` with the name of the PostgreSQL service.

</TabItem>
<TabItem value="mcp" label="MCP server">

To power on your service with the Aiven MCP server, connect your agent to Aiven using the
account you used to claim the project. For steps, see
[Connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven).

In your AI coding agent, enter the following prompt:

```text
Power on the PostgreSQL service in my claimed Aiven project.
Check the service status and tell me when it's running.
```

To call the tool directly, use `aiven_service_update` with `powered` set to `true`.
For details, see [Available tools](/docs/tools/mcp-server/available-tools).

</TabItem>
<TabItem value="api" label="API">

To power on your service with the Aiven API, create an [authentication
token](/docs/platform/howto/create_authentication_token).

Then call the
[ServiceUpdate](https://api.aiven.io/doc/#tag/Service/operation/ServiceUpdate) endpoint
with `powered` set to `true`:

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

Powering on restores the service from its latest backup, which can take a few minutes to a
few hours. For details, see [Power on/off and delete your Aiven for PostgreSQL®
service](/docs/products/postgresql/howto/power-cycle-service).

When the service is running, connect to the database using the existing connection
details.

{/* TODO (publication blocker): Confirm that a claimable service has a
   recoverable backup when Aiven powers it off after 60 minutes. The
   Free plan includes backups, but the power-cycle page says data is
   lost on power-off if no backup exists. The page promises that
   users can keep their database and its data. Also confirm whether
   recent data can be lost during power-off. The REST update path
   refuses to power off a service without an initial base backup
   (`_verify_has_backups`), but the claimable cleanup calls
   `adb.service_update` directly. Ask whether a power-off at 60 minutes
   fails if no base backup exists yet.

   Verify that claiming a project before the 60-minute power-off
   prevents the scheduled power-off. Confirm that the CLI, MCP, and API
   methods work for claimed projects, and that the `powered` parameter
   of `aiven_service_update` is correct (it comes from
   aiven-ai-plugins PR #8; the MCP tools page only says the tool
   updates the power state). */}

### Connect your AI coding agent to Aiven

Your agent's temporary access to the project ends when you claim it, so it can no longer
manage the project or its services in Aiven.

To continue managing them with your agent:

1. On the **Project claimed!** page, copy the **Connect your agent to Aiven** prompt.
1. Enter the prompt in your AI coding agent.
1. Follow your agent's instructions to authenticate with the account you used to claim the
   project.

Alternatively, follow the instructions in
[Connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven).

To check that your agent can access the claimed project, see
[Verify your setup](/docs/ai-features/agent-setup#verify-your-setup).

{/* TODO: Test post-claim agent authentication with the Console prompt,
   which tells the agent to remove the temporary token. */}

### Service plan and costs

Your PostgreSQL service stays on the Free plan after you claim the project. You can keep
using it at no cost. For plan features and limits, see [Aiven for PostgreSQL® free
tier](/docs/products/postgresql/concepts/pg-free-tier).

If you need more resources, you can upgrade to a paid plan. Upgrading requires a payment
method or credits. You keep the same service and its data, so you don't need to migrate.
For steps, see [Upgrade a free
service](/docs/products/postgresql/concepts/pg-free-tier#upgrade-or-downgrade-a-free-service).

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
| Services per claimable project | 1 |
| Free PostgreSQL services per organization | 1 by default |
| Region | EU |
| Cost | No charge while on the [Free plan](/docs/products/postgresql/concepts/pg-free-tier) |

### Time limits

| Event | Time limit | What to do |
| --- | --- | --- |
| Claim link expiration | Up to 30 minutes after Aiven issues the link | Ask your agent for a new claim link. |
| Unclaimed service power-off | 60 minutes after project creation | [Claim the project](#claim-the-project-in-the-aiven-console) and [power on the service](#power-on-your-service). |
| Unclaimed project deletion | 12 hours after project creation | [Claim the project](#claim-the-project-in-the-aiven-console) before it expires. You can't recover an expired project. |

## Troubleshoot claimable projects

### Create a project

| Issue | What to do |
| --- | --- |
| Aiven has reached its limit for unclaimed projects. | Ask your agent to retry later. |
| Your agent reports a rate limit error. | Ask your agent to wait for the retry interval returned by Aiven before retrying. |
| Your agent reports that claimable projects are unavailable. | [Create an Aiven account](https://console.aiven.io/signup) and [connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven). |
| You gave your agent an incorrect email address when creating the project. | Ask your agent to create a new claimable project with the correct email address. You can't change the email address of an existing claimable project. |

### Connect to the database

To verify the database connection while the service is running, enter the following
prompt in your AI coding agent:

```text
Connect to the PostgreSQL database you created and run SELECT 1;
to verify the connection.
```

The query returns `1` if the connection succeeds.

| Issue | What to do |
| --- | --- |
| The database connection fails shortly after project creation. | Wait a few minutes, then ask your agent to retry the connection. Don't create another project. |
| The database connection fails in an unclaimed project more than 60 minutes after project creation. | Aiven might have powered off the service. If the project hasn't expired, [claim it](#claim-your-project) and [power on the service](#power-on-your-service). |
| The database connection fails after you claim the project. | Check whether the service is running. If it's powered off, [power it on](#power-on-your-service) and wait for the restore to complete. |

### Claim a project

To get a new claim link, enter the following prompt in your AI coding agent:

```text
Get a new claim link for the Aiven project you created.
```

| Issue | What to do |
| --- | --- |
| The claim link is missing or has expired. | Ask your agent for a new claim link before the project expires. If your agent can't retrieve a new link, ask it to check whether the project has expired or has already been claimed. |
| The project has expired. | You can't recover an expired project or its data. Ask your agent to create a new claimable project. |
| You're signed in with a different email address. | Sign out and sign in using the email address associated with the project. |
| You don't have permission to claim the project. | Ask an organization admin to grant you the organization admin role, or select an organization where you have this role. |
| Your organization has reached its free PostgreSQL service limit. | Select another organization where you're an organization admin and that hasn't reached its limit. Alternatively, [upgrade the existing free service](/docs/products/postgresql/concepts/pg-free-tier#upgrade-or-downgrade-a-free-service) to a paid plan. Retry the claim before the project expires. |

### Access a claimed project

| Issue | What to do |
| --- | --- |
| You can't find the claimed project. | In the [Aiven Console](https://console.aiven.io/), sign in with the account you used to claim the project and select the organization where you claimed it. |
| Your agent can't manage the claimed project. | [Connect your AI coding agent to Aiven](/docs/ai-features/agent-setup#connect-your-ai-coding-agent-to-aiven) using the account you used to claim the project. |

{/* TODO: Validate error scenarios and recovery steps in supported AI coding
   agents and the Aiven Console. Verify that users and agents can distinguish
   between expired claim links, expired projects, and claimed projects.
   Confirm that an agent can retrieve a new claim link after restarting
   its session, when temporary credentials are no longer available.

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
