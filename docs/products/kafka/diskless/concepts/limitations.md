---
title: Diskless topic limitations and behavior
sidebar_label: Limitations and behavior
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

## Limits for diskless topics with tiered storage

For details about data storage, see
[Diskless topics architecture](/docs/products/kafka/diskless/concepts/diskless-topics-architecture).

:::warning[Cannot turn off tiered storage]
You cannot turn this storage behavior off for the service.
:::

The following settings are rejected:

- You cannot enable unclean leader election.
- You cannot set `local.retention.bytes` on a diskless topic.

You can set `local.retention.ms` on a diskless topic only to `-2`.
That value makes local retention time match `retention.ms` for the topic.
Local retention size still applies.
Local retention cannot exceed the topic retention.

When you create a diskless topic, set the replication factor to 3 when the
service has 3 or more nodes.
When the service has fewer than 3 nodes, set the replication factor to the
number of nodes.
A value of `1` uses that replication factor.
You can also set the replication factor directly.
In the API, you can also omit it.
Other values cause the request to fail.
The error includes the required replication factor.
An update that omits the replication factor, or sets it to `1`, keeps the current value.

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
