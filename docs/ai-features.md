---
title: AI tools on Aiven
sidebar_label: Overview
description: Discover AI tools on Aiven to build applications with AI coding
  agents, run managed agents, access AI models, and use AI capabilities
  built into Aiven services.
---

import Card from "@site/src/components/Card";
import GridContainer from "@site/src/components/GridContainer";
import RelatedPages from "@site/src/components/RelatedPages";
import Link from "@docusaurus/Link";
import LimitedBadge from "@site/src/components/Badges/LimitedBadge";
import AI from "@site/static/images/logos/star-ai.svg";

Aiven provides tools to build applications with AI coding agents,
run agents on the Aiven Platform, and access AI models through a
single endpoint. Aiven services also include built-in AI capabilities
such as vector search, query optimization, and SQL generation.

## Choose your path

<GridContainer columns={2}>
  <Card
    to="/docs/ai-features/agent-setup"
    iconComponent={AI}
    titleHighlight="var(--aiven-brand-teal)"
    title="Build with AI agents"
    description="Build applications and manage Aiven services using your AI coding agent."
  />
  <Card
    to="/docs/tools/agents"
    iconComponent={AI}
    titleHighlight="var(--aiven-brand-teal)"
    title="Managed Agents"
    description="Create agents, connect them to MCP integrations, and run them on demand or on a schedule."
  />
  <Card
    to="/docs/products/ai-gateway"
    iconComponent={AI}
    titleHighlight="var(--aiven-brand-teal)"
    title="AI gateway"
    description="Access multiple models through one endpoint and track estimated costs."
  />
  <Card
    to="#ai-built-into-aiven-services"
    iconComponent={AI}
    titleHighlight="var(--aiven-brand-teal)"
    title="AI built into Aiven services"
    description="Use AI capabilities built into supported Aiven services."
  />
</GridContainer>

## Connect AI agents and tools to Aiven

Use MCP servers and skills to manage services, explore metadata,
and work with data.

| Tool | What you can do | Get started |
| --- | --- | --- |
| Aiven MCP server | Create and manage services, access metrics and logs, and work with data. Search documentation using the hosted server. | [Set up Aiven MCP](/docs/tools/mcp-server) |
| Kafka Skills | Create and configure a Kafka service, topics, ACLs, and Schema Registry from the command line | [Set up Kafka using skills](/docs/products/kafka/howto/set-up-kafka-with-skills) |
| DataHub MCP server <LimitedBadge/> | Search metadata, explore data lineage, and generate context-aware SQL across your data ecosystem | [Use the DataHub MCP server](/docs/products/datahub/datahub-mcp-server) |

## Use Aiven documentation with an AI assistant

The public documentation doesn't require an Aiven account.
To help your AI assistant find relevant documentation, provide
the [Aiven docs index](https://aiven.io/docs/llms.txt).
You can also access documentation in Markdown format by adding
`.md` to the page URL.

If your assistant is connected to the hosted Aiven MCP server,
it can also search the documentation.

## AI built into Aiven services

Explore AI capabilities available directly in Aiven services.

<div className="ai-capability-box">
  <div className="ai-capability-row">
    <span className="ai-capability-label">Vector search</span>
    <span className="ai-capability-pills">
      <Link className="ai-capability-pill" to="/docs/products/postgresql/concepts/pgvector">Postgres (pgvector)</Link>
      <Link className="ai-capability-pill" to="/docs/products/clickhouse/howto/vector-similarity-index-cache">ClickHouse</Link>
      <Link className="ai-capability-pill" to="/docs/products/opensearch/reference/plugins">OpenSearch</Link>
      <Link className="ai-capability-pill" to="/docs/products/valkey/reference/valkey-modules#valkey-search">Valkey</Link>
    </span>
  </div>
  <div className="ai-capability-row">
    <span className="ai-capability-label">Agentic search</span>
    <span className="ai-capability-pills">
      <Link className="ai-capability-pill" to="/docs/products/opensearch/use-cases#agentic-search">OpenSearch</Link>
    </span>
  </div>
  <div className="ai-capability-row">
    <span className="ai-capability-label">Query optimization</span>
    <span className="ai-capability-pills">
      <Link className="ai-capability-pill" to="/docs/products/postgresql/howto/ai-insights">Postgres</Link>
      <Link className="ai-capability-pill" to="/docs/products/mysql/howto/ai-insights">MySQL</Link>
    </span>
  </div>
  <div className="ai-capability-row">
    <span className="ai-capability-label">SQL generation</span>
    <span className="ai-capability-pills">
      <Link className="ai-capability-pill" to="/docs/products/postgresql/howto/pg-studio/use-ai-assistant">PG Studio AI assistant</Link>
    </span>
  </div>
</div>

<RelatedPages/>

- [Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql)
- [Get started with Aiven](/docs/get-started)
- [Aiven dev tools](/docs/tools)
