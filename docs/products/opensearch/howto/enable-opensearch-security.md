---
title: Enable OpenSearch Security management for Aiven for OpenSearch®
sidebar_label: Enable OS Security
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TerraformSample from '@site/src/components/CodeSamples/TerraformSample';
import RequirementsPanel from "@site/src/components/RequirementsPanel";

[OpenSearch Security](/docs/products/opensearch/concepts/os-security) provides a range of security features, including fine-grained access controls, SAML authentication, and audit logging to monitor activity within your Aiven for OpenSearch® service.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`service:data:write`', '`role:project:admin`', '`role:project:manager`'],
    },
  ]}
/>

By enabling this, you can manage user permissions, roles, and other security aspects
through the OpenSearch Dashboard.

:::info

In addition to Role-Based Access Control (**RBAC**), the following external authentication
methods are supported for Aiven for OpenSearch Security:

- Security Assertion Markup Language (**SAML**)
- OpenID Connect (**OIDC**)

:::

## Considerations before enabling OpenSearch Security management

Before enabling OpenSearch Security management on your Aiven for
OpenSearch service, note the following:

-   OpenSearch Security management cannot be disabled once enabled.
    Therefore, ensure that you thoroughly understand the security
    features and implications before proceeding. If you need assistance
    disabling OpenSearch Security management, contact [Aiven
    support](https://aiven.io/support-services).
-   Fine-grained user access control can be managed through the
    OpenSearch Dashboard after enabling OpenSearch Security management
    for the service.
-   Any existing user roles and permissions will be automatically
    transferred to the OpenSearch Dashboard.
-   To ensure the security of your OpenSearch service, managing the
    security features of OpenSearch is limited only to a dedicated
    administrator role.
-   Once you have enabled OpenSearch Security management, you can no
    longer use [Aiven Console](https://console.aiven.io/), [Aiven
    API](https://api.aiven.io/doc/),
    [Aiven CLI](/docs/tools/cli),
    [Aiven Terraform Provider](/docs/tools/terraform) or
    [Aiven Operator for Kubernetes®](/docs/tools/kubernetes) to manage access controls.

## Enable OpenSearch Security

Enabling OpenSearch Security management creates an administrator user named
`os-sec-admin`. You set the password for this user, and you can't change the username.
Use a strong password of 8 to 256 characters.

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1.  Log in to the [Aiven Console](https://console.aiven.io/) and access
    the Aiven for OpenSearch service for which to enable
    security.

1.  On the service page, click <ConsoleLabel name="users"/> in the sidebar.

1.  On the **Users** page, click **Enable Security management**.

1.  Review the information in the **OpenSearch Security management** window, confirm
    you understand and want to proceed by selecting the checkbox, and click **Continue**.

1.  Enter and repeat a password for the administrator user.

1.  Click **Enable**.

</TabItem>
<TabItem value="cli" label="CLI">

Run the following command:

```bash
avn service opensearch security-management set SERVICE_NAME --project PROJECT_NAME
```

Replace the following:

- `SERVICE_NAME`: the name of your Aiven for OpenSearch service
- `PROJECT_NAME`: the name of your project

When prompted, confirm the action and enter a password for the administrator user.

To view the status of OpenSearch Security management, run:

```bash
avn service opensearch security-management status SERVICE_NAME --project PROJECT_NAME
```

</TabItem>
<TabItem value="api" label="API">

Call the
[ServiceOpenSearchSecuritySet](https://api.aiven.io/doc/#tag/Service:_OpenSearch/operation/ServiceOpenSearchSecuritySet)
endpoint:

```bash
curl --request POST \
  --url "https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME/opensearch/security/admin" \
  --header "Authorization: Bearer API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "admin_password": "ADMIN_PASSWORD"
  }'
```

Replace the following:

- `PROJECT_NAME`: the name of your project
- `SERVICE_NAME`: the name of your Aiven for OpenSearch service
- `API_TOKEN`: your [token](/docs/platform/concepts/authentication-tokens)
- `ADMIN_PASSWORD`: the password for the administrator user

To view the status of OpenSearch Security management, call the
[ServiceOpenSearchSecurityGet](https://api.aiven.io/doc/#tag/Service:_OpenSearch/operation/ServiceOpenSearchSecurityGet)
endpoint. In the response, `security_plugin_admin_enabled` is `true` when the
administrator user exists.

</TabItem>
<TabItem value="terraform" label="Terraform">

Use the
[`aiven_opensearch_security_plugin_config` resource](https://registry.terraform.io/providers/aiven/aiven/latest/docs/resources/opensearch_security_plugin_config).
Set `admin_password` to the password for the administrator user:

<TerraformSample filename='resources/aiven_opensearch_security_plugin_config/resource.tf' />

Deleting the resource removes it from your Terraform state, and OpenSearch Security
management stays enabled on the service.

</TabItem>
</Tabs>

To manage user permissions and other security settings, log in to the
[OpenSearch Dashboard](/docs/products/opensearch/dashboards) as the `os-sec-admin` user.

## Change the administrator password

Aiven manages the password of the `os-sec-admin` user, so change it with one of the
following methods. Aiven overwrites password changes for this user made in OpenSearch. You
need the current password, and the new password follows the same rules as the first one.

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1.  In your Aiven for OpenSearch service, click <ConsoleLabel name="users"/>.
1.  In the `os-sec-admin` row, click <ConsoleLabel name="actions"/> > **Change password**.
1.  Enter the current password, enter and repeat the new password, and click **Change**.

</TabItem>
<TabItem value="cli" label="CLI">

Run the following command:

```bash
avn service opensearch security-management reset SERVICE_NAME --project PROJECT_NAME
```

Replace the following:

- `SERVICE_NAME`: the name of your Aiven for OpenSearch service
- `PROJECT_NAME`: the name of your project

When prompted, enter the current password and the new password.

</TabItem>
<TabItem value="api" label="API">

Call the
[ServiceOpenSearchSecurityReset](https://api.aiven.io/doc/#tag/Service:_OpenSearch/operation/ServiceOpenSearchSecurityReset)
endpoint:

```bash
curl --request PUT \
  --url "https://api.aiven.io/v1/project/PROJECT_NAME/service/SERVICE_NAME/opensearch/security/admin" \
  --header "Authorization: Bearer API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "admin_password": "CURRENT_PASSWORD",
    "new_password": "NEW_PASSWORD"
  }'
```

Replace the following:

- `PROJECT_NAME`: the name of your project
- `SERVICE_NAME`: the name of your Aiven for OpenSearch service
- `API_TOKEN`: your [token](/docs/platform/concepts/authentication-tokens)
- `CURRENT_PASSWORD`: the current password of the administrator user
- `NEW_PASSWORD`: the new password

</TabItem>
<TabItem value="terraform" label="Terraform">

In your `aiven_opensearch_security_plugin_config` resource, set `admin_password` to the
new password and apply the change.

</TabItem>
</Tabs>
