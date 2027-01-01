---
title: Use Google Private Service Connect with BYOC services
sidebar_label: Use Google Private Service Connect
---

import RelatedPages from "@site/src/components/RelatedPages";

Connect to your Aiven services deployed in your Google Cloud project using [bring your own cloud (BYOC)](/docs/platform/concepts/byoc) over Google Private Service Connect, from other VPC networks and projects.

## Limitations

You can enable Private Service Connect for a BYOC service only if its Google Cloud custom
cloud uses one of the following
[deployment models](/docs/platform/howto/byoc/create-cloud/create-google-custom-cloud#generate-an-infrastructure-template):
**Private** (`standard`), **HIPAA** (`hipaa`), or **PCI DSS** (`pci_dss`).

## Costs

Aiven bills Google Private Service Connect for BYOC services per GB of data processed
through it. To check the price for your custom cloud, run
[avn service privatelink availability](/docs/tools/cli/service/privatelink#avn_service_privatelink_availability).

Google Cloud also bills the Private Service Connect resources in your Google Cloud
project. See [Private Service Connect pricing](https://cloud.google.com/vpc/pricing).

## Prerequisites

- A [Google Cloud custom cloud](/docs/platform/howto/byoc/create-cloud/create-google-custom-cloud)
  in the **Private**, **HIPAA**, or **PCI DSS** deployment model
- An Aiven service running in the custom cloud
- [Aiven CLI](/docs/tools/cli)
- [Terraform](https://developer.hashicorp.com/terraform)
- Access to the [Google Cloud console](https://console.cloud.google.com/)

## Set up permissions

Use your Terraform template to grant Aiven the permissions to create and manage Private
Service Connect resources in your Google Cloud project for your BYOC service:

1. [Download the latest version of your Terraform template](/docs/platform/howto/byoc/download-infrastructure-template).
1. If your custom cloud uses the **HIPAA** or **PCI DSS** deployment model, uncomment the
   following resources in the template:

   - `google_compute_firewall` `private_service_connect_ingress`: allows traffic from the
     Private Service Connect load balancers and Google Cloud health probes to the
     workload subnet
   - `google_project_iam_member` `network`: grants Aiven the
     `roles/compute.networkAdmin` role to manage the Private Service Connect resources

   In the **Private** deployment model, these resources are enabled by default.

1. [Apply the updated template in your Google Cloud project using Terraform](/docs/platform/howto/byoc/create-cloud/create-google-custom-cloud#deploy-the-template).

## Set up Private Service Connect

Create the Private Service Connect resources for your service, connect an endpoint from
your VPC network, approve the connection, and enable Private Service Connect access for
the service components. See
[Set up a Private Service Connect connection](/docs/platform/howto/use-google-private-service-connect#set-up-a-private-service-connect-connection).

To get the connection information for the `privatelink` access route, see
[Acquire connection information](/docs/platform/howto/use-google-private-service-connect#acquire-connection-information).

<RelatedPages/>

- [Use Google Private Service Connect with Aiven services](/docs/platform/howto/use-google-private-service-connect)
- [Create a Google-integrated custom cloud](/docs/platform/howto/byoc/create-cloud/create-google-custom-cloud)
- [Download an infrastructure template and a variables file](/docs/platform/howto/byoc/download-infrastructure-template)
- [Use AWS PrivateLink with BYOC services](/docs/platform/howto/byoc/aws-privatelink-byoc)
