---
title: Configure the log cleaner for topic compaction
sidebar_label: Configure log compaction
description: Configure log compaction for an Aiven for Apache Kafka service or topic
  in the Aiven Console or with Terraform.
published_url: https://aiven.io/docs/products/kafka/howto/configure-log-cleaner
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Configure log compaction so a [compacted topic](/docs/products/kafka/concepts/log-compaction) keeps only the latest value for each message key.
Aiven for Apache Kafka® enables the log cleaner by default.
Set a cleanup policy for the service or one topic to enable compaction.

## Enable log compaction for all topics

Set the cleanup policy for the whole service.
It applies to every topic that does not have its own cleanup policy.

<Tabs groupId="config-method">
<TabItem value="console" label="Console" default>

1. In the [Aiven Console](https://console.aiven.io/), open your Aiven for Apache Kafka service.
1. Click <ConsoleLabel name="service settings"/>.
1. In **Advanced configuration**, click **Configure**.
1. Click <ConsoleLabel name="Add config options"/>.
1. Select `log.cleanup.policy`.
1. Set the value to **`compact`**.
1. Click **Save configuration**.

</TabItem>
<TabItem value="terraform" label="Terraform">

Set the `log_cleanup_policy` attribute to `compact` in the `kafka` block
of [your `aiven_kafka` resource](
https://registry.terraform.io/providers/aiven/aiven/latest/docs/resources/kafka#log_cleanup_policy-1):

```hcl
resource "aiven_kafka" "example_kafka" {
  project      = "PROJECT_NAME"
  cloud_name   = "google-europe-west1"
  plan         = "business-4"
  service_name = "SERVICE_NAME"

  kafka_user_config {
    kafka {
      log_cleanup_policy = "compact"
    }
  }
}
```

Replace the following:

- `PROJECT_NAME`: Name of your Aiven project.
- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service.

Use the cloud and plan of your service.
`log_cleanup_policy` accepts `compact`, `compact,delete`, or `delete`.

</TabItem>
</Tabs>

:::warning[Warning]
This change affects every topic that does not have its own cleanup policy.
:::

## Enable log compaction for a specific topic

Set the cleanup policy on one topic. The topic setting overrides the service default.

<Tabs groupId="config-method">
<TabItem value="console" label="Console" default>

1. In the [Aiven Console](https://console.aiven.io/), open your Aiven for Apache Kafka service.
1. Click <ConsoleLabel name="manage stream" /> > **Topics**.
1. Click the topic name to open the **Topic info** screen, and click **Modify**.
1. In **Cleanup policy**, click **`compact`**.
1. Click **Update**.

</TabItem>
<TabItem value="terraform" label="Terraform">

Set the `cleanup_policy` attribute to `compact` in the `config` block
of [your `aiven_kafka_topic` resource](
https://registry.terraform.io/providers/aiven/aiven/latest/docs/resources/kafka_topic#cleanup_policy-1):

```hcl
resource "aiven_kafka_topic" "example_topic" {
  project      = "PROJECT_NAME"
  service_name = "SERVICE_NAME"
  topic_name   = "TOPIC_NAME"
  partitions   = 3
  replication  = 3

  config {
    cleanup_policy = "compact"
  }
}
```

Replace the following:

- `PROJECT_NAME`: Name of your Aiven project.
- `SERVICE_NAME`: Name of your Aiven for Apache Kafka service.
- `TOPIC_NAME`: Name of the topic.

If the topic already exists, keep its current partition count and replication factor.
`cleanup_policy` accepts `compact`, `compact,delete`, or `delete`.

</TabItem>
</Tabs>

## Configure log cleaning frequency and delay

Before the cleaning begins, the cleaner thread will inspect the logs to
find those with highest **dirty ratio** calculated as the number of
bytes in the head vs the total number of bytes in the log (tail + head).
Read more about head and tail definition in the
[compacted topic documentation](/docs/products/kafka/concepts/log-compaction).

The ratio provides an estimation of how many duplicated
keys are present in a topic, and therefore needs to be compacted.

:::tip[Tip]
For the log cleaner to start compacting a topic, the dirty ratio needs
to be bigger than a threshold set to **50% by default**.

You can change this value:

- Globally for the cluster: In the **Advanced configuration**
  section of the service overview, modify the value of the
  `kafka.log_cleaner_min_cleanable_ratio` property.
- For a specific topic: Modify the value of `min_cleanable_ratio` property.

:::

The log cleaner can be configured to leave some amount of uncompacted data in the
head of the log by setting **compaction time lag**. To do so,

1. Open In the **Advanced configuration** of your service or an individual topic:
1. Set the following properties:
   - `log.cleaner.min.compaction.lag.ms`: Setting to a value greater
     than 0 will prevent the log cleaner from compacting messages with an age
     newer than a minimum message age. This delays compacting records.
   - `log.cleaner.max.compaction.lag.ms`: The maximum amount of time a
     message will remain uncompacted.

:::tip[Tip]
The compaction lag can be bigger than the
`log.cleaner.max.compaction.lag.ms` setting since it directly depends on
the time to complete the actual compaction process and can be delayed by
the log cleaner threads availability.
:::

## Tombstone records

During the cleanup process, the log cleaner also remove records
that have a null value, also known as **tombstone** records. To delay tombstone records
from being deleted, set the `delete.retention.ms` property for the compacted topic.

Consumers can read all tombstone messages as long as they reach the head
of the topic before the period defined in `delete.retention.ms` is passed.

<RelatedPages/>

- [Compacted topics](/docs/products/kafka/concepts/log-compaction)
- [Kafka advanced parameters](/docs/products/kafka/reference/advanced-params)
