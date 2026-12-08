# Pixel Home

A 16-bit, top-down dashboard of your house, driven by Home Assistant. Lights glow,
doors open, people and pets walk around, and the quest log keeps score.

It's two files: `index.html` (the app) and `house.js` (your house). It opens with a
sample house in demo mode, so you can play with it before connecting anything.

## Download

Click the green **Code** button at the top of this page → **Download ZIP**, then unzip it.
Or with git: `git clone https://github.com/Benny79/pixel-home.git`

## What's inside

| File | What it is |
|---|---|
| `index.html` | The whole app. You normally never edit it. |
| `house.js` | The starter house: rooms, furniture, devices, people, pets, yard, solar. Replace or edit this. |
| `automations/` | Example Home Assistant automations, written as guides to copy and edit. |
| `Prompt.md` | A prompt to paste into Claude so it can set all this up for your house. |
| `LICENSE` | MIT. |

## Try it first

Double-click `index.html` and it opens in your browser in demo mode with the sample house.

## Install on Home Assistant

1. Copy the `pixel-home` folder into `/config/www/` on your Home Assistant
   (with the File editor, Samba share or Studio Code Server add-on), so you have
   `/config/www/pixel-home/index.html`. If `www` didn't exist before, restart Home Assistant.
2. Open `http://<your-home-assistant>:8123/local/pixel-home/index.html`.
3. Optional: add it to the sidebar with **Settings → Dashboards → Add dashboard → Webpage**,
   URL `/local/pixel-home/index.html`.

> Only put the `pixel-home` folder in `www`. Everything under `www` can be opened
> without logging in. The page itself holds no data; it needs your token to see anything.

## Connect

1. In Home Assistant, click your profile picture (bottom left) → **Security** tab →
   **Long-lived access tokens** → **Create token**. Copy it; it's shown once.
2. In Pixel Home, click **Setup**, enter your address with `http://`
   (e.g. `http://192.168.1.50:8123`) and paste the token. Click **Connect**.

The token stays in that browser only. Each screen (tablet, TV, laptop) needs it once.
If Home Assistant restarts, the dashboard reconnects on its own.

## Make it your house

You can mix all three of these:

- **Build mode** (button at the top): drag, resize, rename and recolour rooms, add
  walls, doors and windows, furniture, vehicles and seasonal decorations, and place your real
  devices from the **Smart** tab. Everything you change is saved to your Home Assistant
  user profile, so every screen you sign in on gets the same map.
- **Start blank**: Setup → Start blank clears the map so you can draw from scratch.
  Setup → Import layout → *Reset to original* brings the starter house back.
- **Replace `house.js`**: the file is commented line by line. People, pets, the yard,
  solar panels, weather and Wi-Fi are only set here. The easiest way is to give Claude
  `house.js`, a photo or sketch of your floor plan, and your entity list (see `Prompt.md`).

Back up your map with **Setup → Export layout** (and restore with Import layout).

> Rooms, doors, furniture and devices in `house.js` are only the starting map. Once you
> save a map, it takes priority. To load an edited `house.js` map, use Setup → Import
> layout → *Reset to original* (this replaces your saved map). People, pets, yard,
> solar, weather and Wi-Fi changes in `house.js` apply on the next reload.

## Features

- 16 px per foot pixel art: hand-drawn floors, yard, furniture, vehicles; people, pets and icons upscaled with Scale2x.
- Floors: basement, main, upstairs, attic, roof (with solar panels per microinverter).
- Lights, switches, plugs, thermostats, motion/occupancy, locks, doors and windows,
  cameras and doorbells, speakers and TVs. Tap anything to control it.
- **Party**: people (Home Assistant `person` entities, or phone on Wi-Fi), pets,
  vehicles home/away. Anything simulated is tagged `DEMO`.
- **Pets**: walk between rooms through doors and up stairs. They follow habits you set
  until you link a room-level tracker.
- **Vehicles**: shown parked or as a dashed outline when away. Link any `device_tracker`,
  `person` or `binary_sensor`.
- **Temp** and **Power** views tint each room. **Replay** scrubs back through today.
- **Energy**: solar, home use, grid, and appliance alerts (washer done, etc.).
- **Jukebox**: search and play music via Music Assistant / Spotify / Alexa, with speaker groups.
- **Holiday lights**: buttons from a "Holiday Presets" section on any of your dashboards.
- **Seasonal** build tab: trees, wreaths, garland, inflatables. Link them to a smart plug
  and they light up when it's on. They show automatically from the day after Thanksgiving
  to January 6.
- Utility pole: shows internet and power outages.
- **Electrical panel**: tap it for a pixel breaker panel; each breaker has a number, amps,
  poles, type (standard / GFCI / AFCI / dual / surge) and circuit name. Give switches,
  outlets and lights a **Breaker #** in Build and they're listed under their breaker.
- **Generator transfer switch** (Gentran-style, circuits A–F): link each circuit to a panel
  breaker to see which devices are backed up; set Line / Off / Generator by hand.
- **Walls**: add, drag, stretch, turn and delete wall segments; untick any side of a room
  to open it up. Doors, double doors, sliders, doorways (single and double) and windows.
- **Weather**: drifting cloud shadows on cloudy and rainy days, rain and snow.
- Auto-updates: when `index.html` changes on the server, open screens reload themselves.

## Hardware that works well

- **People**: the Home Assistant Companion app on each phone.
- **Pets and vehicles indoors/at home**: [Bermuda BLE Trilateration](https://github.com/agittins/bermuda)
  with a few ESP32 Bluetooth proxies (ESPHome) and small BLE beacon tags (collar tags,
  keychain tags). Bermuda reports the room (area) each tag is in. Name your Home
  Assistant areas the same as your rooms on the map.
- **Garage doors**: ratgdo32 / ratgdo32 disco or Konnected GDO blaQ (local control;
  the disco adds vehicle-present detection, one parking spot per board). Built-in
  opener cameras aren't supported by Home Assistant.
- **Light switches**: any Z-Wave / Zigbee / Matter switch. Switches with power metering
  feed the Power view.
- **Plugs with power monitoring**: appliance alerts and decoration lights.
- **Solar**: the Enphase Envoy integration gives per-panel output.

## Updating

Copy a new `index.html` over the old one. Open screens reload on their own within a few
minutes. Your map is not stored in the file, so it survives updates. If a browser keeps an
old `house.js`, open the page once with `?v=2` (any new number) on the end.

## Example automations

See `automations/`. Each file explains what it does and what to change:

- `christmas-lights.yaml`: holiday lights on at dusk (earlier when gloomy), off at midnight,
  on again 6 AM to sunrise, on when snowing, all day Dec 24–25, only in season.
- `appliance-done.yaml`: phone notification when the washer finishes.

## License

MIT, see `LICENSE`. The embedded pixel fonts (Silkscreen and VT323) are under the SIL Open Font License.
