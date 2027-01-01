---
title: Delete a custom cloud
sidebar_label: Delete custom clouds
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RelatedPages from "@site/src/components/RelatedPages";
import ByocTerraformBeta from "@site/static/includes/byoc-terraform-beta.md";

Delete a [custom cloud](/docs/platform/concepts/byoc) so that it's no longer available in your Aiven organization, units, or projects.

After deleting a custom cloud, the data co-hosted in this cloud will no
longer be available from the Aiven platform. Before deleting your custom
cloud, make sure there are no active services using this cloud.

### Impact on your Aiven resources

The deletion impacts mostly resources on the Aiven site, such as cloud
configuration files.

### Impact on your remote cloud resources

A bastion service and the corresponding compute instance are deleted as a
consequence of your custom cloud's removal. As for resources created
when applying the Terraform template to create the custom cloud, they
are not removed after deleting the custom cloud. Unless you've removed
them earlier, you're advised to do that after deleting your cloud.

## Prerequisites

<Tabs groupId="group1">
<TabItem value="1" label="Aiven Console" default>
-   You have at least one
    [custom cloud created](/docs/platform/howto/byoc/create-cloud/create-custom-cloud) in your Aiven
    organization.
-   You have access to the [Aiven Console](https://console.aiven.io/).
-   You have the [organization admin](/docs/platform/concepts/permissions#organization-roles-and-permissions)
    role in your Aiven organization.
</TabItem>
<TabItem value="2" label="Aiven CLI">
-   You have at least one
    [custom cloud created](/docs/platform/howto/byoc/create-cloud/create-custom-cloud) in your Aiven
    organization.
-   You have the [Aiven CLI client](/docs/tools/cli) installed.
-   You have the [organization admin](/docs/platform/concepts/permissions#organization-roles-and-permissions)
    role in your Aiven organization.
</TabItem>
<TabItem value="3" label="Terraform (AWS and Azure only)">
-   You have at least one
    [custom cloud created](/docs/platform/howto/byoc/create-cloud/create-custom-cloud) in your Aiven
    organization.
-   You have the [Aiven Provider for Terraform](/docs/tools/terraform) set up, and the
    custom cloud is managed in your Terraform configuration.
-   You have the [organization admin](/docs/platform/concepts/permissions#organization-roles-and-permissions)
    role in your Aiven organization.
</TabItem>
</Tabs>

## Delete your cloud

### Delete BYOC-deployed services

Before deleting your custom cloud,
delete all services hosted in it.

:::important

- You cannot delete your custom cloud until all services deployed in it are deleted.
- Deleting BYOC-deployed services permanently removes all hosted data, service backups,
  and configurations.

:::

### Remove protected static IP addresses

If your custom cloud has [static IP addresses](/docs/platform/concepts/static-ips),
deleting the cloud also deletes the addresses that aren't associated with a service.
Static IP addresses with termination protection enabled prevent deleting the cloud. To
delete the cloud, first disable termination protection on these addresses or delete
them.

### Delete the cloud from Aiven

<Tabs groupId="group1">
<TabItem value="1" label="Aiven Console" default>
1.  Log in to the [Aiven Console](https://console.aiven.io/), and go to your organization.
1.  On the **Home** page, click <ConsoleLabel name="admin"/>.
1.  In <ConsoleLabel name="networking"/>, click **Bring your own cloud**.
1.  In the **Bring your own cloud** view, select a cloud.
1.  On the selected cloud's page, click <ConsoleLabel name="actions"/> > **Delete**.
1.  Click **Delete** in the **Warning** window.
</TabItem>
<TabItem value="2" label="Aiven CLI">
Use the [avn byoc delete](/docs/tools/cli/byoc#avn-byoc-delete) command to delete your
custom cloud.

```bash
avn byoc delete                               \
  --organization-id "ORGANIZATION_IDENTIFIER" \
  --byoc-id "CUSTOM_CLOUD_IDENTIFIER"
```

</TabItem>
<TabItem value="3" label="Terraform (AWS and Azure only)">
Remove the `aiven_byoc_permissions`, provision, and entity resources of your custom cloud
from the configuration, then apply it. If your configuration contains only the custom
cloud resources, run `terraform destroy` instead.

<ByocTerraformBeta />

```bash
terraform apply
```

:::important
Remove all three resources in the same change. Destroying the entity resource, or the
provision resource of an active custom cloud, deletes the entire custom cloud
environment, not only the provisioning.
:::

:::note
This deletes the custom cloud from the Aiven platform only. The resources created by the
infrastructure template in your own cloud account are not removed. Delete them as
described in
[Delete cloud resources from Terraform](#delete-cloud-resources-from-terraform).
:::

</TabItem>
</Tabs>

### Delete cloud resources from Terraform

Remove the resources created in your remote cloud account when applying the Terraform
template to create the custom cloud. They are not removed automatically after deleting
the cloud.

To delete the resources, run:

```bash
terraform destroy -var-file=FILE_NAME.tfvars
```

:::important
Since running `terraform destroy` requires specifying the variables file, add
`-var-file=FILE_NAME.tfvars` as an option.
:::

<RelatedPages/>

-   [View the status of a custom cloud](/docs/platform/howto/byoc/view-custom-cloud-status)
-   [Bring your own cloud networking and security](/docs/platform/howto/byoc/networking-security)
-   [Static IP addresses](/docs/platform/concepts/static-ips)
