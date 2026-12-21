---
title: Custom plugins for Aiven for Apache Kafka® Connect
sidebar_label: Custom plugins
description: Upload custom plugins for Aiven for Apache Kafka Connect to add connector, converter, and single message transformation classes that Aiven does not provide.
limited: true
keywords:
  [
    custom plugins,
    bring your own connector,
    custom Kafka Connect plugin,
    custom Kafka connector,
    upload Kafka Connect plugin,
  ]
---

import LimitedBadge from "@site/src/components/Badges/LimitedBadge";
import ConsoleLabel from "@site/src/components/ConsoleIcons";

Custom plugins let you upload and use your own connectors, converters, and single message transformations (SMTs) with Aiven for Apache Kafka® Connect.
Use a custom plugin when Aiven doesn't provide the component or when you need a specific plugin version.

This feature is in <LimitedBadge/>. To try it, contact the
[sales team](https://aiven.io/contact).

Custom plugins are available on
[standalone Aiven for Apache Kafka Connect services](/docs/products/kafka/kafka-connect/get-started).

## Key concepts

- **Custom plugin**: A JAR or ZIP file that contains one or more plugin classes,
  such as connectors, converters, and transformations.
  You upload a plugin to Aiven and install it on a Kafka Connect service.
  Unlike Aiven-managed connectors, which Aiven provides and maintains, you upload
  and install custom plugins yourself.
- **Plugin version**: A specific version of a plugin, for example `2.15.3`.
  You can upload multiple versions of the same plugin. Each version must be unique
  within the plugin, so you can't upload the same version twice. Uploading a new
  version doesn't replace existing versions.
- **Connector class**: The implementation of a connector provided by a plugin
  version, for example `solutions.a2.cdc.oracle.OraCdcLogMinerConnector`.
  A connector class is either a source or a sink. A source connector reads data
  from an external system into Apache Kafka. A sink connector writes data from
  Apache Kafka to an external system. You choose a connector class when you create
  a connector.
- **Converter class**: A class that converts record keys or values between the
  Kafka Connect internal format and the serialized form stored in a topic.
- **Transformation class**: A class that changes each record as it passes through
  a connector. These classes are also called SMTs.
- **Connector**: A configured instance of a connector class from a plugin
  installed on a Kafka Connect service. Each connector has its own name and
  configuration. You can create multiple connectors from the same connector class.

A Kafka Connect service uses one version of each plugin at a time.
Uploading a new plugin version doesn't change the version installed on a service,
unless the service is set to **Always use latest version**.
To use a different version,
[change the plugin version](/docs/products/kafka/kafka-connect/howto/create-connectors-from-custom-plugins#change-the-plugin-version)
on the service. The change applies to every connector on that service that uses the plugin.

In the Aiven Console, organization admins manage uploaded plugins from the **Home**
page. Click <ConsoleLabel name="admin"/>, then in <ConsoleLabel name="kafkamanagement"/>,
click **Kafka Connect plugins**. Installed plugins appear on the
**Custom plugins** tab of a Kafka Connect service's **Connectors** page.

The **Custom plugins** tab shows only the installed version of each plugin. To see other
uploaded versions, use **Change version** on the service. Organization admins can also
see all uploaded versions on the plugin's **Versions** tab.

## Custom plugin workflow

To use a custom plugin:

1. **Upload a plugin.** An organization admin uploads a JAR or ZIP file
   and specifies a plugin version.
1. **Review plugin classes.** Aiven detects the plugin classes.
   The organization admin reviews each class and can update its
   name, author, documentation link, and description.
1. **Install the plugin.** A project operator or admin installs the plugin on a
   Kafka Connect service. If multiple plugin versions are available, they choose
   the version to install.
1. **Use the plugin classes.** A developer, operator, or project admin creates a
   connector from a source or sink class. To use a converter or SMT, reference
   its class name in the connector configuration.

:::warning[Warning]
Installing a plugin version or changing the installed version restarts Kafka
Connect, which briefly interrupts running connectors. The same applies when a
service set to **Always use latest version** switches automatically to a newly
uploaded version.
:::

## Roles and permissions for custom plugins

To perform each task, you need one of the listed roles or permissions.

| Task                                                                    | Roles or permissions                                                                                          |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Upload, edit, or delete a plugin or plugin version                      | Organization admin (`role:organization:admin`)                                                                |
| Install a plugin, change its version, or uninstall it                   | Operator (`operator`), Project admin (`role:project:admin`), or `project:services:write`                      |
| View, create, edit, pause, stop, resume, restart, or delete a connector | Developer (`developer`), Operator (`operator`), Project admin (`role:project:admin`), or `service:data:write` |

Connector configurations can contain secrets in plain text, so viewing them requires the
same access as managing connectors. For more information about roles and permissions, see
[Roles and permissions](/docs/platform/concepts/permissions).

## Custom plugin requirements

A custom plugin has the following requirements:

- **File type:** An unencrypted JAR file, or a ZIP file built with the Confluent
  [`kafka-connect-maven-plugin`](https://github.com/confluentinc/kafka-connect-maven-plugin).
  Other ZIP structures aren't guaranteed to work.
- **File size:** No larger than 150 MB.
- **Contents:** At least one supported Kafka Connect plugin class: source connector,
  sink connector, converter, transformation, predicate, or header converter.
- **Manifest:** A manifest at `META-INF/MANIFEST.MF`.

After you upload a plugin, Aiven detects its supported plugin classes and lists them
in the Aiven Console for review.

## Custom converters and transformations

You can use custom converters and SMTs with both Aiven-managed and custom
connectors. The classes can be part of the same plugin as a custom connector or
a separate plugin installed on the same Kafka Connect service.

Reference the fully qualified class name in the connector configuration.
The Aiven Console doesn't support configuring these custom classes.

## Responsibility for custom plugins

Aiven provides the platform to upload plugins, install them on Kafka Connect
services, and use their classes in connector configurations.

Your organization is responsible for the custom plugins it uses, especially
plugins from third parties. This includes making sure that each plugin is secure,
works with the Kafka Connect version that your service runs, and performs as you
expect with your data and workload. Your organization is also responsible for the
connectors that use these plugins.
Only use plugins from sources that you trust.

When you upload a plugin or plugin version, you must confirm that:

- You are responsible for the security, compatibility, and runtime behavior of the plugin.
- You hold all rights and licenses needed to upload, run, and host the plugin on
  Aiven's infrastructure.
- You will comply with the plugin's license terms.
- Aiven may disable or remove the plugin.

## Next steps

- [Upload and manage Kafka Connect plugins](/docs/products/kafka/kafka-connect/howto/upload-and-manage-kafka-connect-plugins)
- [Create connectors from custom Kafka Connect plugins](/docs/products/kafka/kafka-connect/howto/create-connectors-from-custom-plugins)
- [Available Apache Kafka® Connect connectors](/docs/products/kafka/kafka-connect/concepts/list-of-connector-plugins)
