import ConsoleLabel from "@site/src/components/ConsoleIcons"

## Step 1: Add the IdP in the Aiven Console

1. On the **Home** page, click <ConsoleLabel name="admin"/>.
1. In <ConsoleLabel name="security"/>, click **Identity providers**.
1. Click **Add identity provider**.
1. Select an identity provider and enter a name.
1. Select a [verified domain](/docs/platform/howto/manage-domains) to link
   this IdP to. Users see linked IdPs on the login page.

On the **Configuration** step are two parameters that you use to set up the SAML
authentication in your IdP:

   -   Metadata URL
   -   ACS URL
