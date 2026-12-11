---
title: Send emails from Aiven for Grafana®
sidebar_label: Emails from Grafana
published_url: https://aiven.io/docs/products/grafana/howto/send-emails
---

Use the Aiven API or the Aiven client to configure the Simple Mail Transfer Protocol (SMTP) server settings and send the following emails from Aiven for Grafana: invite emails, reset password emails, and alert messages.

## Prerequisites

-   Aiven client installed
-   Aiven for Grafana service created
-   SMTP server IP or hostname
-   SMTP server port
-   Username for authentication (if authentication is in use - highly
    recommended)
-   Password for authentication
-   Sender email address (email address shown in **From** field)
-   Sender name (optional)

## Configure the SMTP server for Grafana

To configure the Aiven for Grafana service:

1.  Open the Aiven client, and log in:

    ```bash
    avn user login <you@example.com> --token
    ```

1.  Configure the service using your own SMTP values:

    ```bash
    avn service update --project yourprojectname yourservicename \
    -c smtp_server.host=smtp.example.com \
    -c smtp_server.port=465 \
    -c smtp_server.username=emailsenderuser \
    -c smtp_server.password=emailsenderpass \
    -c smtp_server.from_address="grafana@yourcompany.com"
    ```

1.  Optional: Review all available custom options, and configure as
    needed:

    ```bash
    avn service types -v
    ```

You have now set up your Aiven for Grafana to send emails.
