import ConsoleLabel from "@site/src/components/ConsoleIcons";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ShowIf from "@site/src/components/ShowIf";

With backup to another region (BTAR), you can add or change a secondary backup region,
check the secondary backup status, monitor the replication lag, fork and restore using the
cross-region backup, or migrate to another cloud or region.

BTAR is configured with the `additional_backup_regions` option in your service
configuration. The option takes one region, which holds the secondary backup for your
service.

## Prerequisites

- At least one Aiven service that supports BTAR
- One of the following: the [Aiven Console](https://console.aiven.io/), the
  [Aiven CLI](/docs/tools/cli), the [Aiven API](/docs/tools/api), the
  [Aiven Provider for Terraform](/docs/tools/terraform), or the
  [Aiven Operator for Kubernetes®](/docs/tools/kubernetes)

## Add a secondary backup region

<Tabs groupId="btar-tools">
<TabItem value="gui" label="Aiven Console" default>

1. Log in to the [Aiven Console](https://console.aiven.io/) and go to your project.
1. Go to <ConsoleLabel name="Services"/>, then select the Aiven service on which you'd
   like to enable BTAR.
1. On your service page, {props.backupsNav || <>click <ConsoleLabel name="backups"/></>}.
1. On the **Backups** page, click <ConsoleLabel name="actions"/> >
   **Add secondary backup location**.
1. In the **Add secondary backup region** window, turn on
   **Secondary backup location enabled**.
1. Use the **Backup location** menu to select a region for your secondary backup.
1. Review the **Additional costs** card with the rates for the selected region.
1. Click **Add backup region**.

</TabItem>
<TabItem value="cli" label="Aiven CLI">

Use the [avn service update](/docs/tools/cli/service-cli) command to set
`additional_backup_regions` to the region you want to hold the secondary backup.

```bash
avn service update SERVICE_NAME                            \
    --project PROJECT_NAME                                 \
    -c additional_backup_regions='["SECONDARY_REGION"]'
```

Replace the following:

- `SERVICE_NAME`: the name of your service
- `PROJECT_NAME`: the name of your project
- `SECONDARY_REGION`: the cloud and region to hold the secondary backup, for example
  `aws-us-east-2`

</TabItem>
<TabItem value="api" label="Aiven API">

Use the [ServiceUpdate](https://api.aiven.io/doc/#tag/Service/operation/ServiceUpdate)
endpoint to set `additional_backup_regions` in the service configuration.

```bash
curl --request PUT                                                              \
    --url https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME     \
    --header 'Authorization: Bearer BEARER_TOKEN'                               \
    --header 'content-type: application/json'                                   \
    --data '{"user_config": {"additional_backup_regions": ["SECONDARY_REGION"]}}'
```

Replace the following:

- `PROJECT_NAME`: the name of your project
- `SERVICE_NAME`: the name of your service
- `BEARER_TOKEN`: your authentication token
- `SECONDARY_REGION`: the cloud and region to hold the secondary backup, for example
  `aws-us-east-2`

</TabItem>
<TabItem value="terraform" label="Terraform">

Set `additional_backup_regions` in the service's user configuration block.

<ShowIf when={!props.service}>

The example uses Aiven for PostgreSQL®. For Aiven for OpenSearch®, use `aiven_opensearch`
and `opensearch_user_config`.

</ShowIf>
<ShowIf when={props.service !== 'opensearch'}>

```hcl
resource "aiven_pg" "example" {
  project      = var.project_name
  service_name = "example-service"
  cloud_name   = "google-europe-west1"
  plan         = "business-4"

  pg_user_config {
    additional_backup_regions = ["google-europe-north1"]
  }
}
```

</ShowIf>
<ShowIf when={props.service === 'opensearch'}>

```hcl
resource "aiven_opensearch" "example" {
  project      = var.project_name
  service_name = "example-service"
  cloud_name   = "google-europe-west1"
  plan         = "business-4"

  opensearch_user_config {
    additional_backup_regions = ["google-europe-north1"]
  }
}
```

</ShowIf>

</TabItem>
<TabItem value="kubernetes" label="Kubernetes">

Set `additional_backup_regions` under `spec.userConfig`.

<ShowIf when={!props.service}>

The example uses the `PostgreSQL` kind. For Aiven for OpenSearch®, use the `OpenSearch`
kind.

</ShowIf>
<ShowIf when={props.service !== 'opensearch'}>

```yaml
apiVersion: aiven.io/v1alpha1
kind: PostgreSQL
metadata:
  name: example-service
spec:
  project: PROJECT_NAME
  cloudName: google-europe-west1
  plan: business-4
  userConfig:
    additional_backup_regions:
      - google-europe-north1
```

</ShowIf>
<ShowIf when={props.service === 'opensearch'}>

```yaml
apiVersion: aiven.io/v1alpha1
kind: OpenSearch
metadata:
  name: example-service
spec:
  project: PROJECT_NAME
  cloudName: google-europe-west1
  plan: business-4
  userConfig:
    additional_backup_regions:
      - google-europe-north1
```

</ShowIf>

</TabItem>
</Tabs>

Aiven provisions storage in the region you selected and starts replicating backup files
to it. Until the first backup finishes replicating, you cannot fork your service from the
secondary backup.

## Change a secondary backup region

Repeat [Add a secondary backup region](#add-a-secondary-backup-region) and select a
different region. In the Aiven Console, the action is called **Edit secondary backup
location** once the service already has a secondary location. To apply the new region,
click **Save backup region**.

Backups already stored in the previous region stay there until the end of the backup
retention period, and you're charged for their storage until they expire. See
[Charges](#charges).

:::important
Changing the secondary backup region starts a new base backup. You can fork your service
from the new region only after that backup finishes.
:::

## Monitor a service with BTAR

There are a few things you may want to check for your Aiven service in the context of
BTAR:

- What is the status of a secondary backup?

  - Does your service have a backup in another region?
  - What is the target region of the secondary backup?

- What is the replication lag between data availability in the primary region and the
  secondary region?

### Check BTAR status

<Tabs groupId="btar-tools">
<TabItem value="gui" label="Aiven Console" default>

To see the availability, the status, and the target region of a secondary (BTAR)
backup, open your service,
{props.backupsNav || <>click <ConsoleLabel name="backups"/></>}, and find
**Secondary backup location**.

</TabItem>
<TabItem value="cli" label="Aiven CLI">

Run [avn service get](/docs/tools/cli/service-cli) and read
`user_config.additional_backup_regions`. The field contains the region that holds the
secondary backup. If the service has no secondary backup, the field is not set.

```bash
avn service get SERVICE_NAME --project PROJECT_NAME --json
```

</TabItem>
<TabItem value="api" label="Aiven API">

Call the [ServiceGet](https://api.aiven.io/doc/#tag/Service/operation/ServiceGet) endpoint
and read `user_config.additional_backup_regions` in the response. The field contains the
region that holds the secondary backup. If the service has no secondary backup, the field
is not set.

```bash
curl --request GET                                                              \
    --url https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME     \
    --header 'Authorization: Bearer BEARER_TOKEN'
```

</TabItem>
<TabItem value="terraform" label="Terraform">

Read the attribute from the Terraform state.

<ShowIf when={props.service !== 'opensearch'}>

```bash
terraform state show aiven_pg.example
```

</ShowIf>
<ShowIf when={props.service === 'opensearch'}>

```bash
terraform state show aiven_opensearch.example
```

</ShowIf>

</TabItem>
<TabItem value="kubernetes" label="Kubernetes">

Read the field from the service manifest.

<ShowIf when={props.service !== 'opensearch'}>

```bash
kubectl get postgresql example-service \
    -o jsonpath='{.spec.userConfig.additional_backup_regions}'
```

</ShowIf>
<ShowIf when={props.service === 'opensearch'}>

```bash
kubectl get opensearch example-service \
    -o jsonpath='{.spec.userConfig.additional_backup_regions}'
```

</ShowIf>

</TabItem>
</Tabs>

### Determine replication lag

Determine the target region and the replication lag for a secondary (BTAR) backup of
your service, call the
[ServiceBackupToAnotherRegionReport](https://api.aiven.io/doc/#tag/Service/operation/ServiceBackupToAnotherRegionReport)
endpoint.

Configure the call as follows:

1. Enter `YOUR-PROJECT-NAME` and `YOUR-SERVICE-NAME` into the URL.
1. Specify `DESIRED-TIME-PERIOD` depending on the time period you need the metrics for:
   select one of the following values for the `period` key: `hour`, `day`, `week`,
   `month`, or `year`.

```bash
curl --request POST                                                                                                     \
   --url https://api.aiven.io/v1/project/YOUR-PROJECT-NAME/service/YOUR-SERVICE-NAME/backup_to_another_region/report    \
   --header 'Authorization: Bearer YOUR-BEARER-TOKEN'                                                                   \
   --header 'content-type: application/json'                                                                            \
   --data '{"period":"DESIRED-TIME-PERIOD"}'
```

As output, you get metrics including replication lags at specific points in time.

## Fork and restore a service with BTAR {#fork-and-restore}

To restore your service using BTAR, create a fork of the original service in the region
where the secondary backup resides.

:::note
When you fork and restore from the secondary backup, your new fork service is created in
the cloud and region where the secondary backup is located. Backups of the fork service
are located in the region where this new service is hosted.

<ShowIf when={props.service === 'postgresql'}>

The fork service gets the same plan that the primary service uses.

</ShowIf>
:::

<ShowIf when={props.service === 'postgresql'}>

<Tabs groupId="btar-tools">
<TabItem value="gui" label="Aiven Console" default>

1. Open the [Aiven Console](https://console.aiven.io/) and go to your service
   homepage.
1. On your service page, {props.backupsNav || <>click <ConsoleLabel name="backups"/></>}.
1. On the **Backups** page, click **Fork service**.
1. In the **New database fork** window:

   1. Set **Backup location** to either **Primary location** or **Secondary location**.
   1. Set **Backup version** to one of the following:

      - **Latest transaction**
      - **Point in time**: Set it up to no earlier than the time of taking the oldest
        replicated base backup.

   1. Specify a name for the new fork service.
   1. Select **Create fork**.

</TabItem>
<TabItem value="cli" label="Aiven CLI">

Run the [avn service create](/docs/tools/cli/service-cli#avn-cli-service-create) command
with the `--service-to-fork-from` option and the `--recovery-target-time`option. Set
`--recovery-target-time` to no earlier than the time of taking the oldest replicated base
backup.

```bash {6,7}
avn service create FORK_SERVICE_NAME                 \
  --plan SERVICE_PLAN                                \
  --project PROJECT_NAME                             \
  --service-type SERVICE_TYPE                        \
  --cloud SECONDARY_BACKUP_REGION                    \
  --recovery-target-time "YYYY-MM-DDTHH:MM:SS+00:00" \
  --service-to-fork-from PRIMARY_SERVICE_NAME
```

Replace the following with meaningful data:

- `FORK_SERVICE_NAME`
- `SERVICE_PLAN`
- `PROJECT_NAME`
- `SERVICE_TYPE`
- `SECONDARY_BACKUP_REGION`
- `PRIMARY_SERVICE_NAME`
- `YYYY-MM-DDTHH:MM:SS+00:00`

</TabItem>
<TabItem value="api" label="Aiven API">

Use the [ServiceCreate](https://api.aiven.io/doc/#tag/Service/operation/ServiceCreate) API
to create a fork service. When constructing the API request, add the `user_config` object
to the request body and nest the `service_to_fork_from` field and the
`recovery_target_time` field inside. Set `recovery_target_time` to no earlier than the
time of taking the oldest replicated base backup.

```bash
curl --request POST                                                    \
    --url https://api.aiven.io/v1/project/PROJECT_NAME/service         \
    --header 'Authorization: Bearer BEARER_TOKEN'                      \
    --header 'content-type: application/json'                          \
    --data                                                             \
        '{
        "cloud": "SECONDARY_BACKUP_REGION",
        "plan": "SERVICE_PLAN",
        "service_name": "FORK_SERVICE_NAME",
        "service_type": "SERVICE_TYPE",
        "user_config": {
            "service_to_fork_from": "PRIMARY_SERVICE_NAME",
            "recovery_target_time": "YYYY-MM-DDTHH:MM:SS+00:00"
        }
    }'
```

Replace the following with meaningful data:

- `FORK_SERVICE_NAME`
- `SERVICE_PLAN`
- `PROJECT_NAME`
- `SERVICE_TYPE`
- `SECONDARY_BACKUP_REGION`
- `PRIMARY_SERVICE_NAME`
- `YYYY-MM-DDTHH:MM:SS+00:00`

</TabItem>
<TabItem value="terraform" label="Terraform">

Create a new service in the secondary backup region, with `service_to_fork_from` and
`recovery_target_time` set in its user configuration block. Set `recovery_target_time` to
no earlier than the time of taking the oldest replicated base backup.

```hcl
resource "aiven_pg" "fork" {
  project      = var.project_name
  service_name = "example-fork"
  cloud_name   = "google-europe-north1"
  plan         = "business-4"

  pg_user_config {
    service_to_fork_from = "example-service"
    recovery_target_time = "2026-11-04T10:00:00+00:00"
  }
}
```

</TabItem>
<TabItem value="kubernetes" label="Kubernetes">

Create a new service in the secondary backup region, with `service_to_fork_from` and
`recovery_target_time` set under `spec.userConfig`. Set `recovery_target_time` to no
earlier than the time of taking the oldest replicated base backup.

```yaml
apiVersion: aiven.io/v1alpha1
kind: PostgreSQL
metadata:
  name: example-fork
spec:
  project: PROJECT_NAME
  cloudName: google-europe-north1
  plan: business-4
  userConfig:
    service_to_fork_from: example-service
    recovery_target_time: "2026-11-04T10:00:00+00:00"
```

</TabItem>
</Tabs>

</ShowIf>
<ShowIf when={props.service === 'opensearch'}>

The fork restores from the secondary backup when you create it in the secondary backup
region. Choose a backup that's already copied to that region: if it isn't copied yet, the
fork fails. Wait until the backup is copied, or choose an earlier backup.

<Tabs groupId="btar-tools">
<TabItem value="gui" label="Aiven Console" default>

1. Open the [Aiven Console](https://console.aiven.io/) and go to your service
   homepage.
1. On your service page, {props.backupsNav || <>click <ConsoleLabel name="backups"/></>}.
1. Click **Fork service**.
1. In the **New database fork** window:

   1. In **Select backup to fork from**, select the backup to restore.
   1. Specify a name for the new fork service.
   1. Select the cloud and region where the secondary backup is located, and select a
      plan.
   1. Select **Create fork**.

</TabItem>
<TabItem value="cli" label="Aiven CLI">

Run the [avn service create](/docs/tools/cli/service-cli#avn-cli-service-create) command
with the `--service-to-fork-from` option, and set `--cloud` to the secondary backup
region. To choose the backup to restore, set `recovery_basebackup_name` with the `-c`
option. Without it, the fork uses the latest backup, which might not be copied to the
secondary region yet.

```bash
avn service create FORK_SERVICE_NAME          \
  --project PROJECT_NAME                      \
  --service-type opensearch                   \
  --plan SERVICE_PLAN                         \
  --cloud SECONDARY_BACKUP_REGION             \
  --service-to-fork-from PRIMARY_SERVICE_NAME \
  -c recovery_basebackup_name=BACKUP_NAME
```

Replace the following with meaningful data:

- `FORK_SERVICE_NAME`
- `PROJECT_NAME`
- `SERVICE_PLAN`
- `SECONDARY_BACKUP_REGION`
- `PRIMARY_SERVICE_NAME`
- `BACKUP_NAME`: the name of the backup to restore. To list the backups of your service,
  run `avn service backup-list PRIMARY_SERVICE_NAME --project PROJECT_NAME --json`. The
  `additional_regions` field of a backup lists the regions it's copied to.

</TabItem>
<TabItem value="api" label="Aiven API">

Use the [ServiceCreate](https://api.aiven.io/doc/#tag/Service/operation/ServiceCreate) API
to create a fork service in the secondary backup region. Add the `user_config` object to
the request body and nest the `service_to_fork_from` field and the
`recovery_basebackup_name` field inside. Without `recovery_basebackup_name`, the fork uses
the latest backup, which might not be copied to the secondary region yet.

```bash
curl --request POST                                                    \
    --url https://api.aiven.io/v1/project/PROJECT_NAME/service         \
    --header 'Authorization: Bearer BEARER_TOKEN'                      \
    --header 'content-type: application/json'                          \
    --data                                                             \
        '{
        "cloud": "SECONDARY_BACKUP_REGION",
        "plan": "SERVICE_PLAN",
        "service_name": "FORK_SERVICE_NAME",
        "service_type": "opensearch",
        "user_config": {
            "service_to_fork_from": "PRIMARY_SERVICE_NAME",
            "recovery_basebackup_name": "BACKUP_NAME"
        }
    }'
```

Replace the following with meaningful data:

- `FORK_SERVICE_NAME`
- `SERVICE_PLAN`
- `PROJECT_NAME`
- `SECONDARY_BACKUP_REGION`
- `PRIMARY_SERVICE_NAME`
- `BACKUP_NAME`: the name of the backup to restore. To list the backups of your service,
  call the
  [ServiceBackupsGet](https://api.aiven.io/doc/#tag/Service/operation/ServiceBackupsGet)
  endpoint. The `additional_regions` field of a backup lists the regions it's copied to.

</TabItem>
<TabItem value="terraform" label="Terraform">

Create a fork service in the secondary backup region, with `service_to_fork_from` and
`recovery_basebackup_name` set in its `opensearch_user_config` block.

```hcl
resource "aiven_opensearch" "fork" {
  project      = var.project_name
  service_name = "example-fork"
  cloud_name   = "google-europe-north1"
  plan         = "business-4"

  opensearch_user_config {
    service_to_fork_from     = "example-service"
    recovery_basebackup_name = "BACKUP_NAME"
  }
}
```

</TabItem>
<TabItem value="kubernetes" label="Kubernetes">

Create a fork service in the secondary backup region, with `service_to_fork_from` and
`recovery_basebackup_name` set under `spec.userConfig`.

```yaml
apiVersion: aiven.io/v1alpha1
kind: OpenSearch
metadata:
  name: example-fork
spec:
  project: PROJECT_NAME
  cloudName: google-europe-north1
  plan: business-4
  userConfig:
    service_to_fork_from: example-service
    recovery_basebackup_name: BACKUP_NAME
```

</TabItem>
</Tabs>

</ShowIf>
<ShowIf when={!props.service}>

The steps depend on the service:

- [Fork and restore an Aiven for PostgreSQL® service
  with BTAR](/docs/products/postgresql/howto/backup-to-another-region#fork-and-restore)
- [Fork and restore an Aiven for OpenSearch® service
  with BTAR](/docs/products/opensearch/howto/backup-to-another-region#fork-and-restore)

</ShowIf>

## Migrate a service with BTAR

You can migrate a service with BTAR the same way you
[migrate a service with a regular backup](/docs/platform/howto/migrate-services-cloud-region).

:::note
When you migrate your service, locations of service backups, both primary and secondary
ones, do not change.
:::

## Remove the secondary backup region {#delete-a-cross-region-backup}

Remove the secondary backup region to stop copying new backups to it. Your service keeps
its backups in the primary backup region.

Backups already copied to the secondary region stay there until the end of the backup
retention period, and you're charged for their storage until they expire. See
[Charges](#charges).

<Tabs groupId="btar-tools">
<TabItem value="gui" label="Aiven Console" default>

1. Log in to the [Aiven Console](https://console.aiven.io/).
1. From the **Services** view, select an Aiven service on which you'd like to disable BTAR.
1. On your service's page, {props.backupsNav || <>click <ConsoleLabel name="backups"/></>}.
1. On the **Backups** page, click <ConsoleLabel name="actions"/> >
   **Edit secondary backup location**.
1. In the **Edit secondary backup region** window, turn off
   **Secondary backup location enabled**.
1. Click **Save**.

The **Secondary backup location** column on your service's **Backups** page no longer
shows a region.

</TabItem>
<TabItem value="cli" label="Aiven CLI">

To remove the secondary backup region for your service, use the
[avn service update](/docs/tools/cli/service-cli) command to remove the target region from
the `additional_backup_regions` array.

```bash
avn service update SERVICE_NAME       \
    --project PROJECT_NAME            \
    -c additional_backup_regions='[]'
```

</TabItem>
<TabItem value="api" label="Aiven API">

To remove the secondary backup region for your service, update the service
configuration. Use the
[ServiceUpdate](https://api.aiven.io/doc/#tag/Service/operation/ServiceUpdate)
endpoint to remove the target region from the `additional_backup_regions` array.

```bash
curl --request PUT                                                              \
    --url https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME     \
    --header 'Authorization: Bearer BEARER_TOKEN'                               \
    --header 'content-type: application/json'                                   \
    --data '{"user_config": {"additional_backup_regions": []}}'
```

</TabItem>
<TabItem value="terraform" label="Terraform">

Set `additional_backup_regions` to an empty list, then apply the change.

<ShowIf when={props.service !== 'opensearch'}>

```hcl
  pg_user_config {
    additional_backup_regions = []
  }
```

</ShowIf>
<ShowIf when={props.service === 'opensearch'}>

```hcl
  opensearch_user_config {
    additional_backup_regions = []
  }
```

</ShowIf>

</TabItem>
<TabItem value="kubernetes" label="Kubernetes">

Set `additional_backup_regions` to an empty list, then apply the manifest.

```yaml
spec:
  userConfig:
    additional_backup_regions: []
```

</TabItem>
</Tabs>
