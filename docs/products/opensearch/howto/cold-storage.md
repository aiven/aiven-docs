---
title: Move indices to cold storage in Aiven for OpenSearch®
sidebar_label: Move indices to cold storage
---

import RelatedPages from "@site/src/components/RelatedPages";

Automate moving aging Aiven for OpenSearch® indices to cold storage with Index State Management (ISM) policies, and size warm-role nodes so cold indices stay searchable.

For a feature overview, see
[Cold storage in Aiven for OpenSearch®](/docs/products/opensearch/concepts/cold-storage).

## Prerequisites

- An Aiven for OpenSearch® service on version 3.6 or later, with a cluster plan that
  includes warm-role nodes. [Contact Aiven](https://aiven.io/contact) to get one.
- A tool for sending requests to the OpenSearch API, such as OpenSearch Dashboards Dev
  Tools or `curl`.

## Verify the warm-role nodes

Check that the service has nodes with the `warm` role:

```
GET _nodes?filter_path=nodes.*.name,nodes.*.roles
```

At least one node in the response has `warm` in its `roles` list.

## Create an ISM policy

The following policy keeps indices on the data nodes for 30 days, then moves them to cold
storage:

```json
PUT _plugins/_ism/policies/logs-cold-policy
{
  "policy": {
    "description": "Logs stay on data nodes for 30 days, then move to cold storage",
    "default_state": "hot",
    "states": [
      {
        "name": "hot",
        "actions": [],
        "transitions": [
          {
            "state_name": "cold",
            "conditions": { "min_index_age": "30d" }
          }
        ]
      },
      {
        "name": "cold",
        "actions": [
          { "force_merge": { "max_num_segments": 1 } },
          {
            "snapshot": {
              "repository": "aiven_repo_searchable_snapshots",
              "snapshot": "{{ctx.index}}"
            }
          },
          {
            "convert_index_to_remote": {
              "repository": "aiven_repo_searchable_snapshots",
              "snapshot": "{{ctx.index}}",
              "rename_pattern": "cold-$1"
            }
          }
        ],
        "transitions": [{ "state_name": "delete_original" }]
      },
      {
        "name": "delete_original",
        "actions": [{ "delete": {} }]
      }
    ],
    "ism_template": [
      {
        "index_patterns": ["logs-*"],
        "priority": 100
      }
    ]
  }
}
```

The policy does the following:

1. Applies to every new index that matches `logs-*`.
1. Moves an index to the `cold` state 30 days after the index is created.
1. Force-merges the index to one segment per shard, which makes searches of the cold
   index faster.
1. Takes a snapshot of the index in the `aiven_repo_searchable_snapshots` repository.
1. Restores the snapshot as a cold index named `cold-` followed by the original index
   name, for example `cold-logs-000001`.
1. Deletes the original index from the data nodes.

Use a `rename_pattern` that the `index_patterns` of your ISM policies don't match.
Otherwise, the policy also applies to the cold index.

:::tip
On Aiven for OpenSearch 3.8 and later, `convert_index_to_remote` also accepts the
`delete_original_index`, `include_aliases`, and `number_of_replicas` parameters. For
more information, see
[Convert index to remote](https://docs.opensearch.org/latest/im-plugin/ism/policies-operations/#convert-index-to-remote)
in the OpenSearch documentation.
:::

## Search cold indices

Cold indices have new names, so include them in your search requests, for example:

```
GET logs-*,cold-logs-*/_search
```

## Check the cold index

1. Check the ISM state of an index:

   ```
   GET _plugins/_ism/explain/logs-000001
   ```

   The response shows the current state of the index and any action that failed.

1. Confirm that the cold index uses cold storage:

   ```
   GET cold-logs-000001/_settings?filter_path=*.settings.index.store.type
   ```

   The value of `store.type` is `remote_snapshot`.

## Size the warm-role nodes

Warm-role nodes keep the data of recent searches in a local disk cache. A larger cache
keeps more cold data on the nodes and makes repeated searches faster. Configure the cache
with the following
[advanced parameters](/docs/products/opensearch/reference/advanced-params):

- `opensearch.node.search.cache.size`: The size of the cache on each warm-role node, as
  a byte size or a percentage of the disk, for example `80gb` or `80%`. A change to this
  value takes effect after all nodes in the service restart.
- `opensearch.cluster.filecache.remote_data_ratio`: The maximum amount of cold data that
  each warm-role node can reference, as a multiple of its cache size. A value of `5` is a
  good starting point for most workloads.

For example, with a 100 GB cache and a ratio of `5`, each warm-role node references up
to 500 GB of cold data. To store more cold data, increase the ratio or use a plan with
more or larger warm-role nodes.

## Troubleshoot

### The snapshot action fails

Confirm that the policy uses the `aiven_repo_searchable_snapshots` repository. Aiven manages
this repository, so don't change or delete it.

### The convert action fails because the index exists

`convert_index_to_remote` fails if an index with the new name exists. Delete the existing
index, or change `rename_pattern`, then retry the action:

```
POST _plugins/_ism/retry/logs-000001
```

<RelatedPages/>

- [Cold storage in Aiven for OpenSearch®](/docs/products/opensearch/concepts/cold-storage)
- [Manage hot/warm data tiering](/docs/products/opensearch/howto/hot-warm-tiering)
- [Index State Management policies](/docs/products/opensearch/howto/migrate-ism-policies)
- [Advanced parameters for Aiven for OpenSearch®](/docs/products/opensearch/reference/advanced-params)
