---
title: Restrict access to databases or tables in Aiven for PostgreSQL®
sidebar_label: DBs  & table access control
published_url: https://aiven.io/docs/products/postgresql/howto/readonly-user
---

You can restrict access to Aiven for PostgreSQL® databases and tables by
setting up read-only permissions for specific user's roles.

:::tip
Use an AI assistant connected to [Aiven MCP](/docs/tools/mcp-server) to
review PostgreSQL roles and configure read-only access. For example:

> List the login-enabled roles and their grants on `my-pg-service`, and create
> a read-only role for the `public` schema.
:::

## Set read-only access in a schema

1.  Modify default permissions for a user's role in a particular
    schema.

    ```bash
    alter default privileges for role name_of_role in schema name_of_schema YOUR_GRANT_OR_REVOKE_PERMISSIONS
    ```

1.  Apply the new read-only access setting to your existing database
    objects that uses the affected schema.

    ```bash
    grant select on all tables in schema name_of_schema to NAME_OF_READ_ONLY_ROLE
    ```

## Set read-only access in a database

You can set up the read-only access for a specific user's role in a
particular database.

1.  Create a database which will be used as a template
    `create database ro_<name>_template...`.
1.  For the new template database, set permissions and roles that you
    want as default ones in the template.
1.  When creating a database, use
    `create database NAME with template = 'ro_<name>_template'`.
