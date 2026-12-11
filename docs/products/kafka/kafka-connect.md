---
title: Aiven for Apache Kafka® Connect
published_url: https://aiven.io/docs/products/kafka/kafka-connect
---

Aiven for Apache Kafka® Connect is a fully managed **distributed Apache Kafka® integration component**, deployable in the cloud of your choice.
Apache Kafka Connect lets you integrate your existing data sources and
sinks with Apache Kafka.

With an Apache Kafka Connect connector, you can source data from an
existing technology into a topic or sink data from a topic to a target
technology by defining the endpoints.

## Version support

You can select the Kafka Connect version when you create a dedicated Kafka Connect
service. The default version is 4.3.

Kafka Connect uses the same version numbers as Apache Kafka. Aiven recommends using the
same version for your Kafka Connect and Apache Kafka services. However, Kafka Connect
can work with an Apache Kafka service on another compatible version.
For more information, see the
[Apache Kafka compatibility documentation](https://kafka.apache.org/43/getting-started/compatibility/).

Connector plugin versions are independent of the Kafka Connect version.

Version selection applies only to dedicated Kafka Connect services. Kafka Connect
enabled on an Aiven for Apache Kafka service uses that service's Kafka version.

Your service keeps its current version until you upgrade it or Aiven upgrades it
according to the version lifecycle policy. You can upgrade to a later supported version,
but you can't downgrade.

Kafka Connect versions have the same end-of-availability and end-of-life dates as the
corresponding Apache Kafka versions. For current dates, see
[Aiven service and tool version lifecycle](/docs/platform/reference/eol-for-major-versions#aiven-for-kafka).

To upgrade an existing service, see
[Upgrade the Kafka Connect version](/docs/products/kafka/kafka-connect/howto/upgrade-version).

## Source connectors

import DocCardList from '@theme/DocCardList';

<DocCardList />

## Apache Kafka® Connect resources

If you are new to Apache Kafka Connect, try these resources to learn
more:

-   The main Apache Kafka project page: [https://kafka.apache.org/](https://kafka.apache.org/)
-   The Karapace schema registry that Aiven maintains and makes
    available for every Aiven for Apache Kafka service:
    [https://karapace.io/](https://karapace.io/)
-   Our code samples repository, to get you started:
    [https://github.com/aiven/aiven-examples](https://github.com/aiven/aiven-examples)
-   [Aiven MCP](/docs/tools/mcp-server), to manage your Apache Kafka Connect
    services and connectors from **AI assistants** such as Cursor and Claude Code

import ElasticSearch from "@site/static/includes/trademark-elasticsearch.md"
import CouchBase from "@site/static/includes/trademark-couchbase.md"

<ElasticSearch/>
<CouchBase/>
