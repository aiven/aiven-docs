---
title: Use tiered storage for BYOC services
sidebar_label: BYOC tiered storage
limited: true
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

AWS and Azure BYOC environments use the tiered storage capability for data allocation. Cold data in your custom cloud is stored in your own AWS account or Azure subscription.

:::note
- This is a
  [limited availability feature](/docs/platform/concepts/service-and-feature-releases#limited-availability-).
- This article covers AWS and Azure custom clouds. In a Google Cloud custom cloud that uses
  a compliance deployment model, cold data is stored in Cloud Storage buckets in your own
  Google Cloud project. See
  [Enhanced compliance BYOC clouds](/docs/platform/concepts/byoc-enhanced-compliance).
:::

[BYOC](/docs/platform/concepts/byoc) environments allow using tiered storage to store
data. The tiered storage is a data allocation mechanism for improved efficiency and cost
optimization of data management. When enabled, tiered storage allows moving data
automatically between hot storage (for frequently accessed, critical, and often updated
data) and cold storage (for rarely accessed, static, or archived data).

## Supported clouds and services

| Cloud provider | Cold data storage                                                                                           | Supported services                                                                                                                                                               |
| -------------- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AWS            | One S3 bucket per custom cloud, in your AWS account                                                         | [Aiven for Apache Kafka®](/docs/products/kafka/howto/kafka-tiered-storage-get-started) and [Aiven for ClickHouse®](/docs/products/clickhouse/concepts/clickhouse-tiered-storage) |
| Azure          | One Blob Storage container per custom cloud, in the Standard LRS storage account in your Azure subscription | [Aiven for Apache Kafka®](/docs/products/kafka/howto/kafka-tiered-storage-get-started)                                                                                           |

:::important

- Tiered storage enabled on non-BYOC services is owned by Aiven and as such doesn't allow
  to store cold data in your own cloud account.
- Non-BYOC services with Aiven-owned tiered storage cannot be migrated to BYOC.

:::

To use tiered storage in a BYOC-hosted service, tiered storage needs to be enabled both
[in your custom cloud](/docs/platform/howto/byoc/store-data#enable-tiered-storage-in-a-custom-cloud)
and
[in the BYOC-hosted service](/docs/platform/howto/byoc/store-data#enable-tiered-storage-on-a-service).

## Enable tiered storage in a custom cloud

- **AWS:** [Contact the Aiven support team](mailto:support@aiven.io) to request enabling
  tiered storage in your AWS custom cloud.
- **Azure:** [Contact Aiven](https://aiven.io/contact) to enable object storage in your
  Azure subscription before you create the custom cloud. The setting applies to custom
  clouds you create after it's enabled, and it covers both cold data and
  [service backups](/docs/platform/concepts/byoc#byoc-service-backups).

## Enable tiered storage on a service

### Prerequisites

- At least one AWS or Azure
  [custom cloud](/docs/platform/howto/byoc/create-cloud/create-custom-cloud) with tiered
  storage enabled
- At least one Aiven-managed service hosted in the custom cloud, of a type that supports
  tiered storage in that cloud. See
  [Supported clouds and services](/docs/platform/howto/byoc/store-data#supported-clouds-and-services).

  :::note
  If your Aiven-managed service is not hosted in a custom cloud, you can
  [migrate it](/docs/platform/howto/byoc/manage-byoc-service#migrate-an-existing-service-to-a-custom-cloud).
  :::

### Activate tiered storage

- [Enable for Aiven for Apache Kafka](/docs/products/kafka/howto/enable-kafka-tiered-storage)
- [Enable for Aiven for ClickHouse](/docs/products/clickhouse/howto/enable-tiered-storage)

<RelatedPages/>

-   [Bring your own cloud networking and security](/docs/platform/howto/byoc/networking-security)
-   [View the status of a custom cloud](/docs/platform/howto/byoc/view-custom-cloud-status)
-   [Manage services hosted in custom clouds](/docs/platform/howto/byoc/manage-byoc-service)
