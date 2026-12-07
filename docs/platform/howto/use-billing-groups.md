---
title: Manage billing groups
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import TrialCredits from "@site/static/includes/trial-credits-block-deletion.md";
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import RelatedPages from "@site/src/components/RelatedPages";

Costs associated with services and features in an Aiven project are charged to the payment method assigned to its [billing group](/docs/platform/concepts/billing-and-payment#billing-groups).

Billing groups let you set up billing profiles and use them across different projects
in your organization. A consolidated [invoice](/docs/platform/howto/use-billing-groups)
is created for each billing group.

## Create a billing group

<RequirementsPanel
   items={[
      {
         label: 'Permissions',
         values: ['`organization:billing:write`', '`role:organization:admin`'],
      },
   ]}
/>

1.  On the **Home** page, click <ConsoleLabel name="billing"/>.

1.  Click <ConsoleLabel name="billinggroups"/>.

1.  Click **Create billing group**.

1.  Enter a name for the billing group.

1.  Select the [addresses](/docs/platform/howto/manage-billing-addresses),
    payment method, and currency.

1. Optional: Enter your **VAT ID**.

   If you get errors for your VAT ID, you can select
   **Skip the VAT ID validation**. Your ID will be validated later.

1.  Enter the other billing details and click **Create billing group**.

## Update a billing group

<RequirementsPanel
   items={[
      {
         label: 'Permissions',
         values: ['`organization:billing:write`', '`role:organization:admin`'],
      },
   ]}
/>

To change the name, payment method, billing and shipping addresses, VAT ID,
billing contact emails, invoice emails, or other billing details:

1.  On the **Home** page, click <ConsoleLabel name="billing"/>.
1.  Click <ConsoleLabel name="billinggroups"/>.
1.  Find the billing group to update and click **Edit**.
1.  Update the billing group and click **Save changes**.

:::note[Note]
You cannot change a billing group's payment method to or from a marketplace
subscription in the Aiven Console. To use a marketplace subscription as a payment method,
[send the subscription details to Aiven support](/docs/platform/howto/list-marketplace-payments).
:::

## Assign a billing group to a project {#assign-a-billing-group-to-a-project}

You can assign any billing group in your organization to a project. To assign
a billing group from another organization, you have to
[move the project to that organization](/docs/platform/howto/manage-project#move-a-project).

<RequirementsPanel
   items={[
      {
         label: 'Permissions',
         values: ['`organization:projects:write`', '`role:organization:admin`'],
      },
   ]}
/>

1.  In the project, click **Settings**.
1.  In the **Project settings** section, choose a billing group to assign the project to.
1.  Click **Save changes**.

## Delete a billing group

<RequirementsPanel
   items={[
      {
         label: 'Permissions',
         values: ['`organization:billing:write`', '`role:organization:admin`'],
      },
   ]}
/>

To delete a billing group, [move all projects](#assign-a-billing-group-to-a-project) assigned to it to a
different billing group first.

1.  On the **Home** page, click <ConsoleLabel name="billing"/>.
1.  Click <ConsoleLabel name="billinggroups"/>.
1.  Find the billing group to delete and click **Details**.
1.  Click <ConsoleLabel name="actions"/> at the top of the page.
1.  Click <ConsoleLabel name="delete"/>.

:::note[Note]
<TrialCredits/>
:::

<RelatedPages/>

- [Manage billing and shipping addresses](/docs/platform/howto/manage-billing-addresses)
- [Manage credit cards](/docs/platform/howto/manage-payment-card)
- [Use credits](/docs/platform/howto/credits)
