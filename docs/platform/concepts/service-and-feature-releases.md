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

Services and features in early and limited availability are beta services and features
under the [Aiven General Terms](https://aiven.io/terms). The
[Aiven service level agreement](https://aiven.io/sla) applies from general availability.

:::note
If you already use a service or feature in early or limited availability, its terms don't
change. You don't need to take any action.
:::

### Early availability <EarlyBadge/>

Early availability is a first release of a service or feature that is intentionally
incomplete. Aiven releases it to learn from real-world use, so its functionality can
change significantly before general availability.

- **Access:** By invitation. To join, [contact Aiven](https://aiven.io/contact).
- **Feedback:** Aiven contacts you to request feedback that helps shape the service or
  feature. Using an early availability service or feature means that you consent to this
  contact.
- **Support:** Support is provided on a best-effort basis. When you join, Aiven tells you
  who your support contact is and what response times to expect.

### Limited availability <LimitedBadge/>

A service or feature in limited availability is complete and ready for production use,
but access to it is limited. For example, access can be by invitation, open only in some
regions, or opened to more customers in planned steps.

- **Access:** To get access, [contact Aiven](https://aiven.io/contact).
- **Interfaces:** Some API endpoints or Terraform resources for the service or feature can
  still be marked as [experimental](#aiven-api) or [beta](#beta).

### General availability

A generally available service or feature is complete, stable, and available to all
customers. The Aiven service level agreement applies.

How long a service or feature stays in early or limited availability depends on the
reason for the limited release and the time it takes to address issues found during it.

Generally available features work in the Aiven Console, the Aiven API, and the Aiven
Provider for Terraform, wherever the interface applies to the feature. If the Aiven CLI
or the Aiven Operator for Kubernetes® supports the service, the feature works there too.

A feature can become generally available on one cloud provider before others.

### Billing for early and limited availability services

Aiven can provide credits for you to try out services and features in early and limited
availability. After the credits expire or after you use them, you're charged for the
service at the usual rate. For early availability, Aiven confirms the billing terms when
you join.

## Aiven API

Some API endpoints are marked experimental. These endpoints are functional, but their
specification can change based on feedback or evolving requirements. Aiven communicates
any such changes to ensure a smooth transition.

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
