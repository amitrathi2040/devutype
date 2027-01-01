
# Slack release notifications

The independent [release observer](.github/workflows/release-slack.yml) reports
releases of the Azure Static Web Apps workflow on production pushes to
`master`. It excludes PR previews and cleanup runs.

The observer posts with the Slack bot's token, stored as the repository Actions
secret `RELEASE_SLACK_BOT_TOKEN` (never paste it into chat, issues, code or
logs). The channel id comes from amitrathi2040/ai-workspace's
`release-notifications.json`. If the secret is missing, the observer run fails
visibly; the deployment itself is unaffected.

Each production release gets **one** Slack card that edits itself, like
GitHub's Hubot ChatOps: `🚂 amitrathi2040 is releasing devutype (302c0c3) to
production`, then `✅ … released … in 3m 20s` or `❌ … failed after 1m 37s`.
Below the first line are the PR title, a job checklist that updates every 15
seconds, and one button (View run, Approve or See what failed). A merge made
while another release is running shows as `⏸ queued`. If a newer merge replaces
it, it shows as skipped because that release ships it. A failed earlier job is
reported as blocked before deploying. The card reports the deployment job's
result, not the whole pipeline's, and success isn't uptime monitoring.
Notification errors fail only the observer, and uncertain Slack writes are
never retried.

The workflow is generated from amitrathi2040/ai-workspace's
`release-notifications.json` and `release_notify.py` using
`onboard_releases.py --repo amitrathi2040/devutype --target /path/to/devutype --apply`.
Review generated changes in a PR; do not hand-edit the embedded reporter.
