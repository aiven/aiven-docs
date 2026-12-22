---
title: Cold storage in Aiven for OpenSearch®
sidebar_label: Cold storage
---

import RelatedPages from "@site/src/components/RelatedPages";

Cold storage keeps rarely searched Aiven for OpenSearch® indices in low-cost object storage while they stay searchable, so you can retain more data without adding data nodes or disks.

## How cold storage works

Cold storage uses the OpenSearch
[searchable snapshots](https://docs.opensearch.org/latest/tuning-your-cluster/availability-and-recovery/snapshots/searchable_snapshot/)
feature. A service with cold storage has a group of nodes with the OpenSearch `warm` role
in addition to its cluster manager and data nodes.

- **Data nodes** hold regular indices on local disks and handle writes and frequent
  searches.
- **Object storage** holds the data of cold indices. Aiven creates and manages it for your
  service and encrypts the data stored in it.
- **Warm-role nodes** run searches on cold indices. They download the parts of an index
  that a search needs from object storage and keep them in a local disk cache.

You move an index to cold storage with an
[Index State Management (ISM)](/docs/products/opensearch/howto/migrate-ism-policies)
policy. The policy takes a snapshot of the index in the cold storage repository,
`aiven_repo_searchable_snapshots`. It then restores the snapshot as a searchable snapshot
index, which has the `remote_snapshot` store type. The policy then deletes or replaces the
original index to free disk space on the data nodes.

```mermaid
graph LR
    A[New writes] --> B[Data nodes<br/>Local disks]
    B -->|"ISM: snapshot and<br/>convert to remote"| C[Object storage<br/>Cold indices]
    C -->|"Searches"| D[Warm-role nodes<br/>Local cache]

    style B fill:#fff3e8
    style C fill:#cfeefc
    style D fill:#e8f7ec
```

:::note
The OpenSearch `warm` node role serves cold storage. It is different from the warm data
nodes in [hot/warm data tiering](/docs/products/opensearch/concepts/hot-warm-tiering),
which are data nodes with the `temp=warm` attribute and store indices on local disks.
:::

## Cold indices

Cold indices behave differently from indices on data nodes:

- **Read-only**: Cold indices accept searches but not writes. To change the data, reindex
  it into an index on the data nodes.
- **Slower searches**: The first search of a cold index downloads data from object
  storage, so it takes longer than a search on a data node. Searches of data that is in
  the cache of the warm-role nodes are faster.
- **Replicas**: A cold index has at most one replica fewer than the number of warm-role
  nodes. Aiven lowers the replica count of a cold index that exceeds this limit.
- **Outside data streams**: A cold index made from a backing index of a data stream isn't
  part of the data stream. Searches of the data stream don't include the cold index, and
  the data stream doesn't manage it.

## Requirements

- Aiven for OpenSearch® 3.6 or later.
- A cluster plan with a group of warm-role nodes.
  [Contact Aiven](https://aiven.io/contact) to get a plan with cold storage. With the plan,
  Aiven gives your project access to the snapshot API setting.
- [OpenSearch Security management](/docs/products/opensearch/howto/enable-opensearch-security)
  enabled, and the
  [`opensearch.enable_snapshot_api`](/docs/products/opensearch/reference/advanced-params#opensearch_enable_snapshot_api)
  advanced parameter set to `true`. ISM policies need the snapshot API to move indices to
  cold storage.

When you create a service on a plan with warm-role nodes, or change an existing service
to such a plan, Aiven sets up cold storage for the service automatically.

## Limitations

A service with cold storage has the following limitations:

- You can change the service plan only to another plan with warm-role nodes.
- You cannot [migrate the service](/docs/products/opensearch/howto/change-cloud-region) to
  another cloud or region.
- You cannot [fork the service](/docs/products/opensearch/howto/fork-service).
- You cannot use
  [cross-cluster replication](/docs/products/opensearch/concepts/cross-cluster-replication-opensearch)
  with the service as a leader or a follower.

:::warning
Moving an existing service to a plan with warm-role nodes is permanent. After the plan
change, the service keeps cold storage and stays in its cloud and region.
:::

## Costs

You pay for the nodes in your service plan and for the data stored in cold storage. For
pricing, [contact Aiven](https://aiven.io/contact).

<RelatedPages/>

- [Move indices to cold storage](/docs/products/opensearch/howto/cold-storage)
- [Hot/warm data tiering in Aiven for OpenSearch®](/docs/products/opensearch/concepts/hot-warm-tiering)
- [Dedicated node roles in Aiven for OpenSearch®](/docs/products/opensearch/concepts/dedicated-node-roles)
- [Index State Management policies](/docs/products/opensearch/howto/migrate-ism-policies)
