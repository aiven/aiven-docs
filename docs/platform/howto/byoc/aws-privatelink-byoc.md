---
title: Use AWS PrivateLink with BYOC services
sidebar_label: Use AWS PrivateLink
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";
import LimitedBadge from "@site/src/components/Badges/LimitedBadge";

Enable and manage AWS PrivateLink for your Aiven services deployed in your own cloud using [bring your own cloud (BYOC)](/docs/platform/concepts/byoc).

## Limitations

- You can enable AWS PrivateLink for your Aiven BYOC service only if its custom cloud
  uses one of the following [deployment models](/docs/platform/concepts/byoc#byoc-architecture):
  **Private** (`standard`), **HIPAA** (`hipaa`), or **PCI DSS** (`pci_dss`).
- To use [cross-region
  connections](/docs/platform/howto/use-aws-privatelinks#allow-cross-region-connections)
  with a BYOC service, [set up the required permissions](#set-up-permissions) first.

## Costs

Aiven bills AWS PrivateLink for BYOC services per GB of data processed through it. To
check the price for your custom cloud, run
[avn service privatelink availability](/docs/tools/cli/service/privatelink#avn_service_privatelink_availability).

AWS also bills the PrivateLink resources in your AWS account. See
[AWS PrivateLink pricing](https://aws.amazon.com/privatelink/pricing/).

## Prerequisites

- [Aiven CLI](/docs/tools/cli)
- [AWS CLI](https://aws.amazon.com/cli/)
- [Terraform](https://developer.hashicorp.com/terraform)
- Optionally, access to:
  - [Aiven Console](https://console.aiven.io/)
  - [AWS Management Console](https://console.aws.amazon.com)

## Set up permissions

Use your Terraform template to grant Aiven the permissions to set up and manage secure
PrivateLink connections within your AWS environment for your BYOC service. To add the
required permissions to your own AWS account:

1. [Download the latest version of your Terraform template](/docs/platform/howto/byoc/download-infrastructure-template).
1. [Apply the updated template in your own AWS account using Terraform](/docs/platform/howto/byoc/create-cloud/create-aws-custom-cloud#deploy-the-template).

## Enable AWS PrivateLink

See
[Use AWS PrivateLink with Aiven services](/docs/platform/howto/use-aws-privatelinks#enable-aws-privatelink).

## Allow cross-region connections <LimitedBadge/> {#allow-cross-region-connections}

See
[Allow cross-region connections](/docs/platform/howto/use-aws-privatelinks#allow-cross-region-connections).

<RelatedPages/>

- [Create a custom cloud (BYOC environment in Aiven)](/docs/platform/howto/byoc/create-cloud/create-aws-custom-cloud#create-a-custom-cloud)
- [Download an infrastructure template and a variables file](/docs/platform/howto/byoc/download-infrastructure-template)
- [Use AWS PrivateLink with Aiven services](/docs/platform/howto/use-aws-privatelinks)
