---
title: AI gateway model list
sidebar_label: Model list
limited: true
published_url: https://aiven.io/docs/products/ai-gateway/model-catalog
---
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

You can view a list of all models available through the Aiven AI gateway and filter by model region.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`project:ai_gateway_keys:read`','`project:ai_gateway_keys:write`'],
    },
  ]}
/>

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

To view the model list:

1. In your project click <ConsoleLabel name="AI gateway"/>.
1. Click **Models**.

</TabItem>
<TabItem value="ai-gateway-cli" label="AI gateway CLI">

To list models using
[the `ai-gateway-cli`](/docs/products/ai-gateway/use-with-agents#set-up-with-the-ai-gateway-cli),
run:

```bash
aiven-ai-gateway models
```

</TabItem>
<TabItem value="api" label="API">

To list models using the API,
send a GET request to `/project/{projectName}/ai-gateway/models`:

```bash
curl -X GET 'https://console.aiven.io/project/{projectName}/ai-gateway/models' \
-H 'Authorization: Bearer API_KEY'
```

To filter the models by region, send a request with the `X-Aiven-Model-Residency` header.
For example, to list the models in the EU region:

```bash
curl 'https://ai.aiven.io/v1/models' \
-H 'Authorization: Bearer API_KEY' \
-H 'X-Aiven-Model-Residency: eu'
```

</TabItem>
</Tabs>

The model list shows all models available through the Aiven AI gateway.
