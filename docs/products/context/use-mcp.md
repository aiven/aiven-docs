---
title: Use Aiven MCP with Context
sidebar_label: Use MCP
early: true
published_url: https://aiven.io/docs/products/context/use-mcp
---

import RequirementsPanel from "@site/src/components/RequirementsPanel";

You can use the [Aiven MCP](/docs/tools/mcp-server#configure-aiven-mcp) to call your organization's catalog and ask questions about your assets.

## Read-only tools

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['Any organization member'],
    },
        {
      label: 'MCP access settings',
      values: ['Read-only or full access'],
    },
  ]}
/>

:::important[Important]
When Aiven Context is enabled, all users and their agents in your organization
can read the cataloged service metadata through MCP.
:::

- **Search (`search_assets`)**: Find assets with a plain-language query, and filter
   by asset type.
   Example questions:

   ```text
   Across all my services, which Kafka topics and PostgreSQL tables relate to billing?
   ```

   ```text
   Which assets are tagged pii?
   ```

- **Lineage (`get_lineage`)**: View the relationships between your assets.
   Example question:

   ```text
   Which tables does the orders table reference?
   ```


## Write tools

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['role:organization:admin'],
    },
        {
      label: 'MCP access settings',
      values: ['Full access or write access for asset descriptions'],
    },
  ]}
/>

- **Describe (`update_description`)**: Add a description to a catalog asset.

  Example prompt:

  ```text
  Add a description to the orders table.
  ```

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['role:organization:admin'],
    },
        {
      label: 'MCP access settings',
      values: ['Full access or write access for asset tags'],
    },
  ]}
/>

- **Tag (`update_tags`)**: Tag assets to categorize them and help with searching.

  Example prompt:

  ```text
  Tag the orders table with pii and finance.
  ```

Catalog descriptions and tags are stored in the catalog
and do not affect the databases or topics.
