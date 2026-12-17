# Annanya rocks

A layout for the [Herdr](https://herdr.dev) desktop app, dressed after the rock Annanya gave me:
granite grays, a pale silver accent, and a pet rock.
It is Herdr's default window plus:

- **A Work panel** with your open GitHub pull requests, the ones waiting for your review and
  your open Linear issues. Approved pull requests and those in the merge queue
  are marked in the list. Read a pull request, its diff and a review guide with nits written
  by Claude; request a reviewer, update the branch, comment, request changes, approve, merge
  or queue it, without leaving the terminal window.
- **Copilot review alerts**: a notification and a mark on the row when Copilot publishes a
  review on any listed pull request.
- **A Docker section** in the sidebar: every container on the machine, with a button to stop
  or start each. Click a container to read its logs in a **Logs** tab of the side panel.
- **The rocks**: when you have been away for 5 minutes a pet rock comes to balance on a cairn
  in the bottom right corner, wobbling a little, next to a smoky quartz geode that sparkles. Its
  face hops wherever an agent is working, and the window wears stone colors (slate, granite
  and silver; working citrine, blocked jasper, done jade).

![Annanya's pet rock on its cairn](preview-rocks.png)

## Install

A friendlier setup guide, with every command to copy, is in [`docs/index.html`](docs/index.html).

**With an agent.** In a Herdr terminal, ask your coding agent to add the layout
`herdr.dev/layouts/galvaolucas/herdr-annanya-rocks` (or this repository's URL). Herdr's guide tells it
what to do, and it will tell you first what the mods read, run and reach.

**By hand.**

```sh
git clone https://github.com/galvaolucas/herdr-annanya-rocks.git
cd herdr-annanya-rocks
cp layouts/annanya-rocks.json ~/.config/herdr-app/layouts/
cp themes/*.json ~/.config/herdr-app/themes/
cp -R mods/* ~/.config/herdr-app/mods/
herdr-app do layout.switch '{"name":"annanya-rocks"}'
herdr-app do app.theme '{"name":"annanya-rocks"}'
```

Check first that you have no mods of your own named `work`, `rocks-tabs`, `docker`, `docker-logs`,
`rock`, `rocks-agents` or `rocks-pane`: `cp` would overwrite them. `ctrl-shift-l` switches back to your
previous layout, and deleting the copied files removes this one.

## The glass version

The repository also has a second layout, `annanya-glass`: the same window as frosted glass. The
window blurs whatever is behind it, and the sidebar, tab bar, terminal, side panel and status
bar float as separate rounded, translucent pieces with a thin light rim.

```sh
herdr-app do layout.switch '{"name":"annanya-glass"}'
```

It uses the same mods, so everything above works the same. The blur needs macOS, Windows or
a Wayland compositor that supports it; elsewhere the see-through parts are plain.

## What it needs

| For | You need |
|---|---|
| Pull requests | the [`gh`](https://cli.github.com) CLI, logged in |
| Review guides | [`jq`](https://jqlang.github.io/jq/) and the `claude` CLI, logged in |
| Linear issues | a personal API key saved in `~/.config/herdr-work/linear-api-key` |
| Docker section and Logs tab | the `docker` CLI and a running Docker |
| The rocks coming when you are away | macOS (it reads the system idle time) |

Each part works without the others: a missing piece only leaves its own section empty, with a
message saying why.

## Good to know

- **It acts as you.** The Work panel posts reviews, requests reviewers, updates branches and
  merges with your `gh` login. Approve, Update branch, merge and Request changes ask for a
  second click; requesting a reviewer and stopping a container do not.
- **Review guides go to Claude.** Each guide sends that pull request's title, description and
  diff to Claude on your account.
- **Try it without touching anything.** An empty file named `DEMO` in `mods/work/` (and one
  in `mods/docker/`) swaps the real sources for made-up data. Delete it to go live.
- **The rocks come when you are away.** They appear after 5 minutes without a key, click or
  scroll anywhere on the Mac and leaves at the next one. Set `ALWAYS = true` at the top of
  `mods/rock/main.js` to keep them there all the time. Drag them wherever you like; they stay
  where you drop them.
- **Three mods are frozen copies of Herdr's own** (`rocks-tabs`, `rocks-agents`, `rocks-pane`),
  made with Herdr 0.1.18. They do not receive Herdr's later updates.

## How it is built

[`RECIPE.md`](RECIPE.md) is the full brief: what every part looks like, how it behaves, the
commands it runs, its limits, and how to check a build. It is written so that an agent can
rebuild the layout from scratch.
