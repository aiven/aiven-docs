---
title: Connect DataHub to services
published_url: https://aiven.io/docs/products/datahub/connect-datahub-to-services
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";

Add connectors to your DataHub service to ingest data.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['For the DataHub service: `role:project:admin` or `project:integrations:write`. For the service you are connecting, you must have permission to manage service users: `role:project:admin`, `role:project:manager`, or `service:users:write`.'],
    },
  ]}
/>

## Connect Aiven services

1. In your DataHub service, click <ConsoleLabel name="datahubconnectors"/>.
1. Click **Add connectors**.
1. Select services from projects in your organization and organizational units.
1. Optional: Click **Emit lineage** to immediately start sending
   lineage data after the connectors are added.
1. Click **Add connectors**.

A service user is created in each connected service
to give DataHub read access to the service.

To view connected services in the DataHub UI, click **Data Sources**.

## Connect external services to DataHub

You can add external data sources to your DataHub service to allow it to automatically
ingest metadata from them. You can add connectors through the
[DataHub UI](https://docs.datahub.com/docs/ui-ingestion)
or the [DataHub CLI](https://docs.datahub.com/docs/metadata-ingestion/cli-ingestion).

:::important[Important]
Store sensitive information like passwords and API keys used for connectors in DataHub
[Secrets](https://docs.datahub.com/docs/ui-ingestion#managing-sensitive-information-with-secrets).
:::

## Remove an Aiven service connector

To remove an Aiven service connector:

1. In your DataHub service, click <ConsoleLabel name="datahubconnectors"/>.
1. Find the connector and click <ConsoleLabel name="actions"/> > **Remove**.
1. To confirm, click **Remove**.

To remove an external service connector, use the
[DataHub UI](https://docs.datahub.com/docs/ui-ingestion)
or the [DataHub CLI](https://docs.datahub.com/docs/metadata-ingestion/cli-ingestion).
