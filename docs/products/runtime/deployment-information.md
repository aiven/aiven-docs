---
title: Change branch
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";

You can change your application's branch at any time.
Changing the branch triggers a redeployment of the selected branch's latest commit and clears the [pinned commit](/docs/products/runtime/release-management).

:::note[Note]
This applies only to applications deployed from a Git repository.
:::

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`project:services:write`', '`service:configuration:write`', '`role:project:admin`', '`role:project:manager`'],
    }
  ]}
/>

To change the branch:

1. In your project, click <ConsoleLabel name="runtime"/>.
1. Open your application.
1. In the **Deployment configuration** section, click **Edit**.
1. Edit the branch and click **Save changes**.
