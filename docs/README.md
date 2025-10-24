# Creature Battle Simulator 🎮⚔️

**A browser-based Pokemon-like battle game with anime-style graphics!**

![Version](https://img.shields.io/badge/version-4.0-blue)
![Platform](https://img.shields.io/badge/platform-web-brightgreen)
![Players](https://img.shields.io/badge/players-1--2-orange)

## 🌟 Overview

Battle with 25+ unique creatures in an immersive browser-based arena! Features anime-style graphics, dynamic backgrounds, explosive attack animations, and local 2-player mode.

## ✨ Key Features

- 🎮 **Full 3D Battle System** - Real-time 3D graphics powered by Three.js & WebGL
- 🎥 **Interactive Camera Controls** - Click and drag to rotate, zoom, and pan!
- 👥 **Two Player Mode** - Battle friends locally on the same device
- 🎵 **Dynamic Background Music** - Procedurally generated soundtracks using Web Audio API
- 🎨 **3D Creature Models** - Type-specific 3D models with unique features
- 🏟️ **5 Immersive 3D Arenas** - Fire, Water, Ice, Rock, and Grass environments
- ⚡ **3D Attack Animations** - Creatures lunge, shake, and particle effects burst
- 💚 **Extended Battles** - 2x HP for strategic gameplay
- 💡 **Advanced Lighting** - Realistic shadows and multiple light sources
- 📱 **Fully Responsive** - Works on desktop and mobile with WebGL support

## 🚀 Quick Start

### Option 1: Direct Play (Easiest)
```bash
# Just double-click index.html
# Game opens in your browser immediately!
```

### Option 2: Local Server (Recommended)
```bash
cd school_thing_friday_edition
python3 -m http.server 8000
# Open http://localhost:8000 in your browser
```

## 🎮 How to Play

### Single Player
1. Click **"⚔️ Single Player (vs AI)"**
2. Choose your creature
3. Select moves to battle the AI
4. Win by defeating the opponent!

### Two Player
1. Click **"👥 Two Player (Local)"**
2. Player 1 chooses creature
3. Player 2 chooses creature
4. Take turns selecting moves
5. May the best trainer win!

## 🔥 Creature Types

- **Fire** 🔥 - Strong vs Grass, Ice, Steel
- **Water** 💧 - Strong vs Fire, Rock
- **Grass** 🌿 - Strong vs Water, Rock
- **Electric** ⚡ - Strong vs Water, Flying
- **Ice** ❄️ - Strong vs Grass, Flying
- **Rock** 🪨 - Strong vs Fire, Ice, Flying
- **Flying** 🦅 - Strong vs Grass
- **Psychic** 🧠 - Strong vs Fighting
- **Dark** 🌑 - Strong vs Psychic
- **Steel** 🔩 - Strong vs Ice, Rock

## 📁 Project Structure

```
school_thing_friday_edition/
├── index.html                    # Main game file
├── game.js                       # Game logic & 2-player mode
├── scene3d.js                    # 3D battle system (Three.js)
├── creature-graphics.js          # SVG character designs
├── battle-effects.js             # 2D effects (supplementary)
├── music.js                      # Procedural music system
└── docs/                         # All documentation
    ├── README.md                 # This file - main docs
    ├── QUICK_START.md            # Quick start guide
    ├── 3D_README.md              # 3D system documentation
    ├── CAMERA_CONTROLS.md        # Camera controls guide
    ├── TWO_PLAYER_README.md      # 2-player guide
    ├── MUSIC_README.md           # Music system docs
    ├── CREATURES.md              # Complete creature encyclopedia
    ├── GRAPHICS_README.md        # Character design docs
    ├── BATTLE_EFFECTS_README.md  # Visual effects docs
    └── VERSION_HISTORY.md        # Complete changelog
```

## 🎨 Technical Highlights

- **Three.js & WebGL** - Real-time 3D graphics rendering
- **Procedural Generation** - Music and 3D models created in real-time
- **Hardware Accelerated** - GPU-powered rendering and animations
- **Advanced Lighting** - Dynamic shadows and multiple light sources
- **Particle Physics** - Realistic attack effects with gravity
- **Modular Design** - Clean separation of concerns
- **No Build Process** - Just open and play!

## 🎯 Game Mechanics

### Battle System
- Turn-based combat
- Speed determines attack order
- Type effectiveness (2x or 0.5x damage)
- Critical hits (6.25% chance, 1.5x damage)
- HP bars with color indicators

### Damage Calculation
```
Base Damage = (Move Power × Attacker's Attack) / (Defender's Defense × 2)
Final Damage = Base × Type Effectiveness × Random(0.85-1.0) × Critical
```

## 📊 Stats

- **25+ Creatures** across 10 types
- **30+ Unique Moves** with varying power/accuracy
- **6 Battle Arenas** matched to creature types
- **10 Attack Animation Types** - one per element
- **Average Battle**: 8-12 turns
- **HP Range**: 140-240 per creature

## 🏆 Top Creatures

| Category | Creature | Type | Stat |
|----------|----------|------|------|
| **Highest Attack** | Nightbeast | Dark | 110 |
| **Best Defense** | Ironclad | Steel | 125 |
| **Fastest** | Skyhawk | Flying | 120 |
| **Most HP** | Volcanoth | Fire | 240 |

## 🔧 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Mobile browsers

## 📖 Documentation

All documentation files are in this `/docs` folder:

- **[QUICK_START.md](QUICK_START.md)** - Get started quickly
- **[3D_README.md](3D_README.md)** - 3D system guide
- **[CAMERA_CONTROLS.md](CAMERA_CONTROLS.md)** - Interactive camera
- **[TWO_PLAYER_README.md](TWO_PLAYER_README.md)** - Multiplayer guide
- **[MUSIC_README.md](MUSIC_README.md)** - Music system details
- **[CREATURES.md](CREATURES.md)** - All creature stats
- **[GRAPHICS_README.md](GRAPHICS_README.md)** - Art & design
- **[BATTLE_EFFECTS_README.md](BATTLE_EFFECTS_README.md)** - Visual effects
- **[VERSION_HISTORY.md](VERSION_HISTORY.md)** - Changelog

## 🎉 Version History

- **v5.0** - Full 3D Battle System (Three.js, WebGL)
- **v4.5** - Background Music
- **v4.1** - Backend Cleanup (Web-only)
- **v4.0** - Two Player Mode
- **v3.5** - Extended battles & natural field display
- **v3.0** - Battle arenas & attack animations
- **v2.0** - Anime-style graphics
- **v1.0** - Initial release

## 🤝 Contributing

This is an educational project. Feel free to:
- Fork and modify
- Create your own creatures
- Add new features
- Share improvements

## 📝 License

Educational/Entertainment project. All content is original and copyright-free.

## 🙏 Credits

- **Game Design**: Pokemon-inspired mechanics
- **Character Art**: Custom anime-style SVG illustrations
- **Battle Effects**: Original particle systems
- **Implementation**: Pure HTML/CSS/JavaScript

---

**Ready to battle?** 🎮

Open `index.html` or visit http://localhost:8000 and start your journey!

*May the best trainer win!* ⚔️✨

