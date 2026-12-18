---
title: Manage project and service notifications
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import RelatedPages from "@site/src/components/RelatedPages";
import {ConsoleIcon} from "@site/src/components/ConsoleIcons";
import ConsoleLabel from "@site/src/components/ConsoleIcons";

To stay up to date with the latest information about services and projects, you can set service and project contacts to receive email notifications.

Project contacts get email notifications about the project.
They also get notifications for all services in the project,
unless you set a separate service contact for a service. Notifications include information
 about plan sizes, performance, outages, and scheduled maintenance.

The default contacts for a project are the project admin, project managers, and operators.
That means users with the roles `admin`, `role:project:admin`, `role:project:manager`,
and `operator` automatically get email notifications for the project.
You can change this and set the contacts to specific email addresses instead.

Service contacts by default are the project contacts. However, if you
set other email addresses as service contacts for a service,
notifications are sent only to the contacts for that specific service.

Project and service contacts cannot unsubscribe from specific
project or service notifications.

## Set project contacts

<RequirementsPanel
    items={[
        {
            label: 'Permissions',
            values: ['`role:project:admin`','`role:organization:admin`'],
        },
    ]}
/>

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1.  In the project, click <ConsoleLabel name="projectsettings"/>.
1.  On the **Notifications** tab, select the project contacts that you
    want to receive email notifications.
1.  Click **Save changes**.

</TabItem>
<TabItem value="terraform" label="Terraform">

Use the `technical_emails` attribute in
[your `aiven_project` resource](https://registry.terraform.io/providers/aiven/aiven/latest/docs/resources/project#technical_emails-1).

</TabItem>
</Tabs>

## Set service contacts

<RequirementsPanel
    items={[
        {
            label: 'Permissions',
            values: ['`service:configuration:write`', '`role:project:admin`', '`role:project:manager`','`role:organization:admin`'],
        },
    ]}
/>

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1.  In the service, click <ConsoleLabel name="servicesettings"/>.
1.  In the **Service status** section,
    click <ConsoleLabel name="actions"/> > **Change service contacts**.
1.  Select the contacts for this service.
1.  Click **Save**.

</TabItem>
<TabItem value="terraform" label="Terraform">

Use the `tech_emails` attribute in
[your service resource](https://registry.terraform.io/providers/aiven/aiven/latest/docs).

</TabItem>
</Tabs>

## Set up Slack notifications

To get notifications in Slack, you can add a Slack channel's or DM
email address to the technical contacts for an Aiven project:

1.  In Slack, [create an email address for a channel or
    DM](https://slack.com/help/articles/206819278-Send-emails-to-Slack#h_01F4WDZG8RTCTNAMR4KJ7D419V).

    :::note[Note]
    If you don't see the email integrations option, ask the owner or
    admin of the workspace or organization to [allow incoming
    emails](https://slack.com/help/articles/360053335433-Manage-incoming-emails-for-your-workspace-or-organization).
    :::

1.  In the [Aiven Console](https://console.aiven.io/), go to the project or service.

1.  Set the Slack email address as a
    [project contact](/docs/platform/howto/technical-emails#set-project-contacts) or
    [service contact](/docs/platform/howto/technical-emails#set-service-contacts).

Alternatively, you can [set up a Slackbot forwarding
address](https://slack.com/help/articles/206819278-Send-emails-to-Slack#h_01F4WE06MBF06BBHQNZ1G0H2K5)
and use to automatically forward Aiven's email notifications from
your email client.

<RelatedPages/>

- [View and export project event logs](/docs/platform/howto/view-project-logs)
