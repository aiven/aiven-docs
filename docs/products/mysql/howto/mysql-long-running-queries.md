---
title: Detect and terminate long-running queries in Aiven for MySQL®
sidebar_label: Handle long-running queries
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Aiven does not terminate any customer queries even if they run
indefinitely, but long-running queries can cause issues by locking
resources and therefore preventing database maintenance tasks such as
backups.

To identify and terminate such long-running queries, you can do it from
either:

-   [Aiven Console](https://console.aiven.io)
-   [MySQL shell](/docs/products/mysql/howto/connect-from-cli) (`mysql`)

## Terminate long running queries from the Aiven Console

1.  Log in to the [Aiven Console](https://console.aiven.io/).
2.  From the **Services** page, select your Aiven for MySQL® service.
3.  In your service's page, click <ConsoleLabel name="queriesandanalysis"/> >
    **Current queries**.
4.  In the **Current queries** page, you can check the query duration
    and select **Terminate** to stop any long-running queries.

## Detect and terminate long running queries via CLI

You can
[login to your service](/docs/products/mysql/howto/connect-from-cli) using `mysqlsh` or `mysql`. Once connected, you can call the
following command on the `mysql` shell to view all running queries:

```shell
SHOW PROCESSLIST WHERE command = 'Query' AND info NOT LIKE '%PROCESSLIST%';
```

You can learn more about the `SHOW PROCESSLIST` command from the
[official
documentation](https://dev.mysql.com/doc/refman/8.4/en/show-processlist.html).

You can terminate a query manually using:

```shell
KILL QUERY pid
```

where the `pid` is the process ID output by the `SHOW PROCESSLIST`
command above.

You can learn more about the `KILL QUERY` command from the [MySQL KILL
documentation](https://dev.mysql.com/doc/refman/8.4/en/kill.html).

<RelatedPages/>

- [Enable slow query logging for Aiven for
  MySQL®](/docs/products/mysql/howto/enable-slow-queries)
- [AI database optimizer for Aiven for MySQL®](/docs/products/mysql/howto/ai-insights)
- [SQL query optimizer for Aiven for MySQL®](/docs/products/mysql/howto/query-optimizer)
