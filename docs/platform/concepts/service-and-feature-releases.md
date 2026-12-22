---
title: Service and feature releases
---

import LimitedBadge from "@site/src/components/Badges/LimitedBadge";
import EarlyBadge from "@site/src/components/Badges/EarlyBadge";

Learn what early availability, limited availability, and general availability mean for Aiven services and features.

Before general availability, a service or feature can go through early availability to
gather feedback and limited availability to control access. Many new features and
improvements are released directly in general availability.

Labels for services and features can differ between the Aiven Console, the Aiven API, and
the Aiven Provider for Terraform.

## Release stages

Services and features can go through the following release stages, in this order:

1. Early availability
1. Limited availability
1. General availability

The duration of early and limited availability depends on the reason for the limited
release and the time needed to resolve issues.

Services and features in early and limited availability are beta services and features
under the [Aiven General Terms](https://aiven.io/terms). The
[Aiven service level agreement](https://aiven.io/sla) applies from general availability.

### Early availability <EarlyBadge/>

Early availability is an initial release of a service or feature that's still in
development. Aiven releases it to learn from real-world use, so its functionality can
change significantly before general availability. Use early availability services and
features in non-production environments.

- **Access:** Some early availability services and features are open to everyone, and
  others require an invitation. Check the service or feature documentation for access
  instructions. If you still need access, [contact Aiven](https://aiven.io/contact).
- **Feedback:** Aiven contacts you to request feedback that helps shape the service or
  feature. Using an early availability service or feature means that you consent to this
  contact.
- **Support:** Support tickets for early availability services and features are
  considered [low severity](https://aiven.io/support-services).

### Limited availability <LimitedBadge/>

A service or feature in limited availability is complete and stable, but access to it is
limited. For example, access can be by invitation, open only in some regions, or opened to
more customers in planned steps.

- **Access:** Check the service or feature documentation for access instructions. If you
  still need access, [contact Aiven](https://aiven.io/contact).
- **Production use:** Before you use the service or feature in production, check its
  documentation for any limitations.
- **Interfaces:** Some API endpoints or Terraform resources for the service or feature can
  still be marked as [experimental](#aiven-api) or [beta](#beta).

### General availability

A generally available service or feature is complete, stable, and available to all
customers.

Generally available features work in the Aiven Console, the Aiven API, and the Aiven
Provider for Terraform, wherever the interface applies to the feature.

### Billing for early and limited availability services

Aiven might provide credits for customers to try out early and limited availability
services. After the credit code expires or after you have used the credits, you are
charged for the service at the usual rate.

## Aiven API

Some endpoints in the [Aiven API reference](https://api.aiven.io/doc/) are labeled
experimental. These endpoints are functional, but their specification can change based on
feedback or evolving requirements.

When a feature becomes generally available, the API endpoints it relies on are no longer
experimental.

## Aiven Provider for Terraform

Resources and data sources can be beta or deprecated.

### Beta

Resources and data sources that are in development have the beta label. To use them, set
the
[beta environment variable](https://registry.terraform.io/providers/aiven/aiven/latest/docs#environment-variables).
When a feature becomes generally available, the resources and data sources it relies on
are no longer beta.

### Deprecated

Deprecated resources and data sources have warnings in the documentation and
when you plan or apply changes. Warnings include details on which resources to use
as replacements and the
[migration guide](https://registry.terraform.io/providers/aiven/aiven/latest/docs/guides/update-deprecated-resources)
provides instructions on moving to the new resources.
