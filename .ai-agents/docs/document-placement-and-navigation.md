# Document placement and navigation

Use this guidance when adding documentation pages, including service and non-service content.

## Assess folder structure

Before creating a file, inspect the existing folder structure in the target product or area.
Do not assume a standard structure.

1. List existing files in the target directory.
1. Check whether it uses subfolders such as `concepts/`, `howto/`, `reference/`, or `troubleshooting/`.
1. Place the new file in the matching subfolder, or directly in the product folder if there are no subfolders.
   If the structure is mixed, follow the dominant pattern for the content type or ask the writer.

For example, DataHub has a flat structure:

```text
docs/products/datahub/
├── enable-ai-description-and-classification.md
├── enable-oidc-auth-datahub.md
└── upgrade-datahub-version.md
```

Place new DataHub documentation directly in `docs/products/datahub/`.

PostgreSQL uses subfolders:

```text
docs/products/postgresql/
├── concepts/
├── howto/
├── reference/
└── troubleshooting/
```

Place new PostgreSQL documentation in the appropriate subfolder.

## Add a page to the sidebar

New documentation pages must be added to `sidebars.ts` so readers can find them.

1. Find the product or area and the appropriate category in `sidebars.ts`.
   Determine whether the page fits an existing category or needs a new one.
1. Add the page to the category's `items` array.
   Use the documentation ID without the `.md` extension, including any subfolders:

   ```typescript
   {
     type: 'category',
     label: 'Category name',
     items: [
       'products/service/existing-doc',
       'products/service/your-new-doc',
       'products/service/another-doc',
     ],
   }
   ```

1. Follow the area's existing structure and avoid single-item categories unless necessary.
   For service category decisions, use the [verify-service-ia skill](../skills/verify-service-ia/SKILL.md).

For example, DataHub's maintenance category contains entries such as:

```typescript
{
  type: 'category',
  label: 'Maintenance and lifecycle',
  items: [
    'products/datahub/upgrade-datahub-version',
    'products/datahub/upgrade-datahub-to-1-9',
    'products/datahub/maintenance-updates',
    'products/datahub/restore-datahub-indices',
  ],
}
```

PostgreSQL's concepts category contains entries in a subfolder:

```typescript
{
  type: 'category',
  label: 'Concepts',
  items: [
    'products/postgresql/concepts/replication',
    'products/postgresql/concepts/connection-pooling',
    'products/postgresql/concepts/backup-restore',
  ],
}
```
