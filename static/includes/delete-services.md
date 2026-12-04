import ConsoleLabel from "@site/src/components/ConsoleIcons";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Delete a service

Before you delete a service that other services replicate from, check its role:

- **Primary service with read replicas:** To delete an Aiven for PostgreSQL®, Aiven for
  MySQL®, or Aiven for Valkey™ primary service, promote all its read replicas to
  standalone services or delete them.
- **Cross-cluster replication leader:** To delete an Aiven for OpenSearch® leader service,
  promote all its followers to standalone services or delete them.

You can delete a read replica or a follower service directly.

<Tabs groupId="sync">
<TabItem value="Console" label="Console" default>

1.  In your project, click <ConsoleLabel name="services"/>.
1.  Open the service to delete, and click <ConsoleLabel name="actions"/> >
    **Delete service**.

</TabItem>
<TabItem value="CLI" label="CLI">

To delete a service, run:

   ```bash
   avn service terminate SERVICE_NAME
   ```

</TabItem>
</Tabs>
