---
title: Enable OAuth 2.0/OIDC support for Apache Kafka® REST proxy
sidebar_label: Enable OAuth 2.0/OIDC
published_url: https://aiven.io/docs/products/kafka/karapace/howto/enable-oauth-oidc-kafka-rest-proxy
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import ConsoleLabel from "@site/src/components/ConsoleIcons"
import ConsoleIcon from "@site/src/components/ConsoleIcons"
import RelatedPages from "@site/src/components/RelatedPages";

Secure your Apache Kafka® resources by integrating OAuth 2.0/OpenID Connect (OIDC) with the Karapace REST proxy and enabling REST proxy authorization.
This setup ensures that only authorized individuals can manage Apache Kafka resources
through both token-based authentication and access control rules.

## OAuth 2.0/OIDC token handling

Karapace processes the JSON Web Token (JWT) obtained from the
Authorization HTTP header, specifically when employing the Bearer
authentication scheme. This allows OAuth 2.0/OIDC credentials to be
supplied directly to the REST proxy, which uses the provided token to
authorize requests to Apache Kafka. When a Bearer token is presented,
Kafka clients configured by Karapace use the SASL OAUTHBEARER mechanism
to send the JWT for validation.

## Schema Registry authentication

Karapace REST proxy also communicates with Schema Registry when processing
schema-based messages.

With Karapace 6.2.3 or later, the REST proxy can authenticate to Schema Registry
using JWT or basic authentication. The REST proxy supports both authentication
methods simultaneously.

This authentication is separate from the OAuth 2.0/OIDC authentication that
the REST proxy uses to authenticate to Apache Kafka.

To configure JWT authentication for Schema Registry, see
[Enable OAuth 2.0/OIDC authentication for Schema Registry](/docs/products/kafka/karapace/howto/enable-oauth-oidc-schema-registry).

## Authorization enforcement

In the underlying Aiven for Apache Kafka® service, the default mechanism
for authorization, uses the `sub` claim from the JWT as the username.
This username is then verified against the configured Access Control
Lists (ACLs) to authorize user operations on Apache Kafka resources.

While the `sub` claim is the default identifier, this setting is
configurable. You can specify a different JWT claim for authentication
by adjusting the `kafka.sasl_oauthbearer_sub_claim_name` parameter. For
more information on configuring this, see
[Enable OAuth 2.0/OIDC via Aiven Console](/docs/products/kafka/howto/enable-oidc).

To authenticate and authorize a user in Aiven for Apache Kafka, you need a service user
and an ACL entry that describes the permissions. Match the JWT claim value used for
authentication to the service user in the system. This service
user needs to be associated with an ACL entry that outlines their permissions, ensuring
that the identity of the user making the request aligns with both the service user
and the ACL entry.

## Managing token expiry

With OAuth 2.0/OIDC enabled, Karapace manages Apache Kafka client connections for
security and performance. It automatically cleans up idle clients and
those with tokens nearing expiration, typically on a 5-minute cycle.
This cleanup prevents unauthorized access with expired tokens and clears
idle connections.

:::note
Before your token expires, remove any linked consumers and producers to
avoid security issues and service interruptions. After removal, refresh
your OAuth 2.0 JWT tokens and reconnect with the new tokens.
:::

## Configure OAuth 2.0/OIDC authentication

To establish OAuth 2.0/OIDC authentication for the Karapace REST proxy,
complete the following prerequisites and configuration steps:

### Prerequisites

-   [Aiven for Apache Kafka®](/docs/products/kafka/get-started/create-kafka-service) service running with
    [OAuth 2.0/OIDC enabled](/docs/products/kafka/howto/enable-oidc).
-   [Karapace schema registry and REST APIs enabled](/docs/products/kafka/karapace/howto/enable-karapace).
-   Ensure access to an OIDC-compliant provider, such as Auth0, Okta,
    Google Identity Platform, or Azure.

### Configuration steps

<Tabs groupId="config-methods">
<TabItem value="console" label="Aiven Console" default>

1. In the [Aiven Console](https://console.aiven.io/), select your
   project and choose your Aiven for Apache Kafka® service.
1. Click <ConsoleLabel name="Service settings"/>.
1. Go to **Advanced configuration** and click **Configure**.
1. In the **Advanced configuration** window, click
   <ConsoleIcon name="Add config options"/>.
1. Find the `kafka_rest_authorization` parameter and set it to `Enabled`.
1. Click **Save configurations**.

</TabItem>
<TabItem value="cli" label="Aiven CLI">

To enable REST proxy authorization, use the following command in the
[Aiven CLI](/docs/tools/cli), replacing `SERVICE_NAME` with your actual service name:

```bash
avn service update -c kafka_rest_authorization=true SERVICE_NAME
```

Disable REST proxy authorization, use:

```bash
avn service update -c kafka_rest_authorization=false SERVICE_NAME
```

</TabItem>
</Tabs>

:::warning
Enabling Apache Kafka REST proxy authorization can disrupt access for
users if the Kafka access control rules have not been configured
properly. For more information, see
[Enable Apache Kafka® REST proxy authorization](/docs/products/kafka/karapace/howto/enable-kafka-rest-proxy-authorization).
:::

<RelatedPages/>

- [Enable OAUTH2/OIDC authentication for Aiven for Apache Kafka](/docs/products/kafka/howto/enable-oidc)
- [Enable OAuth 2.0/OIDC authentication for Aiven for Apache Kafka® Schema Registry](/docs/products/kafka/karapace/howto/enable-oauth-oidc-schema-registry)
