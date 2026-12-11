---
title: Set model residency
sidebar_label: Model residency
early: true
published_url: https://aiven.io/docs/products/ai-gateway/model-residency
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ModelResidencyClaude from "@site/static/includes/ai-gateway-model-residency-claude.md";
import ModelResidencyCodex from "@site/static/includes/ai-gateway-model-residency-codex.md";
import ModelResidencyPi from "@site/static/includes/ai-gateway-model-residency-pi.md";
import ModelResidencyOpenCode from "@site/static/includes/ai-gateway-model-residency-opencode.md";

Have AI gateway process requests from your coding tools in a specific region by setting the `X-Aiven-Model-Residency` header.
Requests without the header aren't restricted to a region.

The available regions are:

- European Union: `eu`
- North America: `na`
- Global: `global`

## Set model residency for a coding tool

<Tabs groupId="group1">
<TabItem value="claude" label="Claude Code" default>

<ModelResidencyClaude/>

</TabItem>
<TabItem value="codex" label="Codex">

<ModelResidencyCodex/>

</TabItem>
<TabItem value="pi" label="Pi">

<ModelResidencyPi/>

</TabItem>
<TabItem value="opencode" label="OpenCode">

<ModelResidencyOpenCode/>

</TabItem>
</Tabs>
