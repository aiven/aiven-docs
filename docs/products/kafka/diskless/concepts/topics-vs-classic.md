---
title: Compare diskless and classic Apache Kafka® topics
sidebar_label: Diskless vs. classic topics
---

Classic and diskless topics can coexist within the same Standard Kafka service.
In Standard Kafka services, classic topics use managed remote storage by default and you
cannot change this setting.

## Compare classic and diskless topics

The following table compares classic topics on a Standard Kafka service with diskless topics.

| Feature | Classic topic | Diskless topic |
| --- | --- | --- |
| Storage | Managed remote storage | Cloud object storage |
| Local disk | Local portion of the log | A limited cache |
| Replication | Kafka brokers | Storage provider |
| Partition leader | Required | Not required for writes |
| Rebalancing | Copies data when scaling | Aiven places replicas without copying data |
| Retention | Time and size | `retention.ms` and `retention.bytes` apply together |
| Replication factor | You choose it | 3, or the number of nodes if fewer than 3 |
| Compacted topics | Supported | Not supported |
| Transactions | Supported | Not supported |
| Topic creation | Auto-creation or manual | Name pattern or explicit request |

## When to use classic or diskless topics

Use **classic Kafka topics** when:

- Your application requires transactions, compaction, or low-latency delivery.
- You need compatibility with tooling that depends on classic Kafka features.

Use **diskless topics** when:

- High throughput and cost-efficient durable storage are required.
- Workload tolerates batching and slightly higher latency.
- Simplified broker operations and reduced infrastructure costs are priorities,
  especially for storage and cross-availability zone (AZ) traffic.

## Use classic and diskless topics in the same cluster

Apache Kafka clients can produce to and consume from diskless topics using the same APIs
as for classic topics. No client-side changes are needed.

A single Kafka cluster can contain both diskless and classic topics. This enables:

- Gradual adoption of diskless topics by migrating workloads incrementally
- Using classic topics for workloads that depend on unsupported features
- Consolidating streaming pipelines while optimizing for cost, durability, or
  throughput where needed
