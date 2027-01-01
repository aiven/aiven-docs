---
title: Enable a custom cloud in Aiven organizations, units, or projects
sidebar_label: Attach projects
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";
import ByocTerraformBeta from "@site/static/includes/byoc-terraform-beta.md";

Select your organizations, units, or projects that can access and use your [custom cloud](/docs/platform/concepts/byoc).

With the [BYOC feature enabled](/docs/platform/howto/byoc/enable-byoc), you can
[create custom clouds](/docs/platform/howto/byoc/create-cloud/create-custom-cloud) in your Aiven
organization. As a part of the
[initial custom cloud's setup](/docs/platform/howto/byoc/create-cloud/create-custom-cloud),
you select in what projects you'll be able to use your new custom cloud to host Aiven
services. You can update this setting any time later by following
by following
[Enable projects to use your custom cloud](#enable-projects-to-use-your-custom-cloud).

You can make your custom cloud available by default in all existing and future projects,
or you can pick specific projects and/or organizational units where you want your custom
cloud to be available.

## Prerequisites

<Tabs groupId="group1">
<TabItem value="1" label="Aiven Console" default>
-   At least one
    [custom cloud created](/docs/platform/howto/byoc/create-cloud/create-custom-cloud) in your Aiven
    organization
-   Access to the [Aiven Console](https://console.aiven.io/)
-   [Organization admin](/docs/platform/concepts/permissions#organization-roles-and-permissions)
    role in your Aiven organization
</TabItem>
<TabItem value="2" label="Aiven CLI">
-   At least one
    [custom cloud created](/docs/platform/howto/byoc/create-cloud/create-custom-cloud) in your Aiven
    organization
-   [Aiven CLI client](/docs/tools/cli) installed
-   [Organization admin](/docs/platform/concepts/permissions#organization-roles-and-permissions)
    role in your Aiven organization
</TabItem>
<TabItem value="3" label="Terraform (AWS and Azure only)">
-   At least one
    [custom cloud created](/docs/platform/howto/byoc/create-cloud/create-custom-cloud) in your Aiven
    organization
-   [Aiven Provider for Terraform](/docs/tools/terraform) set up
-   [Organization admin](/docs/platform/concepts/permissions#organization-roles-and-permissions)
    role in your Aiven organization
</TabItem>
</Tabs>

## Enable projects to use your custom cloud

<Tabs groupId="group1">
<TabItem value="1" label="Aiven Console" default>
1.  Log in to the [Aiven Console](https://console.aiven.io/), and go to your organization.
1.  On the **Home** page, click <ConsoleLabel name="admin"/>.
1.  In <ConsoleLabel name="networking"/>, click **Bring your own cloud**.
1.  In the **Bring your own cloud** view, select a cloud.
1.  On the selected cloud's page, go to the **Available projects** tab, and modify the
    settings:

    - **Set availability**

      1. Click **Set availability** to decide if your custom cloud is
         available in all projects in your organization or in selected projects/units only.

      1. In the **Custom cloud's availability in your organization** window, choose between:
          - **By default for all projects**
          - **By selection**
            - **Assign organizational units**: select organizational units
            - **Assign projects**: select projects

         :::note
         By selecting an organizational unit, you make your custom cloud
         available from all the projects in this unit.
         :::

      1. Click **Save**.

    - **Assign projects**

      1. Click **Assign projects** to enable your custom cloud in
         specific organizational units and/or projects.

      1. In the **Assign projects** window, use the available menus to select
         units and/or projects.

      1. Click **Assign projects**.
</TabItem>
<TabItem value="2" label="Aiven CLI">
Use the [`avn byoc cloud permissions add`](/docs/tools/cli/byoc#avn-byoc-cloud-permissions-add)
command to enable your custom cloud in organizations, projects, or units.

```bash
avn byoc cloud permissions add                  \
    --organization-id "ORGANIZATION_IDENTIFIER" \
    --byoc-id "CUSTOM_CLOUD_IDENTIFIER"         \
    --account "ACCOUNT_IDENTIFIER"
```

</TabItem>
<TabItem value="3" label="Terraform (AWS and Azure only)">
Use the
[`aiven_byoc_permissions`](https://registry.terraform.io/providers/aiven/aiven/latest/docs/resources/byoc_permissions)
resource to enable your custom cloud in organizational units and projects.

<ByocTerraformBeta />

```hcl
resource "aiven_byoc_permissions" "example_cloud" {
  organization_id             = var.organization_id
  custom_cloud_environment_id = var.custom_cloud_environment_id
  accounts                    = ["a22ba494e096", "a441b467e067"]
  projects                    = ["project-prod", "project-dev"]
}
```

Set the following:

- `organization_id`: ID of your Aiven organization, for example `org123a456b789`.
- `custom_cloud_environment_id`: identifier of your custom cloud, which you can extract
  from the output of the [avn byoc list](/docs/tools/cli/byoc#avn-byoc-list) command.
  If you also manage the custom cloud with Terraform, reference the
  `custom_cloud_environment_id` attribute of your
  [`aiven_byoc_aws_provision`](https://registry.terraform.io/providers/aiven/aiven/latest/docs/resources/byoc_aws_provision)
  or
  [`aiven_byoc_azure_provision`](https://registry.terraform.io/providers/aiven/aiven/latest/docs/resources/byoc_azure_provision)
  resource instead.
- `accounts`: identifiers of your organizational units, which you can extract from the
  output of the `avn organization list` command.
- `projects`: names of the projects that can use the custom cloud.

:::note
The `accounts` and `projects` lists are authoritative: Terraform removes access for any
unit or project you leave out. This differs from
[`avn byoc cloud permissions add`](/docs/tools/cli/byoc#avn-byoc-cloud-permissions-add),
which merges into the existing set.
:::

Apply the configuration:

```bash
terraform apply
```

</TabItem>
</Tabs>

In the organizations, projects, or organizational units for which you enable your
custom cloud, you can:

- Create services in the custom cloud
- Migrate existing services to your custom cloud if your service and networking
  configuration allows it. For more information, contact your account team.

<RelatedPages/>

-   [View the status of a custom cloud](/docs/platform/howto/byoc/view-custom-cloud-status)
-   [Add customer's contact information for your custom cloud](/docs/platform/howto/byoc/add-customer-info-custom-cloud)
-   [Rename a custom cloud](/docs/platform/howto/byoc/rename-custom-cloud)
-   [Tag custom cloud resources](/docs/platform/howto/byoc/tag-custom-cloud-resources)
