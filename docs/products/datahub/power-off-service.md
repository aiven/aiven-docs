---
title: Power an Aiven for DataHub service off or on
sidebar_label: Power off or on
published_url: https://aiven.io/docs/products/datahub/power-off-service
---

import PowerOffOnService from "@site/static/includes/power-off-services.md";
import RequirementsPanel from "@site/src/components/RequirementsPanel";

You can power off an Aiven for DataHub service at any time to stop all processes and reduce costs.
Powering off a DataHub service also powers off its component services.

Metadata ingestion stops and you cannot access the DataHub UI or API.
Ingestion restarts and access is restored when you power the service back on.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`project:services:write`', '`role:project:admin`'],
    },
  ]}
/>

<PowerOffOnService/>
