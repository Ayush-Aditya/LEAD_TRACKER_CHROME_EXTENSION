#+ Lead Tracker — Chrome extension + standalone popup

Lightweight Lead Tracker for saving and managing URLs. Works as a Chrome extension popup (recommended) and as a standalone HTML page for quick testing.

Key features
- Save leads (URLs) from an input or save the current tab's URL using the popup button.
- Per-item delete and "Clear All" with confirmation.
- URL normalization/validation (auto-prepends `https://` when needed).
- Persists using `chrome.storage.local` when run as an extension, with `localStorage` fallback when opened directly.

Files in this repo
- `index.html` — popup UI / standalone page
- `styles.css` — basic styling for the popup
- `index.js` — app logic (storage abstraction, URL normalization, render, delete/clear, save-current-tab integration)
- `manifest.json` — Chrome Manifest V3 for the extension
- `README.md` — this file

Permissions
- `storage` — to persist saved leads
- `activeTab` — used to read the URL of the active tab when the user clicks the "save current tab" button in the popup

Usage


<img width="484" height="314" alt="image" src="https://github.com/user-attachments/assets/818b126e-386f-4cdc-8a53-ec9557065115" />
<img width="1899" height="1014" alt="image" src="https://github.com/user-attachments/assets/ebda6511-892e-4511-9ebc-3daff5d18dca" />

1) Run as a Chrome extension (recommended)
	- Open `chrome://extensions` in Chrome
	- Enable "Developer mode"
	- Click "Load unpacked" and select this project folder (the folder containing `manifest.json`)
	- Click the extension icon to open the popup. Use the input to add a lead or click the "save tab" button to save the active tab URL.

2) Run as a standalone page (quick test)
	- Open `index.html` in a browser (double-click or from PowerShell:

```powershell
Start-Process .\\index.html
```

	- Note: `chrome.storage` is not available for a file:// page, so the app falls back to `localStorage`.

Save current tab (how it works)

The popup includes a button which uses the Chrome Tabs API to retrieve the active tab's URL and save it. Example snippet used in `index.js`:

```js
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const url = tabs[0] && tabs[0].url;
  // normalize and save url into storage
});
```

This requires the `activeTab` permission (declared in `manifest.json`).

Recommended Git workflow (PowerShell)

If you haven't created a local git repo yet and this repository already exists on GitHub at:
`https://github.com/Ayush-Aditya/LEAD_TRACKER_CHROME_EXTENSION.git`

Run these commands from the project folder (PowerShell):

```powershell
# initialize (skip if already a git repo)
git init

# add all files
git add .

# commit with a professional message (suggested message below)
git commit -m "feat: add Lead Tracker popup with persistence, URL normalization, per-item delete, clear-all, and save-current-tab"

# set the remote (if not set)
git remote add origin https://github.com/Ayush-Aditya/LEAD_TRACKER_CHROME_EXTENSION.git

# push to main (create the branch if needed)
git branch -M main
git push -u origin main
```

Authentication notes
- If push fails due to authentication, you can either:
  - Use Git Credential Manager or sign in via the OS credential helper (recommended), or
  - Create a GitHub Personal Access Token (PAT) and follow the prompts when pushing over HTTPS, or
  - Use the GitHub CLI to authenticate (`gh auth login`) then push.

Suggested professional commit message

Short (single-line):

```
feat: add Lead Tracker popup with persistence, URL normalization, per-item delete, clear-all, and save-current-tab
```

Conventional commit with body (optional):

```
feat: implement Lead Tracker popup with persistence and tab-save

- Add popup UI to save and manage leads (URLs)
- Persist leads using chrome.storage.local with localStorage fallback
- Normalize URLs and add per-item delete + Clear All
- Add save-current-tab support via Chrome Tabs API (activeTab permission)
```

Development notes & next steps
- Add nicer UI and icons (add `icon.png` and reference in `manifest.json`).
- Consider switching to `chrome.storage.sync` if you want leads to sync across signed-in Chrome browsers.
- Add automated tests for the URL normalization helper function.

Contributing
- Feel free to open issues or submit PRs. For bigger changes, create a feature branch and open a PR against `main`.

License
- Add a LICENSE file if you want to open-source this repository. MIT is a common choice for small utilities.

Questions or help
- If you want, I can run through the exact `git` push process with you, or add icons and a nicer popup layout. Tell me what you prefer.
