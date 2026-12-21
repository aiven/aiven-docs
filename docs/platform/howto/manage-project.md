---
title: Manage projects
---

import ConsoleLabel from "@site/src/components/ConsoleIcons"
import {ConsoleIcon} from "@site/src/components/ConsoleIcons"
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TerraformSample from '@site/src/components/CodeSamples/TerraformSample';
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import RelatedPages from "@site/src/components/RelatedPages";

Projects help you [organize your Aiven services](/docs/platform/concepts/orgs-units-projects#projects) and centrally configure settings for all services in the project.
You can create projects in your organization or its organizational units.

## Create a project

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`role:organization:admin`', '`organization:projects:write`'],
    },
  ]}
/>

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1.  On the **Home** page, in <ConsoleLabel name="projects"/> click **Create project**.
1.  Enter a name for the project.
1.  Select an organization or organizational unit to add the project to.
1.  Select a [billing group](/docs/platform/howto/use-billing-groups).
    The costs from all services in this project are charged to the
    payment method for this billing group.

</TabItem>
<TabItem value="terraform" label="Terraform">

<TerraformSample filename='resources/aiven_project/resource.tf' />

More information on this resource and its configuration options are available in the
[Terraform documentation](https://registry.terraform.io/providers/aiven/aiven/latest/docs/resources/project).

</TabItem>
</Tabs>

## Tag a project

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: [
        '`role:organization:admin`',
        '`role:project:admin`',
        '`organization:projects:write`',
      ],
    },
  ]}
/>

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1. In the project, click <ConsoleLabel name="projectsettings"/>.
1. In the **Tags** section, click **Project** or **Billing**.
   - Billing tags are returned in the invoice API and displayed on PDF
     invoices for the project.
   - Project tags are returned for resources in the API and displayed
     in the list of projects.
1. Click **Add tags**.
1. Enter a key and value for each tag.
1. Click **Save changes**.

</TabItem>
<TabItem value="terraform" label="Terraform">

To add billing and project tags, use the `tag` attribute in
[your `aiven_project` resource](https://registry.terraform.io/providers/aiven/aiven/latest/docs/resources/project#nestedblock--tag).
For billing tags, prefix the `key` with `billing:`. For example:
`key = "billing:PO"`.

</TabItem>
</Tabs>

## Rename a project

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`role:organization:admin`', '`role:project:admin`'],
    },
  ]}
/>

:::important[Important]
The project name in your DNS records will not be updated.
:::

1. Power off all services in the project.
   :::note[Note]
    Except for Aiven for Apache Kafka®, all services have backups that
    are restored when you power them back on.
   :::

1. In the project, click <ConsoleLabel name="projectsettings"/>.
1. In the **Project settings**, edit the **Project name**.
1. Click **Save changes**.

## Move a project

You can move a project to another organization or organizational unit.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`role:organization:admin`', '`role:project:admin`'],
    },
  ]}
/>

:::note[Note]
You cannot move a project to an Aiven organization on AWS Marketplace, Azure Marketplace,
or Google Cloud Marketplace using the Aiven Console. To move to a marketplace,
set up your organization and projects in the marketplace and
[contact Aiven for help moving your services](/docs/platform/howto/list-marketplace-payments).
:::

To move a project to a different organization, you must be an
organization admin of both organizations. All users with permission to access the project
lose the permissions when you move it to a different organization unless they are
members of the target organization.

Services in the project continue running during the move.

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1.  On the **Home** page, click <ConsoleLabel name="admin"/>.
1.  In <ConsoleLabel name="organization"/>, click **Projects**.
1.  Find the project to move, and
    click <ConsoleLabel name="actions"/> > <ConsoleLabel name="moveproject"/>.
1.  Select the organization or organizational unit to move the project to.
1.  Select a **Billing group**.
1.  Click **Next** and **Finish**.

</TabItem>
<TabItem value="terraform" label="Terraform">

You can move a project to another organization or organizational unit by
[updating your `aiven_project` or `aiven_organization_project` resource](https://registry.terraform.io/providers/aiven/aiven/latest/docs/guides/move-projects).

</TabItem>
</Tabs>

## Delete a project

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`role:organization:admin`', '`role:project:admin`'],
    },
  ]}
/>

1. Delete all the services in the project.
1. In the project, click <ConsoleLabel name="projectsettings"/>.
1. Click <ConsoleLabel name="actions"/> > **Delete project**.
1. Enter the name of the project and click **Delete**.

<RelatedPages/>

- [View and export project event logs](/docs/platform/howto/view-project-logs)
