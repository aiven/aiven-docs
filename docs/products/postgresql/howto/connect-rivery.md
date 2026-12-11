---
title: Connect to Aiven for PostgreSQL® with Rivery
sidebar_label: Rivery
published_url: https://aiven.io/docs/products/postgresql/howto/connect-rivery
---

Configure PostgreSQL® as a connection in [Rivery](https://rivery.io/), a fully managed solution for data ingestion, transformation, orchestration, reverse ETL and more.

## Variables

These are the placeholders you will need to replace from your
PostgreSQL® connection information:

| Variable   | Description                                                                 |
| ---------- | --------------------------------------------------------------------------- |
| `HOSTNAME` | Hostname for the PostgreSQL connection, from the service overview page      |
| `PORT`     | Port for the PostgreSQL connection, from the service overview page          |
| `DATABASE` | Database Name for the PostgreSQL connection, from the service overview page |
| `USERNAME` | Username for the PostgreSQL connection                                      |
| `PASSWORD` | Password for the above specified username                                   |

## Connect to PostgreSQL®

1.  In skyvia workspace > **Connections** > **Connector** >
    **PostgreSQL**.
2.  In the **General** Tab give the connection a name, for example
    `MyDatabase`.
3.  In the **Connection** tab, set:
    -   **Host** to `HOSTNAME`
    -   **Port**: to `PORT`
    -   **Database** to `DATABASE`
    -   **User name** to `USERNAME`
    -   **Password** to `PASSWORD`
4.  Click **SSL Options** to expand the settings and set:
    -   **SSL** Mode set to `Require`
5.  Click **Save**.
