---
title: Managed users
---

import ConsoleLabel from "@site/src/components/ConsoleIcons"
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import RelatedPages from "@site/src/components/RelatedPages";

The managed users feature lets you centrally manage your organization's users and helps you to secure your organization in Aiven.

With managed users, you can:

- Control how users log in with [authentication policies](/docs/platform/howto/set-authentication-policies),
  not just how they access the organization
- Have visibility of all users in your domain even if they weren't added to the Aiven
  organization
- Set their state, including deactivating and deleting user accounts

Managed users are also restricted from making changes to their profiles and creating new
organizations.
[Organization admin](/docs/platform/concepts/permissions#organization-roles-and-permissions)
can create organizations.

## Make organizations user managed users

To make your users managed users, [verify a domain](/docs/platform/howto/manage-domains).
Users in an organization with a verified domain automatically become managed users.

## View all managed users in an organization

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`organization:users:read`', '`role:organization:admin`'],
    },
  ]}
/>

1. On the **Home** page, click <ConsoleLabel name="admin"/>.
1. In <ConsoleLabel name="usermanagement"/>, click **Users**.

## Deactivate a managed user

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`organization:users:write`', '`role:organization:admin`'],
    },
  ]}
/>

1. On the **Home** page, click <ConsoleLabel name="admin"/>.
1. In <ConsoleLabel name="usermanagement"/>, click **Users**.
1. Find the user and click <ConsoleLabel name="actions"/> > **Deactivate**.

   You can also select multiple users and click <ConsoleLabel name="deactivateuser"/>.

You can follow the same process to reactivate the user.

<RelatedPages/>

- [Manage users in an organization](/docs/platform/howto/manage-org-users)
- [Manage domains](/docs/platform/howto/manage-domains)
- [SAML identity providers and verified
  domains](/docs/platform/howto/list-identity-providers)
