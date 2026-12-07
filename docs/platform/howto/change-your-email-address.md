---
title: Change your email address
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import RelatedPages from "@site/src/components/RelatedPages";

You can't change your login email address directly. Instead, you can create a user with the new email address and remove the user with the old email address.
Aiven support cannot change your email address.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`role:organization-admin`'],
    },
  ]}
/>

1.  On the **Home** page, click <ConsoleLabel name="admin"/>.
1.  In <ConsoleLabel name="usermanagement"/>, click **Users**.
1.  Click **Invite users**.
1.  Enter the new email address.
1.  Click **Invite users**.
1.  Remove the old user from all groups and
    [add the new user to those groups](/docs/platform/howto/manage-groups).
1.  Optional: Update the new user's [permissions](/docs/platform/concepts/permissions).
1.  After the user accepts the invite and you confirm that they have the correct access,
    [remove the old user](/docs/platform/howto/manage-org-users) from the organization.

<RelatedPages/>

- [Manage users in an organization](/docs/platform/howto/manage-org-users)
- [Manage permissions](/docs/platform/howto/manage-permissions)
