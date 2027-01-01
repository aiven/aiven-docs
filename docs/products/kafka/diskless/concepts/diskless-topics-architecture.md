---
title: Diskless topics architecture
sidebar_label: Architecture
---
import schemaProducerConsumer from "@site/static/images/content/figma/schema-producer-consumer.png";

Diskless topics extend the Apache Kafka® storage model by replacing local disk storage with cloud object storage.
This approach reduces broker responsibilities and avoids inter-broker replication for
diskless topics.
Kafka brokers keep a limited cache of frequently accessed data on local disk.

The architecture introduces an internal metadata service (the Batch Coordinator)
and relies on object storage for durability and scalability.

## How diskless topics work

In diskless topics, brokers write messages in batches to object storage. Each
batch is registered with the Batch Coordinator, which tracks its offset range and
location. Consumers use this metadata to fetch message data directly from storage.

Apache Kafka’s partition and topic model remains unchanged. Diskless topics continue
to support parallelism and ordering guarantees, using object storage for the data path
and the coordinator for metadata.

<img src={schemaProducerConsumer} className="centered" alt="Producer and consumer flow in diskless topics" width="100%" />

## How data moves into tiered storage

The write-ahead log is a short-lived buffer.
Data moves through three stages:

1. Producers write batches to a shared write-ahead log in object storage.
   The Batch Coordinator records where each batch is stored.
1. Aiven reads that log and builds Kafka log segments for each partition.
   The segments are cached on broker disk.
1. When a segment closes, Aiven uploads it to tiered storage.
   After the upload succeeds, Aiven deletes the matching write-ahead log data
   and Batch Coordinator metadata.

A segment closes at 128 MiB or after 24 hours, whichever comes first.
An open segment stays in the write-ahead log and on local disk until it closes.
Local retention size defaults to 128 MiB.
Local retention time matches the topic retention.
Disk use can be higher while uploads catch up, for example after a broker
replacement.
`retention.ms` and `retention.bytes` apply to the full log, across local and
remote data.
For the limits, see
[Diskless topic limitations and behavior](/docs/products/kafka/diskless/concepts/limitations).

## Writes and replicas

Any broker can accept a write and store it in the write-ahead log.
Brokers do not copy topic data to each other.
The storage provider handles replication.

Each partition has managed replicas.
A managed replica is a copy of a partition on a Kafka broker.
It keeps a local cache and serves reads for that partition.
It builds that cache from object storage.
When the service spans multiple availability zones and the topic has multiple
replicas, Aiven distributes the replicas across zones.
Only the partition leader uploads a closed segment to tiered storage.

To read from a broker in the client's availability zone, set the `diskless_az`
hint in `client.id`, or use availability zone-aware listeners.
A local read is available when that zone has a replica for the partition.
For the steps, see
[Configure availability zone-aware listeners](/docs/products/kafka/howto/configure-az-aware-listeners).

When a broker is replaced, the new replica rebuilds its cache from tiered storage.
Until that replica can read older records, it returns the retriable error `OFFSET_NOT_AVAILABLE`.
Clients that retry retriable errors request the records again.

Metadata for these topics still uses the Batch Coordinator.
For details, see [Batch Coordinator and metadata](#batch-coordinator-and-metadata).

## Role of object storage

For diskless topics, object storage replaces the local disk storage used in Classic
Kafka services. Instead of writing log segments to disk, brokers batch messages and
upload them to cloud object storage.

This design shifts durability and replication responsibilities from Kafka to the
cloud provider, reducing broker-to-broker data transfer and operational complexity.

To improve performance, brokers cache recently read data. When a broker fetches an
object, it temporarily stores the data to speed up future reads—especially within the
same availability zone.

On a diskless topic that stores data as shared objects, compaction jobs merge smaller or older objects into larger ones.
This improves read efficiency for older data and reduces the number of storage operations.
For diskless topics that use tiered storage, Aiven consolidates those objects into per-partition Kafka log segments.

## How reads are served

For diskless topics that use tiered storage, a read uses the layer that holds the offset:

- Recent data is served from memory or the write-ahead log.
- Data that was recently consolidated is served from the cache on broker disk.
- Older data is served from tiered storage as sequential reads of per-partition Kafka log segments.

The layers overlap while data moves between them.
The earliest offset is the same on every broker, including after older segments expire from tiered storage.
You do not need to change your consumers.

## Topics that use tiered storage

On services that use tiered storage for diskless topics, Aiven sets
`remote.storage.enable` to `true` when you create a diskless topic.
For the limits, see
[Diskless topic limitations and behavior](/docs/products/kafka/diskless/concepts/limitations).

## Batch Coordinator and metadata

The Batch Coordinator manages metadata for diskless topics. It assigns offsets to message
batches, tracks where each batch is stored, and preserves message order within
partitions. It does not handle message data directly.

Aiven manages this service automatically as part of the Kafka service. The service
stores the metadata that diskless topics require.

If a service has no diskless topic for two days, Aiven turns off diskless topics
for the service and turns off the metadata service.
You can turn diskless topics on again at any time.

When you turn them on again, there can be a short delay before you can create or
use them while the metadata service starts.

### Aiven Cloud deployments

In Aiven Cloud deployments, this service doesn't appear as a separate service in the
console or in billing.

### Bring Your Own Cloud (BYOC) deployments {#byoc-deployments}

In BYOC deployments, enabling diskless topics automatically creates an
Aiven for PostgreSQL® service in the project. This PostgreSQL service:

- Stores metadata required for diskless topics.
- Appears as a separate service in the project.
- Gets the linked Kafka service's tags when it's created. Later changes to the Kafka
  service's tags aren't copied.
- Has a `batch-coordinator` tag whose value is the Kafka service name.
- Has termination protection enabled, so you can't delete it directly.

Aiven manages this PostgreSQL service and automatically deletes it when you delete the
linked Kafka service. Don't configure or manage it independently.

### Maintenance behavior

When you schedule or start maintenance for an Aiven Standard Kafka service that uses
diskless topics, the internal Batch Coordinator is updated in the same maintenance window
as the Kafka service. Maintenance details for both components are shown together in the
service’s maintenance view in the Aiven Console. References to internal components can
appear during maintenance or upgrade flows, but you cannot manage them independently.

## Services with mixed topics: classic and diskless

Standard Kafka services can include both classic and diskless topics in the same
deployment:

- In Classic Kafka services, classic topics store data on local disks managed by brokers.
- In Standard Kafka services, classic topics use managed remote storage.
- Diskless topics store data in cloud object storage.
- Metadata for both topic types is shared using Kafka’s KRaft protocol.

This setup supports gradual adoption. You can run classic and diskless topics side by
side, depending on your use case. Some features, such as transactions, are supported
only on classic Kafka topics.
