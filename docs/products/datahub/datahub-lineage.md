---
title: View data lineage in DataHub
sidebar_label: View data lineage
published_url: https://aiven.io/docs/products/datahub/datahub-lineage
---

import RequirementsPanel from "@site/src/components/RequirementsPanel";
import ConsoleLabel from "@site/src/components/ConsoleIcons"

Data lineage is a map of how each of your data assets moves across your systems.
Lineage can help you:

- Understand your data flows at a glance, even in complex architectures.
- See which downstream systems would be affected before you change a dataset.
- Trace data-quality problems or failures back to their source.
- Build trust by showing stakeholders and auditors where data came from.

When you
[connect Aiven services to your Aiven for DataHub service](/docs/products/datahub/connect-datahub-to-services),
DataHub automatically builds this map of your data assets and syncs them
on a schedule. In DataHub, data assets are called datasets.

<RequirementsPanel
  items={[
    {
      label: 'DataHub UI permissions',
      values: [
          <>
          <code>Reader</code>, <code>Editor</code>, or <code>Admin</code> <br/>
          View the <a href="https://docs.datahub.com/docs/authorization/policies">
          DataHub access control policies documentation
          </a>
        </>,
      ],
    },
  ]}
/>

:::note[Note]
External services that you connect to DataHub are not shown in the
data lineage.
:::


## View lineage for a dataset

1. In the Aiven Console, go to your DataHub service.
1. [Log in to DataHub](/docs/products/datahub/get-started#log-in-to-datahub).
1. Search for and open a dataset.
1. Click **Lineage**.

## Refresh lineage

You can manually trigger a re-emission of lineage data between connected services.
This is useful when you make changes to service integrations or schemas.

To manually refresh lineage:

1. In the Aiven Console, go to your DataHub service.
1. Click <ConsoleLabel name="connectors"/> .
1. For the connector to refresh, click
   <ConsoleLabel name="Actions"/> > <ConsoleLabel name="refreshlineage"/>.
