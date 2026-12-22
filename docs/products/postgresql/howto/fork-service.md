---
title: Fork your Aiven for PostgreSQL® service
sidebar_label: Fork a service
---

import ForkConcepts from "@site/static/includes/fork-service-concepts.md";
import ForkInstructions from "@site/static/includes/fork-service-instructions.md";
import ForkPitr from "@site/static/includes/fork-service-pitr-instructions.md";
import RelatedPages from "@site/src/components/RelatedPages";

Fork your Aiven for PostgreSQL® service to create an independent copy for testing,
debugging, or development without affecting the original service.

<ForkConcepts/>

When you fork a service, its configuration, databases, service users, and connection
pools are copied to the new service.

To work with a service's data in Iceberg tables, for example to analyze or archive it,
you can fork it into a
[PostgreSQL for Analytics](/docs/products/postgresql/concepts/pg-analytics) service. See
[Fork an existing service](/docs/products/postgresql/howto/enable-pg-analytics#fork-an-existing-service).

## Limitations

- You can only fork services that have at least one
  [backup](/docs/products/postgresql/concepts/pg-backups).
- Service integrations are not copied to the fork.
- Cross-project forking is supported only within the same organization.

<ForkInstructions backupStep={<>keep <b>Backup version</b> set to <b>Latest transaction</b></>}/>

<ForkPitr/>

<RelatedPages/>

- [Aiven for PostgreSQL® backups](/docs/products/postgresql/concepts/pg-backups)
- [Rename your Aiven for PostgreSQL® service](/docs/products/postgresql/howto/rename-service)
- [Enable PostgreSQL for Analytics](/docs/products/postgresql/howto/enable-pg-analytics)
