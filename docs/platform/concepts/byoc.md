---
title: Bring your own cloud (BYOC)
sidebar_label: Bring your own cloud
keywords: [AWS, Amazon Web Services, GCP, Google Cloud Platform, OCI, Oracle Cloud Infrastructure, Azure, Microsoft Azure, private deployment, public deployment, byoc, bring your own cloud, custom cloud, backup]
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import byocAwsPrivate from "@site/static/images/content/figma/byoc-aws-private.png";
import byocAwsEceHipaa from "@site/static/images/content/figma/aws-byoc-ece-hipaa.png";
import byocAwsEcePciDss from "@site/static/images/content/figma/aws-byoc-ece-pci-dss.png";
import byocGcpEceHipaa from "@site/static/images/content/figma/gcp-byoc-ece-hipaa.png";
import byocGcpEcePciDss from "@site/static/images/content/figma/gcp-byoc-ece-pci-dss.png";
import byocAwsPublic from "@site/static/images/content/figma/byoc-aws-public.png";
import byocGcpPrivate from "@site/static/images/content/figma/byoc-gcp-private.png";
import byocGcpPublic from "@site/static/images/content/figma/byoc-gcp-public.png";
import byocAzurePrivate from "@site/static/images/content/figma/byoc-azure-private.png";
import byocAzurePublic from "@site/static/images/content/figma/byoc-azure-public.png";
import byocAzureEceHipaa from "@site/static/images/content/figma/azure-byoc-ece-hipaa.png";
import byocAzureEcePciDss from "@site/static/images/content/figma/azure-byoc-ece-pci-dss.png";
import byocHowItWorks from "@site/static/images/content/figma/byoc-how-it-works.png";
import RelatedPages from "@site/src/components/RelatedPages";
import LimitedBadge from "@site/src/components/Badges/LimitedBadge";

Bring your own cloud (BYOC) allows you to use your own cloud infrastructure instead of relying on the Aiven-managed infrastructure.

Aiven services are usually deployed on Aiven-managed infrastructure, using
Aiven-managed security protocols, and backed by Aiven-managed storage and
backups. This provides a straightforward and safe approach to deploying Aiven
services. However, you might need a different configuration if your business,
project, or organization has specific requirements. With BYOC, your Aiven
organization gets connected with your cloud provider account by creating custom
clouds in your Aiven organization.

## How it works

A custom cloud is a secure environment within your cloud provider account to run
Aiven-managed data services. By enabling BYOC, creating custom clouds, and
setting up Aiven services within the custom clouds, you can manage your
infrastructure on the Aiven platform while keeping your data in your own cloud.

<img src={byocHowItWorks} className="centered" alt="How BYOC works" width="100%" />

1. [Enable BYOC](/docs/platform/howto/byoc/enable-byoc) in your Aiven organization by
   setting up a call with the Aiven sales team to share your use case and its requirements.
1. [Create a custom cloud](/docs/platform/howto/byoc/create-cloud/create-custom-cloud) in the Aiven
   Console or CLI by providing cloud setup details essential to generate your custom cloud
   infrastructure template.
