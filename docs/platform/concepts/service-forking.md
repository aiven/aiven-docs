---
title: Fork a service
---

import ForkConcepts from "@site/static/includes/fork-service-concepts.md";
import ForkInstructions from "@site/static/includes/fork-service-instructions.md";
import RelatedPages from "@site/src/components/RelatedPages";

Fork an Aiven service to create an independent copy for testing, debugging, or development without affecting the original service.

<ForkConcepts/>

When you fork a service, its configuration and data is copied to the new service from
the latest backup. Support for forking from a specific point in time depends on the
service type.

Services in enhanced compliance environments follow fork rules that keep regulated data in
the environment. See
[Fork services in an ECE](/docs/platform/concepts/enhanced-compliance-env#fork-services-in-an-ece)
and [Enhanced compliance BYOC clouds](/docs/platform/concepts/byoc-enhanced-compliance#how-enhanced-compliance-clouds-differ).

<ForkInstructions backupStep={'select the backup or point in time to fork from'}/>

<RelatedPages/>

- [Service backups](/docs/platform/concepts/service_backups)
- [Rename a service](/docs/platform/concepts/rename-services)
- [Change a service plan](/docs/platform/howto/scale-services)
