---
title: Use marketplace subscriptions to pay for Aiven services
sidebar_label: Use marketplace subscriptions
published_url: https://aiven.io/docs/platform/howto/list-marketplace-payments
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RelatedPages from "@site/src/components/RelatedPages";
import RequirementsPanel from "@site/src/components/RequirementsPanel";

You can change the payment method for a billing group to a marketplace subscription.
This lets you pay for your Aiven services through the AWS, Azure, or
Google Cloud marketplaces.

To change to a marketplace payment method, contact the support team with your
subscription details. Changing from direct billing to a marketplace subscription
does not disrupt your services.

<RequirementsPanel
   items={[
      {
         label: 'Permissions',
         values: ['`organization:billing:read`'],
      },
   ]}
/>

<Tabs groupId="group1">
<TabItem value="aws" label="AWS Marketplace" default>

1. [Set up your AWS Marketplace for Aiven subscription](/docs/marketplace-setup).

1. Collect information about your accounts:

   * In the Aiven Console,
     copy your [billing group ID](/docs/platform/reference/get-resource-IDs).

   * In the AWS Marketplace, copy your subscription ID.

1. Send the information to the
   [support team](/docs/platform/howto/support#create-a-support-ticket).

</TabItem>
<TabItem value="azure" label="Azure Marketplace">

1. [Set up your Azure Marketplace for Aiven subscription](/docs/marketplace-setup).

1. Collect information about your accounts:

   * In the [Aiven Console](https://console.aiven.io/),
     copy your [billing group ID](/docs/platform/reference/get-resource-IDs).

   * In the Azure Marketplace, copy your subscription ID.

1. Send the information to the
   [support team](/docs/platform/howto/support#create-a-support-ticket).

</TabItem>
<TabItem value="google" label="Google Cloud Marketplace">

1. [Set up your Google Cloud Marketplace for Aiven subscription](/docs/marketplace-setup).

1. Collect information about your accounts:

   * In the [Aiven Console](https://console.aiven.io/),
     copy your [billing group ID](/docs/platform/reference/get-resource-IDs).

   * In the Google Cloud Marketplace, copy your order ID.

1. Send the information to the
   [support team](/docs/platform/howto/support#create-a-support-ticket).

</TabItem>
</Tabs>
