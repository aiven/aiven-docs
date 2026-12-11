---
title: Power off Aiven Runtime applications
sidebar_label: Power off applications
published_url: https://aiven.io/docs/products/runtime/power-off-apps
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";

You can power an Aiven Runtime application on or off at any time.

Powering off applications doesn't affect the connected services. You can
power off services individually.

Applications that are powered off for more than 180 days are automatically deleted.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`project:services:write`', '`role:project:admin`', '`role:project:manager`'],
    },
  ]}
/>

## Power off an application

1. In your project, click <ConsoleLabel name="runtime"/>.
1. Open your application.
1. Click <ConsoleLabel name="actions"/> > **Power off app**.

## Power on an application

Powering an application on triggers a redeployment of the branch's
previously deployed commit. It doesn't deploy the latest commit.

1. In your project, click <ConsoleLabel name="runtime"/>.
1. Open your application.
1. Click <ConsoleLabel name="actions"/> > **Power on app**.

When the application finishes rebuilding, its status is **Running**.
This process can take a few moments.
