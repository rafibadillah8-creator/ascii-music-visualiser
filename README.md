# AsciiWave

A browser-based audio visualizer that turns sound into live ASCII art. It supports local audio files, microphone input, browser-tab audio capture, frequency bars, oscilloscope-style waves, accent themes, and YouTube / Spotify embeds.

## Run locally

No build step or package installation is required.

```bash
python -m http.server 8000
```

Open http://localhost:8000. A local server is recommended because microphone and browser-tab capture require a secure context (HTTPS or localhost). Static files can also be deployed with GitHub Pages.

## Visualize YouTube or Spotify audio

1. Load a video or track in the embedded player.
2. Under **Input**, select **Browser tab**.
3. Press **Share tab audio**.
4. In the browser's sharing picker, choose the tab that is playing music and enable **Share tab audio**.
5. Start playback in the player if it is paused.

The browser sends the shared tab's audio to the visualizer's analyser. Support varies by browser and operating system. The page cannot directly inspect audio inside a cross-origin YouTube or Spotify iframe, so tab sharing is the supported way to visualize external-player sound. If the browser does not offer tab audio sharing, use the microphone input or a local audio file.

## Configure embeds

Edit `config.js` and set `youtubeUrl` or `spotifyUrl` to a public provider URL. Visitors can also paste links into the player fields. Supported Spotify URLs include tracks, albums, playlists, episodes, and shows.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page structure and controls |
| `config.js` | Optional default embed URLs |
| `css/` | Design tokens, base styles, layout and component styles |
| `js/constants.js` | Audio and visualizer constants |
| `js/state.js` | Shared state and DOM references |
| `js/prefs.js` | Local preference persistence |
| `js/audio.js` | Web Audio, local files, microphone and tab capture |
| `js/bars.js` | Frequency bar renderer |
| `js/waves.js` | Time-domain wave renderer |
| `js/embed.js` | YouTube / Spotify URL parsing and embeds |
| `js/ui.js` | UI, events, sizing and animation loop |
| `js/main.js` | Application entry point |

## Notes

- Local audio files are processed in the browser and are not uploaded.
- Browser-tab audio capture requires explicit user permission and may not be available in every browser.
- Microphone use requires permission and HTTPS or localhost.
- Browser codec support varies.
- External embeds need a network connection and may be subject to provider restrictions.

## License

MIT.
