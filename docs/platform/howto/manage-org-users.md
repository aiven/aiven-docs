---
title: Manage users in an organization
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import RelatedPages from "@site/src/components/RelatedPages";

Adding users to your organization lets you give them access to specific projects and services within that organization.

<RequirementsPanel
    items={[
        {
            label: 'Permissions',
            values: ['`organization:users:write`', '`role:organization:admin`'],
        },
    ]}
/>

:::important[Important]
If you're using an identity provider (IdP), always add or remove users directly
through the IdP. This ensures the IdP is the authoritative source for user management,
preventing conflicts and simplifying administration.
:::

## Invite users to an organization

To add users to your organization, send them an invite:

1.  On the **Home** page, click <ConsoleLabel name="admin"/>.
1.  In <ConsoleLabel name="usermanagement"/>, click **Users**.
1.  Click **Invite users**.
1.  Enter the email addresses of the people to invite.
1.  Click **Invite users**.

The users receive an email with instructions.

## Remove users from an organization

If you remove a user from an organization, they will also be removed
from all groups and projects and no longer have access to any resources
in the organization.

To remove a user from an organization:

1.  On the **Home** page, click <ConsoleLabel name="admin"/>.
1.  In <ConsoleLabel name="usermanagement"/>, click **Users**.
1.  Find the user to remove and click
    <ConsoleLabel name="actions"/> > **Remove** and confirm.

    You can also select multiple users and click <ConsoleLabel name="remove"/>.

## Resend an invite

To resend an invite to a user:

1.  On the **Home** page, click <ConsoleLabel name="admin"/>.
1.  In <ConsoleLabel name="usermanagement"/>, click **Users**.
1.  Find the email address to resend an invite to and click
    <ConsoleLabel name="actions"/> > **Resend invite**.

    You can also select multiple users and click <ConsoleLabel name="resendinvite"/>.

The users receive a new email with instructions for signing up or accepting the
invite.

<RelatedPages/>

- [Manage groups of users](/docs/platform/howto/manage-groups)
- [Manage permissions](/docs/platform/howto/manage-permissions)
- [Managed users](/docs/platform/concepts/managed-users)
