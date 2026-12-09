---
title: Create an Oracle Cloud Infrastructure-integrated custom cloud
sidebar_label: Oracle Cloud Infrastructure
limited: true
keywords: [OCI, Oracle Cloud Infrastructure, Oracle Cloud, Oracle Resource Manager, byoc, bring your own cloud, custom cloud]
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Create a [custom cloud](/docs/platform/concepts/byoc) in your Oracle Cloud Infrastructure (OCI) tenancy with self-service, using the Aiven Console and an Oracle Resource Manager stack.

BYOC for OCI is in limited availability: it's fully supported, and Aiven enables it for
your organization on request. To get access, [contact Aiven](https://aiven.io/contact).

To create an OCI custom cloud:

1. In the Aiven Console, you specify the cloud details and create a draft custom cloud.
1. An IAM administrator of your OCI tenancy deploys the Aiven stack with Oracle Resource
   Manager. The stack creates the resources of the custom cloud in your tenancy.
1. You confirm the compartment that the stack created. Aiven checks the resources and sets
   up the custom cloud.
1. You select the Aiven projects that can use the custom cloud and add contact details.

Aiven never asks for an OCI password, API key, or auth token. Aiven gets access only
through the policies that the stack creates.

## Prerequisites

- You have [enabled the BYOC feature](/docs/platform/howto/byoc/enable-byoc), and Aiven has
  enabled OCI custom clouds for your organization.
- You have the
  [organization admin](/docs/platform/concepts/permissions#organization-roles-and-permissions)
  role in your Aiven organization.
- You have access to the [Aiven Console](https://console.aiven.io/).
- Your OCI tenancy is subscribed to the region where you create the custom cloud.
- The IAM administrator who deploys the stack has the
  [required OCI permissions](#oci-permissions).

## OCI permissions

The OCI IAM administrator who deploys the stack needs permissions to:

- `manage orm-stacks` and `manage orm-jobs` in the compartment that holds the stack
- `manage compartments` in the parent compartment of the custom cloud
- `manage policies` in the tenancy
- `manage dynamic-groups` in the tenancy
- `manage virtual-network-family` in the custom cloud compartment
- `manage buckets` in the custom cloud compartment
- `inspect tenancies` and `read objectstorage-namespaces` in the tenancy
- `inspect resource-availability` in the tenancy

The **Oracle Cloud setup** step in the Aiven Console also lists these permissions, together
with the policy statements that the stack creates for Aiven.

## Resources that the stack creates

The stack creates the following resources in your tenancy:

- **Compartment**: Holds all other resources of the custom cloud.
- **Network**: A virtual cloud network (VCN) with a bastion subnet and a workload subnet,
  an internet gateway, a NAT gateway, and a service gateway for Object Storage. Each subnet
  uses one half of the CIDR that you specify for the custom cloud.
- **Object Storage buckets**: Two private buckets, one for service backups and one for
  tiered storage. Your service backups stay in your tenancy.
- **Dynamic group and policies**: Let Aiven run the service instances in the compartment,
  and let the instances use the buckets.

Aiven gets no permission to manage the network. For a diagram of these resources, see
[BYOC architecture](/docs/platform/concepts/byoc#byoc-architecture).

## Create a custom cloud

Create OCI custom clouds in the Aiven Console.

### Create a draft

1. Log in to the [Aiven Console](https://console.aiven.io/), and go to an organization.
1. Click **Admin** in the top navigation, and click
   <ConsoleLabel name="bringyourowncloud"/> in the sidebar.
1. In the **Bring your own cloud** view, select **Create custom cloud**.
1. In the **Create custom cloud** wizard, specify the cloud details:

   - **Cloud provider**: Select **Oracle Cloud**.
   - **Deployment model**: Select **Private**.
   - **Cloud region**: Select an OCI region, for example `eu-frankfurt-1`.
   - **CIDR**: Enter an IP address range for the network that the stack creates, for
     example `10.0.0.0/16`. Use a prefix of `/24` or shorter.
   - **Display name**: Enter a name for your custom cloud.

1. Click **Next**, review the deployment settings, and click **Create draft**.

The custom cloud stays a draft until you confirm its compartment.

### Deploy the stack

1. In the **Oracle Cloud setup** step of the wizard, do one of the following:

   - If you are the OCI IAM administrator, click **Deploy to Oracle Cloud**.
   - Otherwise, copy the link and send it to your OCI IAM administrator.

   The link opens the **Create stack** page of Oracle Resource Manager with the stack and
   its values filled in.

1. In Oracle Resource Manager, the OCI IAM administrator:

   1. Compares the prefilled values with the values in the Aiven Console, and keeps them
      unchanged.
   1. Selects the **Parent compartment** for the custom cloud compartment.
   1. Runs **Plan**, reviews the plan, and runs **Apply**.

:::tip
To create the stack manually, download the stack zip file from the **Oracle Cloud setup**
step, compare its SHA-256 checksum with the one in the Aiven Console, and upload it to
Oracle Resource Manager. Enter the values that the Aiven Console shows.
:::

### Confirm the compartment

After the stack is applied, confirm its compartment in one of the following ways:

- In the outputs of the stack in Oracle Resource Manager, click **Return to Aiven Console**.
  Check the custom cloud and compartment details, and click **Confirm**.
- In the **Oracle Cloud setup** step in the Aiven Console, enter the **Compartment OCID**
  from the outputs of the stack, and click **Confirm**.

:::important
You can't change the compartment of a custom cloud after you confirm it. Each custom cloud
needs its own compartment.
:::

Aiven checks the compartment, its network, and its buckets, then imports the node image
and starts the bastion. Checking can take a few minutes while OCI applies the new policies.

### Assign to projects and add contacts

1. Select the projects that can use your new custom cloud.
1. Add contact details for team members Aiven can reach out to in case of technical
   issues with the new cloud:
   - **Email**
   - **Real name**
   - **Role** (for example, **Admin**)
1. Click **Save**.

When your custom cloud's
[status is **Active**](/docs/platform/howto/byoc/view-custom-cloud-status), it's
ready to use.

## Fix setup errors

If the setup fails, the **Oracle Cloud setup** step shows the failed step and the reason.
Fix the problem, then retry.

| Problem | What to do |
| --- | --- |
| **Plan** reports that the tenancy isn't subscribed to the region | Subscribe your tenancy to the region, and run **Plan** again. |
| **Plan** reports that service limits are too low | Request higher service limits for the region in OCI, and run **Plan** again. |
| **Plan** reports that the reserved range is too small | Create a new custom cloud with a CIDR prefix of `/24` or shorter. |
| Aiven can't read the compartment | Check that the stack was applied and that its policies exist. If you applied it a few minutes ago, retry. |
| A bucket is missing from the compartment | Run **Apply** on the stack again, then retry. |
| The compartment wasn't created for this custom cloud | Use the compartment from the outputs of the stack that you deployed with the link of this custom cloud. |
| The compartment is attached to another custom cloud | Deploy a new stack from the link of this custom cloud, and confirm its compartment. |

## Update the stack

If the Aiven Console shows **Stack update required**, the stack in your tenancy is older
than Aiven supports. Ask your OCI IAM administrator to apply the version of the stack that
the **Oracle Cloud setup** step shows.

## Delete an OCI custom cloud

1. [Delete the custom cloud](/docs/platform/howto/byoc/delete-custom-cloud) in the Aiven
   Console. Aiven removes the bastion and the node images it imported into the
   compartment.
1. After the custom cloud is deleted, run **Destroy** on the stack in Oracle Resource
   Manager to remove its resources from your tenancy.

:::warning
Run **Destroy** only after the custom cloud is deleted in Aiven.
:::

## Limitations

- OCI custom clouds use the **Private** deployment model.
- You can create Aiven for PostgreSQL® services in OCI custom clouds.
- You create and manage OCI custom clouds in the Aiven Console.
- [Backup to another region](/docs/products/postgresql/howto/backup-to-another-region) is
  not available for services in OCI custom clouds.
- [Infrastructure tags](/docs/platform/howto/byoc/tag-custom-cloud-resources) are not
  available for OCI custom clouds.

<RelatedPages/>

- [About bring your own cloud](/docs/platform/concepts/byoc)
- [Bring your own cloud networking and security](/docs/platform/howto/byoc/networking-security)
- [View the status of a custom cloud](/docs/platform/howto/byoc/view-custom-cloud-status)
- [Manage services hosted in custom clouds](/docs/platform/howto/byoc/manage-byoc-service)
