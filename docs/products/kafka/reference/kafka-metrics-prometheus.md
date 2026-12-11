---
title: Aiven for Apache Kafka® metrics available via Prometheus
published_url: https://aiven.io/docs/products/kafka/reference/kafka-metrics-prometheus
---
import HostMetrics from "@site/static/includes/host-metrics.md";

Explore common metrics available via Prometheus for your Aiven for Apache Kafka® service.
The available metrics depend on whether your service runs in KRaft mode or ZooKeeper mode.

## How to retrieve metrics

You can retrieve a complete list of metrics from your service by querying the Prometheus
endpoint. To do this:

1. Gather the necessary details:

   - Aiven project certificate: `ca.pem`. To download the CA certificate, see
     [Download CA certificates](/docs/platform/concepts/tls-ssl-certificates#download-ca-certificates).
   - Prometheus credentials: `<PROMETHEUS_USER>:<PROMETHEUS_PASSWORD>`
   - Aiven for Apache Kafka hostname: `<KAFKA_HOSTNAME>`
   - Prometheus port: `<PROMETHEUS_PORT>`

1. Run the following `curl` command to query the Prometheus endpoint:

   ```bash
      curl --cacert ca.pem \
        --user '<PROMETHEUS_USER>:<PROMETHEUS_PASSWORD>' \
         'https://<KAFKA_HOSTNAME>:<PROMETHEUS_PORT>/metrics'
   ```

For more information about setting up Prometheus integration,
see [Use Prometheus with Aiven](/docs/platform/howto/integrations/prometheus-metrics)

<HostMetrics />

## Aiven for Apache Kafka-specific metrics

Metrics specific to Apache Kafka provide detailed insights into the health and
performance of your Kafka clusters, including broker, controller, and topic-level metrics.

## Garbage collector `MXBean`

Metrics associated with the `java_lang_GarbageCollector` provide insights
into the JVM's garbage collection process. These metrics include the collection count
and the duration of collections.

| Metric                                                               | Description                                                                |
|----------------------------------------------------------------------|----------------------------------------------------------------------------|
| `java_lang_GarbageCollector_G1_Young_Generation_CollectionCount`     | Returns the total number of collections that have occurred                |
| `java_lang_GarbageCollector_G1_Young_Generation_CollectionTime`      | Returns the approximate accumulated collection elapsed time in milliseconds|
| `java_lang_GarbageCollector_G1_Young_Generation_duration`            | Duration of G1 Young Generation garbage collections                       |

## Memory Usage

Metrics starting with `java_lang_Memory` provide insights into the JVM's memory usage,
including committed memory, initial memory, max memory, and used memory.

| Metric                                             | Description                                                                         |
|----------------------------------------------------|-------------------------------------------------------------------------------------|
| `java_lang_Memory_committed`                       | Returns the amount of memory in bytes that is committed for the Java virtual machine to use  |
| `java_lang_Memory_init`                            | Returns the amount of memory in bytes that the Java virtual machine initially requests from the operating system for memory management. |
| `java_lang_Memory_max`                             | Returns the maximum amount of memory in bytes that can be used for memory management  |
| `java_lang_Memory_used`                            | Returns the amount of used memory in bytes.                                          |
| `java_lang_Memory_ObjectPendingFinalizationCount`  | Number of objects pending finalization                                              |

## Apache Kafka Connect

For a comprehensive list of Apache Kafka Connect metrics exposed through Prometheus,
see [Apache Kafka® Connect available via Prometheus](../kafka-connect/reference/connect-metrics-prometheus).

## Schema Registry metrics

When [Karapace Schema Registry](/docs/products/kafka/karapace/howto/enable-karapace) is
enabled for an Aiven for Apache Kafka® service, metrics from the Schema Registry instance
are exposed through the Prometheus metrics endpoint. Use the same
[Prometheus integration](/docs/platform/howto/integrations/prometheus-metrics) as for
Kafka metrics.

Metric names use the `karapace_` prefix and cover request volume, latency, and
concurrency. These metrics are for the Schema Registry only, not for the
Karapace REST proxy.

| Metric                                | Description                                                                 |
|---------------------------------------|-----------------------------------------------------------------------------|
| `karapace_http_requests_total`        | Total Schema Registry HTTP requests. Use `rate()` for requests per second.   |
| `karapace_http_requests_duration_seconds` | Schema Registry request duration. Prometheus exposes `_sum` and `_count`; use both for average duration in seconds. |
| `karapace_http_requests_in_progress`  | Schema Registry HTTP requests currently in progress.                       |

:::note
Schema Registry metrics appear only when Schema Registry is enabled. They are returned
with Kafka metrics from the same Prometheus endpoint.
:::

## Apache Kafka broker metrics

Apache Kafka brokers expose metrics that provide insights into the health and
performance of the Apache Kafka cluster. Find detailed descriptions of these metrics,
see the [monitoring section of the Apache Kafka documentation](https://kafka.apache.org/documentation/#monitoring).

### Metric types

#### Cumulative counters (`_count`)
Metrics with a `_count` suffix are cumulative counters. They track the total number of
occurrences for a specific event since the broker started.

**Example:**

`kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_Count`: Total number of
 leader elections that have occurred in the controller.

#### Rate counters (`perSec`)
Metrics with a `perSec` suffix in their name are also cumulative counters. They track
the total number of events per second, not the current rate.

**Example:**

`kafka_server_BrokerTopicMetrics_MessagesInPerSec_Count`: Total number of
incoming messages received by the broker.

:::note
To calculate the rate of change for these `_Count` metrics, you can use
functions such as `rate()` in PromQL.
:::

### Apache Kafka controller metrics

Apache Kafka offers a range of metrics to help you assess the performance and
health of your Apache Kafka controller.

- **Percentile Metrics**: Metrics like
  `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_XthPercentile`
  (where X can be 50th, 75th, 95th, etc.) show the time taken for leader elections to
  complete at various percentiles. This helps in understanding the distribution of
  leader election times.
- **Interval Metrics**: Metrics ending with `FifteenMinuteRate`, `FiveMinuteRate`,
  following `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_`, show the
  rate of leader elections over different time intervals.
- **Statistical Metrics**: Metrics ending with `Max`, `Mean`, `Min`, `StdDev`, following
  `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_`, provide statistical
  measures about the leader election times.
- **Controller State Metrics**: Metrics starting with `kafka_controller_KafkaController_`
  give insights into the state of the Kafka controller, such as the number of active
  brokers, offline partitions, and replicas to delete.

#### ZooKeeper mode-only metrics

Apache Kafka requires a separate ZooKeeper process that, for example, stores metadata.
The following metrics are only available when running Kafka in ZooKeeper mode:

| Metric                                                                                         | Description                                                                                  |
|------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------|
| `kafka_controller_KafkaController_ActiveControllerCount_Value`                                 | Number of active controllers                                                                |

#### KRaft mode and metrics changes

Aiven for Apache Kafka services running Apache Kafka 3.9 and later use KRaft mode, which
replaces ZooKeeper for metadata and controller management.

In KRaft mode, controller metrics are emitted from a dedicated controller process instead
of the broker. Aiven exposes a limited subset of these metrics. The KRaft controller is
fully managed by Aiven. Controller and Raft metrics are not exposed.

##### Controller metrics available in KRaft mode

The following controller metrics are available in KRaft mode:

| Metric                                                          | Description                  |
| --------------------------------------------------------------- | ---------------------------- |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_50thPercentile`                  | Time taken for leader elections to complete at the 50th percentile                          |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_75thPercentile`                  | Time taken for leader elections to complete at the 75th percentile                          |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_95thPercentile`                  | Time taken for leader elections to complete at the 95th percentile                          |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_98thPercentile`                  | Time taken for leader elections to complete at the 98th percentile                          |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_99thPercentile`                  | Time taken for leader elections to complete at the 99th percentile                          |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_999thPercentile`                 | Time taken for leader elections to complete at the 99.9th percentile                        |
| `kafka_controller_ControllerStats_ElectionFromEligibleLeaderReplicasPerSec_Count`              | Rate of leader elections successfully completed from eligible leader replicas               |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_Count`                           | The total number of leader elections                                                        |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_FifteenMinuteRate`               | Rate of leader elections over the last 15 minutes                                           |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_FiveMinuteRate`                  | Rate of leader elections over the last 5 minutes                                            |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_Max`                             | Maximum time taken for a leader election                                                    |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_Mean`                            | Mean time taken for leader elections                                                        |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_MeanRate`                        | Mean rate of leader elections                                                               |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_Min`                             | Minimum time taken for a leader election                                                    |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_OneMinuteRate`                   | Rate of leader elections over the last minute                                               |
| `kafka_controller_ControllerStats_LeaderElectionRateAndTimeMs_StdDev`                          | Standard deviation of leader election times                                                 |
| `kafka_controller_ControllerStats_UncleanLeaderElectionsPerSec_Count`                          | Number of unclean leader elections. Unclean leader elections can lead to data loss     |
| `kafka_controller_KafkaController_ActiveBrokerCount_Value`      | Number of active brokers     |
| `kafka_controller_KafkaController_GlobalTopicCount_Value`       | Number of topics             |
| `kafka_controller_KafkaController_GlobalPartitionCount_Value`   | Number of partitions         |
| `kafka_controller_KafkaController_TopicsToDeleteCount_Value`    | Number of topics to delete   |
| `kafka_controller_KafkaController_ReplicasToDeleteCount_Value`  | Number of replicas to delete |
| `kafka_controller_KafkaController_OfflinePartitionsCount_Value` | Number of offline partitions |

##### Controller metrics not available in KRaft mode

The following controller metrics are **not** available in KRaft mode:

| Metric                                                                   | Description                                |
| ------------------------------------------------------------------------ | ------------------------------------------ |
| `kafka_controller_KafkaController_PreferredReplicaImbalanceCount_Value`  | Number of preferred replica imbalances     |
| `kafka_controller_KafkaController_TopicsIneligibleToDeleteCount_Value`   | Number of topics ineligible for deletion   |
| `kafka_controller_KafkaController_ReplicasIneligibleToDeleteCount_Value` | Number of replicas ineligible for deletion |
| `kafka_controller_KafkaController_FencedBrokerCount_Value`               | Number of fenced brokers                   |
| `kafka_controller_KafkaController_NewActiveControllersCount_Value`       | Number of new active controllers           |
| `kafka_controller_KafkaController_TimedOutBrokerHeartbeatCount_Value`    | Number of timed-out broker heartbeats      |
| `kafka_controller_KafkaController_ControllerState_Value`                 | Controller state                           |
| `kafka_controller_KafkaController_MetadataErrorCount_Value`              | Number of metadata errors                  |
| `kafka_controller_KafkaController_EventQueueOperationsStartedCount_Value` | Number of event queue operations started   |
| `kafka_controller_KafkaController_EventQueueOperationsTimedOutCount_Value` | Number of event queue operations timed out |
| `kafka_controller_KafkaController_LastAppliedRecordOffset_Value`         | Last applied record offset                 |
| `kafka_controller_KafkaController_LastCommittedRecordOffset_Value`       | Last committed record offset               |
| `kafka_controller_KafkaController_LastAppliedRecordTimestamp_Value`      | Last applied record timestamp              |
| `kafka_controller_KafkaController_LastAppliedRecordLagMs_Value`          | Last applied record lag in ms              |
| `kafka_controller_ControllerEventManager_EventQueueProcessingTimeMs_Value` | Event queue processing time in ms          |
| `kafka_controller_ControllerEventManager_EventQueueSize_Value`           | Event queue size                           |
| `kafka_controller_ControllerEventManager_EventQueueTimeMs_Value`         | Event queue time in ms                     |
| `kafka_controller_ControllerChannelManager_TotalQueueSize_Value`         | Total queue size                           |
| `kafka_controller_ControllerChannelManager_QueueSize_Value`              | Queue size per broker                      |
| `kafka_controller_ControllerChannelManager_RequestRateAndQueueTimeMs_Value` | Request rate and queue time per broker     |
| `kafka_controller_KafkaController_MigratingZkBrokerCount_Value`          | Number of brokers migrating from ZooKeeper to KRaft |
| `kafka_controller_KafkaController_ZkMigrationState_Value`                | ZooKeeper migration state                  |

### `Jolokia` collector collect time

Jolokia is a JMX-HTTP bridge that provides an alternative to native JMX access. The
following metric provides insights into the time taken by the Jolokia collector to
collect metrics.

| Metric                                    | Description                                                             |
|-------------------------------------------|-------------------------------------------------------------------------|
| `kafka_jolokia_collector_collect_time`    | Represents the time taken by the Jolokia collector to collect metrics  |

### Apache Kafka log

Apache Kafka provides a variety of metrics that offer insights into its operation.
These metrics are useful for understanding the operation of the log cleaner and log
flush operations.

#### Log cleaner metrics

These metrics provide insights into the log cleaner's operation, which helps in
compacting the Apache Kafka logs.

| Metric                                                         | Description                                                        |
|----------------------------------------------------------------|--------------------------------------------------------------------|
| `kafka_log_LogCleaner_cleaner_recopy_percent_Value`            | Percentage of log segments that were recopied during cleaning     |
| `kafka_log_LogCleanerManager_time_since_last_run_ms_Value`     | Time in milliseconds since the last log cleaner run               |
| `kafka_log_LogCleaner_max_clean_time_secs_Value`               | Maximum time in seconds taken for a log cleaning operation        |

#### Log flush rate metrics

Metrics like `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_XthPercentile` provide the
time taken to flush logs at various percentiles.

These metrics offer insights into log flush operations, ensuring that the system writes
data from memory to disk. They also indicate the time required to flush logs at
different percentiles.

| Metric                                                         | Description                                                        |
|----------------------------------------------------------------|--------------------------------------------------------------------|
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_50thPercentile` | Time taken to flush logs at the 50th percentile                   |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_75thPercentile` | Time taken to flush logs at the 75th percentile                   |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_95thPercentile` | Time taken to flush logs at the 95th percentile                   |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_98thPercentile` | Time taken to flush logs at the 98th percentile                   |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_99thPercentile` | Time taken to flush logs at the 99th percentile                   |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_999thPercentile`| Time taken to flush logs at the 99.9th percentile                 |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_Count`          | Total number of log flush operations                              |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_FifteenMinuteRate` | Rate of log flush operations over the last 15 minutes             |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_FiveMinuteRate` | Rate of log flush operations over the last 5 minutes              |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_Max`            | Maximum time taken for a log flush operation                      |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_Mean`           | Mean time taken for log flush operations                          |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_MeanRate`       | Mean rate of log flush operations                                 |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_Min`            | Minimum time taken for a log flush operation                      |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_OneMinuteRate`  | Rate of log flush operations over the last minute                 |
| `kafka_log_LogFlushStats_LogFlushRateAndTimeMs_StdDev`         | Standard deviation of log flush times                             |

#### Log metrics

These metrics provide general information about log sizes and offsets.

| Metric                                        | Description                                        |
|-----------------------------------------------|----------------------------------------------------|
| `kafka_log_Log_LogEndOffset_Value`            | End offset of the log                         |
| `kafka_log_Log_LogStartOffset_Value`          | Start offset of the log                       |
| `kafka_log_Log_Size_Value`                    | Size of the log                               |

### Apache Kafka network

Apache Kafka provides several metrics, such as
`kafka_network_RequestMetrics_RequestsPerSec_Count` and
`kafka_network_RequestMetrics_TotalTimeMs_Mean`, to monitor the performance and
health of network requests made to the Apache Kafka brokers.

| Metric                                                         | Description                                                                      |
|----------------------------------------------------------------|----------------------------------------------------------------------------------|
| `kafka_network_RequestChannel_RequestQueueSize_Value`          | Size of the request queue                                                       |
| `kafka_network_RequestChannel_ResponseQueueSize_Value`         | Size of the response queue                                                      |
| `kafka_network_RequestMetrics_RequestsPerSec_Count`            | Total number of requests per second.                                             |
| `kafka_network_RequestMetrics_TotalTimeMs_95thPercentile`      | Total time for requests at the 95th percentile                                  |
| `kafka_network_RequestMetrics_TotalTimeMs_99thPercentile`      | 99th percentile of total time taken to process incoming network requests          |
| `kafka_network_RequestMetrics_TotalTimeMs_Count`               | Total number of requests                                                        |
| `kafka_network_RequestMetrics_TotalTimeMs_Mean`                | Mean total time for requests                                                    |
| `kafka_network_SocketServer_NetworkProcessorAvgIdlePercent_Value` | Average idle percentage of the network processor                              |
| `kafka_server_socket_server_metrics_connection_creation_rate` | Rate of new connections established per second, reported per network processor. Sum the values for each broker and listener to get the total connection rate. Available in Apache Kafka 3.9 and later. |

### Apache Kafka server

Apache Kafka provides a range of metrics that help monitor the server's
performance and health.

- **Topic metrics**: `BrokerTopicMetrics` offer insights into various operations related
  to topics, such as bytes in/out and failed fetch/produce requests.
- **Replica metrics**: `kafka_server_ReplicaManager_LeaderCount_Value` provides
  insights into the state of replicas within the Apache Kafka cluster.

The `topic` tag is crucial in these metrics. If you don't specify it, the system displays
a combined rate for all topics, along with the rate for each individual topic. To view
rates for specific topics, use the `topic` tag. To exclude the combined rate
for all topics and only list metrics for individual topics, filter with `topic!=""`.

| Metric                                                                           | Description                                                                 |
|----------------------------------------------------------------------------------|-----------------------------------------------------------------------------|
| `kafka_server_BrokerTopicMetrics_BytesInPerSec_Count`                            | Byte in (from the clients) rate per topic. Omitting `topic=(...)` will yield the all-topic rate |
| `kafka_server_BrokerTopicMetrics_BytesOutPerSec_Count`                           | Byte out (to the clients) rate per topic. Omitting `topic=(...)` will yield the all-topic rate |
| `kafka_server_BrokerTopicMetrics_BytesRejectedPerSec_Count`                      | Rejected byte rate per topic due to the record batch size being greater than `max.message.bytes` configuration. Omitting `topic=(...)` will yield the all-topic rate |
| `kafka_server_BrokerTopicMetrics_FailedFetchRequestsPerSec_Count`                | Failed fetch request (from clients or followers) rate per topic. Omitting `topic=(...)` will yield the all-topic rate |
| `kafka_server_BrokerTopicMetrics_FailedProduceRequestsPerSec_Count`              | Failed produce request rate per topic. Omitting `topic=(...)` will yield the all-topic rate |
| `kafka_server_BrokerTopicMetrics_FetchMessageConversionsPerSec_Count`            | Message format conversion rate for produce or fetch requests per topic. Omitting `topic=(...)` will yield the all-topic rate. |
| `kafka_server_BrokerTopicMetrics_MessagesInPerSec_Count`                         | Incoming message rate per topic. Omitting `topic=(...)` will yield the all-topic rate |
| `kafka_server_BrokerTopicMetrics_ProduceMessageConversionsPerSec_Count`          | Message format conversion rate for produce or fetch requests per topic. Omitting `topic=(...)` will yield the all-topic rate |
| `kafka_server_BrokerTopicMetrics_ReassignmentBytesInPerSec_Count`                | Incoming byte rate of reassignment traffic. |
| `kafka_server_BrokerTopicMetrics_ReassignmentBytesOutPerSec_Count`               | Outgoing byte rate of reassignment traffic. |
| `kafka_server_BrokerTopicMetrics_ReplicationBytesInPerSec_Count`                 | Byte in (from other brokers) rate per topic. Omitting `topic=(...)` will yield the all-topic rate |
| `kafka_server_BrokerTopicMetrics_ReplicationBytesOutPerSec_Count`                | Byte out (to other brokers) rate per topic. Omitting `topic=(...)` will yield the all-topic rate |
| `kafka_server_BrokerTopicMetrics_TotalFetchRequestsPerSec_Count`                 | Fetch request (from clients or followers) rate per topic. Omitting `topic=(...)` will yield the all-topic rate |
| `kafka_server_BrokerTopicMetrics_TotalProduceRequestsPerSec_Count`               | Total number of produce requests per second. This metric is collected per host and not per topic |
| `kafka_server_DelayedOperationPurgatory_NumDelayedOperations_Value`              | Number of delayed operations in purgatory. |
| `kafka_server_DelayedOperationPurgatory_PurgatorySize_Value`                     | Size of the purgatory queue. |
| `kafka_server_FetchRequestPurgatory_PurgatorySize_Value`                         | Current number of fetch requests waiting in purgatory (for example, waiting for enough data to satisfy `fetch.min.bytes`) |
| `kafka_server_ProducerRequestPurgatory_PurgatorySize_Value`                      | Current number of produce requests waiting in purgatory (for example, waiting for acknowledgments from followers) |
| `kafka_server_KafkaRequestHandlerPool_RequestHandlerAvgIdlePercent_OneMinuteRate` | Average idle percentage of request handlers over the last minute |
| `kafka_server_KafkaServer_BrokerState_Value`                                     | State of the broker |
| `kafka_server_ReplicaManager_IsrExpandsPerSec_Count`                             | Number of ISR expansions per second |
| `kafka_server_ReplicaManager_IsrShrinksPerSec_Count`                             | Number of ISR shrinks per second |
| `kafka_server_ReplicaManager_LeaderCount_Value`                                  | Number of leader replicas |
| `kafka_server_ReplicaManager_PartitionCount_Value`                               | Number of partitions |
| `kafka_server_ReplicaManager_UnderMinIsrPartitionCount_Value`                    | Number of partitions under the minimum ISR |
| `kafka_server_ReplicaManager_UnderReplicatedPartitions_Value`                    | Number of under-replicated partitions |
| `kafka_server_ReplicaFetcherManager_MaxLag_Value`                                | Maximum message lag measured across all active replica fetcher threads |
| `kafka_server_GroupMetadataManager_NumGroups`                                    | Total number of groups (consumer, streams, and so on) managed by the broker's group metadata manager |
| `kafka_server_GroupMetadataManager_NumGroupsPreparingRebalance`                  | Number of groups currently in the preparing-to-rebalance state |
| `kafka_server_GroupMetadataManager_NumOffsets`                                   | Total number of consumer offsets currently tracked by the group metadata manager |
| `kafka_server_group_coordinator_metrics_batch_flush_rate`                        | Rate at which offset commit batches are flushed to the `__consumer_offsets` topic |
| `kafka_server_group_coordinator_metrics_batch_flush_time_ms_max`                 | Maximum time taken to flush offset commit batches |
| `kafka_server_group_coordinator_metrics_batch_linger_time_ms_max`                | Maximum time offset commits linger in memory before being batched and flushed |
| `kafka_server_group_coordinator_metrics_consumer_group_count`                    | Number of active consumer groups handled by this coordinator |
| `kafka_server_group_coordinator_metrics_consumer_group_rebalance_count`          | Total count of rebalances executed for consumer groups |
| `kafka_server_group_coordinator_metrics_consumer_group_rebalance_rate`           | Rate of rebalances occurring across consumer groups |
| `kafka_server_group_coordinator_metrics_event_processing_time_ms_max`            | Maximum time taken to process an event in the group coordinator |
| `kafka_server_group_coordinator_metrics_event_purgatory_time_ms_max`             | Maximum time coordinator events spend waiting in purgatory before processing |
| `kafka_server_group_coordinator_metrics_event_queue_size`                        | Current number of events waiting in the group coordinator's event queue |
| `kafka_server_group_coordinator_metrics_event_queue_time_ms_max`                 | Maximum time events spend enqueued before processing begins |
| `kafka_server_group_coordinator_metrics_group_count`                             | Total number of all types of groups handled by this coordinator |
| `kafka_server_group_coordinator_metrics_group_completed_rebalance_count`         | Number of completed group rebalances |
| `kafka_server_group_coordinator_metrics_group_completed_rebalance_rate`          | Rate of completed group rebalances |
| `kafka_server_group_coordinator_metrics_offset_commit_count`                     | Number of offset commits |
| `kafka_server_group_coordinator_metrics_offset_commit_rate`                      | Rate of offset commits |
| `kafka_server_group_coordinator_metrics_offset_deletion_count`                   | Number of offset deletions |
| `kafka_server_group_coordinator_metrics_offset_deletion_rate`                    | Rate of offset deletions |
| `kafka_server_group_coordinator_metrics_offset_expiration_count`                 | Number of offset expirations |
| `kafka_server_group_coordinator_metrics_offset_expiration_rate`                  | Rate of offset expirations |
| `kafka_server_group_coordinator_metrics_num_partitions`                          | Number of `__consumer_offsets` partitions managed by this broker |
| `kafka_server_group_coordinator_metrics_partition_load_time_avg`                 | Average time taken to load a group metadata partition from disk into memory |
| `kafka_server_group_coordinator_metrics_partition_load_time_max`                 | Maximum time taken to load a group metadata partition |
| `kafka_server_group_coordinator_metrics_streams_group_count`                     | Number of Kafka Streams application groups handled by this coordinator |
| `kafka_server_group_coordinator_metrics_streams_group_rebalance_count`           | Total count of rebalances specifically for Kafka Streams groups |
| `kafka_server_group_coordinator_metrics_streams_group_rebalance_rate`            | Rate of rebalances specifically for Kafka Streams groups |
| `kafka_server_group_coordinator_metrics_thread_idle_ratio_avg`                   | Average idle time ratio for the group coordinator background threads |

### Share group metrics

Aiven for Apache Kafka® exposes the following share group metrics through Prometheus.

| Metric                                                                          | Description                                          |
|---------------------------------------------------------------------------------|------------------------------------------------------|
| `kafka_server_BrokerTopicMetrics_TotalShareFetchRequestsPerSec_Count`           | Total number of share fetch requests.                |
| `kafka_server_BrokerTopicMetrics_FailedShareFetchRequestsPerSec_Count`          | Total number of failed share fetch requests.         |
| `kafka_server_BrokerTopicMetrics_TotalShareAcknowledgementRequestsPerSec_Count` | Total number of share acknowledgment requests.       |
| `kafka_server_BrokerTopicMetrics_FailedShareAcknowledgementRequestsPerSec_Count` | Total number of failed share acknowledgment requests. |
| `kafka_server_ShareGroupMetrics_RecordAcknowledgementsPerSec_Count`             | Total number of record acknowledgments.              |

For more information about share groups, see
[Share groups in Aiven for Apache Kafka](/docs/products/kafka/concepts/share-groups).

### Broker version information

The `kafka_server_app_info_info` metric reports the Apache Kafka version that each broker
runs. Use it to:

- Show the version of your service on a dashboard.
- Alert when a service isn't running the version you expect.
- Find which version each broker runs during a rolling upgrade.

If the metric isn't available, apply the pending
[maintenance update](/docs/products/kafka/howto/maintenance-updates) for your service.

On Apache Kafka 4.x, use the `KafkaVersion` label to identify the upstream Apache Kafka
version. The `Version` label includes the `-inkless` suffix. On Apache Kafka 3.x, use the
`Version` label, which reports the upstream Apache Kafka version.

The metric has the following labels:

| Label          | Description                                                                                  |
|----------------|----------------------------------------------------------------------------------------------|
| `KafkaVersion` | The upstream Apache Kafka version, for example `4.2.2`. Available on Apache Kafka 4.x only.  |
| `Version`      | The version that the broker reports, for example `4.2.2-inkless` on 4.x or `3.9.1` on 3.x.   |
| `InklessTag`   | The Git tag of the Inkless build, for example `inkless-4.2.2-0.50`. Available on Apache Kafka 4.x only. |
| `CommitId`     | The Git commit hash of the build that the broker runs.                                       |

The following output is an example from an Apache Kafka 4.x service:

```text
kafka_server_app_info_info{CommitId="22b90cc506942530ecd3a670701b00d02a21aa44",InklessTag="inkless-4.2.2-0.50",KafkaVersion="4.2.2",Version="4.2.2-inkless",cloud="CLOUD_NAME",host="HOST_NAME",id="28",project="PROJECT_NAME",service="SERVICE_NAME",service_type="kafka"} 1
```

The `id` label identifies the broker. The other labels identify your project, service,
cloud, and host.

### Tiered storage metrics

Aiven for Apache Kafka includes several metrics to monitor the performance and
health of your Apache Kafka broker's tiered storage operations. Access these metrics
through Prometheus to gain insights into various aspects of tiered storage, including
data copying, fetching, deleting, and their associated lags and errors.

| Metric                                                           | Description                                                                                                      |
|------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------|
| `kafka_server_BrokerTopicMetrics_RemoteCopyBytesPerSec_Count`    | Number of bytes per second being copied to remote storage                                                   |
| `kafka_server_BrokerTopicMetrics_RemoteCopyRequestsPerSec_Count` | Number of copy requests per second to remote storage                                                        |
| `kafka_server_BrokerTopicMetrics_RemoteCopyErrorsPerSec_Count`   | Number of errors per second encountered during remote copy                                                  |
| `kafka_server_BrokerTopicMetrics_RemoteCopyLagBytes_Value`       | Number of bytes in non-active segments eligible for tiering that are not yet uploaded to remote storage           |
| `kafka_server_BrokerTopicMetrics_RemoteCopyLagSegments_Value`    | Number of non-active segments eligible for tiering that are not yet uploaded to remote storage                  |
| `kafka_server_BrokerTopicMetrics_RemoteFetchBytesPerSec_Count`   | Number of bytes per second being fetched from remote storage                                                |
| `kafka_server_BrokerTopicMetrics_RemoteFetchRequestsPerSec_Count`| Number of fetch requests per second from remote storage                                                     |
| `kafka_server_BrokerTopicMetrics_RemoteFetchErrorsPerSec_Count`  | Number of errors per second encountered during remote fetch                                                 |
| <code>kafka_server_BrokerTopicMetrics_<wbr />RemoteDeleteRequestsPerSec_Count</code>| Number of delete requests per second to remote storage                                                     |
| `kafka_server_BrokerTopicMetrics_RemoteDeleteErrorsPerSec_Count` | Number of errors per second encountered during remote delete                                                |
| `kafka_server_BrokerTopicMetrics_RemoteDeleteLagBytes_Value`     | Number of bytes in non-active segments marked for deletion but not yet deleted from remote storage           |
| `kafka_server_BrokerTopicMetrics_RemoteDeleteLagSegments_Value`  | Number of non-active segments marked for deletion but not yet deleted from remote storage                   |
| <code>kafka_server_BrokerTopicMetrics_<wbr />BuildRemoteLogAuxStateErrorsPerSec_<wbr />Count</code> | Rate of errors occurring while building remote log auxiliary state |
| <code>kafka_server_BrokerTopicMetrics_<wbr />BuildRemoteLogAuxStateRequestsPerSec_<wbr />Count</code> | Rate of requests to build auxiliary state for remote tiered storage logs |
| `kafka_server_BrokerTopicMetrics_RemoteLogMetadataCount_Value`   | Total count of remote log metadata entries |
| `kafka_server_BrokerTopicMetrics_RemoteLogSizeBytes_Value`       | Total size in bytes of log segments currently stored in remote tiered storage |
| <code>kafka_server_BrokerTopicMetrics_<wbr />RemoteLogSizeComputationTime_Value</code> | Time taken to compute the aggregate size of the remote logs |
| `kafka_server_DelayedRemoteFetchMetrics_ExpiresPerSec_Count`    | Rate at which delayed fetch requests from remote storage expire before being fulfilled |
| <code>kafka_log_remote_RemoteLogManager_<wbr />RemoteLogManagerTasksAvgIdlePercent_<wbr />Value</code> | Average idle percentage of tasks within the Remote Log Manager |
| <code>kafka_log_remote_RemoteLogManager_<wbr />RemoteLogReaderFetchRateAndTimeMs_<wbr />Count</code> | Total count of fetch operations initiated by the remote log reader |
| <code>kafka_log_remote_RemoteLogManager_<wbr />RemoteLogReaderFetchRateAndTimeMs_<wbr />Mean</code> | Mean latency of fetch operations performed by the remote log reader |
| <code>kafka_log_remote_RemoteLogManager_<wbr />RemoteLogReaderFetchRateAndTimeMs_<wbr />99thPercentile</code> | 99th percentile latency of fetch operations performed by the remote log reader |
| <code>org_apache_kafka_storage_internals_log_<wbr />RemoteStorageThreadPool_<wbr />RemoteLogReaderAvgIdlePercent_<wbr />OneMinuteRate</code> | One-minute moving average of the idle percentage of the remote log reader thread pool |
| <code>org_apache_kafka_storage_internals_log_<wbr />RemoteStorageThreadPool_<wbr />RemoteLogReaderTaskQueueSize_Value</code> | Current number of pending tasks in the remote log reader's execution queue |
| <code>kafka_server_RemoteLogManager_<wbr />remote_copy_throttle_time_<wbr />remote_copy_throttle_time_avg</code> | Average time that remote copy operations were artificially throttled |
| <code>kafka_server_RemoteLogManager_<wbr />remote_copy_throttle_time_<wbr />remote_copy_throttle_time_max</code> | Maximum time that remote copy operations were artificially throttled |
| <code>kafka_server_RemoteLogManager_<wbr />remote_fetch_throttle_time_<wbr />remote_fetch_throttle_time_avg</code> | Average time that remote fetch operations were artificially throttled |
| <code>kafka_server_RemoteLogManager_<wbr />remote_fetch_throttle_time_<wbr />remote_fetch_throttle_time_max</code> | Maximum time that remote fetch operations were artificially throttled |
