---
title: Power on/off and delete your Aiven for MySQL® service
sidebar_label: Power on/off and delete
published_url: https://aiven.io/docs/products/mysql/howto/power-cycle-service
---

import PowerService from "@site/static/includes/power-off-services.md";
import DeleteService from "@site/static/includes/delete-services.md";
import StaticIp from "@site/static/includes/static-ip-cost-warning.md";
import RelatedPages from "@site/src/components/RelatedPages";

Power off your Aiven for MySQL® service to release resources and save credits, power it
back on when you need it, or delete it permanently.

<PowerService/>

:::note
When you power on an Aiven for MySQL service, the latest backup is restored and the
binary log (binlog) is replayed to recover the data to the latest available point in time.
:::

:::note
<StaticIp/>
:::

<DeleteService/>

<RelatedPages/>

- [Understand MySQL backups](/docs/products/mysql/concepts/mysql-backups)
- [Fork Aiven for MySQL®](/docs/products/mysql/howto/fork-service)
