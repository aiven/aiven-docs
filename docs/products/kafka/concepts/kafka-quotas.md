---
title: Quotas in Aiven for Apache Kafka®
sidebar_label: Kafka quotas
published_url: https://aiven.io/docs/products/kafka/concepts/kafka-quotas
---

import RelatedPages from "@site/src/components/RelatedPages";

Quotas ensure fair resource allocation, stability, and efficiency in your Kafka cluster.
In Aiven for Apache Kafka®, you can
[add quotas](/docs/products/kafka/howto/manage-quotas) to limit the data or requests
exchanged by producers and
consumers within a specific period, preventing issues like broker
overload, network congestion, and service disruptions caused by
excessive or malicious traffic. You can effectively manage resource
consumption and ensure optimal user performance by implementing quotas.
You can add and manage quotas using [Aiven Console](https://console.aiven.io/),
[Aiven CLI](/docs/tools/cli/service/quota) and [Aiven API](https://api.aiven.io/doc/).

Using quotas offer several benefits:

-   **Resource management:** Quotas prevent individual clients from
    consuming excessive resources. This ensures fairness in resource
    allocation.
-   **Stability:** Setting limits on network throughput and CPU usage
    helps maintain stability and prevent performance degradation of the
    Apache Kafka cluster.
-   **Efficiency:** Quotas enable you to optimize resource utilization
    and achieve better overall efficiency within your Kafka deployment.

## Supported quota types

Aiven for Apache Kafka provides different quotas to help you manage
resources effectively. These quotas offer benefits in controlling
network bandwidth and CPU usage:

-   **Consumer throttle (Network bandwidth quota):** This quota allows
    you to limit the amount of data a consumer can retrieve from the
    Kafka cluster per second. Setting a maximum network throughput
    prevents any single consumer from using excessive network bandwidth.
-   **Producer throttle (Network bandwidth quota):** Similar to the
    consumer throttle, this quota limits the amount of data a producer
    can send to the Kafka cluster per second. It ensures that producers
    do not overload the system by sending excessive data, thereby
    maintaining system stability.
-   **CPU throttle:** This quota is about managing CPU usage. You can
    manage CPU usage by setting a percentage of the total CPU time.
    Limiting the CPU resources for specific client IDs or users prevents
    any individual from monopolizing CPU resources, promoting fairness
    and efficient resource utilization.

## Client IDs and users

**Client ID** and **User** are two types of entities that can be used to
enforce quotas in Kafka.

**Client ID:** A Client ID is a unique identifier assigned to each
client application or producer/consumer instance that connects to a
Kafka cluster. It helps track the activity and resource usage of
individual clients. When configuring quotas, you can set limits based on
the Client ID, allowing you to control the amount of resources (such as
network bandwidth or CPU) a specific client can utilize.

**Users:** A User represents the authenticated identity of a client
connecting to a cluster. With authentication mechanisms like SASL, users
are associated with specific connections. By setting quotas based on
Users, resource limits can be enforced per-user.

## Quota enforcement

Quotas enforcement ensures clients stay within their allocated
resources. These quotas are implemented and controlled by the brokers on
an individual basis. Each client group is assigned a specific quota for
every broker, and when this threshold is reached, throttling mechanisms
come into action.

When a client exceeds its quota, the broker calculates the necessary
delay to bring the client back within its allocated limits.
Subsequently, the broker promptly responds to the client, indicating the
duration of the delay. Additionally, the broker suspends communication
with the client during this delay period. This cooperative approach from
both sides ensures the effective enforcement of quotas.

Quota violations are swiftly detected using short measurement windows,
typically 30 windows of 1 second each. This ensures timely correction
and prevents bursts of traffic followed by long delays, providing a
better user experience.

<RelatedPages/>

- [Quota enforcement in the Apache Kafka® documentation](https://kafka.apache.org/documentation/#design_quotas)
- [Manage quotas in Aiven for Apache Kafka®](/docs/products/kafka/howto/manage-quotas)
- [`avn service quota`](/docs/tools/cli/service/quota)
- [Introducing Kafka Quotas in Aiven for Apache Kafka](https://aiven.io/blog/introducing-kafka-quotas-in-aiven-for-apache-kafka)
