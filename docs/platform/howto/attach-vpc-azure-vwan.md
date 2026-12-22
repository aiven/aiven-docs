---
title: Connect Aiven VPCs to Azure Virtual WAN
sidebar_label: Connect VPCs to Azure vWAN
early: true
---

import RelatedPages from "@site/src/components/RelatedPages";
import ConsoleLabel from "@site/src/components/ConsoleIcons";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Connect an Aiven VPC to your [Azure Virtual WAN](https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-about) hub so that services in the Aiven VPC and clients in every spoke connected to the hub can reach each other.

:::important
This feature is in
[early availability](/docs/platform/concepts/service-and-feature-releases#early-availability-).
To enable it for your project or organization, [contact Aiven](https://aiven.io/contact).
During early availability, the commands and API endpoints can change.
:::

This page uses the following terms:

- _Virtual WAN hub_, or _hub_: the Azure resource that routes traffic between every
  network connected to it. You own and maintain the hub in your Azure subscription.
- _Hub connection_: what Azure calls a hub virtual network connection. It links one
  virtual network to the hub.
- _Spokes_: your own virtual networks that have a hub connection to the hub.
- _Aiven VPC_: in Azure, an Aiven VPC is a virtual network (VNet) in a subscription owned
  by Aiven.

With a hub connection, services in the Aiven VPC and clients in your spokes can reach each
other. The same applies to your networks that connect to the hub over ExpressRoute or VPN.
Use a hub connection when your services need to reach more than one of your networks. The
hub routes traffic between every network connected to it, and to networks connected to
other hubs in the same Virtual WAN, so you don't need to peer the Aiven VPC with each of
your spokes.

## How the hub connection works

The Aiven VPC is in an Azure subscription owned by Aiven, and your hub is in your own
subscription and Microsoft Entra tenant. Aiven creates the hub connection on your hub
through the Aiven application, which you authorize in your tenant:

1. You create the Virtual WAN, the hub, and the hub connections for your spokes.
1. You create a service principal for the Aiven application in your tenant, and allow it
   to manage hub connections on your hub.
1. You request the hub connection with the Aiven CLI or the Aiven API, and Aiven creates
   it on your hub.
1. You check the hub connection and test reachability from one of your spokes.

Each Aiven VPC can have one hub connection. The same Aiven VPC can also have any number of
[peering connections](/docs/platform/howto/vnet-peering-azure) at the same time.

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
  - [Aiven CLI](/docs/tools/cli) version 4.20.0 or later, or the
    [Aiven API](/docs/tools/api) with an
    [API token](/docs/platform/howto/create_authentication_token)

:::note
Virtual WAN is not available in every Azure region on every subscription. Before you
plan the hub connection, confirm that your subscription can create a Virtual WAN in the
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
      1. Click <ConsoleLabel name="projectvpcs"/>.
      1. On the **Virtual private clouds** page, select your project VPC.
      1. On the **VPC details** page, go to the **Overview** section, and copy **ID**.
   </TabItem>
   <TabItem value="org-vpc" label="Organization VPC">
    - In the [Aiven CLI](/docs/tools/cli), run the
      [avn organization vpc list](/docs/tools/cli/vpc) command.
    - In the [Aiven Console](https://console.aiven.io/):
      1. On the **Home** page, click <ConsoleLabel name="admin"/>.
      1. In <ConsoleLabel name="networking"/>, click **Organization VPCs**.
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

1. Note your Azure subscription ID, the resource group for the hub, the names you give
   your Virtual WAN and hub, and the Azure region of your Aiven VPC, for example
   `westeurope`.

   These are referred to as `USER_SUBSCRIPTION_ID`, `USER_RESOURCE_GROUP`,
   `USER_VWAN_NAME`, `USER_HUB_NAME`, and `USER_REGION`.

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

1. Create the hub connections for your spokes:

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

1. Assign the service principal a role scoped to the resource group of the hub. The role
   needs at least the following permissions:

   - `Microsoft.Network/virtualHubs/read`
   - `Microsoft.Network/virtualHubs/hubVirtualNetworkConnections/read`
   - `Microsoft.Network/virtualHubs/hubVirtualNetworkConnections/write`
   - `Microsoft.Network/virtualHubs/hubVirtualNetworkConnections/delete`
   - `Microsoft.Network/virtualHubs/hubRouteTables/read`

   To limit the role to these permissions, create an
   [Azure custom role](https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles).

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

1. Request the hub connection:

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

Aiven creates the hub connection between your hub and the Aiven VPC, which takes a few
minutes. The hub connection uses the default routing of your hub.

:::note
Aiven sets the hub connection settings only when it creates the hub connection. To change
them, [delete the hub connection](#delete-the-hub-connection) and create it again. Traffic
between your spokes and the Aiven VPC stops until the new hub connection is `ACTIVE`.
:::

## Check the hub connection status

Get the hub connection with a tool of your choice:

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

The `state` field shows the progress of the hub connection:

- `APPROVED` or `PENDING_PEER`: Azure is provisioning the hub connection.
- `ACTIVE`: The hub connection is ready.
- `DELETING`: Aiven is removing the hub connection from your hub.
- `REJECTED_BY_PEER`: Azure rejected the request. Check that the tenant ID is correct, and
  that the service principal of the Aiven application exists in your tenant and has its
  role on the resource group of your hub.
- `INVALID_SPECIFICATION`: The hub details don't match a hub, for example a hub that
  doesn't exist in the given subscription and resource group.
- `ERROR`: Aiven couldn't complete the operation.

For `REJECTED_BY_PEER`, `INVALID_SPECIFICATION`, and `ERROR`, the `state_info` message
describes the cause. Fix the cause, then
[delete the hub connection](#delete-the-hub-connection) and create it again.

## Verify the hub connection

1. Confirm that the hub connection is provisioned:

   ```bash
   az network vhub connection list               \
     --resource-group USER_RESOURCE_GROUP        \
     --vhub-name USER_HUB_NAME                   \
     --output table
   ```

   The hub connection to the Aiven VPC reads `Succeeded`.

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

## Delete the hub connection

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

The state of the hub connection changes to `DELETING`. Deletion is complete when getting
the hub connection returns a not-found error. Wait for this before you create a new hub
connection for the same Aiven VPC.

Keep the role assignment of the Aiven service principal until deletion is complete,
because Aiven uses it to remove the hub connection from your hub. After that, you can delete
the role assignment on the resource group of your hub. Keep the service principal if you
peer other virtual networks with Aiven.

<RelatedPages/>

- [VPC peering in Aiven](/docs/platform/howto/list-vpc-peering)
- [Manage a project VPC peering with Microsoft Azure](/docs/platform/howto/vnet-peering-azure)
- [Attach VPCs to AWS Transit Gateway](/docs/platform/howto/attach-vpc-aws-tgw)
- [Azure Virtual WAN hub virtual network connections](https://learn.microsoft.com/en-us/azure/virtual-wan/connect-virtual-network-gateway-vwan)
