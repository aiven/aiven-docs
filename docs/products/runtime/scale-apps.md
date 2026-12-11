---
title: Change application plan for Aiven Runtime
sidebar_label: Change application plan
published_url: https://aiven.io/docs/products/runtime/scale-apps
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";

Adjust the plan of your applications at any time to scale them and optimize costs.

When you change an application plan, Runtime redeploys the branch's
previously deployed commit. Service plans for the connected services do not change.
You can change the service plans for each service separately.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`project:services:write`', '`role:services:recover`', '`role:project:admin`', '`role:project:manager`'],
    }
  ]}
/>

To change your application's plan:

1. In your project, click <ConsoleLabel name="runtime"/>.
1. Open your application.
1. In the **Application plan usage** section, click **Change plan**.
1. Select a tier, cloud, and plan.
1. Click **Change**.
