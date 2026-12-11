---
title: Permissions for AI gateway
sidebar_label: Permissions
limited: true
published_url: https://aiven.io/docs/products/ai-gateway/permissions
---

The following roles and permissions are required for specific AI gateway features.

[View all roles and permissions](/docs/platform/concepts/permissions)
for Aiven organizations and projects.

|     Action      |                                        Required roles and permissions                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------- |
| Manage API keys | `project:ai_gateway_keys:write`, `role:project:admin`, `role:project:manager`                                 |
| Add credits     | `role:organization:admin`                                                                                     |
| View model list | `project:ai_gateway_keys:read`, `project:ai_gateway_keys:write`, `role:project:admin`, `role:project:manager` |
| View metrics    | `project:ai_gateway_keys:read`, `project:ai_gateway_keys:write`, `role:project:admin`, `role:project:manager` |
