# KIKO — Village Marble Game

KIKO is a third-person 3D village marble game built with React, JavaScript, Three.js and React Three Fiber.

## Current playable prototype

- React 19 + Vite + JavaScript
- Tailwind CSS 4
- Procedural 3D village compound with homes, a small shop, trees and vegetation
- Third-person character controller with keyboard movement
- Simple procedural character models with walking animation
- Marble arena with drag-to-shoot controls
- Basic rolling friction, arena boundary collisions, hole detection, score and reset

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Controls

- W / A / S / D or arrow keys — move your character
- Click and drag the gold marble backwards, then release — shoot
- Reset button — return the marble to its starting position

## Development roadmap

1. Improve the character rig, animations and customisation.
2. Refine the village art, props, terrain and ambient life.
3. Design and implement the complete local marble rules and opponent AI.
4. Add sound, menus, progression and additional village locations.
5. Introduce online systems and Supabase only after the offline game loop is solid.
