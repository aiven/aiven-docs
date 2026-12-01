---
title: Diskless topics for Apache Kafka®
description: A diskless topic is an Apache Kafka® topic that stores its data in cloud object storage instead of on local disk.
---

import RelatedPages from "@site/src/components/RelatedPages";

A diskless topic is an Apache Kafka® topic that stores its data in cloud object storage instead of on local disk.
Diskless topics are available in Standard Kafka services for Aiven for Apache Kafka®.
Topics you create are classic topics unless you select the diskless topic type.

## Availability

- **Aiven Cloud:** On eligible Standard Kafka plans, diskless topics are available by
  default. To create a service without diskless topics, see
  [Create a Professional tier service](/docs/products/kafka/get-started/create-kafka-service).
- **Bring Your Own Cloud (BYOC):** Diskless topics are available on Business and Premium
  `-inkless` plans. Aiven manages the Kafka service in your cloud account, and you
  control the infrastructure and data.

:::note[Note]
Aiven turns off diskless topics after two days if you do not create one. For more
information, see
[Internal metadata service behavior](/docs/products/kafka/diskless/concepts/limitations#internal-metadata-service).
:::

## About diskless topics

Topic data is stored in Amazon S3, Google Cloud Storage (GCS), or Azure Blob Storage.
This design simplifies operations, reduces cross-availability zone (AZ) traffic, and supports
cost-effective scaling.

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
- **No disk overruns**: Shifting to object storage removes broker disk capacity limits.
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

Diskless topics store data in cloud object storage and do not rely on broker-managed
replication or partition leadership. In Classic Kafka services, classic topics store
data on broker-local disks and use standard Kafka replication.

On Standard Kafka services where diskless topics are available, you can use both
diskless and classic topics in the same service. This allows you to:

- Adopt diskless topics gradually.
- Continue running workloads that require features not yet supported by diskless topics.
- Maintain flexibility in your deployment strategy.

For a detailed comparison, see [Compare diskless and classic topics](/docs/products/kafka/diskless/concepts/topics-vs-classic).

For information about how compute, storage, and network usage are billed, see
[Pricing for Aiven for Apache Kafka®](/docs/products/kafka/concepts/kafka-pricing).

<RelatedPages/>

- [Create an Aiven for Apache Kafka® Professional tier service](/docs/products/kafka/get-started/create-kafka-service)
- [Diskless topics architecture](/docs/products/kafka/diskless/concepts/diskless-topics-architecture)
- [Diskless topics limitations](/docs/products/kafka/diskless/concepts/limitations)
- [Create Apache Kafka® topics](/docs/products/kafka/howto/create-topic)
