# AsciiWave — ASCII Music Visualiser

A lightweight, browser-based music visualizer that renders real-time audio frequencies and time-domain waveforms using ASCII characters, complete with YouTube and Spotify embed support.

## Features

- **Dual ASCII Visualizers:** Renders both frequency bars (`bars.js`) and time-domain waveforms (`waves.js`) directly on an ASCII screen.
- **Multiple Audio Sources:** Supports local audio files, live microphone input, and public YouTube or Spotify embeds.
- **Customizable Themes & Preferences:** Uses CSS design tokens (`tokens.css`) and saves user preferences locally (`prefs.js`).
- **Zero Build Tools Required:** Built with vanilla HTML, CSS, and modular JavaScript.

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```
2. **Navigate to the project directory:**
   ```bash
   cd ascii-music-visualiser
   ```
3. **Run the application:**
   Open `index.html` in any modern web browser (note: microphone access requires serving via `localhost` or HTTPS).

## Configure Embeds

You can set default public YouTube or Spotify URLs by editing `config.js`:

```js
window.ASCIIWAVE_CONFIG = {
  youtubeUrl: "",
  spotifyUrl: ""
};
```

Visitors can also paste links directly into the player fields. Supported Spotify URLs include tracks, albums, playlists, episodes, and shows.

## Project Structure

| Path | Purpose |
| :--- | :--- |
| `index.html` | Page structure and controls |
| `config.js` | Optional default embed URLs |
| `css/tokens.css` | 60-30-10 palette and theme tokens |
| `css/base.css` | Reset, typography, and focus styles |
| `css/layout.css` | Page and panel layout |
| `css/visualizer.css` | ASCII screen and frequency axis |
| `css/player.css` | Controls and embed styling |
| `js/constants.js` | Audio and visualizer constants |
| `js/state.js` | Shared state and DOM references |
| `js/prefs.js` | Local preference persistence |
| `js/audio.js` | Web Audio, files, and microphone |
| `js/bars.js` | Frequency bar renderer |
| `js/waves.js` | Time-domain wave renderer |
| `js/embeds.js` | YouTube / Spotify URL parsing and embeds |
| `js/ui.js` | UI, events, wiring, and animation loop |
| `js/main.js` | Application entry point |

## Notes

- Audio files are processed locally in the browser and are not uploaded to any server.
- Embedded media providers (YouTube/Spotify) are subject to browser autoplay and cross-origin playback restrictions.

## License

This project is open-source and available under the [MIT License](LICENSE).
