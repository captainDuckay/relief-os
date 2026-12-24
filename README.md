# Relief OS

A whole desktop in the browser, drawn in tiles with [Relief](https://github.com/captainDuckay/relief): windows, menu bar, dock, lock screen, notifications and the other desktop components working together.

Open it at [captains-chest.com/relief/os](https://captains-chest.com/relief/os/).

It is a demo of the components, not an operating system. Files, network and users are made up, and nothing leaves the page.

## Run it

[Get a token for Relief](#get-relief) first, once.

```sh
npm install
npm start                # the desktop at http://localhost:4200
npm run storybook        # the desktop as a story at http://localhost:6006
```

Sign in as Ada Lovelace. Any password will do.

## What's here

| Path                               | What it is                               |
| ---------------------------------- | ---------------------------------------- |
| `src/app/os.ts`                    | The desktop itself                       |
| `src/app/apps`, `src/app/launcher` | Which apps there are, and which are open |
| `src/app/finder`, `src/app/files`  | The Finder and its made-up file system   |
| `src/app/session`                  | Locking, signing in and signing out      |
| `src/app/commands`                 | The menus and their shortcuts            |
| `src/app/*-settings`               | The panes of System Settings             |

This started in the Relief repository, so older commits name issues from there.

## Checks

```sh
npx vp check                      # format, lint and types
npx ng test --watch=false         # unit tests
npx storybook tools test run      # every story, its play function and accessibility checks
npx ng build                      # production build
```

[CI](.github/workflows/ci.yml) runs all of them on every push.

## Get Relief

[Relief](https://github.com/captainDuckay/relief) comes from GitHub Packages, which asks for a token even for a public package. [Make a classic token with only `read:packages`](https://github.com/settings/tokens/new?scopes=read:packages&description=npm) and add it to the `.npmrc` of your home folder, never to this project:

```ini
//npm.pkg.github.com/:_authToken=YOUR_TOKEN
```

## Hosting

When the checks pass, CI deploys the build to the Cloudflare Pages project `relief-os`. Every branch gets a preview at `<branch>.relief-os.pages.dev/relief/os/`. On `main`, the proxy Worker in [`deploy/proxy`](deploy/proxy) serves the production deployment at [captains-chest.com/relief/os](https://captains-chest.com/relief/os/). Its route is more specific than the one of [Relief](https://github.com/captainDuckay/relief) at `/relief`, so it wins.

It needs what Relief needs in the settings of the repository:

- Variable `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID. Without it, deployment is skipped.
- Secret `CLOUDFLARE_API_TOKEN`: an API token with **Account › Cloudflare Pages: Edit**, **Account › Workers Scripts: Edit** and **Zone › Workers Routes: Edit** on `captains-chest.com`.

## Licence

[MIT](LICENSE)
