---
title: Upgrade the Kafka Connect version
sidebar_label: Upgrade version
description: Upgrade an Aiven for Apache Kafka Connect service to a later supported version in the console, CLI, or API without recreating it. You can't downgrade.
keywords: [kafka connect, upgrade, version, kafka]
---

import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Upgrade your Aiven for Apache Kafka® Connect service to a later supported version without recreating it.

Your service stays on its current version until you upgrade it or Aiven upgrades it under
its [version lifecycle policy](#version-lifecycle).

## Prerequisites

- An Aiven for Apache Kafka Connect service.
- A later supported version that works with your connectors. See
  [Connector compatibility](#connector-compatibility).
- Optional: a non-production Kafka Connect service to test the upgrade on before you
  upgrade a production service.

:::warning[You can't downgrade]
You can't downgrade a service to a previous version after you upgrade it. To use a
previous version, create a new Kafka Connect service and configure its connectors again.
:::

## Check the current version

<Tabs groupId="check-method">
<TabItem value="console" label="Console" default>

1. In the [Aiven Console](https://console.aiven.io/), open your project.
1. Select your Aiven for Apache Kafka Connect service.
1. Click <ConsoleLabel name="overview"/>.
1. In the **Maintenance** section, confirm the **Version**.

</TabItem>
<TabItem value="cli" label="CLI">

Run:

```bash
avn service get SERVICE_NAME --project PROJECT_NAME --json \
  | jq -r '.user_config.kafka_connect_version'
```

Replace the following:

- `SERVICE_NAME`: The name of your service.
- `PROJECT_NAME`: The name of your project.

</TabItem>
<TabItem value="api" label="API">

Send a `GET` request to the
[service get](https://api.aiven.io/doc/#tag/Service/operation/ServiceGet) endpoint:

```bash
curl --request GET \
  --url "https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME" \
  --header "Authorization: aivenv1 API_TOKEN"
```

The version is `user_config.kafka_connect_version` on the `service` object in the response.

Replace the following:

- `PROJECT_NAME`: The name of your project.
- `SERVICE_NAME`: The name of your service.
- `API_TOKEN`: Your [personal token](/docs/platform/howto/create_authentication_token).

</TabItem>
</Tabs>

## Upgrade the version

<Tabs groupId="check-method">
<TabItem value="console" label="Console" default>

1. In the [Aiven Console](https://console.aiven.io/), open your project.
1. Select your Aiven for Apache Kafka Connect service.
1. Click <ConsoleLabel name="overview"/>.
1. In the **Maintenance** section, click <ConsoleLabel name="actions"/> > **Upgrade version**.
1. In **Upgrade to Kafka Connect version**, select the version to upgrade to. The list
   shows the versions available to you.
1. Click **Upgrade** and confirm the upgrade.

</TabItem>
<TabItem value="cli" label="CLI">

To list the available versions and their end-of-life dates, run
[`avn service versions`](/docs/tools/cli/service-cli#avn-service-versions).

To upgrade the service to a later supported version, run the
[`avn service update`](/docs/tools/cli/service-cli#avn-cli-service-update) command:

```bash
avn service update SERVICE_NAME --project PROJECT_NAME \
  -c kafka_connect_version=VERSION
```

Replace the following:

- `SERVICE_NAME`: The name of your service.
- `PROJECT_NAME`: The name of your project.
- `VERSION`: The version to upgrade to.

</TabItem>
<TabItem value="api" label="API">

Send a `PUT` request to the
[service update](https://api.aiven.io/doc/#tag/Service/operation/ServiceUpdate) endpoint:

```bash
curl --request PUT \
  --url "https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME" \
  --header "Authorization: aivenv1 API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "user_config": {
      "kafka_connect_version": "VERSION"
    }
  }'
```

Replace the following:

- `PROJECT_NAME`: The name of your project.
- `SERVICE_NAME`: The name of your service.
- `API_TOKEN`: Your [personal token](/docs/platform/howto/create_authentication_token).
- `VERSION`: The version to upgrade to.

</TabItem>
</Tabs>

## What happens during an upgrade

Aiven replaces the service nodes with nodes that run the version you select. The
replacement starts when you confirm the upgrade, without waiting for your maintenance
window.

Kafka Connect stores connector configuration, offsets, and status in topics in your
Apache Kafka service, so that configuration and those offsets carry over.
You don't need to recreate them. Your connectors start again on the new nodes.

## Verify the upgrade

After the upgrade, in the Aiven Console:

1. Ensure that the service status is **Running**.
1. Click <ConsoleLabel name="overview"/>.
1. In the **Maintenance** section, confirm the **Version**.
1. Ensure that your connectors and their tasks are in the `RUNNING` state.

To confirm the version with the CLI, see
[Check the current version](#check-the-current-version).

## Connector compatibility

Connectors keep their own versions and run in the Kafka Connect runtime of your service.
Before you upgrade:

- If you
  [pin a connector version](/docs/products/kafka/kafka-connect/howto/manage-connector-versions#set-version)
  with `plugin_versions`, confirm that the pinned version supports the Kafka Connect
  version you upgrade to. If the pinned version does not support the target version, the
  upgrade request fails. To continue, unpin the connector or pin a compatible version.
- Kafka Connect 4.2 and later run on Java 21. If you use
  [custom plugins](/docs/products/kafka/kafka-connect/concepts/custom-plugins), test them
  on Java 21. Aiven can't check custom plugins for you.
- Apache Kafka 4.0 removed some APIs. A connector that depends on a removed API can stop
  working after you upgrade to version 4.x. Test your connectors on a non-production
  service first.

## Errors

The request fails with one of the following errors:

| Error | Cause |
| ----- | ----- |
| `Kafka Connect major version downgrade is not possible` | The requested version is older than the version the service runs. |
| `Unsupported Kafka Connect version requested` | The requested version isn't available for Kafka Connect. |

## Version lifecycle

Kafka Connect versions have the same end-of-availability and end-of-life dates as the
matching Apache Kafka versions. For example, Kafka Connect 3.9 reaches end of life on the
same date as Apache Kafka 3.9.

Aiven notifies you before your service version reaches end of life. If you don't upgrade
before the end-of-life date, Aiven automatically upgrades eligible services according to
its version lifecycle policy.

For current lifecycle dates and more information about automatic upgrades, see
[Aiven service and tool version lifecycle](/docs/platform/reference/eol-for-major-versions#aiven-for-kafka).

<RelatedPages/>

- [Aiven for Apache Kafka® Connect](/docs/products/kafka/kafka-connect)
- [Get started with Aiven for Apache Kafka® Connect](/docs/products/kafka/kafka-connect/get-started)
