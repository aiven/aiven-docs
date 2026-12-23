---
title: View the status of a custom cloud
sidebar_label: View custom cloud status
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RelatedPages from "@site/src/components/RelatedPages";

Find out whether your custom cloud is ready to use by viewing its status.

1.  Log in to [Aiven Console](https://console.aiven.io/) as an
    administrator, and go to an organization.
1.  On the **Home** page, click <ConsoleLabel name="admin"/>.
1.  In <ConsoleLabel name="networking"/>, click **Bring your own cloud**.
1.  In the **Bring your own cloud** view, identify your new cloud on the
    list of available clouds and check its status in the **Status**
    column.

When your custom cloud's status is **Active**, its deployment has been completed. Your
custom cloud is ready to use and you can see it on the list of your custom clouds in the
**Bring your own cloud** view.

Now you can
[create new services in the custom cloud](/docs/platform/howto/byoc/manage-byoc-service#create-a-service-in-a-custom-cloud)
or
[migrate your existing services to the custom cloud](/docs/platform/howto/byoc/manage-byoc-service#migrate-an-existing-service-to-a-custom-cloud)
if your service and networking configuration allows it. For more information on migrating
your existing services to the custom cloud, contact your account team.

If the status is **Creation failed**, provisioning validation encountered an
unrecoverable error. Delete the custom cloud and re-create it after resolving the
issue.

If you manage your custom cloud with the
[Aiven Provider for Terraform](/docs/tools/terraform), you can also read the `state`
attribute of the resource that provisioned the cloud:

```bash
terraform state show aiven_byoc_aws_provision.example_cloud
```

Use `aiven_byoc_azure_provision` for Azure custom clouds. The Aiven Provider for Terraform
supports AWS and Azure custom clouds only. The possible values are
`active`, `creating`, `creation_failed`, `deleted`, `deleting`, `deletion_failed`,
`disconnected`, `draft`, `reconnecting`, and `validating`.

If the state is `creation_failed`, resolve the cause, and then replace the entity
resource, which also replaces the provision resource:

```bash
terraform apply -replace=aiven_byoc_aws_entity.example_cloud
```

Use `aiven_byoc_azure_entity` for Azure custom clouds.

<RelatedPages/>

-   [Bring your own cloud networking and security](/docs/platform/howto/byoc/networking-security)
-   [Manage services hosted in custom clouds](/docs/platform/howto/byoc/manage-byoc-service)
