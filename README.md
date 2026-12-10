# AsciiWave

A browser-based audio visualizer that turns sound into live ASCII art. It supports local audio files, microphone input, frequency bars, oscilloscope-style waves, accent themes, and embedded YouTube / Spotify players.

## Run locally

No build step or package installation is required.

```bash
python -m http.server 8000
```

Open http://localhost:8000. A local server is recommended because microphone access requires HTTPS or localhost. The static files can also be deployed with GitHub Pages.

## Configure embeds

Edit `config.js`:

```js
window.ASCIWAVE_CONFIG = {
  youtubeUrl: "",
  spotifyUrl: ""
};
```

Set either value to a public YouTube or Spotify URL. Visitors can also paste links into the player fields. Supported Spotify URLs include tracks, albums, playlists, episodes, and shows. Embedded provider audio is not routed into the visualizer; use a local audio file or microphone as the input.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page structure and controls |
| `config.js` | Optional default embed URLs |
| `css/tokens.css` | 60-30-10 palette and theme tokens |
| `css/base.css` | Reset, typography and focus styles |
| `css/layout.css` | Page and panel layout |
| `css/visualizer.css` | ASCII screen and frequency axis |
| `css/player.css` | Controls and embed styling |
| `js/constants.js` | Audio and visualizer constants |
| `js/state.js` | Shared state and DOM references |
| `js/prefs.js` | Local preference persistence |
| `js/audio.js` | Web Audio, files and microphone |
| `js/bars.js` | Frequency bar renderer |
| `js/waves.js` | Time-domain wave renderer |
| `js/embed.js` | YouTube / Spotify URL parsing and embeds |
| `js/ui.js` | UI, events, sizing and animation loop |
| `js/main.js` | Application entry point |

## Notes

- Audio files are processed locally in the browser and are not uploaded.
- Microphone use requires permission and HTTPS or localhost.
- Browser codec support varies.
- External embeds need a network connection and may be subject to provider restrictions.

## Design

The 60-30-10 palette uses deep ink for the page, blue-green surfaces for panels, and a warm accent for actions and visualization. Focus indicators, keyboard shortcuts, semantic labels and responsive controls are included.

## License

MIT.
