---
title: Enable Aiven Context for an organization
sidebar_label: Enable Context
limited: true
---

import RequirementsPanel from "@site/src/components/RequirementsPanel";

Aiven Context gives your organization's agents [access to service metadata](/docs/products/context) through MCP.

:::important[Important]
When Aiven Context is enabled, all users and their agents in your organization
can read the cataloged service metadata through MCP.
:::

## Request access

Aiven Context is a [limited availability feature](/docs/platform/concepts/service-and-feature-releases).
You can request access in the Aiven Console to enable it for your organization.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['role:organization:admin'],
    },
  ]}
/>

1. In your organization, click **Admin**.
1. In **Organization**, click **Context**.
1. Click **Request access**.
