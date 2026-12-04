---
title: Aiven Context overview
sidebar_label: Overview
limited: true
---

Aiven Context builds a metadata catalog for the services in your organization that the Aiven MCP can search and annotate.

## Cataloged metadata

Aiven Context catalogs metadata Aiven for all
PostgreSQL®, Aiven for MySQL, and Aiven for Apache Kafka® services in your organization.
Context catalogs the assets in each supported service once a day.

### PostgreSQL®

The following data is cataloged for PostgreSQL services.

|               Level               |                                             What is stored                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Database                          | Name, owner, description, encoding, collation, character type, connection limit, size                   |
| Table, view, or materialized view | Schema, name, kind, owner, description, estimated row count, and size for tables and materialized views |
| Column                            | Name, type, nullability, default, whether it is part of the primary key, comment                        |
| Foreign key                       | Constraint name and the source and target schema, table, and column                                     |

### MySQL

The following data is cataloged for MySQL services.

|    Level    |                                                      What is stored                                                       |
| ----------- | ------------------------------------------------------------------------------------------------------------------------- |
| Database    | Name                                                                                                                      |
| Table       | Schema, name, type, engine, estimated row count, data length, index length, collation, created and updated times, comment |
| Column      | Name, data type, full column type, nullability, auto-increment, default, character set, collation, comment                |
| Primary key | Column names                                                                                                              |
| Foreign key | Constraint name and the source and target schema, table, and column                                                       |

### Apache Kafka®

The following data is cataloged for Apache Kafka services.

| Level | What is stored |
| ----- | -------------- |
| Topic | Name, partition count, replication factor, and topic settings that were set explicitly (retention, cleanup policy, compression, segment size, and the other settings exposed in the Aiven topic config) |
| Schema Registry, when it is enabled | The latest version of each subject: subject name, schema id, version, schema type, and the schema text. Up to 600 subjects |

## Get started

[Request access](/docs/products/context/enable) to enable Aiven Context for your organization.
