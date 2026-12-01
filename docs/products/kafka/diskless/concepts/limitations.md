---
title: Diskless topic limitations and behavior
sidebar_label: Limitations and behavior
---

Diskless topics are compatible with Kafka APIs and clients, with some limitations:

- Transactions are not supported for produce or consume operations.
- Compacted topics are not supported.
- Kafka Streams state stores are not supported. Stream processing can read from diskless
  topics, but use classic topics for writes at this time.
- You cannot switch a diskless topic back to a classic topic. To switch a
  classic topic to diskless, see
  [Switch a classic topic to a diskless topic](/docs/products/kafka/howto/switch-topic-to-diskless).

## Plan restrictions {#plan-restrictions}

A plan that does not support diskless topics has these limits:

- You cannot turn diskless topics on for the service.
- Diskless topics that are already on stay on when you change to the plan.
  You can continue to create and use diskless topics.
- If diskless topics are turned off for the service, you cannot turn them on again.
  Upgrade to a larger plan, or contact
  [Aiven support](/docs/platform/howto/support#create-a-support-ticket).

## Internal metadata service behavior {#internal-metadata-service}

Diskless topics rely on an internal metadata service. Aiven manages this service
automatically as part of the Kafka service. The service stores the metadata that
diskless topics require.

If a service has no diskless topic for two days, Aiven turns off diskless topics
for the service and turns off the metadata service.
You can turn diskless topics on again at any time.

When you turn them on again, there can be a short delay before you can create or
use them while the metadata service starts.

### Aiven Cloud deployments

In Aiven Cloud deployments, this service doesn't appear as a separate service in the
console or in billing.

### Bring Your Own Cloud (BYOC) deployments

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

Maintenance for this internal service occurs in the same maintenance window as the Kafka
service. In the Aiven Console, references to internal components can appear during
maintenance or upgrade flows, but you cannot manage them independently.

For more information about how diskless topics work, see
[Diskless topics architecture](/docs/products/kafka/diskless/concepts/diskless-topics-architecture).
