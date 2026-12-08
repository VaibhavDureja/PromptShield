# PromptShield

**Review before you share.** A local-first Chromium extension for redacting common sensitive patterns before copying a prompt into an AI assistant or another service.

[![Tests](https://github.com/VaibhavDureja/PromptShield/actions/workflows/tests.yml/badge.svg)](https://github.com/VaibhavDureja/PromptShield/actions/workflows/tests.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Install from source

1. Download this repository with **Code → Download ZIP** and extract it.
2. Open `chrome://extensions` in Chrome (or `edge://extensions` in Edge).
3. Enable Developer mode and choose **Load unpacked**.
4. Select the extracted folder containing manifest.json.
5. Click the extension icon to open the redaction tab.

No Chrome Web Store release yet. Browser installation and interaction require manual verification.

## Use

1. Paste the intended prompt into PromptShield.
2. Choose **Redact detected patterns**.
3. Inspect the result, then copy it to your AI service.
4. If the response contains unchanged placeholders, paste it into the restoration field in the same PromptShield tab.
5. Clear the session when done.

Example (fictional data):

```text
Before: Contact alice@example.com
After:  Contact [PS_REDACTED_EMAIL_1]
```

## Detection

Current patterns include email addresses, international-format phone numbers, selected GitHub/OpenAI-style tokens, AWS-style access key IDs and PEM private key blocks. Coverage is heuristic, not comprehensive. The tool may miss sensitive data or redact harmless text.

## Privacy

No host permissions, external libraries, analytics, background page monitoring or automatic interception. Redaction happens in the extension tab and the most recent restoration mapping lives in tab memory only. Reloading or closing the tab loses that mapping. Review every output before sharing; restored output contains the original sensitive values.

## Test

```sh
node --test redact.test.cjs
```

Five redaction-engine tests passed locally on Node 22. GitHub Actions is configured for ongoing checks; the extension UI has not yet been manually tested in Chrome or Edge.

## Roadmap

- Improve pattern coverage and false-positive handling.
- Add configurable categories.
- Test accessibility and browser compatibility.
- Evaluate optional site integration without broad permissions.

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md)

MIT licensed. Maintained by [Vaibhav Dureja](https://github.com/VaibhavDureja).
