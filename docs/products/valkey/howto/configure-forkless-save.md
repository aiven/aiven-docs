---
title: Configure forkless save in Aiven for Valkey™
sidebar_label: Configure forkless save
description: Turn forkless save on or off in Aiven for Valkey 9.2 using the Console, CLI, or API. Check memory requirements before turning it off.
---

import RelatedPages from "@site/src/components/RelatedPages";
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Forkless save lets Aiven for Valkey™ create snapshots and perform full replica synchronizations without forking the primary process.

## Prerequisites

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`service:configuration:write`', '`project:services:write`'],
    },
  ]}
/>

Before you turn on forkless save, make sure your service meets these requirements:

- Your service runs Valkey 9.2 or later.
- All configurable Valkey modules are off. Before you turn off a module,
  [remove its data or indexes](/docs/products/valkey/howto/configure-modules#before-you-disable-a-module).

If your service offers the optional
[maintenance update for forkless save](/docs/products/valkey/howto/maintenance-updates#maintenance-updates),
apply it before you turn on forkless save.

:::important[Important]
Aiven replaces the service nodes when you enable or disable forkless save.
:::

## Enable forkless save

For plans with a default `maxmemory` percentage of 70%, turning on forkless save
raises the percentage to 80%. For more information about how Aiven calculates `maxmemory`,
see [Service memory limits](/docs/products/valkey/concepts/memory-usage#service-memory-limits).

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1. In the [Aiven Console](https://console.aiven.io/), select your Aiven for Valkey service.
1. Click <ConsoleLabel name="service settings"/>.
1. In the **Advanced configuration** section, click **Configure**.
1. If **`valkey_forkless_save`** isn't listed, click **Add configuration options**
   and select **`valkey_forkless_save`**.
1. Set **`valkey_forkless_save`** to **Enabled**.
1. Click **Save configuration**.

</TabItem>
<TabItem value="cli" label="CLI">

Set `valkey_forkless_save` to `true` with the
[`avn service update`](/docs/tools/cli/service-cli#avn-cli-service-update) command:

```bash
avn service update SERVICE_NAME --project PROJECT_NAME -c valkey_forkless_save=true
```

Replace the following:

- `SERVICE_NAME`: Aiven for Valkey service name
- `PROJECT_NAME`: Aiven project name

</TabItem>
<TabItem value="api" label="API">

Send a [service update request](https://api.aiven.io/doc/#tag/Service/operation/ServiceUpdate)
to `PUT /v1/project/PROJECT_NAME/service/SERVICE_NAME` with this JSON body:

```json
{"user_config": {"valkey_forkless_save": true}}
```

Replace `PROJECT_NAME` with your Aiven project name and `SERVICE_NAME` with your
Valkey service name.

</TabItem>
</Tabs>

If you set `valkey_forkless_save` to `true` when creating a service, it starts
without configurable modules by default.

## Disable forkless save

For plans with a default `maxmemory` percentage of 70%, turning off forkless
save lowers the percentage from 80% to 70% and replaces the service nodes. With the default
memory settings, `used_memory` on the primary must be at or below 87.5% of that
node's current `maxmemory`. In cluster mode, this limit applies to each shard's
primary. If you switch to a smaller plan in the same request, memory usage on
every primary must be within the new plan's lower limit as well.

For more information about how Aiven calculates `maxmemory`, see
[Service memory limits](/docs/products/valkey/concepts/memory-usage#service-memory-limits).

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1. In the [Aiven Console](https://console.aiven.io/), select your Aiven for Valkey service.
1. Click <ConsoleLabel name="service settings"/>.
1. In the **Advanced configuration** section, click **Configure**.
1. Set **`valkey_forkless_save`** to **Disabled**.
1. Click **Save configuration**.

</TabItem>
<TabItem value="cli" label="CLI">

Set `valkey_forkless_save` to `false` with the
[`avn service update`](/docs/tools/cli/service-cli#avn-cli-service-update) command:

```bash
avn service update SERVICE_NAME --project PROJECT_NAME -c valkey_forkless_save=false
```

Replace the following:

- `SERVICE_NAME`: Aiven for Valkey service name
- `PROJECT_NAME`: Aiven project name

</TabItem>
<TabItem value="api" label="API">

Send a [service update request](https://api.aiven.io/doc/#tag/Service/operation/ServiceUpdate)
to `PUT /v1/project/PROJECT_NAME/service/SERVICE_NAME` with this JSON body:

```json
{"user_config": {"valkey_forkless_save": false}}
```

Replace `PROJECT_NAME` with your Aiven project name and `SERVICE_NAME` with your
Valkey service name.

</TabItem>
</Tabs>

Wait for the service status to change from **Rebalancing** to **Running**.
Confirm that `valkey_forkless_save` is `false`. In the Console, **Advanced configuration**
shows this value as **Disabled**.

## Troubleshooting

In cluster mode, Aiven rejects updates that change both the shard count and
the forkless save setting. Change one setting at a time.

If you can't turn off forkless save, use the error message to identify the cause:

- **A primary exceeds the lower memory limit on the current plan:** Free memory or
  [change to a larger plan](/docs/products/valkey/howto/change-service-plan), then try again.
- **The service is powered off:** Power it on and wait for the primary nodes to
  start, then try again.
- **Aiven can't find a running primary or verify its memory usage:** Wait until
  all primary nodes are available, then try again.
- **You're switching to a smaller plan, and the data won't fit:** Reduce memory
  usage or choose a plan with enough memory for every primary.

When you turn off forkless save, the API returns `409 Conflict` if a primary
exceeds the current plan's lower memory limit. It also returns `409 Conflict` if
the service is powered off or Aiven can't verify a primary's memory usage.
If you also switch to a smaller plan, the API returns `400 Bad Request` when
at least one primary exceeds the new plan's memory limit.

<RelatedPages/>

- [Forkless save and its performance trade-offs](/docs/products/valkey/concepts/memory-usage#forkless-save)
- [Configure Aiven for Valkey modules](/docs/products/valkey/howto/configure-modules)