1. **Integrate your cloud account with Aiven** by applying the infrastructure template for
   [AWS](/docs/platform/howto/byoc/create-cloud/create-aws-custom-cloud#deploy-the-template),
   [Google Cloud](/docs/platform/howto/byoc/create-cloud/create-google-custom-cloud#deploy-the-template),
   or
   [Microsoft Azure](/docs/platform/howto/byoc/create-cloud/create-azure-custom-cloud).
1. [Deploy services](/docs/platform/howto/byoc/manage-byoc-service) by creating new
   Aiven-managed services in the custom cloud or migrating existing Aiven-managed services
   to the custom cloud.
1. **View Aiven-managed assets in your cloud account**: You can preview Aiven-managed
   services and infrastructure in your cloud account.

:::tip
Use an AI assistant connected to [Aiven MCP](/docs/tools/mcp-server) to create,
update, and view details for services running in your custom clouds from clients
such as Cursor and Claude Code.
:::

## Why use BYOC

Consider using BYOC and custom clouds if you have specific business
needs or project requirements, such as:

-   **Compliance**: Aiven offers managed environments for several
    standard compliance regulations, such as HIPAA, PCI DSS, and GDPR.
    However, if you have strict regulatory requirements or special
    compliance requirements, BYOC may be the best option for you.
-   **Network auditing**: If you require the visibility of all traffic
    within any VPC you operate in or need frequent auditing
    capabilities, BYOC is potentially a good fit. BYOC gives you the
    ability to audit network metadata but not the actual contents.
-   **Fine-grained network control**: BYOC only requires specific
    network access for Aiven (for example, service management or
    troubleshooting) to deploy and manage open source data services,
    otherwise allowing you to customize your network to meet any
    internal requirements or requirements of your customers.
-   **Cost optimization**: Depending on your cloud provider, with BYOC
    you can use cost savings plans, committed use discounts, or other
    strategies to save on compute and storage infrastructure costs
    related to Aiven services.

## Who is eligible for BYOC

The BYOC setup is a bespoke service offered on a case-by-case basis, and
not all cloud providers support it yet. You're eligible for BYOC if:

-   Your cloud providers are:
    - AWS, GCP, or Microsoft Azure:
      [BYOC self-service](/docs/platform/howto/byoc/enable-byoc)
    - OCI: BYOC on request
      ([limited availability](/docs/platform/concepts/service-and-feature-releases#limited-availability-)).
      [Contact Aiven](https://aiven.io/contact) for access.
-   You have a commitment deal with Aiven.
-   You have the [Advanced or Premium support tier](/docs/platform/howto/support).

    :::note
    See [Aiven support tiers](https://aiven.io/support-services) and
    [Aiven responsibility matrix](https://aiven.io/responsibility-matrix) for BYOC. Contact
    your account team to learn more or upgrade your support tier.
    :::

## When to use the regular Aiven deployment

BYOC deployments are not automated, and they add additional complexity
to communicating to the Aiven control plane, service management, key
management, and security.

In most cases, you can meet your regulatory and business requirements by
utilizing a regular Aiven deployment or
[Enhanced Compliance Environment](/docs/platform/concepts/enhanced-compliance-env).

:::tip
If you would like to understand BYOC better or are unsure which
deployment model is the best fit for you, contact your account team.
:::

## BYOC pricing and billing

Unlike Aiven's standard all-inclusive pricing, the BYOC setup has
custom pricing depending on the nature of your requirements. If you
enter this arrangement, you are responsible for all cloud infrastructure
and network traffic charges.

You receive two separate monthly invoices, one from Aiven for their
managed services and another from the cloud service provider for the
cloud infrastructure costs. This enables you to use any cloud commit you
may have and potentially leverage enterprise discounts in certain cases.

:::note
For a cost estimate and analysis, contact your account team.
:::

## BYOC architecture

<Tabs groupId="group1">
<TabItem value="1" label="AWS BYOC private" default>

<img src={byocAwsPrivate} className="centered zoomable" alt="BYOC AWS private architecture" width="100%" />

In the AWS private deployment model, a Virtual Private Cloud (**BYOC VPC**) for your Aiven
services is created within a particular cloud region in your remote cloud account.
Aiven accesses this VPC from a static IP address and routes
traffic through a proxy for additional security. To accomplish this, Aiven
utilizes a bastion host (**Bastion node**) logically separated from the Aiven services
you deploy. The service VMs reside in a privately addressed subnet (**Private subnet**)
and are accessed by the Aiven management plane via the bastion. They are not
accessible through the internet.

:::note
Although the bastion host and the service nodes reside in the VPC under
your management (**BYOC VPC**), they are not accessible (for example, via SSH) to anyone
outside Aiven.

The bastion and workload nodes require outbound access to the internet
to work properly (supporting HA signaling to the Aiven management node and RPM download
from Aiven repositories).
:::

<LimitedBadge/> Object storage in your AWS cloud account is where your service's
[backups](/docs/platform/concepts/byoc#byoc-service-backups) and
[cold data](/docs/platform/howto/byoc/store-data) are stored using
two S3 buckets. To enable this optional feature for your new BYOC clouds,
[contact Aiven](https://aiven.io/contact).

</TabItem>
<TabItem value="2" label="AWS BYOC public">

<img src={byocAwsPublic} className="centered zoomable" alt="BYOC AWS public architecture" width="100%" />

In the AWS public deployment model, a Virtual Private Cloud (**BYOC VPC**) for your Aiven
services is created within a particular cloud region in your remote cloud account.
Aiven accesses this VPC through an internet gateway. Service VMs reside in a publicly
addressed subnet (**Public subnet**), and Aiven services can be accessed
through the public internet: the Aiven control plane connects to the nodes
using the public address, and the Aiven management plane can access the service VMs
directly. To restrict access to your service, you can use the
[IP filter](/docs/platform/howto/restrict-access).

<LimitedBadge/> Object storage in your AWS cloud account is where your service's
[backups](/docs/platform/concepts/byoc#byoc-service-backups) and
[cold data](/docs/platform/howto/byoc/store-data) are stored using
two S3 buckets. To enable this optional feature for your new BYOC clouds,
[contact Aiven](https://aiven.io/contact).

:::note
The service endpoint has two hostnames. The public hostname is derived from the private
hostname by adding a `public-` prefix to it. The Service URI shown by the Aiven Console
displays only the private hostname.
:::

</TabItem>
<TabItem value="3" label="AWS BYOC ECE HIPAA">

<img src={byocAwsEceHipaa} className="centered zoomable" alt="BYOC AWS HIPAA architecture" width="100%" />

The AWS `hipaa` deployment model is for healthcare workloads that handle protected health
information (PHI) under HIPAA. It builds on the AWS private model and shares its network
topology: a dedicated **BYOC VPC** with workload nodes in a private subnet and a
**Bastion node** that proxies traffic for the Aiven management plane. On top of that
topology, it enforces the following controls:

- Workload nodes have no public IPs, and services are not reachable from the public
  internet.
- Workload subnets have no internet egress. The bastion host proxies outbound traffic, and
  Aiven creates no NAT gateways by default.
- Amazon S3 access is restricted to buckets in your own AWS account through a VPC gateway
  endpoint, where Aiven stores service
  [backups](/docs/platform/concepts/byoc#byoc-service-backups) and
  [cold data](/docs/platform/howto/byoc/store-data).
- Aiven tags all resources with the `hipaa` compliance model for governance and audit
  traceability.

For the full list of controls, requirements, and limitations, see
[Enhanced compliance BYOC clouds](/docs/platform/concepts/byoc-enhanced-compliance).

</TabItem>
<TabItem value="4" label="AWS BYOC ECE PCI DSS">

<img src={byocAwsEcePciDss} className="centered zoomable" alt="BYOC AWS PCI DSS architecture" width="100%" />

The AWS `pci_dss` deployment model is for payment workloads that require cardholder data
environment (CDE) isolation under PCI DSS. It builds on the AWS private model and shares its
network topology: a dedicated **BYOC VPC** with workload nodes in a private subnet and a
**Bastion node** that proxies traffic for the Aiven management plane. On top of that
topology, it enforces the following controls:

- Workload nodes have no public IPs, and services are not reachable from the public
  internet.
- Workload subnets have no internet egress. The bastion host proxies outbound traffic, and
  Aiven creates no NAT gateways by default.
- Amazon S3 access is restricted to buckets in your own AWS account through a VPC gateway
  endpoint, where Aiven stores service
  [backups](/docs/platform/concepts/byoc#byoc-service-backups) and
  [cold data](/docs/platform/howto/byoc/store-data).
- Aiven tags all resources with the `pci_dss` compliance model for governance and audit
  traceability.

For the full list of controls, requirements, and limitations, see
[Enhanced compliance BYOC clouds](/docs/platform/concepts/byoc-enhanced-compliance).

</TabItem>
<TabItem value="5" label="GCP BYOC private">

<img src={byocGcpPrivate} className="centered zoomable" alt="BYOC Google Cloud private architecture" width="100%" />

In the Google Cloud private deployment model, a Virtual Private Cloud (**BYOC VPC**) for
your Aiven services is created within a particular cloud region in your remote cloud account.
Within the **BYOC VPC**, there are:

- **Public subnet** for the bastion node
- **Private subnet** for the workload nodes (your Aiven services)

Aiven accesses the **BYOC VPC** from a static IP address and routes
traffic through a proxy for additional security. To accomplish this, Aiven
utilizes a bastion host (**Bastion note**) logically separated from the Aiven services
you deploy. The service VMs reside in a privately addressed subnet (**Private subnet**)
and are accessed by the Aiven management plane via the bastion. They are not
accessible through the internet.

:::note
Although the bastion host and the service nodes reside in the VPC under
your management (**BYOC VPC**), they are not accessible (for example, via SSH) to anyone
outside Aiven.

The bastion and workload nodes require outbound access to the internet
to work properly (supporting HA signaling to the Aiven management node and RPM download
from Aiven repositories).
:::

</TabItem>
<TabItem value="6" label="GCP BYOC public">

<img src={byocGcpPublic} className="centered zoomable" alt="BYOC Google Cloud public architecture" width="100%" />

In the Google Cloud public deployment model, a Virtual Private Cloud (**Workload VPC**)
for your Aiven services is created within a particular cloud region in your remote cloud
account. Aiven accesses this VPC through an internet gateway. Service VMs reside in a
publicly addressed subnet (**Public subnet**), and Aiven services can be accessed
through the public internet: the Aiven control plane connects to the nodes
using the public address, and the Aiven management plane can access the service VMs
directly. To restrict access to your service, you can use the
[IP filter](/docs/platform/howto/restrict-access).

:::note
The service endpoint has two hostnames. The public hostname is derived from the private
hostname by adding a `public-` prefix to it. The Service URI shown by the Aiven Console
displays only the private hostname.
:::

</TabItem>
<TabItem value="7" label="GCP BYOC ECE HIPAA">

<img src={byocGcpEceHipaa} className="centered zoomable" alt="BYOC GCP HIPAA architecture" width="100%" />

The Google Cloud `hipaa` deployment model is for healthcare workloads that handle protected
health information (PHI) under HIPAA. It builds on the Google Cloud private model and shares
its network topology: a dedicated **BYOC VPC** with workload nodes in a private subnet and
a **Bastion node** that proxies traffic for the Aiven management plane. On top of that
topology, it enforces the following controls:

- Workload nodes have no public IPs, and services are not reachable from the public
  internet.
- Workload subnets have no internet egress. The bastion host proxies outbound traffic,
  including traffic to Cloud Storage, and Aiven creates no NAT gateways.
- Service [backups](/docs/platform/concepts/byoc#byoc-service-backups) and
  [cold data](/docs/platform/howto/byoc/store-data) are stored in Google Cloud Storage
  buckets in your own Google Cloud project, with public access prevention and uniform
  bucket-level access enforced.
- Aiven tags all resources with the `hipaa` compliance model for governance and audit
  traceability.

For the full list of controls, requirements, and limitations, see
[Enhanced compliance BYOC clouds](/docs/platform/concepts/byoc-enhanced-compliance).

</TabItem>
<TabItem value="8" label="GCP BYOC ECE PCI DSS">

<img src={byocGcpEcePciDss} className="centered zoomable" alt="BYOC GCP PCI DSS architecture" width="100%" />

The Google Cloud `pci_dss` deployment model is for payment workloads that require
cardholder data environment (CDE) isolation under PCI DSS. It builds on the Google Cloud
private model and shares its network topology: a dedicated **BYOC VPC** with workload nodes
in a private subnet and a **Bastion node** that proxies traffic for the Aiven management
plane. On top of that topology, it enforces the following controls:

- Workload nodes have no public IPs, and services are not reachable from the public
  internet.
- Workload subnets have no internet egress. The bastion host proxies outbound traffic,
  including traffic to Cloud Storage, and Aiven creates no NAT gateways.
- Service [backups](/docs/platform/concepts/byoc#byoc-service-backups) and
  [cold data](/docs/platform/howto/byoc/store-data) are stored in Google Cloud Storage
  buckets in your own Google Cloud project, with public access prevention and uniform
  bucket-level access enforced.
- Aiven tags all resources with the `pci_dss` compliance model for governance and audit
  traceability.

For the full list of controls, requirements, and limitations, see
[Enhanced compliance BYOC clouds](/docs/platform/concepts/byoc-enhanced-compliance).

</TabItem>

<TabItem value="9" label="Azure BYOC private">

<img src={byocAzurePrivate} className="centered zoomable" alt="BYOC Azure private architecture" width="100%" />

In the Azure standard deployment model, two separate Virtual Networks are created in your
Azure subscription within a particular cloud region:

- **Bastion VNet**: Contains a **Bastion subnet** with the bastion host.
- **Workload VNet**: Contains a **Private subnet** with the workload nodes (your Aiven
  services).

The two VNets are connected via **VNet peering**. Aiven accesses the **Bastion VNet**
from static IP addresses and routes traffic through a proxy for additional security. To
accomplish this, Aiven uses a bastion host (**Bastion node**) in the Bastion subnet,
logically separated from the Aiven services you deploy. The service VMs reside in the
**Private subnet** and are accessed by the Aiven management plane via the bastion. They
are not accessible from the internet.

**Network Security Groups (NSGs)** control inbound and outbound traffic on each VNet.
Each VNet has its own **NAT gateway** for outbound internet access.

**Azure Blob Storage** accounts (Premium LRS and Standard LRS) are provisioned in your
Azure subscription for service backups.

Aiven manages these resources through the Aiven CCE enterprise application in your
Microsoft Entra tenant, which has role assignments on the BYOC resource group.

:::note
Although the bastion host and the service nodes reside in the VNets under your
management, they are not accessible (for example, via SSH) to anyone outside Aiven.

The bastion and workload nodes require outbound access to the internet to work properly
(supporting HA signaling to the Aiven management node and RPM download from Aiven
repositories).
:::

</TabItem>
<TabItem value="10" label="Azure BYOC public">

<img src={byocAzurePublic} className="centered zoomable" alt="BYOC Azure public architecture" width="100%" />

In the Azure public deployment model, a Virtual Network (**Workload VNet**) for your
Aiven services is created within a particular cloud region in your Azure subscription.
Service VMs reside in a publicly addressed subnet (**Public subnet**) and are assigned
public IP addresses. Aiven services can be accessed through the public internet: The
Aiven control plane connects to the nodes using the public address, and the Aiven
management plane can access the service VMs directly. To restrict access to your
service, you can use the [IP filter](/docs/platform/howto/restrict-access).

**Network Security Groups (NSGs)** allow all public inbound TCP and UDP traffic to
workload nodes. You are responsible for ensuring this configuration complies with your
organization's policies and regulations.

**Azure Blob Storage** accounts (Premium LRS and Standard LRS) are provisioned in your
Azure subscription for service backups.

Aiven manages these resources through the Aiven CCE enterprise application in your
Microsoft Entra tenant, which has role assignments on the BYOC resource group.

:::note
The service endpoint has two hostnames. The public hostname is derived from the
private hostname by adding a `public-` prefix to it. The Service URI shown by the
Aiven Console displays only the private hostname.
:::

</TabItem>
<TabItem value="11" label="Azure BYOC ECE HIPAA">

<img src={byocAzureEceHipaa} className="centered zoomable" alt="BYOC Azure HIPAA architecture" width="100%" />

The Azure `hipaa` deployment model is for healthcare workloads that handle protected
health information (PHI) under HIPAA. It builds on the Azure standard model and shares its
network topology: a **Bastion VNet** with the bastion host and a **Workload VNet** with
the workload nodes in a private subnet, connected via **VNet peering**. On top of that
topology, it enforces the following controls:

- Workload nodes have no public IPs, and services are not reachable from the public
  internet.
- Workload subnets have no internet egress. The bastion host proxies outbound internet
  traffic, and Aiven creates no NAT gateways.
- Service [backups](/docs/platform/concepts/byoc#byoc-service-backups) and [cold
  data](/docs/platform/howto/byoc/store-data) are stored in Azure Storage accounts in your
  Azure subscription. Workload nodes reach them through a service endpoint that limits
  access to the storage accounts in your subscription.
- Aiven tags all resources with the `hipaa` compliance model for governance and audit
  traceability.

For the full list of controls, requirements, and limitations, see
[Enhanced compliance BYOC clouds](/docs/platform/concepts/byoc-enhanced-compliance).

</TabItem>
<TabItem value="12" label="Azure BYOC ECE PCI DSS">

<img src={byocAzureEcePciDss} className="centered zoomable" alt="BYOC Azure PCI DSS architecture" width="100%" />

The Azure `pci_dss` deployment model is for payment workloads that require cardholder data
environment (CDE) isolation under PCI DSS. It builds on the Azure standard model and
shares its network topology: a **Bastion VNet** with the bastion host and a **Workload
VNet** with the workload nodes in a private subnet, connected via **VNet peering**. On top
of that topology, it enforces the following controls:

- Workload nodes have no public IPs, and services are not reachable from the public
  internet.
- Workload subnets have no internet egress. The bastion host proxies outbound internet
  traffic, and Aiven creates no NAT gateways.
- Service [backups](/docs/platform/concepts/byoc#byoc-service-backups) and [cold
  data](/docs/platform/howto/byoc/store-data) are stored in Azure Storage accounts in your
  Azure subscription. Workload nodes reach them through a service endpoint that limits
  access to the storage accounts in your subscription.
- Aiven tags all resources with the `pci_dss` compliance model for governance and audit
  traceability.

For the full list of controls, requirements, and limitations, see
[Enhanced compliance BYOC clouds](/docs/platform/concepts/byoc-enhanced-compliance).

</TabItem>
</Tabs>

Firewall rules are enforced on the subnet level.
You can integrate your services using standard VPC peering techniques.
All Aiven communication is encrypted.

:::tip
For AWS, Google Cloud, and Azure custom clouds, you can also choose a compliance
deployment model (`pci_dss` or `hipaa`) to run services under PCI DSS or HIPAA
requirements. See
[Enhanced compliance BYOC clouds](/docs/platform/concepts/byoc-enhanced-compliance).
:::

## BYOC service backups

Depending on the BYOC service, Aiven takes
regular service backups to enable forking, point
in time recovery (PITR), and disaster recovery.

:::important

- All backups are encrypted using Aiven-managed keys.
- You are responsible for managing object storage configuration.

:::

## Dev tools for BYOC

With BYOC, you can use any standard Aiven method (for example,
`avn` [CLI client](/docs/tools/cli) or [Aiven Terraform Provider](/docs/tools/terraform))
to manage your services and generally have the same user experience as with the regular
Aiven deployment model.

<RelatedPages/>

-   [Bring your own cloud networking and security](/docs/platform/howto/byoc/networking-security)
-   [Enable bring your own cloud (BYOC)](/docs/platform/howto/byoc/enable-byoc)
-   [Create a custom cloud in Aiven](/docs/platform/howto/byoc/create-cloud/create-custom-cloud)
