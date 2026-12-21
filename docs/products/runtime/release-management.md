---
title: Manage releases for Aiven Runtime applications
sidebar_label: Manage releases
---

import ConsoleLabel from "@site/src/components/ConsoleIcons";
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Deploy a different version of your Aiven Runtime application without creating a new service.
For applications deployed from a GitHub repository, view deployed commits and choose a commit to deploy.
For applications deployed from a prebuilt container image, change the image digest.

<RequirementsPanel
  items={[
    {
      label: 'Permissions',
      values: ['`project:services:write`', '`role:project:admin`', '`role:project:manager`'],
    }
  ]}
/>

## Applications deployed from GitHub repositories

### View deployed commits

To view a timeline of recent commits on the configured branch:

1. In your project, click <ConsoleLabel name="runtime"/>.
1. Open your application.
1. On the **Overview** page, go to the **Release management** section.

To view the full commit history on GitHub, click **View full history**.

### Deploy a specific commit

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1. In your project, click <ConsoleLabel name="runtime"/>.
1. Open your application.
1. In the **Release management** section, click **Deploy commit**.
1. Select a commit and click **Deploy commit**.

</TabItem>
<TabItem value="cli" label="CLI">

To pin a specific commit, run:

```bash
avn service update APPLICATION_NAME -c application.source.commit_sha=COMMIT_SHA
```

Where:

- `APPLICATION_NAME` is the name of the Runtime application.
- `COMMIT_SHA` is the full 40-character lowercase hexadecimal commit SHA.

</TabItem>
<TabItem value="api" label="API">

To pin a commit, set `application.source.commit_sha` with the
[ServiceUpdate](https://api.aiven.io/doc/#tag/Service/operation/ServiceUpdate) endpoint:

```bash
curl -sS -X PUT \
  "https://api.aiven.io/v1/project/PROJECT_NAME/service/APPLICATION_NAME" \
  -H "Authorization: Bearer $AIVEN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "user_config": {
      "application": {
        "source": {
          "commit_sha": "COMMIT_SHA"
        }
      }
    }
  }'
```

Where:

- `PROJECT_NAME` is the name of your Aiven project.
- `APPLICATION_NAME` is the name of the Runtime application.
- `COMMIT_SHA` is the full 40-character lowercase hexadecimal commit SHA.

</TabItem>
</Tabs>

Aiven Runtime pins the commit and redeploys the application.
The commit stays pinned until you change the branch or deploy another commit.

## Applications deployed from prebuilt container images

### Deploy a new image version

You can change the image digest, but not the registry or repository.
In `sha256:DIGEST`, replace `DIGEST` with the 64 lowercase hexadecimal characters of the new digest.

<Tabs groupId="group1">
<TabItem value="console" label="Console" default>

1. In your project, click <ConsoleLabel name="runtime"/>.
1. Open your application.
1. On the **Overview** page, go to the **Deployment configuration** section and click **Edit**.
1. In **Digest**, enter the new digest in the format `sha256:DIGEST`.
1. Click **Save changes**.

</TabItem>
<TabItem value="api" label="API">

To deploy a new image version, set `application.source.digest` with the
[ServiceUpdate](https://api.aiven.io/doc/#tag/Service/operation/ServiceUpdate) endpoint:

```bash
curl -sS -X PUT \
  "https://api.aiven.io/v1/project/PROJECT_NAME/service/APPLICATION_NAME" \
  -H "Authorization: Bearer $AIVEN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "user_config": {
      "application": {
        "source": {"digest": "sha256:DIGEST"}
      }
    }
  }'
```

Where:

- `PROJECT_NAME` is the name of your Aiven project.
- `APPLICATION_NAME` is the name of the Runtime application.

</TabItem>
</Tabs>
