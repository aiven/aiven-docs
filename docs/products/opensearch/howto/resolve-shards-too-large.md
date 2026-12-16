---
title: Manage large shards in Aiven for OpenSearch®
sidebar_label: Manage large shards
---

import RelatedPages from "@site/src/components/RelatedPages";

Resolve the large shard size alert in Aiven for OpenSearch® by deleting old data, splitting an index, or reindexing it with more shards.

OpenSearch doesn't enforce a shard size limit, but for guidance on the recommended range,
see [Optimal number of shards](/docs/products/opensearch/concepts/shards-number). Shards
that grow too large can fail to relocate or recover, which risks data loss.

Aiven for OpenSearch monitors shard sizes for all services. If a shard exceeds the
recommended size, you get a notification through the
`user_alert_resource_usage_es_shard_too_large` alert. Use one of the following options to
resolve it.

## Delete old records and force merge

If your application allows it, permanently delete old or unnecessary records from the
index. For example, delete records older than five days:

```bash
curl -X POST "https://USER:PASSWORD@HOST:PORT/INDEX_NAME/_delete_by_query" \
     -H 'Content-Type: application/json' \
     -d '{
  "query": {
    "range": {
      "@timestamp": {
        "lte": "now-5d"
      }
    }
  }
}'
```

Deleting documents doesn't reduce disk usage on its own. OpenSearch only marks matching
documents as deleted; it removes them from disk the next time it merges the underlying
segments. To reclaim the space immediately, force a merge after the deletion completes
and write traffic to the index has stopped:

```bash
curl -X POST "https://USER:PASSWORD@HOST:PORT/INDEX_NAME/_forcemerge?max_num_segments=1"
```

:::warning
Both operations temporarily increase disk usage before they reduce it. Deleting the
records creates new segments to record the deletions, and the force merge rewrites the
remaining segments into new ones before removing the old ones. Setting
`max_num_segments` to `1` can temporarily double the shard's disk usage. Confirm you
have enough free disk space for this spike before you start.
:::

## Split the index

Use the Split API to create an index with a multiple of the current shard count. The
new index keeps the source index's mappings and settings automatically, so you don't
need to recreate them.

The target shard count must be a multiple of the source shard count, and it must divide
the index's `index.number_of_routing_shards` value. Aiven for OpenSearch uses the default
OpenSearch value, so by default the target shard count must be the source shard count
multiplied by a power of two. For example, 2 shards can split into 4, 8, or 16, and
3 shards can split into 6, 12, or 24.

To split an index by other factors, such as 2 shards into 6, set
`index.number_of_routing_shards` when you create the index. You can't change this setting
on an existing index. For example, with 2 shards and `number_of_routing_shards` set to
`12`, you can split the index into 4, 6, or 12 shards:

```bash
curl -X PUT "https://USER:PASSWORD@HOST:PORT/INDEX_NAME" \
     -H 'Content-Type: application/json' \
     -d '{
  "settings": {
    "index.number_of_shards": 2,
    "index.number_of_routing_shards": 12
  }
}'
```

To split an existing index:

1. Make the source index read-only:

    ```bash
    curl -X PUT "https://USER:PASSWORD@HOST:PORT/INDEX_NAME/_settings" \
         -H 'Content-Type: application/json' \
         -d '{
      "index.blocks.write": true
    }'
    ```

1. Split it into a new index with a valid target shard count:

    ```bash
    curl -X POST "https://USER:PASSWORD@HOST:PORT/INDEX_NAME/_split/NEW_INDEX_NAME" \
         -H 'Content-Type: application/json' \
         -d '{
      "settings": {
        "index.number_of_shards": 4,
        "index.blocks.write": null
      }
    }'
    ```

1. The split creates an index under a new name. If your application references the
   index by name rather than through an alias, add an alias so existing clients keep
   working without changes. Verify that INDEX_NAME and NEW_INDEX_NAME have the same
   document count first, because the `remove_index` action below deletes INDEX_NAME
   outright rather than only detaching the alias:

    ```bash
    curl -X POST "https://USER:PASSWORD@HOST:PORT/_aliases" \
         -H 'Content-Type: application/json' \
         -d '{
      "actions": [
        { "remove_index": { "index": "INDEX_NAME" } },
        { "add": { "index": "NEW_INDEX_NAME", "alias": "INDEX_NAME" } }
      ]
    }'
    ```

Both actions apply in the same request, so there's no window where INDEX_NAME resolves
to nothing, and existing clients keep reading and writing through INDEX_NAME unchanged.
For more information, see [Aliases](/docs/products/opensearch/concepts/indices#aliases).

If you use ACLs, make sure your rules match both INDEX_NAME and NEW_INDEX_NAME. How ACL
rules apply to aliases depends on whether the security plugin is enabled. For more
information, see [Access control for aliases](/docs/products/opensearch/concepts/access_control#access-control-for-aliases).

## Reindex with more shards

You can also create an index with the shard count you want and copy the data across
with the Reindex API. Unlike the Split API, reindexing doesn't carry over the source
index's mappings and settings automatically. Capture and reapply them yourself, or follow
the full procedure in
[Reindex Aiven for OpenSearch® data on a newer version](/docs/products/opensearch/howto/reindex-opensearch),
which covers this end to end, including exporting and reapplying the original settings.

<RelatedPages/>

- [Optimal number of shards](/docs/products/opensearch/concepts/shards-number)
- [Manage indices in Aiven for OpenSearch®](/docs/products/opensearch/concepts/indices)
- [Reindex Aiven for OpenSearch® data on a newer version](/docs/products/opensearch/howto/reindex-opensearch)
