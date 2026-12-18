---
title: Set up Aiven for ClickHouse® data source integrations
sidebar_label: Set up data source integrations
---

import RelatedPages from "@site/src/components/RelatedPages";
import {ConsoleIcon} from "@site/src/components/ConsoleIcons";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Connect your Aiven for ClickHouse® service with another Aiven-managed service or external data source to make your data available in the Aiven for ClickHouse service.

## Prerequisites

- You are familiar with the limitations listed in
  [About Aiven for ClickHouse® data service integration](/docs/products/clickhouse/concepts/data-integration-overview#supported-data-source-types).
- You have an organization, a project, and an Aiven for ClickHouse service in Aiven.
- You have access to the [Aiven Console](https://console.aiven.io/).

## Create Apache Kafka integrations

:::tip[Managed databases integrations]
Learn about [managed databases integrations](/docs/products/clickhouse/concepts/data-integration-overview#managed-databases-integration).
:::

Make Apache Kafka data available in Aiven for ClickHouse using the Kafka engine:

1. Log in to the [Aiven Console](https://console.aiven.io/) and choose the Aiven for
   ClickHouse service that you want to integrate with a data source.
1. Click <ConsoleLabel name="integrations"/>.
1. On the **Integrations** page, go to the **Data sources** section and click
   **Apache Kafka**.

   The **Apache Kafka data source integration** wizard opens and displays a list of external
   data sources or Aiven-managed data services available for integration. If there are
   no data sources to integrate with, the wizard allows you to create them either by clicking
   **Create service** (for Aiven-managed sources) or **Add external endpoint** (for external
   sources).

1. In the **Apache Kafka data source integration** wizard:

   1. Select a data source to integrate with, and click **Continue**.

      :::note[Data source not listed]
      If a data source to integrate with is not available on the list, click one of the
      following:
      - **Create service**: to create an Aiven-managed data service to integrate with
      - **Create external endpoint**: to make your external data source available for
        integration

   1. Create tables where your Apache Kafka data will be available in Aiven
      for ClickHouse. Enter **Table name**, **Consumer group name**, **Topics**, **Data
      format**, and **Table columns**. Click **Save table details**.

      :::note[Kafka table limits and options]
      - You can have up to 400 such tables for receiving and sending messages from multiple
        topics.
      - To query the tables, use the following statement:

         ```sql
         SELECT *
         FROM APACHE_KAFKA_RESOURCE_NAME.APACHE_KAFKA_TABLE_NAME
         ```

      - To set up **Data format**, see
        [Formats for Aiven for ClickHouse® - Aiven for Apache Kafka® data exchange](/docs/products/clickhouse/reference/supported-input-output-formats).
      - For more integration configuration options, see
        [Update Apache Kafka integration settings](/docs/products/clickhouse/howto/integrate-kafka#update-integration-settings).
      :::

   1. Click **Enable integration** > **Close**.

## Create PostgreSQL integrations

:::tip[Managed databases integrations]
Learn about [managed databases integrations](/docs/products/clickhouse/concepts/data-integration-overview#managed-databases-integration).
:::

Make PostgreSQL data available in Aiven for ClickHouse using the PostgreSQL engine:

1. Log in to the [Aiven Console](https://console.aiven.io/) and choose the Aiven for
   ClickHouse service that you want to integrate with a data source.
1. Click <ConsoleLabel name="integrations"/>.
1. On the **Integrations** page, go to the **Data sources** section and click
   **PostgreSQL**.

   The **PostgreSQL data source integration** wizard opens and displays a list of external
   data sources or Aiven-managed data services available for integration. If there are no
   data sources to integrate with, the wizard allows you to create them either by clicking
   **Create service** (for Aiven-managed sources) or **Add external endpoint** (for external
   sources).

1. In the **PostgreSQL data source integration** wizard:

   1. Select a data source to integrate with, and click **Continue**.

      :::note[Data source not listed]
      If a data source to integrate with is not available on the list, click one of the
      following:
      - **Create service**: to create an Aiven-managed data service to integrate with
      - **Create external endpoint**: to make your external data source available for
        integration

   1. Optionally, create databases where your PostgreSQL data will be available in Aiven
      for ClickHouse. Enter **Database name** and **Database schema**.

      :::tip[Query the databases]
      You can query the created databases using the following statement:

      ```sql
      SELECT *
      FROM POSTGRESQL_RESOURCE_NAME.POSTGRESQL_TABLE_NAME
      ```

      :::

      :::note[Create integration databases later]
      You can
      [create such integration databases](/docs/products/clickhouse/howto/integration-databases)
      any time later, for example, by finding your integration on the
      <ConsoleLabel name="integrations"/> page and clicking
      <ConsoleLabel name="actions"/> > <ConsoleLabel name="editdatabase"/>.
      ::::

   1. Click **Enable integration** > **Close**.

## Use managed-credentials integrations

:::tip[Managed credentials integrations]
Learn about [managed credentials integrations](/docs/products/clickhouse/concepts/data-integration-overview#managed-credentials-integration).
:::

[Set up a managed-credentials integration](/docs/products/clickhouse/howto/data-service-integration#create-managed-credentials-integrations)
and
[create tables](/docs/products/clickhouse/howto/data-service-integration#create-tables)
for the data to be made available through the integration.
[Access your stored credentials](/docs/products/clickhouse/howto/data-service-integration#access-credentials-storage).

### Create managed-credentials integrations

1. Log in to the [Aiven Console](https://console.aiven.io/) and choose the Aiven for
   ClickHouse service that you want to integrate with a data source.
1. Click <ConsoleLabel name="integrations"/>.
1. On the **Integrations** page, go to the **Data sources** section and click
   **ClickHouse Credentials**.

   The **ClickHouse credentials integration** wizard opens and displays a list of external
   data sources or Aiven-managed data services available for integration. If there are no
   data sources to integrate with, the wizard allows you to create them either by
   clicking **Create service** (for Aiven-managed sources) or **Add external endpoint**
   (for external sources).

1. In the **ClickHouse credentials integration** wizard:

   1. Select a data source to integrate with.

      :::note[Data source not listed]
      If a data source to integrate with is not available on the list, click one of the
      following:
      - **Create service**: to create an Aiven-managed data service to integrate with
      - **Create external endpoint**: to make your external data source available for
        integration

   1. Click **Enable integration**.
   1. Optionally, click **Test connection** > **Open in query editor** > **Execute**.

      :::note[Alternative]
      You can test the connection any time later by going to your Aiven for ClickHouse
      service's <ConsoleLabel name="integrations"/> page, finding the
      credentials integration, and clicking
       <ConsoleLabel name="actions"/> > <ConsoleLabel name="testconnection"/>.
      :::

   1. Click **Close**.

### Create tables

Create tables using
[table engines](/docs/products/clickhouse/reference/supported-table-engines), for
example the PostgreSQL engine:

```sql
CREATE TABLE default.POSTGRESQL_TABLE_NAME
(
   `float_nullable` Nullable(Float32),
   `str` String,
   `int_id` Int32
)
ENGINE = PostgreSQL(postgres_credentials);
```

:::tip[Other table engines]
For details on how to use different table engines for integrations with external
systems, see the
[upstream ClickHouse documentation](https://clickhouse.com/docs/en/engines/table-engines/integrations).
:::

### Access credentials storage

Depending on the type of data source you are integrated with, you can access your credentials
storage by passing your data source name in the following query:

```sql title="PostgreSQL data source"
SELECT *
FROM postgresql(
   `service_POSTGRESQL_SOURCE_NAME`,
   database='defaultdb',
   table='tables',
   schema='information_schema'
)
```

```sql title="MySQL data source"
SELECT *
FROM mysql(
   `service_MYSQL_SOURCE_NAME`,
   database='mysql',
   table='slow_log'
)
```

```sql title="Amazon S3 data source"
SELECT * FROM s3(
   `endpoint_S3_SOURCE_NAME`,
   filename='*.csv',
   format='CSVWithNames')
```

:::warning[Typos in managed credentials queries]
When you try to run a managed credentials query with a typo, the query fails with an
error message related to grants.
:::

## View data source integrations

1. Log in to the [Aiven Console](https://console.aiven.io/) and choose the Aiven for
   ClickHouse service whose integrations you want to view.
1. Click <ConsoleLabel name="integrations"/>.

## Stop data source integrations

:::warning[Terminating an integration erases data]
By terminating a data source integration, you disconnect from the data source, which erases
all databases and configuration information from Aiven for ClickHouse.
:::

1.  Log in to the [Aiven Console](https://console.aiven.io/) and choose the Aiven for
    ClickHouse service whose integrations you want to stop.
1.  Click <ConsoleLabel name="integrations"/>.
1.  Find an integration to be stopped, and click <ConsoleLabel name="actions"/> >
    <ConsoleLabel name="disconnect"/>.

Your integration is terminated and all the corresponding databases and configuration
information are deleted.

<RelatedPages/>

-   [Aiven for ClickHouse® data service integration](/docs/products/clickhouse/concepts/data-integration-overview)
    -   [Managed credentials integration](/docs/products/clickhouse/concepts/data-integration-overview#managed-credentials-integration)
    -   [Managed databases integration](/docs/products/clickhouse/concepts/data-integration-overview#managed-databases-integration)
-   [Create and manage Aiven for ClickHouse® integration databases](/docs/products/clickhouse/howto/integration-databases)
