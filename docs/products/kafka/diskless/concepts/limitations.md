---
title: Diskless topic limitations and behavior
sidebar_label: Limitations and behavior
published_url: https://aiven.io/docs/products/kafka/diskless/concepts/limitations
---

Diskless topics are compatible with Kafka APIs and clients, with some limitations:

- Transactions are not supported for produce or consume operations.
- Compacted topics are not supported.
- Kafka Streams state stores are not supported. Stream processing can read from diskless
  topics, but use classic topics for writes at this time.

:::warning[Cannot switch back to classic topic]
You cannot switch a diskless topic back to a classic topic. To switch a
classic topic to diskless, see
[Switch a classic topic to a diskless topic](/docs/products/kafka/howto/switch-topic-to-diskless).
:::

## Plan restrictions {#plan-restrictions}

A plan that does not support diskless topics has these limits:

- You cannot turn diskless topics on for the service.
- Diskless topics that are already on stay on when you change to the plan.
  You can continue to create and use diskless topics.
- If diskless topics are turned off for the service, you cannot turn them on again.
  Upgrade to a larger plan, or contact
  [Aiven support](/docs/platform/howto/support#create-a-support-ticket).

Diskless topics also use an internal metadata service. For idle shutdown, BYOC,
and maintenance, see
[Batch Coordinator and metadata](/docs/products/kafka/diskless/concepts/diskless-topics-architecture#batch-coordinator-and-metadata).
