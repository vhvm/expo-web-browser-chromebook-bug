# Expo WebBrowser Chromebook Bug Reproduction

This is a minimal reproducible example for a bug in `WebBrowser.openAuthSessionAsync()` on **Chromebook**.

## 🪲 Bug Summary
When running on ChromeOS, `WebBrowser.openAuthSessionAsync()` always returns:
```js
{ type: "dismiss" }
