# 🚀 Universal StreamPilot

![Universal StreamPilot Banner](assets/streampilot-banner.png)

**Your streaming, your control.**

Universal StreamPilot is a lightweight browser extension that automatically plays videos on websites you choose.

Tired of manually clicking the play button every time you open an episode or return to a streaming website? StreamPilot makes that easier.

With per-website controls, you decide where autoplay is enabled and where it stays disabled. No more unwanted autoplay when browsing Facebook or other websites!

## ✨ Features

- **Automatic Video Playback** – Automatically attempts to play videos on enabled websites.
- **Per-Website Controls** – Enable or disable autoplay individually for each website.
- **Global Autoplay Switch** – Quickly turn autoplay on or off everywhere.
- **Manual Pause Protection** – Respects your decision when you manually pause a video.
- **Muted Playback Fallback** – Can retry playback with muted audio if the browser blocks normal autoplay.
- **Auto-Next Episode** – Optional feature that attempts to click common next-episode buttons.
- **Remembered Settings** – Your website preferences and extension settings are saved.
- **Simple Interface** – Manage everything through an easy-to-use popup.

## 🎯 What Is It Used For?

StreamPilot is designed for people who frequently watch videos, movies, anime, and TV shows through their browser.

It can help with:
- Automatically playing episodes on supported streaming websites.
- Avoiding repeated clicks on the video player.
- Keeping autoplay disabled on websites where you don't want it.
- Controlling autoplay separately for different websites.
- Moving to the next episode when a compatible player provides a next-episode button.

**Example:** You can enable autoplay on your favorite streaming website while keeping it disabled on Facebook, YouTube, Netflix, and other websites unless you specifically choose to enable them.

## 📥 Installation Guide

### Option 1: Install Using the Downloaded ZIP

1. Download the latest StreamPilot ZIP package from the [GitHub Releases](../../releases) page.
2. Extract the downloaded ZIP file.
3. Open Brave Browser.
4. Navigate to:

   `brave://extensions`

5. Enable **Developer mode** in the upper-right corner.
6. Click **Load unpacked**.
7. Select the extracted `Universal_StreamPilot` folder containing `manifest.json`.
8. StreamPilot should now appear in your installed extensions.

**Important:** Select the extracted folder itself, not the ZIP file.

### Option 2: Install Directly From the GitHub Repository

1. Open this repository.
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the ZIP file.
5. Follow steps 3–8 from Option 1.

## ⚙️ How to Use

1. Click the StreamPilot icon in your browser toolbar.
2. Make sure the global autoplay switch is enabled.
3. Visit the streaming website where you want autoplay.
4. Open StreamPilot again.
5. Enable autoplay for the current website.
6. Refresh the website and start watching!

### Available Settings

| Setting | Description |
|---|---|
| Global Autoplay | Turns autoplay on or off globally. |
| Current Website | Enables or disables autoplay for the current domain. |
| Website List | Add or remove websites from your allowed list. |
| Muted Fallback | Retries playback with muted audio when normal playback is blocked. |
| Auto-Next Episode | Attempts to activate the next-episode button when available. |

**Default behavior:** Autoplay is enabled globally, but only websites on the allowed list are eligible. Other websites remain disabled until you add and enable them.

## 🌐 Browser Compatibility

Designed primarily for Brave Browser and other Chromium-based browsers that support Manifest V3 extensions.

Examples:
- Brave Browser
- Google Chrome
- Microsoft Edge
- Other compatible Chromium-based browsers

## ⚠️ Limitations

Please keep in mind:

- Some websites use custom video players that may not be compatible.
- Browser autoplay restrictions can still prevent playback.
- Some websites require user interaction before allowing video or audio playback.
- Muted fallback may be necessary on certain websites.
- Auto-next depends on whether the website exposes a compatible next-episode button.
- This extension does not bypass DRM, subscriptions, paywalls, login requirements, or website security checks.

Compatibility can vary depending on the website and its video player.

## 🔒 Privacy

StreamPilot is designed to work locally in your browser.

- No analytics or tracking.
- No remote server required for playback functionality.
- No account registration.
- No intentional collection of personal browsing information.

The extension uses browser permissions to access websites and apply your autoplay settings. Review the source code to see how it works.

## 🛠️ Project Information

- **Project:** Universal StreamPilot
- **Version:** 1.2.0
- **Platform:** Chromium-based browsers
- **Manifest:** Version 3
- **License:** To be specified by the repository owner.

## 💜 Support the Project

If you find Universal StreamPilot useful:

- ⭐ Star this repository.
- 🐛 Report bugs through GitHub Issues.
- 💡 Suggest new features.
- 🔧 Contribute improvements.

Your feedback helps make StreamPilot better!

---

**Universal StreamPilot — AutoPlay on Your Terms.**
