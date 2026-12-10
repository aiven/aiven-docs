---
title: Attach VPCs to Azure Virtual WAN
sidebar_label: Attach VPCs to Azure vWAN
early: true
---

import RelatedPages from "@site/src/components/RelatedPages";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Attach an Aiven VPC to your [Azure Virtual WAN](https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-about) hub so that services in the VPC reach every spoke connected to the hub.

:::important
This feature is in early access. To enable it for your project or organization,
[contact Aiven](https://aiven.io/contact). During early access, the commands and API
endpoints can change.
:::

An Azure Virtual WAN hub routes traffic between every network connected to it. Attaching
the Aiven virtual network to the hub lets services in the Aiven VPC reach your spokes, and
any ExpressRoute or VPN connection that terminates on the hub.

Use a hub connection when your services need to reach more than one of your networks.
Virtual network peering is not transitive, so a peering to your hub virtual network does
not carry routes to the spokes behind it.

## How the attachment works

The Aiven VPC is a virtual network in an Azure subscription owned by Aiven, and your
Virtual WAN hub is in your own subscription and Microsoft Entra tenant. Aiven creates the
hub connection on your hub through the Aiven application, which you authorize in your
tenant:

1. You create the Virtual WAN, the hub, and the hub connections for your own spokes.
1. You create a service principal for the Aiven application in your tenant, and allow it
   to manage virtual network connections on your hub.
1. You request the connection with the Aiven CLI or the Aiven API, and Aiven creates it
   on your hub.
1. You confirm the connection and test reachability from one of your spokes.

Each Aiven VPC connects to one Virtual WAN hub.

## Prerequisites

- [Manage project networking](/docs/platform/concepts/permissions#project-permissions)
  permissions in Aiven
- An [Aiven VPC](/docs/platform/howto/manage-project-vpc) hosted in Azure, in the same
  Azure region as your Virtual WAN hub
- Permissions to create Virtual WAN resources in your Azure subscription
- Permissions to create service principals in your Microsoft Entra tenant and to assign
  roles on the resource group of your hub
- Tools:
  - [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/) with the `virtual-wan`
    extension
  - [Aiven CLI](/docs/tools/cli), or the [Aiven API](/docs/tools/api) with an
    [API token](/docs/platform/howto/create_authentication_token)

:::note
Virtual WAN is not available in every Azure region on every subscription. Before you
plan the attachment, confirm that your subscription can create a Virtual WAN in the
region of your Aiven VPC, and create the hub, your spokes, and the Aiven VPC in that same
region.
:::

## Collect the required data

1. Find your Aiven VPC ID.

   Depending on the type of your Aiven VPC, select **Project VPC** or
   **Organization VPC**:

   <Tabs groupId="group1">
   <TabItem value="pj-vpc" label="Project VPC" default>
    - In the [Aiven CLI](/docs/tools/cli), run the [avn vpc list](/docs/tools/cli/vpc)
      command.
    - In the [Aiven Console](https://console.aiven.io/):
      1. Go to your organization, and open your project's page.
      1. Click <ConsoleLabel name="vpcs"/> in the sidebar.
      1. On the **Virtual private clouds** page, select your project VPC.
      1. On the **VPC details** page, go to the **Overview** section, and copy **ID**.
   </TabItem>
   <TabItem value="org-vpc" label="Organization VPC">
    - In the [Aiven CLI](/docs/tools/cli), run the
      [avn organization vpc list](/docs/tools/cli/vpc) command.
    - In the [Aiven Console](https://console.aiven.io/):
      1. Go to your organization, and click **Admin** in the top navigation bar.
      1. Click <ConsoleLabel name="vpcs"/> in the sidebar.
      1. On the **Virtual private clouds** page, select your organization VPC.
      1. On the **VPC details** page, go to the **Overview** section, and copy **ID**.
   </TabItem>
   </Tabs>

   The Aiven VPC ID is referred to as `VPC_ID`.

1. Log in with an Azure admin account, and find your Microsoft Entra tenant ID:

   ```bash
   az account clear
   az login
   az account show --query tenantId --output tsv
   ```

   The tenant ID is referred to as `USER_TENANT_ID`.

1. Note your Azure subscription ID, the resource group for the hub, and the names you
   give your Virtual WAN and hub.

   These are referred to as `USER_SUBSCRIPTION_ID`, `USER_RESOURCE_GROUP`,
   `USER_VWAN_NAME`, and `USER_HUB_NAME`.

1. Identify the owner of your Aiven VPC:

   - For a project VPC, note the name of the project, referred to as `PROJECT_NAME`.
   - For an organization VPC,
     [find your organization ID](/docs/platform/reference/get-resource-IDs#get-an-organization-id),
     referred to as `ORG_ID`.

## Create the Virtual WAN hub

1. Create the Virtual WAN:

   ```bash
   az group create -n USER_RESOURCE_GROUP -l USER_REGION

   az network vwan create                        \
     --resource-group USER_RESOURCE_GROUP        \
     --name USER_VWAN_NAME                       \
     --location USER_REGION
   ```

1. Create the hub:

   ```bash
   az network vhub create                        \
     --resource-group USER_RESOURCE_GROUP        \
     --name USER_HUB_NAME                        \
     --vwan USER_VWAN_NAME                       \
     --location USER_REGION                      \
     --address-prefix USER_HUB_CIDR
   ```

   `USER_HUB_CIDR` must not overlap with the address space of the Aiven VPC or with any
   of your spokes.

1. Connect your own spoke virtual networks to the hub:

   ```bash
   az network vhub connection create             \
     --resource-group USER_RESOURCE_GROUP        \
     --vhub-name USER_HUB_NAME                   \
     --name USER_SPOKE_CONNECTION                \
     --remote-vnet USER_SPOKE_VNET_ID            \
     --internet-security false
   ```

## Authorize the Aiven application

1. Create a service principal for the Aiven application in your tenant:

   ```bash
   az ad sp create --id 55f300d4-fc50-4c5e-9222-e90a6e2187fb
   ```

   The argument to `--id` is a fixed value that represents the ID of the Aiven
   application object.

   :::note
   Save the `id` field from the output. It is referred to as `AIVEN_SP_ID`.
   :::

   :::tip
   If you already peer a virtual network with Aiven, this service principal exists in
   your tenant, and the command reports that the name is already in use. To get its `id`,
   run `az ad sp show --id 55f300d4-fc50-4c5e-9222-e90a6e2187fb`.
   :::

1. Assign the service principal a role that allows it to manage virtual network
   connections on your hub, scoped to the resource group of the hub:

   ```bash
   az role assignment create                     \
     --role ROLE_NAME_OR_ID                      \
     --assignee-object-id AIVEN_SP_ID            \
     --scope /subscriptions/USER_SUBSCRIPTION_ID/resourceGroups/USER_RESOURCE_GROUP
   ```

## Connect the Aiven VPC to your hub

Request the hub connection with a tool of your choice:

<Tabs groupId="tool">
<TabItem value="cli" label="Aiven CLI" default>

- For a project VPC:

  ```bash
  avn vpc azure-virtual-hub-connection create        \
    --project PROJECT_NAME                           \
    --project-vpc-id VPC_ID                          \
    --hub-tenant-id USER_TENANT_ID                   \
    --hub-subscription-id USER_SUBSCRIPTION_ID       \
    --hub-resource-group-name USER_RESOURCE_GROUP    \
    --virtual-hub-name USER_HUB_NAME                 \
    --connection-name CONNECTION_NAME
  ```

- For an organization VPC:

  ```bash
  avn organization vpc azure-virtual-hub-connection create \
    --organization-id ORG_ID                               \
    --organization-vpc-id VPC_ID                           \
    --hub-tenant-id USER_TENANT_ID                         \
    --hub-subscription-id USER_SUBSCRIPTION_ID             \
    --hub-resource-group-name USER_RESOURCE_GROUP          \
    --virtual-hub-name USER_HUB_NAME                       \
    --connection-name CONNECTION_NAME
  ```

</TabItem>
<TabItem value="api" label="Aiven API">

1. Set the endpoint URL for your type of Aiven VPC:

   - For a project VPC:

     ```bash
     URL="https://api.aiven.io/v1/project/PROJECT_NAME/vpcs/VPC_ID/azure-virtual-hub-connection"
     ```

   - For an organization VPC:

     ```bash
     URL="https://api.aiven.io/v1/organization/ORG_ID/vpc/VPC_ID/azure-virtual-hub-connection"
     ```

1. Request the connection:

   ```bash
   curl --request POST "$URL"                      \
     --header "Authorization: Bearer API_TOKEN"    \
     --header "Content-Type: application/json"     \
     --data '{
       "hub_tenant_id": "USER_TENANT_ID",
       "hub_subscription_id": "USER_SUBSCRIPTION_ID",
       "hub_resource_group_name": "USER_RESOURCE_GROUP",
       "virtual_hub_name": "USER_HUB_NAME",
       "connection_name": "CONNECTION_NAME"
     }'
   ```

</TabItem>
</Tabs>

The connection name is optional. It sets the name of the hub connection on your hub, and
can contain up to 80 letters, digits, and hyphens.

To route internet-bound traffic from the Aiven VPC through the security provider of your
secured hub, add `--enable-internet-security` to the command, or set
`"enable_internet_security": true` in the request body.

Aiven creates the hub connection between your hub and the Aiven virtual network, which
takes a few minutes. The connection uses the default routing of your hub. It's associated
with the default route table and propagates its routes to that table.

:::note
Aiven sets the hub connection settings only when it creates the connection. To change them,
[delete the connection](#detach-the-vpc) and create it again. Traffic between your spokes
and the Aiven VPC stops until the new connection is `ACTIVE`.
:::

## Check the connection status

Get the connection with a tool of your choice:

<Tabs groupId="tool">
<TabItem value="cli" label="Aiven CLI" default>

- For a project VPC:

  ```bash
  avn vpc azure-virtual-hub-connection get --project PROJECT_NAME --project-vpc-id VPC_ID
  ```

- For an organization VPC:

  ```bash
  avn organization vpc azure-virtual-hub-connection get \
    --organization-id ORG_ID                            \
    --organization-vpc-id VPC_ID
  ```

</TabItem>
<TabItem value="api" label="Aiven API">

```bash
curl --request GET "$URL"                         \
  --header "Authorization: Bearer API_TOKEN"
```

</TabItem>
</Tabs>

The `state` field shows the progress of the connection:

- `PENDING_PEER`: Azure is provisioning the hub connection.
- `ACTIVE`: The hub connection is ready.
- `DELETING`: Aiven is removing the hub connection from your hub.
- `REJECTED_BY_PEER`: Azure rejected the request. Check that the tenant ID is correct, and
  that the service principal of the Aiven application exists in your tenant and has its
  role on the resource group of your hub.
- `INVALID_SPECIFICATION`: The hub details don't match a hub, for example a hub that
  doesn't exist in the given subscription and resource group.
- `ERROR`: Aiven couldn't complete the operation.

For `REJECTED_BY_PEER`, `INVALID_SPECIFICATION`, and `ERROR`, the `state_info` message
describes the cause. Fix the cause, then [delete the connection](#detach-the-vpc) and
create it again.

## Verify the attachment

1. Confirm that the connection is provisioned:

   ```bash
   az network vhub connection list               \
     --resource-group USER_RESOURCE_GROUP        \
     --vhub-name USER_HUB_NAME                   \
     --output table
   ```

   The connection to the Aiven virtual network reads `Succeeded`.

1. Confirm that the hub route table carries the Aiven VPC address space:

   ```bash
   az network vhub route-table show              \
     --resource-group USER_RESOURCE_GROUP        \
     --vhub-name USER_HUB_NAME                   \
     --name defaultRouteTable
   ```

1. From a workload in one of your spokes, confirm that the Aiven VPC address space is
   reachable over the hub, then connect to a service in the Aiven VPC.

:::important
A hub connection routes traffic, it does not open service access. To reach a service in
the Aiven VPC on its service port, add the address space of your spokes to the
[allowed IP addresses](/docs/platform/howto/list-vpc-peering) of that service. Also allow
the Aiven VPC address space in the network security groups of your spokes.
:::

## Detach the VPC

Delete the hub connection with a tool of your choice:

<Tabs groupId="tool">
<TabItem value="cli" label="Aiven CLI" default>

- For a project VPC:

  ```bash
  avn vpc azure-virtual-hub-connection delete --project PROJECT_NAME --project-vpc-id VPC_ID
  ```

- For an organization VPC:

  ```bash
  avn organization vpc azure-virtual-hub-connection delete \
    --organization-id ORG_ID                               \
    --organization-vpc-id VPC_ID
  ```

</TabItem>
<TabItem value="api" label="Aiven API">

```bash
curl --request DELETE "$URL"                      \
  --header "Authorization: Bearer API_TOKEN"
```

</TabItem>
</Tabs>

The connection state changes to `DELETING`. Deletion is complete when getting the
connection returns a not-found error. Wait for this before you create a new hub connection
for the same VPC.

Keep the role assignment of the Aiven service principal until deletion is complete,
because Aiven uses it to remove the connection from your hub. After that, you can delete
the role assignment on the resource group of your hub. Keep the service principal if you
peer other virtual networks with Aiven.

<RelatedPages/>

- [VPC peering in Aiven](/docs/platform/howto/list-vpc-peering)
- [Manage a project VPC peering with Microsoft Azure](/docs/platform/howto/vnet-peering-azure)
- [Attach VPCs to AWS Transit Gateway](/docs/platform/howto/attach-vpc-aws-tgw)
- [Azure Virtual WAN hub virtual network connections](https://learn.microsoft.com/en-us/azure/virtual-wan/connect-virtual-network-gateway-vwan)
