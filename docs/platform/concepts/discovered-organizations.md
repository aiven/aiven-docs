---
title: Discovered organizations
---

import ConsoleLabel from "@site/src/components/ConsoleIcons"
import RequirementsPanel from "@site/src/components/RequirementsPanel";
import RelatedPages from "@site/src/components/RelatedPages";

The discovered organizations feature lets organization admin identify other Aiven organizations that [managed users](/docs/platform/concepts/managed-users) have joined using the same email address associated with one of your verified domains.

This visibility helps you monitor external memberships and maintain organizational
security. It provides insight into the organizations managed users are part of
as well as any organizations they independently created before becoming managed users.

The discovered organizations page lists the organizations and the managed users
that joined them. Managed users who are super admin of another organization are
also identified, so you can contact them to remove or modify the organization to
comply with your internal security policies.

<RequirementsPanel
	items={[
		{
			label: 'Permissions',
			values: ['`role:organization:admin`'],
		},
	]}
/>

## View discovered organizations

1. On the **Home** page, click <ConsoleLabel name="admin"/>.
1. In <ConsoleLabel name="security"/>, click **Discovered organizations**.

<RelatedPages/>

- [Manage domains](/docs/platform/howto/manage-domains)
- [Managed users](/docs/platform/concepts/managed-users)
- [Manage organizations](/docs/platform/howto/manage-organizations)
