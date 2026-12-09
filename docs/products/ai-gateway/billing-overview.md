---
title: AI gateway billing overview
sidebar_label: Billing overview
early: true
---

import RelatedPages from "@site/src/components/RelatedPages";

By default, you pay for AI gateway usage with prepaid credits that all projects in your organization share.
You can also request to pay by bank transfer.

## Prepaid credits

Credits belong to your organization and every request that
goes through the AI gateway is charged to the organization's credits.

Each request is priced by the model it uses and the number of tokens it processes.
Input, output, cache read, and cache write tokens each have their own price.
You can view model costs on the [model list](/docs/products/ai-gateway/model-catalog).

When your organization has no credits left, the AI gateway refuses new requests
for paid models.

Organization admin can [track usage and spend](/docs/products/ai-gateway/metrics).
and
[set spend limits](/docs/products/ai-gateway/set-spend-limits).

## Pay by bank transfer

You can request to pay for AI gateway usage by bank transfer instead of purchasing
credits. Invoices are generated at the end of the month based on actual usage.
To request payment by bank transfer, [contact the sales team](https://aiven.io/contact).
