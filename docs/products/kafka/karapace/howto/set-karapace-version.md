---
title: Set the Karapace version
sidebar_label: Set the Karapace version
description: Pin your Aiven for Apache Kafka® service to a Karapace long-term support version, view the configured version, or remove a version pin.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Pin your Aiven for Apache Kafka® service to a Karapace long-term support (LTS) version to receive security and critical fixes without upgrading to a new minor version.

An LTS version is a minor version, such as `6.2`, that Aiven designates for
long-term support. When you set `karapace_version` to `6.2`, your service
uses the latest available `6.2.x` patch release.

If you don't pin a version, your service uses the latest Karapace version
available through maintenance updates.

## Prerequisites

Before you begin, ensure that you have the following:

- An [Aiven for Apache Kafka service](/docs/products/kafka/get-started/get-started-kafka)
  with [Karapace enabled](/docs/products/kafka/karapace/howto/enable-karapace)
- A [maintenance update](/docs/products/kafka/howto/maintenance-updates)
  that supports Karapace LTS version selection

## Karapace LTS lifecycle

Aiven supports each LTS version for eight months from the date it designates
the version for long-term support.

Each LTS version has two lifecycle dates:

- **End of availability (EOA)**: Occurs six months after designation. You
  can't set a new pin for this version. Existing pins remain in effect.
  Aiven flags services pinned to this version as using a deprecated
  Karapace version.
- **End of life (EOL)**: Occurs two months after EOA.

Move your service to a newer LTS version before the current version
reaches EOL.

| LTS version | End of availability | End of life |
| --- | --- | --- |
| `6.2` | May 1, 2027 | July 1, 2027 |

## Pin a Karapace LTS version

To pin your service or change an existing pin, set `karapace_version` to an
available LTS version, such as `6.2`. You can't pin a major version, a
non-LTS minor version, or an exact patch version.

If your service is already pinned to an exact patch version, see
[Existing exact version pins](#existing-exact-version-pins) before you
change it.

<Tabs groupId="tool">
<TabItem value="console" label="Console" default>

1. Log in to the [Aiven Console](https://console.aiven.io/).
1. Select your project and your Aiven for Apache Kafka service.
1. Click <ConsoleLabel name="service settings"/>.
1. Click **Advanced configuration** > **Configure**.
1. Click <ConsoleLabel name="Add config options"/>.
1. Set **`karapace_version`** to a version available for selection, for
   example, `6.2.2`.
1. Click **Save configuration**.

</TabItem>
<TabItem value="cli" label="CLI">

Run the following command:

```shell
avn service update SERVICE_NAME --project PROJECT_NAME \
  -c karapace_version=LTS_VERSION
```

Replace the following:

- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service
- `PROJECT_NAME`: Name of your Aiven project
- `LTS_VERSION`: Available Karapace LTS version, such as `6.2`

</TabItem>
<TabItem value="api" label="API">

Send the following `PUT` request:

```shell
curl --request PUT \
  --url "https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME" \
  --header "Authorization: Bearer API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{"user_config": {"karapace_version": "LTS_VERSION"}}'
```

Replace the following:

- `PROJECT_NAME`: Name of your Aiven project
- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service
- `API_TOKEN`: Your [Aiven API token](/docs/platform/howto/create_authentication_token)
- `LTS_VERSION`: Available Karapace LTS version, such as `6.2`

</TabItem>
</Tabs>

### Existing exact version pins

If your service is already pinned to an exact patch version, such as
`6.2.1`, it continues to run that version. You can change other service
settings without affecting the pin.

An exact version pin prevents your service from receiving later patch
releases, including security and critical fixes.

To receive patch updates, change `karapace_version` to the corresponding
LTS version. For example, change `6.2.1` to `6.2`.

:::note[Note]
After you change or remove an exact version pin, you can't pin your service
to an exact patch version again.
:::

## Remove a version pin

Remove the version pin to use the latest Karapace version available through
maintenance updates.

<Tabs groupId="tool">
<TabItem value="console" label="Console" default>

1. Log in to the [Aiven Console](https://console.aiven.io/).
1. Select your project and your Aiven for Apache Kafka service.
1. Click <ConsoleLabel name="service settings"/>.
1. Click **Advanced configuration** > **Configure**.
1. For **`karapace_version`**, select **Latest**.
1. Click **Save configuration**.

</TabItem>
<TabItem value="cli" label="CLI">

Run the following command:

```shell
avn service update SERVICE_NAME --project PROJECT_NAME \
  -c karapace_version=null
```

Replace the following:

- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service
- `PROJECT_NAME`: Name of your Aiven project

</TabItem>
<TabItem value="api" label="API">

Send the following `PUT` request:

```shell
curl --request PUT \
  --url "https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME" \
  --header "Authorization: Bearer API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{"user_config": {"karapace_version": null}}'
```

Replace the following:

- `PROJECT_NAME`: Name of your Aiven project
- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service
- `API_TOKEN`: Your [Aiven API token](/docs/platform/howto/create_authentication_token)

</TabItem>
</Tabs>

## Check the configured Karapace version

Check `karapace_version` to see how your service selects a version. If you
pin an LTS version, this setting shows the LTS version. It doesn't show
the exact patch version running on the service.

The following table explains how the configured value determines which
Karapace version your service runs.

| Value | Behavior |
| --- | --- |
| An LTS version, such as `6.2` or **6.2 (LTS)** | The service uses the latest available patch release for that LTS version. |
| An exact patch version, such as `6.2.1` | The service continues to run the specified patch version. |
| **Latest**, `null`, or no setting | The service uses the latest Karapace version available through maintenance updates. |

<Tabs groupId="tool">
<TabItem value="console" label="Console" default>

1. Log in to the [Aiven Console](https://console.aiven.io/).
1. Select your project and your Aiven for Apache Kafka service.
1. Click <ConsoleLabel name="service settings"/>.
1. In **Advanced configuration**, check the value of
   **`karapace_version`**.

</TabItem>
<TabItem value="cli" label="CLI">

Run the following command:

```shell
avn service get SERVICE_NAME --project PROJECT_NAME --json
```

Replace the following:

- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service
- `PROJECT_NAME`: Name of your Aiven project

In the output, check `user_config.karapace_version`.

</TabItem>
<TabItem value="api" label="API">

Send the following `GET` request:

```shell
curl --request GET \
  --url "https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME" \
  --header "Authorization: Bearer API_TOKEN"
```

Replace the following:

- `PROJECT_NAME`: Name of your Aiven project
- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service
- `API_TOKEN`: Your [Aiven API token](/docs/platform/howto/create_authentication_token)

In the response, check `user_config.karapace_version`.

</TabItem>
</Tabs>

## Troubleshoot a failed version change

| Problem | Solution |
| --- | --- |
| The version is an exact patch, a major version, or a non-LTS minor version. | Select an available LTS version, such as `6.2`. |
| The LTS version has reached EOA. | Select a newer [LTS version](#karapace-lts-lifecycle). |
| The version is unavailable. | Select an available LTS version, such as `6.2`. |
| The service requires a maintenance update, or the required patch isn't installed on the nodes. | Apply a [maintenance update](/docs/products/kafka/howto/maintenance-updates) and try again. |

<RelatedPages/>

- [Enable schema registry and REST proxy](/docs/products/kafka/karapace/howto/enable-karapace)
- [Maintenance and updates](/docs/products/kafka/howto/maintenance-updates)
- [Aiven CLI reference: avn service update](/docs/tools/cli/service-cli#avn-cli-service-update)
- [Aiven REST API reference](https://api.aiven.io/doc/)
