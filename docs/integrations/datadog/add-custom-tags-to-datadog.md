---
title: Add custom tags Datadog integration
published_url: https://aiven.io/docs/integrations/datadog/add-custom-tags-to-datadog
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

When using the Datadog integration in the [Aiven Console](https://console.aiven.io/), Aiven automatically includes a set of standard tags in all data sent to Datadog.

These tags consist of: `aiven-cloud:<cloud_name>`,
`aiven-service-type:<service_type>`, `aiven-service:<service_name>` and
`aiven-project:<project_name>`.

In addition to the standard tags, you have the flexibility to include
your own custom tags, which will then be appended to the data sent to
Datadog.

You have the option to configure these tags at both the endpoint
configuration level and on a per-service integration level.

## Configure tags for the Datadog endpoint {#h_0e3d855c3f}

When configuring tags at the service integration level, it's important
to note that these tags apply exclusively to the specific integration or
connection being configured. Any tags configured at the endpoint level
will be included in addition to these tags.

To add tags to the endpoint:

1.  In your project in the [Aiven Console](https://console.aiven.io/), click
    <ConsoleLabel name="integration endpoints"/>.
1.  Find your Datadog endpoint, and click <ConsoleLabel name="actions"/> > **Edit**.
1.  Enter an **Endpoint tag** and, optionally, a **Comment**, and click **Add tag**.
1.  Click **Save changes**.

## Configure tags for a service {#h_e11242c546}

When configuring tags at the service integration level, the tags are
exclusively applied to that specific integration (connection).
Additionally, any tags configured at the endpoint level will be appended
to these tags.

To add tags to the service integration:

1.  In the [Aiven Console](https://console.aiven.io/), open your service.
1.  On the sidebar, click <ConsoleLabel name="integrations"/>.
1.  Find the Datadog integration, and click <ConsoleLabel name="actions"/> >
    **Edit**.
1.  Enter a **Custom service tag** and, optionally, a **Comment**, and click
    **Add tag**.
1.  Click **Save configuration**.

<RelatedPages/>

- [Send metrics to Datadog](/docs/integrations/datadog/datadog-metrics)
- [Send logs to Datadog](/docs/integrations/datadog/datadog-logs)
- [Datadog and Aiven](/docs/integrations/datadog)
