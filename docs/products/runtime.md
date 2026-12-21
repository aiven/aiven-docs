---
title: Aiven Runtime overview
sidebar_label: Overview
---

Aiven Runtime lets you deploy and run containerized applications directly within your existing Aiven project infrastructure.
This means you can host your applications where your data is.
Aiven automatically handles the underlying networking,
and container orchestration, enabling developers to focus on application logic
rather than DevOps overhead.

## Key features
Aiven Runtime offers the following capabilities to streamline your development lifecycle:

- **Seamless integration of compute and data resources**: Run applications
  where your Aiven data services are to reduce complexity, latency, and egress costs.

- **Familiar tools**: Deploy applications directly from your Git repositories
  to decrease time-to-production.

- **Release management**: Choose which commit to deploy.

- **Secure networking**: Applications run within your trusted network boundary.

## Use cases

Aiven Runtime is ideal for filtering data streams in real time, building anomaly detection,
creating admin dashboards, running LLMs and AI Agents securely,
or shipping other internal tools in a secure and scalable way.

## Get started

To start using Aiven Runtime with your own application, make sure you have
[container manifests](/docs/products/runtime/manifest-files/manifests) in your repository.
You [deploy the application](/docs/products/runtime/deploy-apps) by connecting your
GitHub account and selecting the repository and branch.
You can also deploy a
[prebuilt image from a public registry](/docs/products/runtime/deploy-apps#deploy-an-application-from-a-container-image).

You can also test Runtime using one of Aiven's [templates](https://templates.aiven.io).
