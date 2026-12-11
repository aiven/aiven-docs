# Contributing to the Aiven docs

<!-- vale off -->

When contributing, keep the following in mind:

- Small PRs are preferred. For larger PRs, start by submitting a suggestion as a new issue.
- The content of the repo is under the [Creative Commons Attribution 4.0 International license](https://creativecommons.org/licenses/by/4.0/).

## Signing off commits

Contributions rely on GitHub's [commit signoff feature](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/managing-the-commit-signoff-policy-for-your-repository):

**Note:** If you commit using the CLI, use the [git commit `--signoff` option](https://git-scm.com/docs/git-commit#_options).

## Guidelines

- **Style guide:** Apply the [style guide](./.ai-agents/docs/styleguide.md).
- **Hard line breaks:** To simplify reviews on GitHub, add a hard line break at 90 characters. If you use
  VS Code, you should see the ruler.
- **Vale:** Install [Vale](https://docs.vale.sh/topics/installation/) and
  fix warnings and errors in your content.
- **Published URL:** Each page under `docs/` has a `published_url` front matter field
  with the page's URL on `aiven.io/docs`, so readers who open the file on GitHub can
  find the published page. When you add, move, or rename a page, run `yarn start` or
  `yarn build` to add or update the field, and commit the change. The Cloudflare Pages
  build fails if a page has no field or a wrong one.
- **Conventional commits:** We enforce [conventional commits](https://www.conventionalcommits.org/en/v1.0.0/).
  **Examples:**
  - `fix: incorrect parameter`
  - `feat: add dark mode`
  - `add: auto-migration docs`

  See our [convention rule](./.github/workflows/semantic-pr.yaml).
