---
title: AI gateway billing overview
sidebar_label: Billing overview
early: true
---

import RelatedPages from "@site/src/components/RelatedPages";

Pay for AI gateway usage with prepaid credits that all projects in your organization share.
You can also request to pay by bank transfer.

## Prepaid credits

Credits belong to your organization and every request that
goes through the AI gateway is charged to the organization's credits.

Each request is priced by the model it uses and the number of tokens it processes.
Input, output, cache read, and cache write tokens each have their own price.
You can view model costs on the [model list](/docs/products/ai-gateway/model-catalog).

When your organization has no credits left, the AI gateway refuses new requests
for paid models.

To control how fast credits are used,
[set spend limits](/docs/products/ai-gateway/set-spend-limits).
