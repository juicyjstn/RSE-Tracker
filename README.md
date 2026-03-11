# RSE Tracker

A Pokédex tracker for **Pokémon Ruby, Sapphire, and Emerald**.

Track which Pokémon you've caught across the Hoenn and National Pokédex, with full encounter data, evolution chains, learnsets, and version exclusivity information.

## Features

- **Hoenn + National Dex** — All 135 Hoenn Pokémon (#252–#386) plus Gen 1–2 Pokémon accessible in RSE
- **Catch tracking** — Persistent across sessions via localStorage
- **Version filter** — Filter by Ruby, Sapphire, or Emerald exclusives
- **Encounter data** — Wild locations, methods, levels, and encounter rates
- **Evolution chains** — Visual chain navigator, click to jump between forms
- **Learnsets** — Level-up, TM/HM, Move Tutor, and Egg moves
- **Pokédex entries** — Flavor text from Ruby, Sapphire, and Emerald
- **Base stats** — Bar chart with BST
- **Filters** — Type, location, egg group (multi-select), version, caught status, sort
- **Dark mode** — Toggled and persisted

## Tech Stack

- React 18 + Vite
- Zustand (state management)
- Tailwind CSS v4
- Data from [PokéAPI](https://pokeapi.co/)

## Live Demo

[https://juicyjstn.github.io/RSE-Tracker/](https://juicyjstn.github.io/RSE-Tracker/)

## Development

```bash
npm install
npm run dev
```

### Regenerate Pokédex data

```bash
npm run fetch-data
```

This fetches from PokéAPI and writes `src/data/rse-pokemon.json`. Takes several minutes due to rate limiting.
