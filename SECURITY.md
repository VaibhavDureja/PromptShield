# Privacy and limitations

PromptShield performs pattern matching in the extension tab. It does not request host permissions, access chat pages, intercept submissions, send network requests, or save redaction mappings to storage. It cannot prevent a user from submitting unredacted text elsewhere. The extension cannot guarantee detection of every sensitive value.

The latest mapping remains in the tab's JavaScript memory until replaced, cleared or the tab closes/reloads. Browser and operating-system clipboard/history behaviour is outside the extension's control. Restoring text reintroduces sensitive values. Inspect redacted text before sharing and avoid pasting highly sensitive data when possible. Never use real secrets in bug reports.

Use GitHub private vulnerability reporting if available; otherwise ask for a private reporting channel without posting sensitive details.
