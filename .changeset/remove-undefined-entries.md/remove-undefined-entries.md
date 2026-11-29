---
"@hyperbolic/ai-sdk-provider": patch
---

Fix `removeUndefinedEntries` dropping only `null` values: `undefined` header entries are now removed as well, so `withUserAgentSuffix` no longer forwards `undefined` header values.
