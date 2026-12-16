---
title: AI on Aiven
sidebar_label: Overview
description: Build applications and manage services with AI coding
  agents, run managed AI agents, access AI models, and explore AI
  capabilities on Aiven.
---

import Card from "@site/src/components/Card";
import GridContainer from "@site/src/components/GridContainer";
import RelatedPages from "@site/src/components/RelatedPages";
import Link from "@docusaurus/Link";
import LimitedBadge from "@site/src/components/Badges/LimitedBadge";
import AI from "@site/static/images/logos/star-ai.svg";

Use AI coding agents to build applications and manage Aiven services.
Create and run managed AI agents on the Aiven Platform, and access
multiple AI models through a single endpoint.

Aiven services also include capabilities for AI applications, such as
vector search, AI-assisted query optimization, and SQL generation.

## Choose your path

<GridContainer columns={2}>
  <Card
    to="/docs/ai-features/agent-setup"
    iconComponent={AI}
    titleHighlight="var(--aiven-brand-teal)"
    title="Build with AI agents"
    description="Create a PostgreSQL database without signing up, or connect your AI coding agent to Aiven to create and manage services."
  />
  <Card
    to="/docs/tools/agents"
    iconComponent={AI}
    titleHighlight="var(--aiven-brand-teal)"
    title="Managed Agents"
    description="Create and run AI agents on the Aiven Platform to perform tasks on demand or on a schedule."
  />
  <Card
    to="/docs/products/ai-gateway"
    iconComponent={AI}
    titleHighlight="var(--aiven-brand-teal)"
    title="AI gateway"
    description="Access multiple AI models through a single endpoint and monitor usage and estimated costs."
  />
   <Card
    to="#ai-capabilities-in-aiven-services"
    iconComponent={AI}
    titleHighlight="var(--aiven-brand-teal)"
    title="AI capabilities in Aiven services"
    description="Use vector search, agentic search, AI-assisted query optimization, and AI-assisted SQL generation."
  />
</GridContainer>

## Connect AI agents and tools to Aiven

Use Model Context Protocol (MCP) servers to connect AI agents to Aiven
services and data, and agent skills to guide agents through
Aiven-specific tasks.

| Tool | What you can do | Get started |
| --- | --- | --- |
| Aiven plugin | Install Aiven MCP and Aiven agent skills together in Claude Code, Cursor, ChatGPT, Codex, and Antigravity. | [Install the Aiven plugin](/docs/ai-features/aiven-plugin) |
| Aiven MCP server | Create and manage services, access metrics and logs, and work with data. Use the hosted server to search Aiven documentation. | [Set up Aiven MCP](/docs/tools/mcp-server) |
| Kafka agent skills | Create and configure Aiven for Apache Kafka® services, topics, access control lists (ACLs), and Karapace Schema Registry. | [Set up Kafka using skills](/docs/products/kafka/howto/set-up-kafka-with-skills) |
| DataHub MCP server <LimitedBadge/> | Search metadata, explore data lineage, and generate context-aware SQL. | [Use the DataHub MCP server](/docs/products/datahub/datahub-mcp-server) |

## Use Aiven documentation with an AI assistant

Aiven documentation is publicly accessible and doesn't require an
Aiven account. Use any of the following methods to help your AI
assistant find relevant documentation:

- **Documentation index:** Give your AI assistant the URL of the
  [Aiven documentation index](https://aiven.io/docs/llms.txt).
- **Markdown pages:** Add `.md` to a documentation page URL and
  give the resulting URL to your AI assistant.
- **Aiven MCP server:** If your assistant is connected to the hosted
  [Aiven MCP server](/docs/tools/mcp-server), ask it to search
  Aiven documentation.

## AI capabilities in Aiven services

Use the following capabilities to build AI applications, implement
search, optimize database queries, and generate SQL.

<div className="ai-capability-box">
  <div className="ai-capability-row">
    <span className="ai-capability-label">Vector search</span>
    <span className="ai-capability-pills">
      <Link className="ai-capability-pill" to="/docs/products/postgresql/concepts/pgvector">PostgreSQL (pgvector)</Link>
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
    <span className="ai-capability-label">AI-assisted query optimization</span>
    <span className="ai-capability-pills">
      <Link className="ai-capability-pill" to="/docs/products/postgresql/howto/ai-insights">PostgreSQL</Link>
      <Link className="ai-capability-pill" to="/docs/products/mysql/howto/ai-insights">MySQL</Link>
    </span>
  </div>
  <div className="ai-capability-row">
    <span className="ai-capability-label">AI-assisted SQL generation</span>
    <span className="ai-capability-pills">
      <Link className="ai-capability-pill" to="/docs/products/postgresql/howto/pg-studio/use-ai-assistant">PostgreSQL (PG Studio AI assistant)</Link>
    </span>
  </div>
</div>

<RelatedPages/>

- [Create a PostgreSQL database without signing up](/docs/ai-features/claimable-postgresql)
- [Get started with Aiven](/docs/get-started)
- [Aiven dev tools](/docs/tools)
