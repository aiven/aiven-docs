---
title: Power on/off and delete your Aiven for OpenSearch® service
sidebar_label: Power on/off and delete
published_url: https://aiven.io/docs/products/opensearch/howto/power-cycle-service
---

import PowerService from "@site/static/includes/power-off-services.md";
import DeleteService from "@site/static/includes/delete-services.md";
import StaticIp from "@site/static/includes/static-ip-cost-warning.md";
import RelatedPages from "@site/src/components/RelatedPages";

Power off your Aiven for OpenSearch® service to release resources and save credits, power
it back on when you need it, or delete it permanently.

<PowerService/>

:::note
When you power on an Aiven for OpenSearch service, your indices are restored from the
latest available backup.
:::

:::note
<StaticIp/>
:::

<DeleteService/>

<RelatedPages/>

- [Restore an Aiven for OpenSearch® backup](/docs/products/opensearch/howto/restore_opensearch_backup)
- [Fork Aiven for OpenSearch®](/docs/products/opensearch/howto/fork-service)
