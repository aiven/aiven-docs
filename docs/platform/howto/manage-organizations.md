---
title: Manage organizations
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import TrialCredits from "@site/static/includes/trial-credits-block-deletion.md";
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import RelatedPages from "@site/src/components/RelatedPages";

Learn how to manage your organizations via the Aiven Console.

## Delete an organization

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`role:organization:admin`'],
    },
  ]}
/>


1.  Delete all
    [projects](/docs/platform/howto/manage-project#delete-a-project) in the organization
    and in the organizational units.
1.  If you use a [marketplace subscription](/docs/platform/howto/list-marketplace-payments)
    to pay for your services, cancel the subscription in the marketplace.
1.  On the **Home** page, click <ConsoleLabel name="admin"/>.
1.  In <ConsoleLabel name="organization"/>, click **Organization and units**.
1.  For each organizational unit,
    click <ConsoleLabel name="actions"/> > <ConsoleLabel name="delete"/>.
1.  After all organizational units are deleted, for the organization
    click <ConsoleLabel name="actions"/> > <ConsoleLabel name="delete"/>.
1.  Enter the name of the organization and click **Delete**.

:::note[Note]
<TrialCredits/>
:::

## Rename an organization

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`role:organization:admin`'],
    },
  ]}
/>


1.  On the **Home** page, click <ConsoleLabel name="admin"/>.
1.  In <ConsoleLabel name="organization"/>, click **Organization and units**.
1.  Find the organization, and
    click <ConsoleLabel name="actions"/> > <ConsoleLabel name="rename"/>.
1.  Enter the new name.
1.  Click **Save changes**.

## Leave an organization

1.  Go to <ConsoleLabel name="userinformation"/> > <ConsoleLabel name="Organizations"/>.
1.  Find the organization and click **Leave**.

<RelatedPages/>

- [View and export organization event logs](/docs/platform/howto/organization-event-logs)
