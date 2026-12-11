---
title: Query Aiven for ClickHouse® databases
sidebar_label: Query a database
keywords: [query log, query_log, log table]
published_url: https://aiven.io/docs/products/clickhouse/howto/query-databases
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";

Run a query against an Aiven for ClickHouse® database using a tool of your choice.

To ensure data security, stability, and its proper replication, we equip
our managed Aiven for ClickHouse® service with specific features, some
of them missing from the standard ClickHouse offer. Aiven for
ClickHouse® takes care of running queries in the distributed mode over
the entire cluster. In the standard ClickHouse, the queries `CREATE`,
`ALTER`, `RENAME` and `DROP` only affect the server where they are run.
In contrast, we ensure the proper distribution across all cluster
machines behind the scenes. You don't need to use `ON CLUSTER` for data
definition queries against a `Replicated` database.

:::important
There are limitations on the number of concurrent queries and the number of concurrent
connections in Aiven for ClickHouse:

- `max_concurrent_queries` ranges from `25` to `400`.
- `max_concurrent_connections` ranges from `1000` to `4000`.

See
[Aiven for ClickHouse® limits and limitations](/docs/products/clickhouse/reference/limitations)
for details.
:::

For querying your ClickHouse® databases, you can choose between our
query editor, the Play UI, and
[the ClickHouse® client](/docs/products/clickhouse/howto/connect-with-clickhouse-cli).

## Query a database with a selected tool

### Query editor {#use-query-editor}

Aiven for ClickHouse® includes a web-based query editor. To open it, log in to the
[Aiven Console](https://console.aiven.io/), choose your Aiven for ClickHouse service, and
click <ConsoleLabel name="data"/> > **Query editor** in the service sidebar.

#### When to use the query editor

The query editor is convenient to run queries directly from
the console on behalf of the default user. The requests that you run
through the query editor rely on the permissions granted to this user.

#### Examples of queries

Retrieve a list of current databases:

```sql
SHOW DATABASES
```

Count rows:

```sql
SELECT COUNT(*) FROM transactions.accounts
```

Create a role:

```sql
CREATE ROLE accountant
```

### Play UI {#play-iu}

ClickHouse® includes a built-in user interface for running SQL queries.
You can access it from a web browser over the HTTPS protocol.

#### When to use the play UI

Use the play UI to run requests using a non-default user or
if you expect a large size of the response.

#### Use the play UI

1.  Log in to the [Aiven Console](https://console.aiven.io/) and choose your Aiven for
    ClickHouse service.
1.  On the <ConsoleLabel name="overview"/> page, in the **Connection information**
    section, select **ClickHouse HTTPS & JDBC**.
1.  Copy **Service URI** and go to `YOUR_SERVICE_URI/play` from a
    web browser.
1.  Set the name and the password of the user on whose behalf you want
    to run the queries.
1.  Enter the body of the query.
1.  Select **Run**.

:::note
The play interface is only available if you can connect directly to
ClickHouse from your browser. If the service is
[restricted by IP addresses](/docs/platform/howto/restrict-access) or in a
[VPC without public access](/docs/platform/howto/public-access-in-vpc), you can use the
[query editor](/docs/products/clickhouse/howto/query-databases#use-query-editor) instead.
The query editor can be accessed directly from the console to run
requests on behalf of the default user.
:::

## Query a non-replicated table

Behind the DNS name of your Aiven for ClickHouse service, there are multiple nodes. When
you query a non-replicated table, for example a log table, requests are routed randomly to
one of the nodes regardless of how data is distributed across them. A particular row is
found only if your `SELECT` query is directed to the node which executed a `WRITE` on
this row.

To query a non-replicated table across all the service nodes, use `clusterAllReplicas`
as follows:

```sql
SELECT *
FROM clusterAllReplicas(default, system.query_log)
WHERE query_id = '1a2b3c4d5e6f7g8h9i0j1a2b3c4d5e6f7g8'
```
