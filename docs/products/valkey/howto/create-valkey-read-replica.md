---
title: Create a read replica in Aiven for Valkey™
sidebar_label: Create a read replica
description: A read replica in Aiven for Valkey replicates data from a primary service to a separate replica service.
early: true
published_url: https://aiven.io/docs/products/valkey/howto/create-valkey-read-replica
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ConsoleLabel from "@site/src/components/ConsoleIcons"
import RelatedPages from "@site/src/components/RelatedPages";
import CreateReplica from "@site/static/includes/create-replica-console.md";

A [read replica in Aiven for Valkey™](/docs/products/valkey/concepts/read-replica) replicates data from a primary service to a separate replica service. You can use read replicas to distribute read workloads, increase redundancy, and support disaster recovery.

When you create a read replica, it inherits the enabled modules from its
primary service by default. Subsequent changes to the module configuration
aren't automatically synchronized between the services.

A read replica must have at least the same modules enabled as its primary
service. For configuration instructions, see
[Change modules on services with read replicas](/docs/products/valkey/howto/configure-modules#change-modules-on-a-service-with-read-replicas).

## Prerequisites

- An Aiven for Valkey service
- [Aiven CLI](/docs/tools/cli)
- [Aiven API token](/docs/platform/concepts/authentication-tokens)

## Limitations

- You can create up to five read replicas per primary service.
- You can create read replicas only on the Startup plan.

## Create a read replica

<Tabs groupId="method">
<TabItem value="1" label="Aiven Console">

<CreateReplica/>

The read replica appears in your project's service list. You can also access it
from the **Read replica** section on the primary service's
<ConsoleLabel name="overview"/> page.

The **Primary** and **Replica** labels at the top of the service page indicate
the service's replication role.

</TabItem>
<TabItem value="2" label="Aiven CLI">

To create a read replica, run the following command:

```bash
avn service create -t valkey -p startup-4 \
  --project PROJECT_NAME \
  --cloud CLOUD_NAME \
  --read-replica-for PRIMARY_SERVICE_NAME REPLICA_SERVICE_NAME
```

Replace the following:

- `PROJECT_NAME`: Name of your Aiven project.
- `CLOUD_NAME`: Cloud region identifier for the read replica, such as `google-europe-west1`.
- `PRIMARY_SERVICE_NAME`: Name of the primary service.
- `REPLICA_SERVICE_NAME`: Name of the read replica to create.

</TabItem>
<TabItem value="3" label="Aiven API">

To create a read replica, send the following API request:

```bash
curl -X POST \
  "https://api.aiven.io/v1/project/PROJECT_NAME/service" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer API_TOKEN" \
  -d '{
    "cloud": "CLOUD_NAME",
    "plan": "startup-4",
    "service_name": "REPLICA_SERVICE_NAME",
    "service_type": "valkey",
    "service_integrations": [
      {
        "integration_type": "read_replica",
        "source_service": "PRIMARY_SERVICE_NAME"
      }
    ]
  }'
```

Replace the following:

- `PROJECT_NAME`: Name of your Aiven project.
- `API_TOKEN`: Your Aiven API token.
- `CLOUD_NAME`: Cloud region identifier for the read replica, such as `google-europe-west1`.
- `REPLICA_SERVICE_NAME`: Name of the read replica to create.
- `PRIMARY_SERVICE_NAME`: Name of the primary service.

</TabItem>
</Tabs>

## Promote a replica to a standalone service

When you promote a read replica, it stops replicating data from the primary
service and becomes an independent service that accepts writes. Its connection
details remain unchanged, and the original primary service is unaffected.

You can't undo this operation.

Promote a read replica to keep it running when you delete or power off the primary
service. A primary service can't be deleted or powered off while it has read replicas,
and a read replica can't be powered off.

<Tabs groupId="method">
<TabItem value="1" label="Aiven Console">

1. Log in to the [Aiven Console](https://console.aiven.io/) and select your primary
   Aiven for Valkey service.
1. On the <ConsoleLabel name="overview"/> page, go to the **Read replica** section.
1. Select the replica service to promote.
1. On the **Replica** service's <ConsoleLabel name="overview"/> page, go to
   **Replica status** and click **Promote to standalone**.
1. In the **Promote to standalone** dialog, review the confirmation details and
   click **Promote**.

</TabItem>
<TabItem value="2" label="Aiven CLI">

To promote a read replica to a standalone service:

1. List the replica's service integrations:

   ```bash
   avn service integration-list --project PROJECT_NAME REPLICA_SERVICE_NAME
   ```

   Replace the following:

   - `PROJECT_NAME`: Name of your Aiven project.
   - `REPLICA_SERVICE_NAME`: Name of the read replica to promote.

1. Find the `read_replica` integration that connects the primary service
   to the replica and note its integration ID.

1. Delete the read replica integration:

   ```bash
   avn service integration-delete --project PROJECT_NAME INTEGRATION_ID
   ```

   Replace `INTEGRATION_ID` with the integration ID from the previous step.

</TabItem>
<TabItem value="3" label="Aiven API">

Before you begin, install [`jq`](https://jqlang.org/) to extract the integration ID
from the API response.

To promote a read replica to a standalone service:

1. Get the read replica integration ID:

   ```bash
   curl -sS --fail \
     -H "Authorization: Bearer API_TOKEN" \
     "https://api.aiven.io/v1/project/PROJECT_NAME/service/REPLICA_SERVICE_NAME/integration" \
     | jq -r '.service_integrations[]
       | select(.integration_type == "read_replica"
         and .source_service == "PRIMARY_SERVICE_NAME"
         and .dest_service == "REPLICA_SERVICE_NAME")
       | .service_integration_id'
   ```

   Replace the following:

   - `API_TOKEN`: Your Aiven API token.
   - `PROJECT_NAME`: Name of your Aiven project.
   - `REPLICA_SERVICE_NAME`: Name of the read replica to promote.
   - `PRIMARY_SERVICE_NAME`: Name of the primary service.

1. Delete the read replica integration:

   ```bash
   curl --fail -X DELETE \
     -H "Authorization: Bearer API_TOKEN" \
     "https://api.aiven.io/v1/project/PROJECT_NAME/integration/INTEGRATION_ID"
   ```

   Replace `INTEGRATION_ID` with the integration ID returned in the previous step.

</TabItem>
</Tabs>

<RelatedPages/>

- [Aiven for Valkey read replica](/docs/products/valkey/concepts/read-replica)
- [Power on/off and delete your Aiven for Valkey™ service](/docs/products/valkey/howto/power-cycle-service)
