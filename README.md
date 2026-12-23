# KIKO — Village Marble Game

KIKO is a third-person 3D village marble game built with React, JavaScript, Three.js and React Three Fiber.

## Current prototype

- React 19 + Vite + JavaScript
- Tailwind CSS 4
- Procedural 3D village compound with homes, a small shop, trees and vegetation
- Original code-built KIKO character prototypes for child, teen and adult age groups
- African-inspired hairstyles, expressive facial details, village clothing, footwear and accessories
- Shared articulated character movement with walk, run and crouched marble-playing poses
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
- Press E — toggle the crouched marble-playing stance
- Click and drag the gold marble backwards, then release — shoot
- Reset button — return the marble to its starting position

## Character system

KIKO's first original character pass is built directly in the project, so the character prototypes no longer depend on the external mannequin model host. Children, teenagers and adults use a shared visual language with age-adjusted proportions and different hairstyles, clothing palettes and accessories.

The current crouch is an early procedural gameplay pose. The next animation pass should refine the weight shift, knee placement, hand reaching toward the ground, marble aiming and finger-flick action. The models are still an art prototype; they are not yet final production-quality sculpted and textured assets.

## Development roadmap

1. Refine original character modelling, facial variety, clothing detail and the marble-playing animation.
2. Refine village art, props, terrain and ambient life.
3. Design and implement complete local marble rules and opponent AI.
4. Add sound, menus, progression and additional village locations.
5. Introduce online systems and Supabase only after the offline game loop is solid.
