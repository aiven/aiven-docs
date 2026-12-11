---
title: Manage versions in Aiven for ClickHouse®
sidebar_label: Manage versions
published_url: https://aiven.io/docs/products/clickhouse/howto/manage-clickhouse-versions
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ConsoleLabel from "@site/src/components/ConsoleIcons";

Aiven for ClickHouse® supports multiple ClickHouse versions. You can choose a version when you create a service and upgrade to a newer supported version later.

## Supported ClickHouse versions

Aiven for ClickHouse supports the following major versions:

- `25.3`: default for services created before May 5, 2026
- `25.8`: default for services created on or after May 5, 2026
- `26.3`: available in General Availability from September 1, 2026

If you don't specify a version when you create a service, Aiven uses the default
version in effect on the creation date. You can select `26.3` when creating a
new service or when upgrading a service running version `25.8`. Upgrade
services running `25.3` to `25.8` first. Version `25.8` remains the default for
new services.

Aiven doesn't automatically upgrade existing `25.3` services to `25.8`. When using
infrastructure as code (for example, the [Aiven Provider for Terraform](/docs/tools/terraform)
or the [Aiven Operator for Kubernetes®](/docs/tools/kubernetes)), set `clickhouse_version`
to specify the major version for new services. To upgrade the ClickHouse version of an
existing service, see [Upgrade your service](#upgrade-your-service).

For supported versions and end-of-life timelines, see
[Aiven for ClickHouse end-of-life policy](/docs/platform/reference/eol-for-major-versions#aiven-for-clickhouse).

## Before you upgrade

Before upgrading your service, complete the following checks:

- Review [Upgrade to Aiven for ClickHouse 26.3](/docs/products/clickhouse/reference/upgrade-to-26-3),
  including the **Requires attention** section and its checks for removed
  features.
- Test the upgrade in a development or staging environment by
  [forking the service](/docs/products/clickhouse/howto/fork-service) and upgrading the fork
  first.
- Verify that your applications and clients support the target version.
- Ensure recent backups are available.
- Avoid running long-running queries or heavy ingestion during the upgrade.

Downgrading to an earlier ClickHouse version is not supported.

## How upgrades work

During an upgrade, the platform replaces service nodes with new nodes running the
selected version.

- New service nodes are created with the selected ClickHouse version.
- The new nodes start alongside the existing nodes.
- Data is streamed from the existing nodes to the new nodes.
- After the migration completes, the service switches to the upgraded nodes.
- The previous nodes are removed.

This process avoids modifying the existing nodes directly during the upgrade.

During this process:

- Queries connected to nodes being replaced can fail and require retries.
- New connections are routed to upgraded nodes.

## Service availability during upgrades

The service remains available during the upgrade.

- New nodes are added and receive data before old nodes are removed, which helps keep the
  service reachable while the upgrade runs.
- Short interruptions can occur.
- Latency can increase and throughput can decrease during the upgrade.

## Upgrade your service

Upgrade the service to a newer supported ClickHouse version using the Aiven Console, CLI,
API, or Terraform.

<Tabs groupId="method">
<TabItem value="console" label="Console" default>

1. In the [Aiven Console](https://console.aiven.io), open your Aiven for ClickHouse service.
1. On the <ConsoleLabel name="overview"/> page, go to the **Maintenance** section.
1. Click <ConsoleLabel name="actions"/> > **Upgrade version**.
1. Select a version to upgrade to, and click **Upgrade**.

</TabItem>
<TabItem value="cli" label="CLI">

1. Check the available ClickHouse versions:

   ```bash
   avn service versions
   ```

1. Upgrade the service:

   ```bash
   avn service update SERVICE_NAME \
     --project PROJECT_NAME \
     -c clickhouse_version="CLICKHOUSE_VERSION"
   ```

   Parameters:

   - `SERVICE_NAME`: Name of the service
   - `PROJECT_NAME`: Name of the project
   - `CLICKHOUSE_VERSION`: Target ClickHouse version, for example `25.8`

</TabItem>
<TabItem value="api" label="API">

Use the
[ServiceUpdate](https://api.aiven.io/doc/#tag/Service/operation/ServiceUpdate)
endpoint and set `clickhouse_version`.

```bash
curl --request PUT \
  --url "https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME" \
  --header "Authorization: Bearer API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "user_config": {
      "clickhouse_version": "CLICKHOUSE_VERSION"
    }
  }'
```

Parameters:

- `PROJECT_NAME`: Name of the project
- `SERVICE_NAME`: Name of the service
- `API_TOKEN`: API authentication token
- `CLICKHOUSE_VERSION`: Target ClickHouse version, for example `25.8`

</TabItem>
<TabItem value="terraform" label="Terraform">

1. Update the
   [`aiven_clickhouse`](https://registry.terraform.io/providers/aiven/aiven/latest/docs/resources/clickhouse)
   resource and set `clickhouse_version`.

   ```hcl
   user_config {
     clickhouse_version = "CLICKHOUSE_VERSION"
   }
   ```

   Set `CLICKHOUSE_VERSION` to the target ClickHouse version, for example `25.8`.

1. Apply the change:

   ```bash
   terraform apply
   ```

</TabItem>
</Tabs>
