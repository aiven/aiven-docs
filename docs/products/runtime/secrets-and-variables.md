---
title: Manage environment variables for Aiven Runtime
sidebar_label: Manage environment variables
published_url: https://aiven.io/docs/products/runtime/secrets-and-variables
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";

Environment variables let you configure your application at runtime instead of embedding settings and sensitive information into your code.
You can use them to pass information like API keys and database connection details to the
application. This keeps sensitive data safe and makes it easy to adjust how your
application behaves in different setups.

Aiven Runtime also automatically exposes connection details as
environment variables for connected data services.

## Edit environment variables for an application

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`project:services:write`', '`service:configuration:write`', '`role:project:admin`', '`role:project:manager`'],
    }
  ]}
/>

When you edit environment variables, Aiven
redeploys your application with the new configuration. It deploys the same commit
from your Git branch that was deployed previously. To deploy the latest commit,
you can manually [redeploy your app](/docs/products/runtime/deploy-apps#redeploy-an-application).

1. In your project, click <ConsoleLabel name="runtime"/>.
1. Open your application.
1. On the **Overview** page, go to **Environment variables**.
1. Click **Edit**.
1. To add an environment variable, click **Add variable**.

   :::tip[Tip]
   To add a large number of environment variables at once,
   use the **Import from file** option or enable the **Code editor**.
   :::

1. Optional: Click **Secret** to mark sensitive values as secret.
1. Click **Save**.

## Integrated service environment variables

To create an application, you can select a Compose, Containerfile, or Dockerfile
manifest to scan. For Compose files, Aiven detects supported data service images,
and suggests Aiven services and integrations. If an environment variable in the Compose
file points to one of those detected data services, Aiven uses that variable name.
Otherwise, if you listed the service in the `depends_on` property of the Compose file,
a default environment variable name is suggested.

The environment variables are required for the integrations,
but you can customize the variable names.

### Default environment variables

The following service credentials are added by default:

|         Service         |            Key            |               Value                |
| ----------------------- | ------------------------- | ---------------------------------- |
| Aiven for PostgreSQL®   | `DATABASE_URL`            | The complete service URI.          |
| Aiven for Valkey™       | `VALKEY_URL`              | The complete service URI.          |
| Aiven for OpenSearch®   | `OPENSEARCH_URI`          | The complete service URI.          |
| Aiven for Apache Kafka® | `KAFKA_BOOTSTRAP_SERVERS` | The service connection address.    |
| Aiven for Apache Kafka® | `KAFKA_SECURITY_PROTOCOL` | Set to `SSL`.                      |
| Aiven for Apache Kafka® | `KAFKA_ACCESS_KEY`        | The access key.                    |
| Aiven for Apache Kafka® | `KAFKA_ACCESS_CERT`       | The access certificate.            |
| Aiven for Apache Kafka® | `KAFKA_CA_CERT`           | The trusted CA certificate bundle. |

### Credential formats

Each service type supports one credential format. PostgreSQL, Valkey, and OpenSearch
provide a complete connection URI. Separate host, port, username, and password
variables are not supported. Kafka credentials use the five separate variables
listed in the table.

Review integration suggestions before deployment. If your application expects a different
format, update it to consume the supplied connection URI or Kafka variables. For example,
if an application expects separate `PGHOST` and `PGPASSWORD` variables, update it to use
`DATABASE_URL` instead.
