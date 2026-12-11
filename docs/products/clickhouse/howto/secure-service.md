---
title: Secure a managed ClickHouse® service
sidebar_label: Secure a managed service
published_url: https://aiven.io/docs/products/clickhouse/howto/secure-service
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";

You can secure your Aiven for ClickHouse® service in a few different ways, for example by restricting network access, using Virtual Private Cloud (VPC), and enabling service termination protection.

## Restrict network access to your service

One of the most fundamental ways to keep your service secure is managing
its network access properly. By default the service is publicly
available but you can restrict the access by following the instruction
in
[Restrict network access to your service](/docs/platform/howto/restrict-access).

## Use Virtual Private Cloud (VPC)

With VPC, no public internet-based access is provided to the service and
it can only be connected to from the customer's peered VPC using a
private network address. Read more on using VPC in
[Networking with VPC peering](/docs/platform/concepts/cloud-security#networking-with-vpc-peering) and see
[Configure VPC peering](/docs/platform/howto/manage-project-vpc#create-a-project-vpc).

## Protect a service from termination

Aiven services can be protected against accidental deletion or powering
off by enabling the Termination Protection feature.

:::note
Termination Protection has no effect on service migrations or upgrades.
:::

### Enable the termination protection

1. Log in to the [Aiven Console](https://console.aiven.io/) and choose your Aiven for
   ClickHouse service.
1. On the <ConsoleLabel name="overview"/> page, click
   <ConsoleLabel name="service settings"/> in the service sidebar.
1. On the **Service settings** page, go to the **Service status**
   section, and click <ConsoleLabel name="actions"/> > **Enable termination protection**.

Termination Protection is enabled for your service: It cannot be
terminated or powered down from the Aiven Console, via the Aiven
REST API, or by using the Aiven command-line client.

### Terminate a protected service

Before terminating or powering off a protected service,
disable Termination Protection for this service.

:::note
Running out of free Aiven sign-up credits causes the service to be
powered down unless a credit card has been entered for the project.
:::
