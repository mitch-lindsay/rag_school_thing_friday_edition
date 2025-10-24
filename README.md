# 🎮 Creature Battle Simulator

**A fully 3D browser-based Pokemon-like battle game!**

![Version](https://img.shields.io/badge/version-5.0-blue)
![Platform](https://img.shields.io/badge/platform-web-brightgreen)
![Players](https://img.shields.io/badge/players-1--2-orange)
![3D](https://img.shields.io/badge/3D-WebGL-purple)

---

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

---

## 🚀 Quick Start

### Just Play!
```bash
# Open index.html in your browser
# or run a local server:
python3 -m http.server 8000
# Then visit: http://localhost:8000
```

### Controls
- **Left-click + drag**: Rotate camera around arena
- **Right-click + drag**: Pan camera
- **Mouse wheel**: Zoom in/out
- **Click moves**: Attack during battle!

---

## 📚 Documentation

All documentation is in the [`/docs`](docs/) folder:

### Getting Started
- **[Quick Start Guide](docs/QUICK_START.md)** - Get up and running fast
- **[Main Documentation](docs/README.md)** - Complete game documentation
- **[Creature Encyclopedia](docs/CREATURES.md)** - All 25+ creatures with stats

### Features
- **[3D System Guide](docs/3D_README.md)** - How the 3D graphics work
- **[Camera Controls](docs/CAMERA_CONTROLS.md)** - Interactive camera guide
- **[Two Player Mode](docs/TWO_PLAYER_README.md)** - Local multiplayer guide
- **[Music System](docs/MUSIC_README.md)** - Background music details
- **[Graphics](docs/GRAPHICS_README.md)** - Character art documentation
- **[Battle Effects](docs/BATTLE_EFFECTS_README.md)** - Visual effects guide

### Updates & History
- **[Version History](docs/VERSION_HISTORY.md)** - Complete changelog
- **[3D Update Notes](docs/3D_UPDATE.md)** - v5.0 3D system
- **[Music Update](docs/MUSIC_UPDATE.md)** - v4.5 music system
- **[All Updates](docs/UPDATE_NOTES.md)** - General updates

---

## 📁 Project Structure

```
school_thing_friday_edition/
├── index.html              # Main game file
├── game.js                 # Game logic & 2-player mode
├── scene3d.js              # 3D battle system (Three.js)
├── creature-graphics.js    # SVG character designs
├── battle-effects.js       # 2D effects (supplementary)
├── music.js                # Procedural music system
└── docs/                   # 📚 All documentation
    ├── README.md           # Complete documentation
    ├── QUICK_START.md      # Quick start guide
    ├── 3D_README.md        # 3D system guide
    ├── CAMERA_CONTROLS.md  # Camera controls
    ├── CREATURES.md        # Creature encyclopedia
    └── ... (more docs)
```

---

## 🎮 How to Play

1. **Open the game** in your browser
2. **Select game mode**: Single Player or Two Player
3. **Choose your creature** from 25+ options
4. **Battle!** Select moves to defeat your opponent
5. **Control camera** by dragging to see the action from any angle

---

## 🎯 Game Types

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

---

## 🎨 Technical Stack

- **Frontend**: Pure HTML/CSS/JavaScript
- **3D Graphics**: Three.js r128 + WebGL
- **Audio**: Web Audio API (procedural music)
- **Controls**: OrbitControls for camera
- **No Dependencies**: Just open and play!
- **No Build Process**: Direct browser execution

---

## 🌟 Version 5.0 Highlights

This is **Version 5.0** - The 3D Revolution!

- Complete 3D battle system with WebGL
- Interactive camera with orbit controls
- 3D creature models with type-specific features
- Immersive 3D arenas with dynamic environments
- Advanced lighting with real-time shadows
- Physics-based particle effects
- Procedurally generated background music
- Local 2-player mode

See [Version History](docs/VERSION_HISTORY.md) for complete changelog.

---

## 🏆 Credits

- **Original Concept**: Pokemon-inspired battle system
- **3D Graphics**: Custom Three.js implementation
- **Music System**: Procedural Web Audio API synthesis
- **Implementation**: Pure HTML/CSS/JavaScript

All content is 100% original and copyright-free!

---

## 📖 Learn More

- Start playing: Just open `index.html`!
- Read the docs: Check out [`/docs`](docs/)
- Quick start: See [QUICK_START.md](docs/QUICK_START.md)

---

**Ready to battle in 3D?** 🎮🎨⚔️✨

Open `index.html` or visit http://localhost:8000 and experience the next generation of creature battles!
