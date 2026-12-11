---
title: AI gateway billing overview
sidebar_label: Overview
limited: true
published_url: https://aiven.io/docs/products/ai-gateway/billing-overview
---

import RelatedPages from "@site/src/components/RelatedPages";

By default, you pay for AI gateway usage with prepaid AI gateway credits that all projects in your organization share.
You can also request to pay by bank transfer.

## Prepaid credits

[Gateway credits](/docs/products/ai-gateway/add-credits) belong to your organization
and every request that goes through the AI gateway is charged to these credits.

Each request is priced by the model it uses and the number of tokens it processes.
Input, output, cache read, and cache write tokens each have their own price.
You can view model costs on the [model list](/docs/products/ai-gateway/model-catalog).

When your organization has no credits left, the AI gateway refuses new requests
for paid models.

You can [track usage and spend](/docs/products/ai-gateway/metrics)
and organization admin can
[set spend limits](/docs/products/ai-gateway/set-spend-limits).

:::note[Note]
You cannot use trial or other Aiven credits for the AI gateway.
:::

## Pay by bank transfer

You can request to pay for AI gateway usage by bank transfer instead of purchasing
credits.
To request payment by bank transfer, [contact the sales team](https://aiven.io/contact).

<RelatedPages/>

- [Add AI gateway credits](/docs/products/ai-gateway/add-credits) to your organization.
