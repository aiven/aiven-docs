---
title: Diskless topics for Apache Kafka®
description: A diskless topic is an Apache Kafka® topic that stores its data in cloud object storage instead of on local disk.
---

import RelatedPages from "@site/src/components/RelatedPages";

A diskless topic is an Apache Kafka® topic that stores its data in cloud object storage.
Kafka brokers keep a limited cache on local disk.
You can create both classic and diskless topics in a Standard Kafka service.
Topics you create are classic topics unless you select the diskless topic type.

Standard Kafka services on Aiven Cloud include diskless topics.
Business and Premium `-inkless` plans in Bring Your Own Cloud (BYOC) also include
diskless topics.
In BYOC, Aiven manages the Kafka service in your cloud account, and you control
the infrastructure and data.

## About diskless topics

Topic data is stored in Amazon S3, Google Cloud Storage (GCS), or Azure Blob Storage.
This design simplifies operations, reduces cross-availability zone (AZ) traffic,
and supports cost-effective scaling.

Data is batched and written to object storage. Partition metadata and message ordering
are managed by an internal coordination layer that Aiven deploys and operates to support
diskless topics. For details, see [Batching and delivery](/docs/products/kafka/diskless/concepts/batching-and-delivery).

Diskless topics work with standard Kafka APIs and clients, and most applications do not
require any changes to use them. If you use the Kafka CLI (`kafka-topics.sh`) to create or
configure diskless topics, use the script from the [Inkless repository](https://github.com/aiven/inkless).

For architectural details, see
[Diskless topics architecture](/docs/products/kafka/diskless/concepts/diskless-topics-architecture).

## Benefits of using diskless topics

Diskless topics are well suited for workloads that require high throughput and rapid
scaling. They provide:

- **Elastic scaling**: Supports high throughput and scales in seconds.
- **No disk overruns**: Object storage holds topic history, so broker disk
  capacity does not limit retention.
  Brokers use local disk for a cache.
- **Lower storage and network costs**: Reduces cross-availability zone traffic by
  offloading data to cloud object storage.
- **Lower latency for hot data**: Frequently accessed data is cached on brokers to
  improve fetch performance.
- **Simplified storage management**: No need to manage broker disks, rebalance partitions,
  or manually provision storage.
- **Faster scaling and node replacement**: Removing large local disks reduces data
  movement during scaling and node rotation.
- **Compliance and security**: In BYOC deployments, the service runs entirely within
  your own cloud account.

:::note
Internal and ecosystem topics (such as consumer offsets, Kafka Connect, MirrorMaker 2,
and Schema Registry topics) are managed by the service. You cannot change their storage
type or configuration.
:::

## Diskless vs. classic Kafka topics

In Classic Kafka services, classic topics store data on the local disks of
Kafka brokers and replicate it between brokers.

Diskless topics store data in cloud object storage, and the storage provider
handles replication.
For diskless topics that use tiered storage, each partition has managed replicas.
Each replica keeps a local cache on a Kafka broker and serves reads for the partition.
Replicas do not copy topic data from each other.
For details, see [Diskless topics architecture](/docs/products/kafka/diskless/concepts/diskless-topics-architecture).

On a Standard Kafka service, you can use both diskless and classic topics.
This allows you to:

- Adopt diskless topics gradually.
- Continue running workloads that require features that diskless topics do not support.
- Maintain flexibility in your deployment strategy.

For a detailed comparison, see [Compare diskless and classic topics](/docs/products/kafka/diskless/concepts/topics-vs-classic).

## Create a diskless topic

In the Aiven Console, select **Diskless topic** when you create the topic.

In the Aiven API, Aiven CLI, and Terraform, set `diskless_enable` to `true`.
The Aiven CLI flag is `--diskless-enable`.
Kafka clients use the topic configuration `diskless.enable`.

On services that use tiered storage for diskless topics, Aiven sets
`remote.storage.enable` to `true` when you create a diskless topic.

For the steps, see
[Create Apache Kafka® topics](/docs/products/kafka/howto/create-topic).

For information about how compute, storage, and network usage are billed, see
[Pricing for Aiven for Apache Kafka®](/docs/products/kafka/concepts/kafka-pricing).

<RelatedPages/>

- [Create an Aiven for Apache Kafka® Professional tier service](/docs/products/kafka/get-started/create-kafka-service)
- [Diskless topics architecture](/docs/products/kafka/diskless/concepts/diskless-topics-architecture)
- [Diskless topics limitations](/docs/products/kafka/diskless/concepts/limitations)
- [Create Apache Kafka® topics](/docs/products/kafka/howto/create-topic)
