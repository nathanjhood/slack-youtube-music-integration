# Slack YouTube Music integration

Display the currently playing YouTube Music track as your Slack status.

The project consists of:

- a Chrome extension that reads playback state from YouTube Music; and
- a local Express bridge that updates your Slack profile through the Slack API.

## Requirements

- Node.js
- pnpm
- Google Chrome or another Chromium-based browser
- a Slack user OAuth token with permission to update your profile

## Setup

Install the dependencies:

```sh
pnpm install
```

Create a local environment file:

```sh
cp .env.example .env
```

Set `SLACK_USER_TOKEN` in `.env`, then start the local bridge:

```sh
pnpm dev
```

The bridge listens on `http://127.0.0.1:3939`.

In Chrome, open `chrome://extensions`, enable developer mode, select
**Load unpacked**, and choose the `extensions/chrome` directory.

When YouTube Music is playing, the extension sends the current title and artist
to the local bridge. The bridge sets a temporary Slack status using the
`:youtube-music:` emoji and clears it when playback stops.

## Development

```sh
pnpm typecheck
pnpm lint
pnpm format
pnpm validate
```

`pnpm validate` runs typechecking, linting, formatting checks, and the build.

## Configuration

| Variable           | Description                                      |
| ------------------ | ------------------------------------------------ |
| `SLACK_USER_TOKEN` | Slack user OAuth token used to update the status |

Keep real credentials in `.env`. Environment files are ignored by Git;
`.env.example` contains only synthetic example values.
