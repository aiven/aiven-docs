---
title: Create Aiven for PostgreSQL® databases
sidebar_label: Create databases
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Once you've created your Aiven for PostgreSQL® service, you can add additional databases, whether for security purposes or to isolate your data per application.

To create a PostgreSQL® database:

1.  In the [Aiven Console](https://console.aiven.io/), on the
    **Services** page, click the Aiven for PostgreSQL service name
    for which to create a database.

1.  In your service's page, click <ConsoleLabel name="datamanagement"/> > **Databases**.

1.  In the **Databases** page, select **Create database**.

1.  In the **Create a database** window, enter a name for your
    database into the **Name** field, and select **Add database**.

    The new database is visible immediately.

:::tip
You can also use the
[Aiven client](/docs/tools/cli/service/database#avn-service-database-create) or the
[PostgreSQL client](/docs/products/postgresql/howto/connect-psql) to create your database from the CLI.
:::

<RelatedPages/>

- [Manage Aiven for PostgreSQL® service
  users](/docs/products/postgresql/howto/manage-service-users)
- [Connect to Aiven for PostgreSQL® with
  psql](/docs/products/postgresql/howto/connect-psql)
- [Restrict access to databases or tables in Aiven for
  PostgreSQL®](/docs/products/postgresql/howto/readonly-user)
