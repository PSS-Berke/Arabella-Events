# Arabella's Weddings & Events website

The site is a Next.js app in `nextjs/`.

## Publishing changes: always follow this, never ask

Arabella has approved this pipeline for every site change. Follow it start to finish without asking her which way to publish.

1. **Start from the latest `main`.** Run `git checkout main` and `git pull`. Then create a new branch with a short descriptive name, e.g. `rentals-add-gold-chargers`. Never reuse a branch whose pull request has already merged.
2. **Make the change** and check it in the local preview (see below).
3. **Check the build.** Run `npm.cmd run build` in `nextjs/`. If it fails, fix it before going on.
4. **Commit and push** the branch to GitHub (`origin`). Write a plain-English commit message about what changed on the site.
5. **Open a pull request** into `main`, then **squash-merge it** yourself. Don't wait for anyone to review it.
6. **Done.** Vercel deploys `main` to the live site automatically, usually within 2–3 minutes. To confirm, look at the "Vercel" status on the merge commit in GitHub. Then tell Arabella in one or two sentences what changed and that it's live.

### Never use the Vercel connector

- Don't use any Vercel connector or `mcp__Vercel__*` tool, even if it's available. GitHub is the only way changes reach the site.
- If a "Reconnect Vercel" card appears, choose **Not now**. Don't ask her to reconnect it.
- Don't change Vercel settings, environment variables or domains. If a task needs that, tell her it needs Berke and stop.

### Other rules

- Never commit `.env` files, API keys or passwords.
- Never force-push to `main`, and never rewrite its history.
- If a push or merge is refused, or the build keeps failing, stop and explain what happened in plain words. Don't try workarounds.

## Local preview (localhost:3000)

- At the start of every chat, open http://localhost:3000 in the browser pane. Use `preview_start` with the `website` configuration from `.claude/launch.json`. If port 3000 is already taken, check whether it's this site's dev server (usually started in a terminal). If so, don't start a second copy; `navigate` the browser pane to http://localhost:3000 instead.
- After any change to the site, reload the preview and show the page that changed.
- `npm` is not on PATH in Claude's shell. Node lives at `C:\Program Files\nodejs`, so call `node.exe` or `npm.cmd` by that full path.
