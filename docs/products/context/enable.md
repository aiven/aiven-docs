---
title: Enable Aiven Context for an organization
sidebar_label: Enable Context
early: true
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";

Aiven Context gives your organization's agents [access to service metadata](/docs/products/context) through MCP.

:::important[Important]
When Aiven Context is enabled, all users and their agents in your organization
can read the cataloged service metadata through MCP.
:::

## Request access

Aiven Context is an [early availability feature](/docs/platform/concepts/service-and-feature-releases#early-availability-).
You can request access in the Aiven Console to enable it for your organization.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['role:organization:admin'],
    },
  ]}
/>

1. On the **Home** page, click <ConsoleLabel name="admin"/>.
1. In <ConsoleLabel name="organization"/>, click **Context**.
1. Click **Request access**.
