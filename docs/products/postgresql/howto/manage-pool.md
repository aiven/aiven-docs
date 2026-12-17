---
title: Manage connection pooling in Aiven for PostgreSQL®
sidebar_label: Manage connection pooling
---

import ConsoleLabel from "@site/src/components/ConsoleIcons"
import TerraformSample from '@site/src/components/CodeSamples/TerraformSample';
import RelatedPages from "@site/src/components/RelatedPages";

[Connection pooling](/docs/products/postgresql/concepts/pg-connection-pooling) lets you maintain very large numbers of connections to a database while minimizing the consumption of server resources.

:::note
Connection pooling requires a startup plan or higher.
:::

## Connection pooling tips

You can connect directly to the PostgreSQL® server using the **Service
URI** setting listed on the **Overview** page. However, this URI
doesn't make use of the PgBouncer pooling. PgBouncer pools use a
different port number than the regular PostgreSQL server port. To find the
PgBouncer **Service URI** for a particular pool, open your service in the [Aiven
Console](https://console.aiven.io/). In <ConsoleLabel name="datamanagement"/>, click
**Connection pools**.
You can also view the generic PgBouncer service URI for your pools on your service's
**Overview** page > **Connection information** > **PgBouncer** tab.

You can use both pooled and non-pooled connections at the same time.

:::note
If you have set a custom `search_path` for your database, this is not
automatically set for your new connection pool. Remember to set it also
for new connection pools when you create them.
:::

## Manage connection pools

To manage the connection pools:

1.  Log in to [Aiven Console](https://console.aiven.io/) and select your
    Aiven for PostgreSQL service.

1.  In <ConsoleLabel name="datamanagement"/>, click **Connection pools**.

1.  In the **Connection pools** view, you can check the available connection pools
    and add or remove them.

    The settings available are as follows:

    -   **Pool name**: Enter a name for your connection pool. This
        also becomes the `database` or `dbname` connection parameter for
        your pooled client connections. This parameter must be equal to
        the `Database` parameter.
    -   **Database**: Choose the database to connect to.
        Each pool can only connect to a single database.
    -   **Username**: Select the database username to use
        when connecting to the backend database.
    -   **Pool mode**: Select the
        [pooling mode](/docs/products/postgresql/concepts/pg-connection-pooling#pooling-modes).
    -   **Pool size**: Select how many PostgreSQL server connections
        this pool can use at a time. The value can be from 1 to 10000.

    :::note
    If you manage connection pools with the
    [Aiven Operator for Kubernetes®](/docs/tools/kubernetes), its `ConnectionPool`
    resource limits `poolSize` to a maximum of 1000, lower than the maximum available
    through the console, CLI, Terraform, or API.
    :::

    :::important
    The combined **Pool size** of all pools on a service cannot exceed
    `max_connections` minus the connections that Aiven
    [reserves](/docs/products/postgresql/reference/pg-connection-limits#reserved-connections)
    for database maintenance and monitoring. If the combined pool size is too high, the
    request fails with a `409 Conflict` status code and a message stating how many
    connections the service can handle and how many are reserved.
    :::

    :::important
    The **Pool size** parameter is NOT the maximum number of client
    connections of this pool.

    Each pool can handle from a minimum of 5000 client connections to a
    maximum defined by the lower threshold between:

    -   500 for each GB of RAM in the service
    -   A total of 50000 client connections
    :::

1.  To view the database connection settings for a pool, click the pool name, or click
    <ConsoleLabel name="actions"/> > <ConsoleLabel name="viewdetails"/>.

You can also manage connection pools with the
[Aiven CLI](/docs/tools/cli/service/connection-pool), with Terraform, using the
`aiven_connection_pool` resource, or with the
[Aiven Operator for Kubernetes®](/docs/tools/kubernetes):

<TerraformSample filename='resources/aiven_connection_pool/resource.tf' />

## Connection pools for replicas

For services with multiple nodes, whenever you define a connection
pool, the same connection pool is created both for primary and standby
servers. For standby servers, the connection pool URI is exactly the
same as for the primary server, except that the host name has a
`replica-` prefix.

For example, if the primary connection URI is as follows:

```txt
postgres://avnadmin:password@pg-prod-myproject.aivencloud.com:20986/mypool?params
```

The replica connection pool URI is as follows:

```txt
postgres://avnadmin:password@replica-pg-prod-myproject.aivencloud.com:20986/mypool?params
```

<RelatedPages />

- [Aiven for PostgreSQL® connection pooling with PgBouncer](/docs/products/postgresql/concepts/pg-connection-pooling)
- [Connection limits per plan for Aiven for PostgreSQL](/docs/products/postgresql/reference/pg-connection-limits)
- [Troubleshoot connection pooling issues in Aiven for PostgreSQL](/docs/products/postgresql/troubleshooting/troubleshooting-connection-pooling)
