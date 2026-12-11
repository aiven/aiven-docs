---
title: Manage Aiven for PostgreSQL® extensions
sidebar_label: Manage extensions
published_url: https://aiven.io/docs/products/postgresql/howto/manage-extensions
---

import RelatedPages from "@site/src/components/RelatedPages";

Install, update, and remove PostgreSQL® extensions on Aiven for PostgreSQL using SQL commands.

Aiven for PostgreSQL supports a curated set of extensions that you install, update, and
remove using SQL commands. By default, all database users can manage extensions,
including the default `avnadmin` user and any other database user created through the
Aiven Console, Aiven CLI, Aiven API, or Aiven Provider for Terraform. Aiven for
PostgreSQL applies an extension allowlist at the service level, so managing extensions
doesn't require elevated database privileges. On PostgreSQL 15 and later, you can
[restrict extension management to the database owner](#restrict-extension-management-to-the-database-owner).

:::tip
Instead of running SQL commands, you can also manage extensions using an AI assistant
connected to [Aiven MCP](/docs/tools/mcp-server), or using the extensions manager in
[PG Studio](/docs/products/postgresql/howto/pg-studio/#extensions).
:::

## Install an extension

To install an extension, run:

```sql
CREATE EXTENSION EXTENSION_NAME CASCADE;
```

## Update an extension

To upgrade an already-installed extension to the latest version, run:

```sql
ALTER EXTENSION EXTENSION_NAME UPDATE;
```

## Delete an extension

To delete an extension, run:

```sql
DROP EXTENSION EXTENSION_NAME;
```

## Restrict extension management to the database owner

On PostgreSQL 15 and later, you can restrict extension management in a database to the
owner of that database. Use this when your security policy requires that users without
`CREATE` privilege on a database cannot add or remove extensions in it.

The restriction is off by default and applies per database. Its effect depends on the
[installation method](/docs/products/postgresql/reference/list-of-extensions#installation-methods)
of the extension:

| Installation method | Who can manage it by default | With the restriction on |
| --- | --- | --- |
| Extension allowlist | Any database user | Only the database owner |
| Trusted | <ul><li>Install: Users with `CREATE` privilege on the database</li><li>Update or drop: The extension owner</li></ul> | <ul><li>Install: Users with `CREATE` privilege on the database</li><li>Update or drop: The extension owner</li></ul> |

To see the installation method of each extension, see
[Extension versions per PostgreSQL release](/docs/products/postgresql/reference/list-of-extensions-for-each-version),
or run the following command, which lists the extensions in the extension allowlist of
your service:

```sql
SHOW extwlist.extensions;
```

To enable the restriction:

1. Connect to the service as `avnadmin`. For instructions, see
   [Connect to Aiven for PostgreSQL](/docs/products/postgresql/howto/list-code-samples).

1. Enable the restriction on a database:

   ```sql
   ALTER DATABASE DATABASE_NAME SET extwlist.restrict_to_database_owner = on;
   ```

1. Reconnect to the database. Database-level settings apply to new sessions only.

To remove the restriction, run:

```sql
ALTER DATABASE DATABASE_NAME SET extwlist.restrict_to_database_owner = off;
```

:::note
By default, only `avnadmin` and other members of the `avnadmin_group` role can change
`extwlist.restrict_to_database_owner`. Database owners and other database users cannot
turn the restriction on or off.
:::

### Let another role change the restriction

To let one of your own roles change the restriction, connect as `avnadmin` and grant
that role the `SET` privilege on the parameter:

```sql
GRANT SET ON PARAMETER extwlist.restrict_to_database_owner TO ROLE_NAME;
```

Use this to delegate the setting to a role that manages the databases of one
application, instead of sharing `avnadmin` credentials.

## Request an extension

Aiven welcomes suggestions for additional extensions, and some extensions can be enabled
on request. For any extension that's not on the
[list of approved extensions](/docs/products/postgresql/reference/list-of-extensions),
[open a support ticket](/docs/platform/howto/support#create-a-support-ticket) and
include:

-   The extension you're requesting.
-   The database service and user database that need it.

## FAQ

-   **Do you need extra configuration before installing `pg_stat_plans` or
    `pg_stat_monitor`?** Yes. Enable the matching
    [advanced configuration](/docs/products/postgresql/reference/advanced-params)
    parameter for your service, `pg_stat_plans_enable` or `pg_stat_monitor_enable`,
    before you install either extension. Enabling either parameter applies a service
    restart.
-   **Does a maintenance update also update your extensions?** No. User schemas and
    functions often rely on specific extension versions, so Aiven for PostgreSQL doesn't
    assume that every extension is safe to upgrade automatically. To test an extension
    upgrade before applying it to your live database, fork your service and run the
    upgrade on the copy.
-   **Can you install untrusted language extensions, such as `plpythonu`?** No. Aiven
    for PostgreSQL doesn't support _untrusted_ language extensions because they would
    compromise the ability to guarantee the highest possible service level.

<RelatedPages/>

-   [Extensions on Aiven for PostgreSQL®](/docs/products/postgresql/reference/list-of-extensions)
-   [PG Studio for Aiven for PostgreSQL®](/docs/products/postgresql/howto/pg-studio/)
-   [Extension versions per PostgreSQL release](/docs/products/postgresql/reference/list-of-extensions-for-each-version)
-   [Advanced parameters for Aiven for PostgreSQL®](/docs/products/postgresql/reference/advanced-params)
-   [Support](/docs/platform/howto/support)
