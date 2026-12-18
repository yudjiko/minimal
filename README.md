# Minimal Browser
Arc-inspired desktop browser prototype built with Electron (Chromium).

## Build a portable Windows executable
This repository includes `.github/workflows/build-windows.yml`. Push the project to a GitHub repository, then open **Actions → Build Minimal for Windows → Run workflow**. Download the `Minimal-Windows-x64` artifact from the completed run. The resulting portable x64 `.exe` bundles Electron/Chromium and does not rely on installed Edge or Chrome.

## Local development
Requires Node.js 22: `npm install`, then `npm start`.

## Current limitations
This is an early prototype, not yet a hardened daily-driver browser. It has tabs, navigation, a start page, basic bookmarks/history, and persistent Chromium profile. Password manager integration, sync, downloads UI, ad blocking, fine-grained site permissions, certificate UI, and security review are not implemented. Avoid sensitive browsing until the app has been further hardened and tested.
