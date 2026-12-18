# 💬 Nomad List: Community Chat

> A small chat interface for a community of remote workers.

This project is a browser-based chat UI inspired by Nomad List. It displays a sample community, channels, user profiles and conversation, and supports sending and searching messages. It is a front-end demo: there is no server, account system or real-time messaging service.

## Features

- **Community sidebar.** Browse a sample list of channels and community members with online-status indicators.
- **Chat messages.** View the sample conversation, send text messages and remove messages.
- **Message search.** Filter the conversation by message text, mentions or link text.
- **Profile panel.** Show or hide the current user's profile details.
- **Voice messages.** Record audio in the browser by holding the microphone button, then add the recording to the conversation.
- **Local persistence.** Text messages are saved in the browser's `localStorage`.

## How it works

```
Open index.html ─► Render sample chat ─► Send, search or delete messages
                                            │
                                            ├─ Text messages → localStorage
                                            └─ Voice messages → browser recording
```

The interface is rendered with plain HTML, CSS and JavaScript. The conversation, channels, friends and profile are defined in `app.js`; messages are stored locally in the current browser.

## Tech stack

| Area | Tools |
|---|---|
| Structure | HTML |
| Styling | CSS |
| Interactions and storage | Vanilla JavaScript, `localStorage` |
| Voice recording | `getUserMedia`, `MediaRecorder` |

## Getting started

No dependencies or API keys are required.

1. Clone or download the project.
2. From the project directory, start a local web server:

   ```sh
   python3 -m http.server 8000
   ```

3. Open [http://localhost:8000](http://localhost:8000) in a browser.

Serving the page from `localhost` is recommended because browsers require a secure context (such as `localhost` or HTTPS) for microphone access. Allow microphone permission to record voice messages.

## Project structure

```
.
├── index.html       # Main chat interface
├── style.css        # Main interface styles
├── app.js           # Sample data and chat interactions
├── imgs/            # Avatars and interface images
└── anim/            # Separate CSS animation experiment
    ├── index.html
    ├── style.css
    ├── app.js
    └── audio/
```

## Known limitations

- The channels, friends, profile and initial conversation use sample data; there is no backend or live collaboration.
- Messages are stored only in the current browser's `localStorage` and are not synced between devices.
- Voice recording requires microphone permission and browser support for `MediaRecorder`. Recordings are not uploaded to a server and may not remain playable after a page reload.
- The `anim/` directory is a separate experiment and is not part of the main chat page.
