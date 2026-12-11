---
title: Service management in Aiven for ClickHouse®
sidebar_label: Service management
published_url: https://aiven.io/docs/products/clickhouse/concepts/service-management
---

import RelatedPages from "@site/src/components/RelatedPages";

Manage the security, configuration, and lifecycle of your Aiven for ClickHouse® service from the [Aiven Console](https://console.aiven.io/) or the [Aiven API](/docs/tools/api).

Use this section to manage service operations, control user access, upgrade
ClickHouse versions, and review service limits and advanced configuration options.

## Security

Protect your service by restricting network access, connecting through a
[Virtual Private Cloud (VPC)](/docs/platform/concepts/cloud-security#networking-with-vpc-peering),
and enabling termination protection. See
[Secure a managed ClickHouse service](/docs/products/clickhouse/howto/secure-service)
for details.

## Service operations

Power on or off, rename, tag, fork, or move your service to another cloud or region.
See
[Power on/off and delete](/docs/products/clickhouse/howto/power-cycle-service),
[Rename a service](/docs/products/clickhouse/howto/rename-service),
[Tag a service](/docs/products/clickhouse/howto/tag-service),
[Fork a service](/docs/products/clickhouse/howto/fork-service), and
[Change cloud or region](/docs/products/clickhouse/howto/change-cloud-region).

## Users and access

Create users and roles and grant privileges to control who can access databases,
tables, and administrative functions. See
[Manage users and roles](/docs/products/clickhouse/howto/manage-users-roles).

## Versions and configuration

Choose a ClickHouse version when you create a service and upgrade to a newer
supported version later. Review
[advanced parameters](/docs/products/clickhouse/reference/advanced-params) for
available configuration options. Manage
[maintenance updates](/docs/products/clickhouse/howto/maintenance-updates) and
the maintenance window for the service.

<RelatedPages/>

- [Secure a managed ClickHouse service](/docs/products/clickhouse/howto/secure-service)
- [Power on/off and delete](/docs/products/clickhouse/howto/power-cycle-service)
- [Manage users and roles](/docs/products/clickhouse/howto/manage-users-roles)
- [Manage versions](/docs/products/clickhouse/howto/manage-clickhouse-versions)
- [Maintenance and updates](/docs/products/clickhouse/howto/maintenance-updates)
- [Advanced parameters](/docs/products/clickhouse/reference/advanced-params)
- [Limits and limitations](/docs/products/clickhouse/reference/limitations)
- [Scale disk storage](/docs/products/clickhouse/howto/scale-disk-storage)
- [Change the service plan](/docs/products/clickhouse/howto/change-service-plan)
