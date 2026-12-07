---
title: Create Aiven for MySQL® databases
sidebar_label: Create databases
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Once you've created your Aiven for MySQL® service, you can add additional databases, for security purposes or to isolate your data per application.

To create a MySQL® database:

1.  Log in to [Aiven Console](https://console.aiven.io/).

2.  In the **Services** page, select an Aiven for MySQL service for
    where to create a database.

3.  In your service's page, click <ConsoleLabel name="databases"/>.

4.  In the **Databases** view, select **Create database**.

5.  Enter a name for your
    database into the **Name** field and select **Add database**.

    The new database will be visible immediately.

:::tip
You can also use the
[Aiven client](/docs/tools/cli/service/database#avn-service-database-create) or the
[MySQL client](/docs/products/mysql/howto/connect-from-cli) to create your database from the CLI.
:::

<RelatedPages/>

- [Manage Aiven for MySQL® service users](/docs/products/mysql/howto/manage-service-users)
- [Connect to Aiven for MySQL® from the command
  line](/docs/products/mysql/howto/connect-from-cli)
