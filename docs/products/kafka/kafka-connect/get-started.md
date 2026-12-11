---
title: Get started with Aiven for Apache Kafka® Connect
sidebar_label: Get started
keywords: [quick start]
published_url: https://aiven.io/docs/products/kafka/kafka-connect/get-started
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TerraformPrereqs from "@site/static/includes/terraform-get-started-prerequisites.md";
import TerraformApply from "@site/static/includes/terraform-apply-changes.md";
import TerraformSample from '@site/src/components/CodeSamples/TerraformSample';
import ConsoleLabel from "@site/src/components/ConsoleIcons";

Get started with Aiven for Apache Kafka® Connect and integrate it with an Aiven for Apache Kafka® service.

## Prerequisites

Your project must include at least one Aiven for Apache Kafka® service. If it does
not, [create one](/docs/products/kafka/get-started/create-kafka-service).

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

- Access to the [Aiven Console](https://console.aiven.io)

</TabItem>
<TabItem value="cli" label="CLI">

- [Aiven CLI](https://github.com/aiven/aiven-client#installation) installed
- [A personal token](/docs/platform/howto/create_authentication_token)

</TabItem>
<TabItem value="api" label="API">

- [A personal token](/docs/platform/howto/create_authentication_token)

</TabItem>
<TabItem value="terraform" label="Terraform">

<TerraformPrereqs />

</TabItem>
</Tabs>

## Create a dedicated Aiven for Apache Kafka® Connect service {#apache_kafka_connect_dedicated_cluster}

Create a Kafka Connect service and integrate it with an Aiven for Apache Kafka® service.

:::note[Note]
For Standard Kafka services, Kafka Connect must run as a dedicated service.

If no Kafka Connect service exists, create a Kafka Connect service and enable the
integration from the Kafka service.
:::


<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1. Log in to the [Aiven Console](https://console.aiven.io) and open the
   **Aiven for Apache Kafka** service.
1. In the left sidebar, click <ConsoleLabel name="manage stream" /> > **Connectors**.
   - For Classic Kafka services, click **Integrate standalone service**.
   - For Standard Kafka services, click **Create Kafka Connect**.
1. In the Kafka Connect integration dialog, do one of the following:
   - If a compatible Kafka Connect service exists, select **Existing service** and
     choose the service.
   - If no compatible service exists, select **New service** to create one.
1. If you create a new Kafka Connect service, configure the service:
   1. Select a cloud provider and region.
   1. Select a service plan.
   1. In **Service basics**, enter a service name. You cannot change the service name
      after creation.
   1. In **Service basics**, select a **Version**. The default version is preselected.
1. Click **Create service**.
1. To enable the integration, you need `project:integrations:write`,
   `role:project:admin`, or `role:project:manager`. For more information, see
   [Roles and permissions](/docs/platform/concepts/permissions).
   After the service is created, return to the integration dialog and click **Enable**.

After the integration is enabled, Kafka Connect appears as an integration on the Kafka
service. Wait until the service status changes from **Rebuilding** to **Running** before
using it.

</TabItem>
<TabItem value="cli" label="CLI">

To list the available Kafka Connect versions, run
[`avn service versions`](/docs/tools/cli/service-cli#avn-service-versions).

To create a Kafka Connect service with a specific version, run:

```bash
avn service create SERVICE_NAME \
  --project PROJECT_NAME \
  --service-type kafka_connect \
  --cloud CLOUD_REGION \
  --plan PLAN \
  -c kafka_connect_version=VERSION
```

Replace the following:

- `SERVICE_NAME`: The name of your Kafka Connect service.
- `PROJECT_NAME`: The name of your Aiven project.
- `CLOUD_REGION`: The cloud region, for example `google-europe-west1`.
- `PLAN`: The service plan.
- `VERSION`: A supported Kafka Connect version.

If you omit `-c kafka_connect_version`, the service uses the default version.

To enable the integration, you need `project:integrations:write`,
`role:project:admin`, or `role:project:manager`. For more information, see
[Roles and permissions](/docs/platform/concepts/permissions).

To integrate the Kafka Connect service with your Aiven for Apache Kafka service, run the
[`avn service integration-create`](/docs/tools/cli/service/integration#avn_service_integration_create)
command:

```bash
avn service integration-create \
  --project PROJECT_NAME \
  --integration-type kafka_connect \
  --source-service KAFKA_SERVICE_NAME \
  --dest-service KAFKA_CONNECT_SERVICE_NAME
```

Replace the following:

- `PROJECT_NAME`: The name of your Aiven project.
- `KAFKA_SERVICE_NAME`: The name of your Aiven for Apache Kafka service.
- `KAFKA_CONNECT_SERVICE_NAME`: The name of your Kafka Connect service.

</TabItem>
<TabItem value="api" label="API">

To create a Kafka Connect service with a specific version, send a `POST` request
to the
[service create](https://api.aiven.io/doc/#tag/Service/operation/ServiceCreate)
endpoint and set `kafka_connect_version` in `user_config`:

```bash
curl --request POST \
  --url "https://api.aiven.io/v1/project/PROJECT_NAME/service" \
  --header "Authorization: aivenv1 API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "service_name": "SERVICE_NAME",
    "service_type": "kafka_connect",
    "cloud": "CLOUD_REGION",
    "plan": "PLAN",
    "user_config": {
      "kafka_connect_version": "VERSION"
    }
  }'
```

Replace the following:

- `PROJECT_NAME`: The name of your Aiven project.
- `API_TOKEN`: Your [personal token](/docs/platform/howto/create_authentication_token).
- `SERVICE_NAME`: The name of your Kafka Connect service.
- `CLOUD_REGION`: The cloud region, for example `google-europe-west1`.
- `PLAN`: The service plan.
- `VERSION`: A supported Kafka Connect version. To list versions, send a `GET` request
  to `/v1/project/PROJECT_NAME/service_types` and check the `kafka_connect` entry.

If you omit `kafka_connect_version` from `user_config`, the service uses the default version.

To enable the integration, you need `project:integrations:write`,
`role:project:admin`, or `role:project:manager`. For more information, see
[Roles and permissions](/docs/platform/concepts/permissions).

To integrate the Kafka Connect service with your Aiven for Apache Kafka service, send a
`POST` request to the
[service integration create](https://api.aiven.io/doc/#tag/Service_Integrations/operation/ServiceIntegrationCreate)
endpoint:

```bash
curl --request POST \
  --url "https://api.aiven.io/v1/project/PROJECT_NAME/integration" \
  --header "Authorization: aivenv1 API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "integration_type": "kafka_connect",
    "source_service": "KAFKA_SERVICE_NAME",
    "dest_service": "KAFKA_CONNECT_SERVICE_NAME"
  }'
```

Replace the following:

- `PROJECT_NAME`: The name of your Aiven project.
- `API_TOKEN`: Your [personal token](/docs/platform/howto/create_authentication_token).
- `KAFKA_SERVICE_NAME`: The name of your Aiven for Apache Kafka service.
- `KAFKA_CONNECT_SERVICE_NAME`: The name of your Kafka Connect service.

</TabItem>
<TabItem value="terraform" label="Terraform">

The following example files are also available in the
[Aiven Terraform Provider repository](https://github.com/aiven/terraform-provider-aiven/tree/main/examples/kafka_connect)
on GitHub.

1. Create a file named `provider.tf` and add the following:

    <TerraformSample filename='kafka/kafka_connect/provider.tf' />

1. Create a file named `service.tf` and add the following:

    <TerraformSample filename='kafka/kafka_connect/kafka_connect_service.tf' />

1. Create a file named `variables.tf` and add the following:

    <TerraformSample filename='kafka/kafka_connect/variables.tf' />

1. Create the `terraform.tfvars` file and add the values for your token and project name.

<TerraformApply />

</TabItem>
</Tabs>

## Next steps

- Review the [Aiven examples repository](https://github.com/aiven/aiven-examples) for
  Kafka Connect configuration examples.
- Generate test data using the
  [sample data generator](https://github.com/aiven/python-fake-data-producer-for-apache-kafka).
- Find available connectors in the
  [list of supported Kafka Connect plugins](/docs/products/kafka/kafka-connect/concepts/list-of-connector-plugins).
