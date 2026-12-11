---
title: Change cloud for Aiven for DataHub
sidebar_label: Change cloud
published_url: https://aiven.io/docs/products/datahub/change-cloud
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";

You can change the cloud provider or region of an Aiven for DataHub service at any time.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['role:project:manager', '`project:services:write`', '`service:configuration:write`', '`role:project:admin`'],
    },
  ]}
/>

1. In your project, click <ConsoleLabel name="services"/>.
1. Open your DataHub service.
1. In the **Cloud and network** section, click
   <ConsoleLabel name="actions"/> > **Change cloud or deployment model**.
1. Select a cloud provider and region.
1. Optional: Select a different plan.
1. Click **Change**.
