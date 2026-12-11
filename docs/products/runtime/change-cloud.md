---
title: Change cloud for Aiven Runtime
sidebar_label: Change cloud
published_url: https://aiven.io/docs/products/runtime/change-cloud
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";

You can change the cloud provider or region of an Aiven Runtime application.
Changing the cloud triggers a redeployment of the branch's previously deployed commit.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`project:services:write`', '`role:project:admin`', '`role:project:manager`'],
    }
  ]}
/>

1. In your project, click <ConsoleLabel name="runtime"/>.
1. Open your application.
1. In the **Cloud and network** section, click **Change cloud**.
1. Select a cloud provider and region.
1. Optional: Select a different plan.
1. Click **Change**.

The app is rebuilt in the new cloud provider and region.
This process may take a few moments.
