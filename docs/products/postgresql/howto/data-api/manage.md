---
title: Manage Aiven for PostgreSQL® Data API
sidebar_label: Manage Data API
description: Check status, expose more databases, and remove the Data API.
early: true
---

import EarlyBadge from "@site/src/components/Badges/EarlyBadge";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

After you enable Data API, you can monitor it, expose more databases, and remove it for a database you no longer need.

:::note
Data API is in <EarlyBadge/>.
:::

To manage Data API, open your Aiven for PostgreSQL® service in the
[Aiven Console](https://console.aiven.io/login) and click
<ConsoleLabel name="datamanagement"/> > **Data API**.

## Check the status

Each database that you expose runs as an independent
[Aiven Runtime application](/docs/products/runtime). The **Data API** page shows a
**Status** chip for each database:

- **Deploying**: The application is deploying or applying a change. **API URL** shows
  **API building...**, and **Refresh cache** and the edit icons next to **JWKS URL** and
  **Audience** aren't available yet.
- **Running**: The application is healthy and serving requests. **API URL** shows the
  real endpoint, and **Refresh cache** and the edit icons become available.
- **Error**: The deployment failed. An error message appears at the top of the page. For
  next steps, see [Troubleshooting](#troubleshooting).
- **Disabled**: The underlying application is powered off. A warning message appears at
  the top of the page. For next steps, see [Troubleshooting](#troubleshooting).

## View the underlying Aiven Runtime app

After enabling Data API, the **Data API** page shows a **Runtime application** row with a
link to the dedicated app running PostgREST. Aiven deploys the app in the cloud and
region you chose when you set up Data API, and bills it separately. Aiven Runtime isn't
available in all clouds and regions yet. You can also find the app in your project's
**Runtime** list, tagged **Data API** for easy identification.

## Expose more databases

A Data API serves one database. To expose another database in the same service, select it
in the **Database** list and set up Data API for it. Each database keeps its own status,
API URL, and authentication settings.

## Rotate identity provider keys

Key rotation is automatic. Data API reads your IdP's public keys from the JWKS URL and
picks up rotated keys from the same URL, refreshing them about every 12 hours by
default. For more information, see
[Configure the JWKS URL](/docs/products/postgresql/howto/data-api/authentication#configure-the-jwks-url).

## Change authentication settings

To change the JWKS URL or audience, open the **Data API** page and select the database.
Next to **JWKS URL** or **Audience**, click the edit icon, enter the new value, and save.
If you change the JWKS URL, the console
[validates it](/docs/products/postgresql/howto/data-api/authentication#configure-the-jwks-url)
before saving. A confirmation message confirms the update. You don't need to remove Data
API to update these settings, but the edit icons are available only while the
application is running.

## Refresh the schema cache

Endpoints reflect the database schema captured when you enable Data API. They don't refresh
automatically when the schema changes. To pick up new or changed tables, click
**Refresh cache** on the **Data API** page. **Refresh cache** is available only while the
application is running. A confirmation message confirms the refresh. Refreshing updates
the PostgREST schema cache without restarting the service.

## Remove Data API

Remove Data API to stop serving endpoints for a database. On the **Data API** page,
click the database, then click **Remove Data API**. In the **Delete Data API**
confirmation dialog, click **Delete**. The endpoints stop responding after the underlying
Aiven Runtime application is deleted.

Removing Data API doesn't change the data in your database, but it permanently deletes
the Data API configuration for that database. To turn Data API back on for the same
database, set up the JWKS URL and audience again.

:::note
If you delete the PostgreSQL service, Aiven also deletes all associated Data API apps.
The apps are no longer accessible from the **Runtime** list or anywhere else.
:::

## Troubleshooting

### The service is still being provisioned

Setup is unavailable while the service is still being provisioned. Wait until the service
is **Running**, then enable Data API.

### The deployment fails

If the deployment fails, the setup dialog shows an error message and you can try again
without losing your entered values. If the issue persists, confirm that the service meets
the [prerequisites](/docs/products/postgresql/howto/data-api/get-started#prerequisites),
then remove and re-enable Data API.

### The selected cloud, region, or plan isn't available

If you select a cloud, region, or plan that doesn't support the Aiven Runtime application,
the setup dialog shows an error message instead of failing partway through. Select a
different cloud, region, or plan and try again.

### The underlying application is powered off

If someone powers off the [Aiven Runtime application](/docs/products/runtime) that
runs your Data API from the **Runtime** list, the **Data API** page shows a warning
message. Click **Go to app to power it on** in the warning, then power on the
application. Data API resumes once the application is running again.

### Endpoints don't reflect schema changes

Endpoints reflect the database schema captured when you enabled Data API, and don't
refresh automatically when the schema changes. A `GET` request to a new or changed
table can still succeed, but `POST`, `PATCH`, and `DELETE` requests to it fail with a
`404` error until you refresh the cache. To pick up new or changed tables, click
**Refresh cache** on the **Data API** page. For more information, see
[Refresh the schema cache](#refresh-the-schema-cache).

<RelatedPages/>

- [Enable Aiven for PostgreSQL® Data
  API](/docs/products/postgresql/howto/data-api/get-started)
- [Call the Aiven for PostgreSQL® Data API
  endpoints](/docs/products/postgresql/howto/data-api/use-endpoints)
- [Configure authentication for Aiven for PostgreSQL® Data
  API](/docs/products/postgresql/howto/data-api/authentication)
