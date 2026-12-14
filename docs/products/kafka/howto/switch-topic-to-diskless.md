---
title: Switch a classic topic to a diskless topic
sidebar_label: Switch to a diskless topic
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RelatedPages from "@site/src/components/RelatedPages";

Switch an existing
[classic topic](/docs/products/kafka/diskless/concepts/topics-vs-classic)
in Aiven for Apache Kafka® to a diskless topic without manually migrating data
or changing client applications. The switch preserves the topic name, records,
offsets, and consumer groups. The topic remains available during the switch.

## Prerequisites

- The [diskless topics](/docs/products/kafka/diskless/concepts/diskless-topic-overview)
  feature is enabled for the service. To request access, contact your account team or
  [Aiven support](/docs/platform/howto/support#create-a-support-ticket).
- The service runs Apache Kafka® 4.1 or later.
- You have access to one of the following:

  - [Aiven CLI](/docs/tools/cli) installed and authenticated.
  - [Aiven API token](/docs/platform/howto/create_authentication_token) for API
    requests.

## Considerations

Before switching a topic, review the following:

- The switch is one-way. You can't switch a diskless topic back to a classic
  topic.
- Aiven aborts any open transactions during the switch. Don't switch topics
  that use transactions.
- Diskless topic limitations apply after the switch. Review
  [Limitations of diskless topics](/docs/products/kafka/diskless/concepts/limitations)
  to confirm that diskless topics support your workload.
- Unclean leader election must be turned off for the topic. If unclean leader
  election is enabled, the switch does not start.
- The topic must use `cleanup.policy=delete`. Compacted topics, including topics
  with `cleanup.policy=compact,delete`, aren't eligible for the switch.
- If tiered storage isn't enabled for the topic, Aiven enables it automatically
  as part of the switch.
- The switch runs in the background. A successful update request doesn't mean
  that every partition has finished switching. You can't view per-partition
  switch status or progress in the Aiven CLI, Aiven API, topic configuration,
  or customer-facing metrics integrations.

## Switch a topic to a diskless topic

To switch a classic topic to a diskless topic, enable diskless for the topic using the
Aiven CLI or Aiven API.

<Tabs groupId="switch-method">
<TabItem value="cli" label="Aiven CLI" default>

Run the following command:

```bash
avn service topic-update SERVICE_NAME TOPIC_NAME \
  --project PROJECT_NAME \
  --diskless-enable
```

Replace the following values:

- `PROJECT_NAME`: Name of your Aiven project.
- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service.
- `TOPIC_NAME`: Name of the topic to switch.

</TabItem>
<TabItem value="api" label="Aiven API">

Send a request to update the topic configuration:

```bash
API_URL="https://api.aiven.io/v1/project/PROJECT_NAME/service"
API_URL="${API_URL}/SERVICE_NAME/topic/TOPIC_NAME"

curl --request PUT \
  --url "${API_URL}" \
  --header "Authorization: Bearer TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "config": {
      "diskless_enable": true
    }
  }'
```

Replace the following values:

- `PROJECT_NAME`: Name of your Aiven project.
- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service.
- `TOPIC_NAME`: Name of the topic to switch.
- `TOKEN`: Your Aiven API token.

</TabItem>
</Tabs>

After the update request succeeds, Aiven starts switching the topic to a
diskless topic.

## Verify the switch request

Verify the topic configuration to confirm that Aiven accepted the diskless
switch request.

<Tabs groupId="confirm-method">
<TabItem value="cli" label="Aiven CLI" default>

Run the following command:

```bash
avn service topic-get SERVICE_NAME TOPIC_NAME \
  --project PROJECT_NAME
```

Replace the following values:

- `PROJECT_NAME`: Name of your Aiven project.
- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service.
- `TOPIC_NAME`: Name of the topic.

In the command output, find `diskless_enable` and `remote_storage_enable` and
verify that their `VALUE` is `true`. This confirms that Aiven accepted the
diskless switch request. It does not confirm that every partition has finished
switching. Per-partition switch status or progress is not exposed in the topic
configuration.

</TabItem>
<TabItem value="api" label="Aiven API">

Send a request to get the topic configuration:

```bash
API_URL="https://api.aiven.io/v1/project/PROJECT_NAME/service"
API_URL="${API_URL}/SERVICE_NAME/topic/TOPIC_NAME"

curl --request GET \
  --url "${API_URL}" \
  --header "Authorization: Bearer TOKEN"
```

Replace the following values:

- `PROJECT_NAME`: Name of your Aiven project.
- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service.
- `TOPIC_NAME`: Name of the topic.
- `TOKEN`: Your Aiven API token.

In the response, verify that `diskless_enable` and `remote_storage_enable` are
both set to `true`. This confirms that Aiven accepted the diskless switch
request. Per-partition switch status or progress is not exposed in the topic
configuration.

</TabItem>
</Tabs>

## What to expect during the switch

During the switch:

- The topic remains available.
- Producers might receive the retriable error `REPLICA_NOT_AVAILABLE`.
  The interruption typically lasts less than a second per partition.
  Most Kafka clients retry these errors by default. If you use the default
  producer retry settings, you don't need to change them.
- Consumers can continue reading records written before and after the
  switch without application changes or resetting offsets.
- The topic name, offsets, consumer groups, and retention settings
  don't change.
- Aiven copies existing records to tiered storage in the background.
  Producers can resume writing before the upload completes.
- Aiven manages the switch. You don't need to take action after the
  update request succeeds.

### Producer settings

If you changed any of these Kafka producer settings, verify that the values
allow producers to retry records for at least as long as the defaults:

| Producer setting | Default | Why it matters during the switch |
| --- | --- | --- |
| `delivery.timeout.ms` | `120000` | Allows up to 2 minutes for retrying a record. |
| `retries` | `2147483647` | Effectively unlimited and bounded by `delivery.timeout.ms`. |
| `enable.idempotence` | `true` | Avoids duplicate or reordered records. |
| `acks` | `all` | Supports `enable.idempotence` and durable failover. |

## How the switch works

When you switch a topic to a diskless topic, Aiven does the following for each
partition:

1. Stops writing new records to the classic topic log and aborts any open
   transactions.
1. Waits until records written to the classic topic partitions are safely
   replicated.
1. Records the offsets where the diskless topic partitions start.
1. Initializes the diskless topic partitions from those offsets.
1. Routes new writes for those partitions through the diskless storage
   system.
1. Uploads the remaining classic records to tiered storage in the background.

Consumers can keep reading from the topic without changes. Aiven serves records
written after the switch from the diskless topic. Records written before the switch, including
records already moved to tiered storage, remain readable from the classic log or
tiered storage until they expire based on the topic retention settings.

<RelatedPages/>

- [Diskless topics](/docs/products/kafka/diskless/concepts/diskless-topic-overview)
- [Diskless vs. classic topics](/docs/products/kafka/diskless/concepts/topics-vs-classic)
- [Enable and configure tiered storage for topics](/docs/products/kafka/howto/configure-topic-tiered-storage)
- [Create Apache Kafka topics](/docs/products/kafka/howto/create-topic)
