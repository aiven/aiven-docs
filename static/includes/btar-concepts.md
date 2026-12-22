import Link from "@docusaurus/Link";

In addition to the primary service backup, you can keep a secondary backup in another
region.

Backup to another region (BTAR) is a disaster recovery feature that copies backup files
from your service's primary backup region to an additional, secondary region. BTAR
improves data resilience and protects your data against an outage in the primary backup
region. If the primary region becomes unavailable, you can fork your service from the
backup copy stored in the secondary region.

BTAR is not a live replica of your database. It replicates backup files asynchronously,
so recovery means forking or restoring from those files rather than failing over to a
running standby.{props.showCrdr && <> For a live standby with managed failover, use <Link
to="/docs/products/postgresql/crdr/crdr-overview">cross-region disaster recovery</Link> on
Aiven for PostgreSQL® instead. It's in <Link
to="/docs/platform/concepts/service-and-feature-releases#limited-availability-">limited
availability</Link>.</>}

## Charges

BTAR is charged based on your usage, with no flat fee. Charges cover the following:

- **Secondary backup storage**: Aiven charges for each GB-month of backup data stored in
  the secondary region, based on the logical size of each retained backup. Each retained
  backup is charged separately, so a longer backup retention increases the stored data
  you pay for. The rate depends on the secondary backup region.
- **Cross-region backup transfer**: Aiven charges for the backup data copied from the
  primary region to the secondary region, for each GB. The rate depends on whether the
  two regions are on the same continent.

Secondary backup storage is charged for as long as the backups are retained in the
secondary region, including while your service is powered off. Powering off a service
stops backup transfer charges, because the service creates no new backups, but storage
charges continue.

When you remove the secondary backup region or change it to another region, the backups
already stored there stay until they reach the end of your service's backup retention
period. Storage charges for those backups continue until they expire.

Restoring from a secondary backup adds no transfer charge, because the restore runs in
the region where the backup is stored.

For [bring your own cloud](/docs/platform/concepts/byoc) services, Aiven charges a flat
monthly fee for each service with BTAR enabled. You pay your cloud provider directly for
the storage and transfer.

## Limitations

- The cloud provider for your secondary backup region must match the cloud provider for
  your service and its primary backup.
- You can configure one secondary backup region for each service.
- BTAR is available only on the Professional service tier. To change your service to a
  plan outside the Professional service tier, remove the secondary backup region first.
- For [bring your own cloud](/docs/platform/concepts/byoc) services, the secondary backup
  region must be one of your custom cloud regions.
- You can restore a secondary backup only in the region where it is stored.
- To fork from a secondary backup, the backup must already be replicated to the
  secondary region.
- Read replicas cannot restore from a secondary backup.
