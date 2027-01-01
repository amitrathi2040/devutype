
# Slack release notifications

The independent [release observer](.github/workflows/release-slack.yml) reports
pipeline starts and deployment-job outcomes for both Azure deployment workflows
on production pushes to `master`. It excludes PR previews and cleanup runs.
The two identically named workflows are distinguished by file path and target.

A Slack administrator creates an incoming webhook for an approved release
channel, then a repository administrator stores it directly as the repository
Actions secret `RELEASE_SLACK_WEBHOOK`. Never paste it into chat, issues, code or
logs. Merge the observer to the default branch and enable Actions; this change
does not configure a webhook or perform live delivery.

Each production release posts short cards to the release channel in sequence:
kicked off (who and when), waiting for approval (an Approve button that opens
the run), deployment running, and the final outcome with finish time and
duration. A failed earlier job is reported as blocked before deployment.
Start messages mean the pipeline is running, not that upload has begun. Outcome
messages identify the target, commit, attempt and Actions link; skipped or
missing deployment jobs are not success. Notification errors fail only the
observer, not deployment. It never retries uncertain writes; check Slack before
manually rerunning to avoid duplicates. Verify the next authorized production
push sends start/outcome messages for each workflow and PR runs send none.
These alerts are not uptime monitoring.

The workflow is generated from amitrathi2040/ai-workspace's
`release-notifications.json` and `release_notify.py` using
`onboard_releases.py --repo amitrathi2040/devutype --target /path/to/devutype --apply`.
Review generated changes in a PR; do not hand-edit the embedded reporter.
