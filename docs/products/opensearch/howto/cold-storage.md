---
title: Move indices to cold storage in Aiven for OpenSearch®
sidebar_label: Move indices to cold storage
---

import RelatedPages from "@site/src/components/RelatedPages";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Automate moving aging Aiven for OpenSearch® indices to cold storage with Index State Management (ISM) policies, and keep searching them with your other indices.

For a feature overview, see
[Cold storage in Aiven for OpenSearch®](/docs/products/opensearch/concepts/cold-storage).

## Prerequisites

- An Aiven for OpenSearch® service on version 3.6 or later, with a cluster plan that
  includes warm-role nodes. [Contact Aiven](https://aiven.io/contact) to get one.
- [OpenSearch Security management](/docs/products/opensearch/howto/enable-opensearch-security)
  enabled for the service.
- An OpenSearch user with permissions to manage snapshots, snapshot repositories, and ISM
  policies, such as `avnadmin`.
- A tool for sending requests to the OpenSearch API, such as OpenSearch Dashboards Dev
  Tools or `curl`.

## Verify the warm-role nodes

Check that the service has nodes with the `warm` role:

```
GET _nodes?filter_path=nodes.*.name,nodes.*.roles
```

At least one node in the response has `warm` in its `roles` list.

## Enable the snapshot API

ISM policies use the snapshot API to move indices to cold storage. Set the
[`opensearch.enable_snapshot_api`](/docs/products/opensearch/reference/advanced-params#opensearch_enable_snapshot_api)
advanced parameter to `true`. Aiven makes this parameter available for your project
together with the cold storage plan.

<Tabs groupId="group1">
<TabItem value="console" label="Aiven Console" default>

1. Click <ConsoleLabel name="Services"/>, then click your Aiven for OpenSearch service.
1. Click <ConsoleLabel name="service settings"/>. Scroll to the
   **Advanced configuration** section and click **Configure**.
1. Click **Add configuration options**, then click `opensearch.enable_snapshot_api`.
1. Enable the option and click **Save configuration**.

</TabItem>
<TabItem value="cli" label="Aiven CLI">

```bash
avn service update SERVICE_NAME -c opensearch.enable_snapshot_api=true
```

Replace `SERVICE_NAME` with the name of your service.

</TabItem>
</Tabs>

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

### Keep the original index names

To keep the index names, so that your clients and searches don't change, close the index
before the conversion and keep its name in `rename_pattern`. Replace the `cold` state and
remove the `delete_original` state in the policy:

```json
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
    { "close": {} },
    {
      "convert_index_to_remote": {
        "repository": "aiven_repo_searchable_snapshots",
        "snapshot": "{{ctx.index}}",
        "rename_pattern": "$1"
      }
    }
  ],
  "transitions": []
}
```

The cold index replaces the closed original index. Without the `close` action, the
conversion fails because an open index with the same name exists. After the conversion,
the policy stays attached to the cold index and shows as completed.

:::tip
On Aiven for OpenSearch 3.8 and later, `convert_index_to_remote` also accepts the
`delete_original_index`, `include_aliases`, and `number_of_replicas` parameters. For
more information, see
[Convert index to remote](https://docs.opensearch.org/latest/im-plugin/ism/policies-operations/#convert-index-to-remote)
in the OpenSearch documentation.
:::

## Search cold indices

If your policy renames the indices, include the cold indices in your search requests, for
example:

```
GET logs-*,cold-logs-*/_search
```

If you move backing indices of a data stream to cold storage, the cold indices aren't part
of the data stream. Searches of the data stream don't include them, so search the cold
indices by their names.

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

## Move an index manually

To move a single index without an ISM policy, use the snapshot API:

1. Take a snapshot of the index:

   ```json
   PUT _snapshot/aiven_repo_searchable_snapshots/logs-000001?wait_for_completion=true
   {
     "indices": "logs-000001",
     "include_global_state": false
   }
   ```

   Wait until the `state` in the response is `SUCCESS`.

1. Delete the original index:

   ```
   DELETE logs-000001
   ```

   :::warning
   Delete the index only after the snapshot `state` is `SUCCESS`. Otherwise, you can lose
   the data of the index.
   :::

1. Restore the snapshot as a cold index with the same name:

   ```json
   POST _snapshot/aiven_repo_searchable_snapshots/logs-000001/_restore?wait_for_completion=true
   {
     "indices": "logs-000001",
     "storage_type": "remote_snapshot"
   }
   ```

## Size the warm-role nodes

Warm-role nodes use their local disks as a cache for the cold data that searches read. A
larger cache keeps more cold data on the nodes, so repeated searches of that data run
faster. To get a larger cache, use a plan with more warm-role nodes or larger disks on
them.

## Troubleshoot

### The snapshot action fails

Confirm the following:

- The policy uses the `aiven_repo_searchable_snapshots` repository. Aiven manages this
  repository, so don't change or delete it.
- The `opensearch.enable_snapshot_api` advanced parameter is set to `true`. See
  [Enable the snapshot API](#enable-the-snapshot-api).

### The convert action fails because the index exists

`convert_index_to_remote` fails if an open index with the new name exists. Delete the
existing index or change `rename_pattern`, then retry the action. To keep the original
name, add a `close` action before the conversion, as in
[Keep the original index names](#keep-the-original-index-names).

```
POST _plugins/_ism/retry/logs-000001
```

<RelatedPages/>

- [Cold storage in Aiven for OpenSearch®](/docs/products/opensearch/concepts/cold-storage)
- [Manage hot/warm data tiering](/docs/products/opensearch/howto/hot-warm-tiering)
- [Index State Management policies](/docs/products/opensearch/howto/migrate-ism-policies)
- [Dedicated node roles in Aiven for OpenSearch®](/docs/products/opensearch/concepts/dedicated-node-roles)
