---
title: Plugins available with Aiven for OpenSearch®
sidebar_label: Supported plugins
published_url: https://aiven.io/docs/products/opensearch/reference/plugins
---

Aiven for OpenSearch® includes a standard set of plugins. In addition to the plugins that were previously available in Aiven for Elasticsearch, Aiven for OpenSearch also includes plugins that are designed and developed specifically for OpenSearch.

## List of plugins

:::note
Each version of Aiven for OpenSearch comes with its own set of supported extension
versions. You can only use the plugin versions supported for the Aiven for OpenSearch
version that your service uses.
:::

For details on particular plugins, see the
[OpenSearch documentation](https://docs.opensearch.org/docs/latest/about/) or
[Elasticsearch documentation](https://www.elastic.co/docs/reference/elasticsearch/plugins/),
and make sure you preview the documentation version corresponding to the Aiven for
OpenSearch version that your service uses.

Depending on the Aiven for OpenSearch version your service runs on, the following plugins
are available:

-   [Anomaly Detection](https://github.com/opensearch-project/anomaly-detection)
-   [Asynchronous search](https://github.com/opensearch-project/asynchronous-search)
-   [ICU Analysis](https://github.com/opensearch-project/OpenSearch/tree/main/plugins/analysis-icu)
-   [Index Management](https://github.com/opensearch-project/index-management)
-   [Ingest Attachment](https://github.com/opensearch-project/OpenSearch/tree/2.15/plugins/ingest-attachment)
-   [Job Scheduler](https://github.com/opensearch-project/job-scheduler)
-   [k-NN](https://github.com/opensearch-project/k-NN)
-   [Kuromoji (Japanese Analysis)](https://github.com/opensearch-project/OpenSearch/tree/main/plugins/analysis-kuromoji)
-   [Flow Framework](https://github.com/opensearch-project/flow-framework)
    (OpenSearch 3.6 and later)
-   [Learning to Rank](https://github.com/opensearch-project/opensearch-learning-to-rank-base)
    (OpenSearch 2.19.5 and later)
-   [Mapper Size](https://github.com/opensearch-project/OpenSearch/tree/main/plugins/mapper-size)
-   [ML Commons](/docs/products/opensearch/concepts/ml-commons) for machine learning
    training and inference
-   [Neural Search](https://github.com/opensearch-project/neural-search)
-   [Notebooks](https://github.com/opensearch-project/dashboards-notebooks)
-   [OpenSearch Dashboards Alerting](https://github.com/opensearch-project/alerting-dashboards-plugin)
-   [OpenSearch Dashboards Gantt Charts](https://github.com/opensearch-project/dashboards-visualizations)
-   [OpenSearch Dashboards Machine Learning](https://github.com/opensearch-project/ml-commons-dashboards)
    for managing ML Commons models and connectors from OpenSearch Dashboards
-   [OpenSearch Dashboards Reports](https://github.com/opensearch-project/dashboards-reporting)
-   [OpenSearch Dashboards Trace Analytics](https://github.com/opensearch-project/trace-analytics)
-   [OpenSearch Notifications](https://github.com/opensearch-project/notifications)
-   [OpenSearch Observability](https://github.com/opensearch-project/dashboards-observability)
-   [OpenSearch security](/docs/products/opensearch/concepts/os-security) for RBAC, SAML,
    and OIDC
-   [OpenSearch Security Analytics](https://github.com/opensearch-project/security-analytics)
-   [OpenSearch SQL](https://github.com/opensearch-project/sql)
-   [OpenSearch Skills](https://github.com/opensearch-project/skills)
    (OpenSearch 3.6 and later)
-   [Phonetic analysis](https://github.com/opensearch-project/OpenSearch/tree/main/plugins/analysis-phonetic)
-   [Query Insights](https://github.com/opensearch-project/query-insights)
-   [Scheduler for Dashboards Reports](https://github.com/opensearch-project/dashboards-reporting)
-   [User Behavior Insights](https://github.com/opensearch-project/user-behavior-insights)

:::note
The **Notebooks** and **OpenSearch Notifications** plugins are part of
**OpenSearch Observability**.
:::

## Plugins per release

Plugin availability and versions in Aiven for OpenSearch® vary by OpenSearch major version.
Each plugin version corresponds to the OpenSearch core version.

```math
OpenSearch\_core\_version = OpenSearch\_plugin\_version
```

:::note[Example]
OpenSearch 2.19 uses plugins version 2.19.
:::

See [plugins and plugin versions](/docs/products/opensearch/reference/list-of-plugins-for-each-version)
available in each supported Aiven for OpenSearch release.

## Request a new plugin

To request a new plugin, submit an new idea through our [Aiven Ideas](https://ideas.aiven.io/)
portal.
We're always looking to expand our offerings, and your feedback and ideas are important in
shaping the future updates of our product.
