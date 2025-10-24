// Background Music System using Web Audio API
// Procedurally generated music for the battle game

class MusicSystem {
    constructor() {
        this.audioContext = null;
        this.masterGain = null;
        this.currentTheme = null;
        this.isPlaying = false;
        this.isMuted = false;
        this.volume = 0.3;
        this.oscillators = [];
        this.scheduledNotes = [];
        this.startTime = 0;
        this.currentBar = 0;
    }

    initialize() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.masterGain = this.audioContext.createGain();
            this.masterGain.connect(this.audioContext.destination);
            this.masterGain.gain.value = this.volume;
            return true;
        } catch (e) {
            console.warn('Web Audio API not supported', e);
            return false;
        }
    }

    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        if (this.masterGain && !this.isMuted) {
            this.masterGain.gain.value = this.volume;
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.masterGain) {
            this.masterGain.gain.value = this.isMuted ? 0 : this.volume;
        }
        return this.isMuted;
    }

    stop() {
        this.isPlaying = false;
        this.oscillators.forEach(osc => {
            try {
                osc.stop();
            } catch (e) {}
        });
        this.oscillators = [];
        this.scheduledNotes = [];
    }

    // Play a single note
    playNote(frequency, duration, time, waveType = 'sine', volume = 0.3) {
        if (!this.audioContext || this.isMuted) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.type = waveType;
        oscillator.frequency.value = frequency;
        
        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(volume, time + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, time + duration);
        
        oscillator.connect(gainNode);
        gainNode.connect(this.masterGain);
        
        oscillator.start(time);
        oscillator.stop(time + duration);
        
        this.oscillators.push(oscillator);
        
        // Clean up old oscillators
        oscillator.onended = () => {
            const index = this.oscillators.indexOf(oscillator);
            if (index > -1) {
                this.oscillators.splice(index, 1);
            }
        };
    }

    // Menu Theme - Upbeat and inviting
    playMenuTheme() {
        if (!this.audioContext) {
            if (!this.initialize()) return;
        }

        this.stop();
        this.currentTheme = 'menu';
        this.isPlaying = true;
        this.startTime = this.audioContext.currentTime;
        
        const playMenuLoop = () => {
            if (!this.isPlaying || this.currentTheme !== 'menu') return;
            
            const bpm = 120;
            const beatDuration = 60 / bpm;
            const barDuration = beatDuration * 4;
            
            // C major scale - cheerful menu music
            const melody = [
                { note: 523.25, beat: 0, duration: 0.3 },    // C5
                { note: 587.33, beat: 0.5, duration: 0.3 },  // D5
                { note: 659.25, beat: 1, duration: 0.3 },    // E5
                { note: 587.33, beat: 1.5, duration: 0.3 },  // D5
                { note: 523.25, beat: 2, duration: 0.6 },    // C5
                { note: 392.00, beat: 3, duration: 0.3 },    // G4
                { note: 440.00, beat: 3.5, duration: 0.3 },  // A4
            ];
            
            // Bass line
            const bass = [
                { note: 130.81, beat: 0, duration: 0.4 },    // C3
                { note: 130.81, beat: 2, duration: 0.4 },    // C3
                { note: 196.00, beat: 1, duration: 0.4 },    // G3
                { note: 196.00, beat: 3, duration: 0.4 },    // G3
            ];
            
            const currentTime = this.audioContext.currentTime;
            
            // Play melody
            melody.forEach(note => {
                this.playNote(
                    note.note,
                    note.duration,
                    currentTime + note.beat * beatDuration,
                    'triangle',
                    0.15
                );
            });
            
            // Play bass
            bass.forEach(note => {
                this.playNote(
                    note.note,
                    note.duration,
                    currentTime + note.beat * beatDuration,
                    'sine',
                    0.2
                );
            });
            
            // Schedule next loop
            setTimeout(() => playMenuLoop(), barDuration * 1000);
        };
        
        playMenuLoop();
    }

    // Battle Theme - Intense and exciting
    playBattleTheme() {
        if (!this.audioContext) {
            if (!this.initialize()) return;
        }

        this.stop();
        this.currentTheme = 'battle';
        this.isPlaying = true;
        this.startTime = this.audioContext.currentTime;
        
        const playBattleLoop = () => {
            if (!this.isPlaying || this.currentTheme !== 'battle') return;
            
            const bpm = 140;
            const beatDuration = 60 / bpm;
            const barDuration = beatDuration * 4;
            
            // Minor scale - dramatic battle music
            const melody = [
                { note: 440.00, beat: 0, duration: 0.2 },    // A4
                { note: 493.88, beat: 0.5, duration: 0.2 },  // B4
                { note: 523.25, beat: 1, duration: 0.4 },    // C5
                { note: 587.33, beat: 1.75, duration: 0.2 }, // D5
                { note: 659.25, beat: 2, duration: 0.4 },    // E5
                { note: 587.33, beat: 2.75, duration: 0.2 }, // D5
                { note: 523.25, beat: 3, duration: 0.4 },    // C5
                { note: 440.00, beat: 3.5, duration: 0.4 },  // A4
            ];
            
            // Driving bass
            const bass = [
                { note: 110.00, beat: 0, duration: 0.3 },    // A2
                { note: 110.00, beat: 0.5, duration: 0.3 },  // A2
                { note: 110.00, beat: 1, duration: 0.3 },    // A2
                { note: 110.00, beat: 1.5, duration: 0.3 },  // A2
                { note: 130.81, beat: 2, duration: 0.3 },    // C3
                { note: 130.81, beat: 2.5, duration: 0.3 },  // C3
                { note: 146.83, beat: 3, duration: 0.3 },    // D3
                { note: 146.83, beat: 3.5, duration: 0.3 },  // D3
            ];
            
            // Rhythmic pulse
            const pulse = [
                { note: 220.00, beat: 0, duration: 0.1 },
                { note: 220.00, beat: 0.5, duration: 0.1 },
                { note: 220.00, beat: 1, duration: 0.1 },
                { note: 220.00, beat: 1.5, duration: 0.1 },
                { note: 220.00, beat: 2, duration: 0.1 },
                { note: 220.00, beat: 2.5, duration: 0.1 },
                { note: 220.00, beat: 3, duration: 0.1 },
                { note: 220.00, beat: 3.5, duration: 0.1 },
            ];
            
            const currentTime = this.audioContext.currentTime;
            
            // Play melody
            melody.forEach(note => {
                this.playNote(
                    note.note,
                    note.duration,
                    currentTime + note.beat * beatDuration,
                    'sawtooth',
                    0.12
                );
            });
            
            // Play bass
            bass.forEach(note => {
                this.playNote(
                    note.note,
                    note.duration,
                    currentTime + note.beat * beatDuration,
                    'square',
                    0.15
                );
            });
            
            // Play pulse
            pulse.forEach(note => {
                this.playNote(
                    note.note,
                    note.duration,
                    currentTime + note.beat * beatDuration,
                    'sine',
                    0.08
                );
            });
            
            // Schedule next loop
            setTimeout(() => playBattleLoop(), barDuration * 1000);
        };
        
        playBattleLoop();
    }

    // Victory Theme - Triumphant fanfare
    playVictoryTheme() {
        if (!this.audioContext) {
            if (!this.initialize()) return;
        }

        this.stop();
        this.currentTheme = 'victory';
        
        const bpm = 120;
        const beatDuration = 60 / bpm;
        
        // Victory fanfare
        const fanfare = [
            { note: 523.25, beat: 0, duration: 0.4 },    // C5
            { note: 659.25, beat: 0.5, duration: 0.4 },  // E5
            { note: 783.99, beat: 1, duration: 0.6 },    // G5
            { note: 1046.50, beat: 2, duration: 1.0 },   // C6
        ];
        
        const harmony = [
            { note: 261.63, beat: 0, duration: 0.4 },    // C4
            { note: 329.63, beat: 0.5, duration: 0.4 },  // E4
            { note: 392.00, beat: 1, duration: 0.6 },    // G4
            { note: 523.25, beat: 2, duration: 1.0 },    // C5
        ];
        
        const currentTime = this.audioContext.currentTime;
        
        fanfare.forEach(note => {
            this.playNote(
                note.note,
                note.duration,
                currentTime + note.beat * beatDuration,
                'triangle',
                0.2
            );
        });
        
        harmony.forEach(note => {
            this.playNote(
                note.note,
                note.duration,
                currentTime + note.beat * beatDuration,
                'sine',
                0.15
            );
        });
    }

    // Defeat Theme - Somber
    playDefeatTheme() {
        if (!this.audioContext) {
            if (!this.initialize()) return;
        }

        this.stop();
        this.currentTheme = 'defeat';
        
        const bpm = 80;
        const beatDuration = 60 / bpm;
        
        // Descending progression
        const melody = [
            { note: 440.00, beat: 0, duration: 0.6 },    // A4
            { note: 392.00, beat: 1, duration: 0.6 },    // G4
            { note: 349.23, beat: 2, duration: 0.6 },    // F4
            { note: 329.63, beat: 3, duration: 1.0 },    // E4
        ];
        
        const currentTime = this.audioContext.currentTime;
        
        melody.forEach(note => {
            this.playNote(
                note.note,
                note.duration,
                currentTime + note.beat * beatDuration,
                'sine',
                0.15
            );
        });
    }
}

// Global music system instance
const musicSystem = new MusicSystem();

// Auto-initialize on first user interaction
document.addEventListener('click', function initMusic() {
    if (!musicSystem.audioContext) {
        musicSystem.initialize();
    }
}, { once: true });

