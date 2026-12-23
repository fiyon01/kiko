# KIKO — Village Marble Game

KIKO is a third-person 3D village marble game built with React, JavaScript, Three.js and React Three Fiber.

## Current playable prototype

- React 19 + Vite + JavaScript
- Tailwind CSS 4
- Procedural 3D village compound with homes, a small shop, trees and vegetation
- Third-person character controller with keyboard movement
- Rigged GLB humanoid characters (male and female variants) with skeletal idle, walk and run clips
- Shift-to-run movement and an E-key kneeling pose for the marble-playing stance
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
- Hold Shift while moving — run
- Press E — toggle the kneeling / playing stance
- Click and drag the gold marble backwards, then release — shoot
- Reset button — return the marble to its starting position

## Development roadmap

1. Improve the character rig, animations and customisation.
2. Refine the village art, props, terrain and ambient life.
3. Design and implement the complete local marble rules and opponent AI.
4. Add sound, menus, progression and additional village locations.
5. Introduce online systems and Supabase only after the offline game loop is solid.

## Character asset attribution

The current rigged character prototypes use the Mannequin Man and Mannequin Woman GLB assets by vinish.dev, licensed under Creative Commons Attribution 4.0 (CC BY 4.0). The game loads these models from the creator's model host at runtime. Credit: "Mannequin Man" and "Mannequin Woman" by vinish.dev (https://vinish.dev/free-3d-models/), CC BY 4.0.

These are rigged mannequin prototypes used to establish the skeletal animation pipeline. They are not the final culturally styled KIKO village characters. The next art pass should replace them with original, age-diverse village characters while retaining a compatible rig and animation controller.
