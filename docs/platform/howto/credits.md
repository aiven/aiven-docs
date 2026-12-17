---
title: Use credits
---

import ConsoleLabel from "@site/src/components/ConsoleIcons"
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import RelatedPages from "@site/src/components/RelatedPages";

Use Aiven credits to pay for your Aiven services by adding them to a billing group.
All projects assigned to the billing group automatically use its credits for the costs
of the projects and the services within the projects.

:::note[Note]
You cannot use Aiven credits for the AI gateway.
[Add AI gateway credits](/docs/products/ai-gateway/add-credits) to your organization instead.
:::

<RequirementsPanel
	items={[
		{
			label: 'Permissions',
			values: ['`organization:billing:write`', '`role:organization:admin`'],
		},
	]}
/>

To add credits to a billing group:

1. On the **Home** page, click <ConsoleLabel name="billing"/>.
1. Click <ConsoleLabel name="billinggroups"/>.
1. Find the billing group and click **Details**.
1. On the **Credits** tab, enter the credit code and click **Claim credits**.

<RelatedPages/>

- [Manage billing groups](/docs/platform/howto/use-billing-groups)
- [Manage credit cards](/docs/platform/howto/manage-payment-card)
- [Download invoices](/docs/platform/howto/download-invoices)
