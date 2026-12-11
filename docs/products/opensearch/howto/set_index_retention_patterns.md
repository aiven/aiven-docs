---
title: Index retention patterns
published_url: https://aiven.io/docs/products/opensearch/howto/set_index_retention_patterns
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RelatedPages from "@site/src/components/RelatedPages";
import ConsoleLabel from "@site/src/components/ConsoleIcons";

Learn to set index retention patterns and manage maximum indices in your Aiven for OpenSearch® instance.

Index retention patterns are a legacy approach for capping the number of indices that
match a name pattern, from before Index State Management (ISM) was available on Aiven
for OpenSearch. Use ISM instead for any index you're setting up now. For more
information, see
[Index lifecycle management](/docs/products/opensearch/concepts/indices#index-lifecycle-management).

## Set index retention patterns
To define index retention policies for your OpenSearch indices:

<Tabs groupId="retention-method">
<TabItem value="Console" label="Console" default>

1. Log in to the [Aiven Console](https://console.aiven.io), select your project,
   and select your Aiven for OpenSearch service.
1. In the <ConsoleLabel name="data"/> section, click **Indexes**.
   The **Indexes** section lists the patterns that are currently in use.
1. Click **Add pattern**.
1. Enter the pattern to use and the maximum index count for the pattern.
1. Click **Create**.

</TabItem>
<TabItem value="API" label="API">

Alternatively, you can use the [API](https://api.aiven.io/doc/) with a request similar
to the following:

```bash
 curl -X PUT --data '{
  "user_config": {
    "index_patterns": [
      {"pattern": "logs*", "max_index_count": 2},
      {"pattern": "test.?", "max_index_count": 3}
    ]
  }
}' \
  --header "content-type: application/json" \
  --header "authorization: aivenv1 <YOUR TOKEN HERE>" \
  https://api.aiven.io/v1beta/project/<project>/service/<service_name>

```

Parameters:

- `<project>`: Your Aiven project name.
- `<service_name>`: Name of your Aiven for OpenSearch service.

</TabItem>
</Tabs>


<RelatedPages/>

- [Indices in Aiven for OpenSearch](/docs/products/opensearch/concepts/indices)
