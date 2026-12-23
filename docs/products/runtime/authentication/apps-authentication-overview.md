---
title: Authentication for Aiven Runtime applications
sidebar_label: Overview
---

When you deploy an application, it's publicly accessible, meaning anyone who knows
the application URL can access it. To restrict access,
you can add identity providers (IdPs) to your application and grant access
to specific users and groups.

You can use Aiven's own IdP, Aiven Identity, or IdPs that are
OpenID Connect (OIDC) compliant.

You can add one authentication method to an application.

## Aiven Identity

[Aiven Identity](/docs/products/runtime/authentication/aiven-identity)
is an integrated identity management system on the Aiven Platform
that controls access based on the permissions granted to users and groups
in your Aiven organization. It's a good option for granting access to your
applications with minimal setup.

## OpenID Connect (OIDC)

You can
[add any OIDC compliant IdP](/docs/products/runtime/authentication/add-oidc-identity-providers)
to your Aiven Runtime applications, including:

- [Auth0](/docs/products/runtime/authentication/oidc-auth0/)
- [Google Cloud](/docs/products/runtime/authentication/oidc-google-cloud/)
- [Microsoft Entra ID](/docs/products/runtime/authentication/oidc-ms-entra-id/)
- [Okta](/docs/products/runtime/authentication/oidc-okta/)

## Limitations

When an application has an authentication method, requests without a login session
are rejected or redirected to the login page, including requests with a bearer token.
For logged-in users, the `Authorization` header is removed from requests before they
reach your application. This affects applications that:

- Serve an API to command-line tools, scripts, or other services
- Receive webhooks
- Have a frontend that sends its own bearer token to its backend

To serve an API, remove the authentication method from the application or deploy the
API as a separate application without one, and validate tokens in the application.
