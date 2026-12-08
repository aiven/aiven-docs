---
title: Aiven Context overview
sidebar_label: Overview
early: true
---

Aiven Context builds a metadata catalog for the services in your organization that the Aiven MCP can search and annotate.

## Cataloged metadata

Aiven Context catalogs metadata from these services in your organization:

- Aiven for PostgreSQL®
- Aiven for MySQL
- Aiven for ClickHouse®
- Aiven for OpenSearch® version 2.19 or later
- Aiven for Apache Kafka®
- Aiven for Apache Kafka® Connect

It updates the catalog once a day and skips services that are powered off.

## Limitations

- During limited availability, Aiven Context only catalogs services with up to 4,000 assets.
- ClickHouse services with more than 100 databases are not cataloged.
- An Aiven for Apache Kafka® Schema Registry with more than 600 subjects is not cataloged.


### PostgreSQL®

The following data is cataloged for PostgreSQL services.

|               Level               |                                                                       What is stored                                                                        |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Database                          | Name, owner, description, encoding, collation, character type, connection limit, size                                                                       |
| Table, view, or materialized view | Schema, name, kind, owner, description, estimated row count and size for tables and materialized views, and SQL definition for views and materialized views |
| Column                            | Name, type, nullability, default, whether it is part of the primary key, comment                                                                            |
| Foreign key                       | Constraint name and the source and target schema, table, and column                                                                                         |

### MySQL

The following data is cataloged for MySQL services.

|    Level    |                                                      What is stored                                                       |
| ----------- | ------------------------------------------------------------------------------------------------------------------------- |
| Database    | Name                                                                                                                      |
| Table or view | Schema, name, type, engine, estimated row count, data length, index length, collation, created and updated times, comment, and SQL definition for views |
| Column      | Name, data type, full column type, nullability, auto-increment, default, character set, collation, comment                |
| Primary key | Column names                                                                                                              |
| Foreign key | Constraint name and the source and target schema, table, and column                                                       |

### Apache Kafka®

The following data is cataloged for Apache Kafka services.

|                Level                |                                                                                             What is stored                                                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Topic                               | Name, partition count, replication factor, and topic settings that were set explicitly (retention, cleanup policy, compression, segment size, and the other settings exposed in the Aiven topic config) |
| Schema Registry, when it is enabled | The latest version of each subject: subject name, schema id, version, schema type, and the schema text                                                                                                  |

### Apache Kafka® Connect

The following data is cataloged for Apache Kafka Connect services.

| Level | What is stored |
| ----- | -------------- |
| Connector | Name, type, selected configuration settings, and status |
| Task | Task ID, state, and worker ID |
| Topic | Names of the topics that each connector uses |
| Plugin | Class, type, and version of each installed connector plugin |

### ClickHouse®

The following data is cataloged for ClickHouse services.

| Level | What is stored |
| ----- | -------------- |
| Database | Name, engine, comment |
| Table | Database, name, engine, row count, size, comment, and SQL definition |
| Column | Database, table, name, type, default kind and expression, comment, and whether it is in the primary key or sorting key |

### OpenSearch®

The following data is cataloged for OpenSearch services.

| Level | What is stored |
| ----- | -------------- |
| Cluster | Name |
| Index | Name, health, status, UUID, primary and replica shard counts, document count, size, and mappings. Includes closed indices |
| Data stream | Name, timestamp field, backing indices, generation, status, and template |
| Alias | Name, indices, filter, and which index is the write index |

## Get started

[Request access](/docs/products/context/enable) to enable Aiven Context for your organization.
