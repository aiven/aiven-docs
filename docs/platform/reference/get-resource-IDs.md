---
title: Get resource IDs
---

import ConsoleLabel from "@site/src/components/ConsoleIcons"
import RelatedPages from "@site/src/components/RelatedPages";

Resource IDs like organization ID or user ID can be useful for working with the developer tools. You can get the IDs for resources in the [Aiven Console](https://console.aiven.io/).

To access the IDs in the **Admin** part of the Console, you must be an
[organization admin](/docs/platform/concepts/permissions#organization-roles-and-permissions)

## Get an organization ID

Go to <ConsoleLabel name="userinformation"/> > <ConsoleLabel name="Organizations"/>.

You can see the ID for each organization you were invited to or are a member of.

## Get an organizational unit ID

1. On the **Home** page, click <ConsoleLabel name="admin"/>.
1. In <ConsoleLabel name="organization"/>, click **Organization and units**.
1. In the list of **Organizational units**, get the **ID**.

## Get a user ID

1. On the **Home** page, click <ConsoleLabel name="admin"/>.
1. In <ConsoleLabel name="usermanagement"/>, click **Users**.
1. Get the user ID from the URL. User IDs start with `u` and are usually at the
   end of the URL. For example, the user ID is `u1abc2345678` in the following URL:
   `https://console.aiven.io/account/a1f23bcdef4a/admin/users/u1abc2345678`

## Get an application user ID

1. On the **Home** page, click <ConsoleLabel name="admin"/>.
1. In <ConsoleLabel name="usermanagement"/>, click **Application users**.
1. Find the application user and get its **User ID**.

## Get a group ID

1. On the **Home** page, click <ConsoleLabel name="admin"/>.
1. In <ConsoleLabel name="usermanagement"/>, click **Groups**.
1. Get the group ID from the URL. Group IDs start with `ug` and are usually at the
   end of the URL. For example, the user ID is `ug1a2bc3d45e6` in the following URL:
   `https://console.aiven.io/account/a1f23bcdef4a/admin/groups/ug1a2bc3d45e6`

## Get a billing group ID

1. On the **Home** page, click <ConsoleLabel name="billing"/>.
1. Click <ConsoleLabel name="billinggroups"/>.

The ID is under the billing group names.

## Get an address ID

1. On the **Home** page, click <ConsoleLabel name="billing"/>.
1. Click <ConsoleLabel name="billingaddress"/>.

The ID for each address is under the address name.

<RelatedPages/>

- [Manage users in an organization](/docs/platform/howto/manage-org-users)
- [Manage application users](/docs/platform/howto/manage-application-users)
- [Manage billing groups](/docs/platform/howto/use-billing-groups)
