# 🎵 Background Music System

The Creature Battle Simulator features a **procedurally generated music system** using the Web Audio API. No external audio files needed!

## 🎼 Features

### Dynamic Themes
- **Menu Theme** 🏠 - Upbeat and inviting melody in C major
- **Battle Theme** ⚔️ - Intense driving rhythm in A minor
- **Victory Theme** 🏆 - Triumphant fanfare
- **Defeat Theme** 😔 - Somber descending progression

### Music Control
- **Toggle Button** in the header (🎵/🔇)
- Click to mute/unmute at any time
- Your preference persists during gameplay
- Smooth volume control

## 🔧 Technical Details

### Web Audio API
The music system uses the **Web Audio API** to generate music in real-time:
- **No files to download** - music is synthesized live
- **Low resource usage** - minimal CPU and no storage
- **Cross-browser compatible** - works in all modern browsers
- **Pure JavaScript** - no dependencies

### Waveform Types
Different instruments use different waveforms:
- **Sine waves** - Bass and harmony (smooth, mellow)
- **Triangle waves** - Melody (bright, pleasant)
- **Sawtooth waves** - Battle lead (sharp, intense)
- **Square waves** - Battle bass (punchy, electronic)

### Music Structure
Each theme consists of:
- **Melody** - Main musical line
- **Bass** - Low-frequency foundation
- **Harmony** - Supporting tones
- **Rhythm** - Pulse and timing

## 🎹 Themes Breakdown

### Menu Theme (120 BPM)
```
Key: C Major
Mood: Cheerful, inviting
Structure: 4-beat loop
Instruments: Triangle (melody) + Sine (bass)
Notes: C5-D5-E5-D5-C5-G4-A4
```

### Battle Theme (140 BPM)
```
Key: A Minor
Mood: Intense, dramatic
Structure: 4-beat loop with pulse
Instruments: Sawtooth (melody) + Square (bass) + Sine (pulse)
Notes: A4-B4-C5-D5-E5-D5-C5-A4
```

### Victory Theme (120 BPM)
```
Key: C Major
Mood: Triumphant
Structure: One-time fanfare
Instruments: Triangle (high) + Sine (harmony)
Notes: C5-E5-G5-C6 (ascending arpeggio)
```

### Defeat Theme (80 BPM)
```
Key: A Minor
Mood: Somber
Structure: One-time progression
Instruments: Sine (melody)
Notes: A4-G4-F4-E4 (descending)
```

## 🎮 User Experience

### Auto-Play Handling
Modern browsers restrict auto-play audio. The system handles this gracefully:
1. Music initializes on **first user click**
2. No annoying pop-ups or errors
3. Seamless integration with gameplay
4. Works across all major browsers

### Volume Settings
- Default volume: 30% (not overwhelming)
- Smooth fade-ins and fade-outs
- No harsh audio transitions
- Balanced with sound effects (future feature)

### Performance
- **Lightweight**: ~10KB uncompressed
- **Efficient**: Minimal CPU usage
- **Smooth**: No lag or stuttering
- **Scalable**: Handles multiple oscillators

## 🔨 How It Works

### MusicSystem Class
```javascript
class MusicSystem {
    constructor()        // Initialize system
    initialize()         // Setup Web Audio context
    playNote()          // Play a single note
    playMenuTheme()     // Loop menu music
    playBattleTheme()   // Loop battle music
    playVictoryTheme()  // Play victory fanfare
    playDefeatTheme()   // Play defeat music
    toggleMute()        // Mute/unmute
    setVolume()         // Adjust volume
    stop()              // Stop all music
}
```

### Integration Points
The music system triggers automatically:
1. **Menu loaded** → Menu theme plays
2. **Battle starts** → Battle theme plays
3. **Player wins** → Victory fanfare
4. **Player loses** → Defeat music
5. **Return to menu** → Menu theme resumes

## 🎨 Customization

Want to modify the music? Edit `music.js`:

### Change Tempo
```javascript
const bpm = 120; // Increase for faster, decrease for slower
```

### Change Notes
```javascript
// Note frequencies (Hz)
const melody = [
    { note: 523.25, beat: 0, duration: 0.3 },  // C5
    { note: 587.33, beat: 0.5, duration: 0.3 }, // D5
    // Add more notes...
];
```

### Change Waveforms
```javascript
// Options: 'sine', 'square', 'sawtooth', 'triangle'
this.playNote(frequency, duration, time, 'triangle', volume);
```

### Adjust Volume
```javascript
musicSystem.setVolume(0.5); // 0.0 to 1.0
```

## 📝 Notes for Developers

### Adding New Themes
To add a new theme:
1. Create a new method in `MusicSystem` class
2. Define melody, bass, and harmony arrays
3. Set appropriate BPM and duration
4. Call `playNote()` for each note
5. Add looping logic if needed

Example:
```javascript
playCustomTheme() {
    if (!this.audioContext) {
        if (!this.initialize()) return;
    }
    this.stop();
    this.currentTheme = 'custom';
    
    const bpm = 100;
    const beatDuration = 60 / bpm;
    
    const melody = [
        { note: 440.00, beat: 0, duration: 0.4 },
        // More notes...
    ];
    
    melody.forEach(note => {
        this.playNote(
            note.note,
            note.duration,
            this.audioContext.currentTime + note.beat * beatDuration,
            'sine',
            0.2
        );
    });
}
```

### Browser Compatibility
✅ Chrome/Edge 34+
✅ Firefox 25+
✅ Safari 14.1+
✅ Opera 21+
✅ Mobile browsers (iOS Safari 14.5+, Chrome Android)

### Fallback
If Web Audio API is not supported:
- System fails gracefully
- No errors shown to user
- Game remains fully playable
- Console warning only

## 🎯 Future Enhancements

Potential additions:
- [ ] Sound effects for attacks
- [ ] Volume slider
- [ ] Music track selection
- [ ] Custom user tracks
- [ ] Spatial audio for attacks
- [ ] More theme variations
- [ ] Type-specific battle themes

## 🐛 Troubleshooting

**Music not playing?**
1. Check if JavaScript is enabled
2. Try clicking anywhere on the page first
3. Check browser console for errors
4. Ensure audio isn't blocked by browser settings

**Music sounds wrong?**
1. Check if other tabs are playing audio
2. Try refreshing the page
3. Check system audio settings
4. Try a different browser

**Performance issues?**
1. Music uses minimal resources
2. If lagging, try muting temporarily
3. Close other browser tabs
4. Check CPU usage of other apps

## 📚 Resources

Learn more about Web Audio API:
- [MDN Web Docs - Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Web Audio API Specification](https://www.w3.org/TR/webaudio/)
- [Musical Note Frequencies](https://pages.mtu.edu/~suits/notefreqs.html)

---

**Enjoy the soundtrack!** 🎵⚔️✨

*The music system is designed to enhance your gaming experience without being intrusive. Toggle it on or off as you prefer!*

