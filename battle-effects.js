// Battle Arena Backgrounds and Attack Animations

// Battle Arena Backgrounds (SVG patterns)
const BATTLE_ARENAS = {
    grassland: `
        <svg class="arena-background" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
            <defs>
                <linearGradient id="sky-grass" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#87CEEB;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#90EE90;stop-opacity:1" />
                </linearGradient>
            </defs>
            <rect width="800" height="400" fill="url(#sky-grass)"/>
            <!-- Ground -->
            <ellipse cx="400" cy="350" rx="350" ry="40" fill="#7CB342" opacity="0.6"/>
            <!-- Grass patches -->
            <circle cx="150" cy="340" r="30" fill="#66BB6A" opacity="0.5"/>
            <circle cx="650" cy="350" r="35" fill="#66BB6A" opacity="0.5"/>
            <circle cx="300" cy="360" r="25" fill="#81C784" opacity="0.5"/>
            <circle cx="500" cy="355" r="28" fill="#81C784" opacity="0.5"/>
            <!-- Clouds -->
            <ellipse cx="150" cy="80" rx="40" ry="20" fill="#FFF" opacity="0.7"/>
            <ellipse cx="170" cy="85" rx="35" ry="18" fill="#FFF" opacity="0.7"/>
            <ellipse cx="650" cy="100" rx="45" ry="22" fill="#FFF" opacity="0.7"/>
            <ellipse cx="675" cy="105" rx="40" ry="20" fill="#FFF" opacity="0.7"/>
        </svg>
    `,
    
    volcano: `
        <svg class="arena-background" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
            <defs>
                <linearGradient id="sky-volcano" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#D84315;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#5D4037;stop-opacity:1" />
                </linearGradient>
                <radialGradient id="lava-glow">
                    <stop offset="0%" style="stop-color:#FF6F00;stop-opacity:0.8" />
                    <stop offset="100%" style="stop-color:#BF360C;stop-opacity:0" />
                </radialGradient>
            </defs>
            <rect width="800" height="400" fill="url(#sky-volcano)"/>
            <!-- Ground -->
            <ellipse cx="400" cy="350" rx="350" ry="40" fill="#3E2723" opacity="0.7"/>
            <!-- Lava pools -->
            <ellipse cx="200" cy="340" rx="40" ry="15" fill="#FF6F00" opacity="0.8"/>
            <ellipse cx="600" cy="350" rx="50" ry="18" fill="#FF6F00" opacity="0.8"/>
            <circle cx="200" cy="340" r="50" fill="url(#lava-glow)"/>
            <circle cx="600" cy="350" r="60" fill="url(#lava-glow)"/>
            <!-- Rocks -->
            <polygon points="100,320 130,280 160,320" fill="#424242" opacity="0.6"/>
            <polygon points="700,330 720,300 740,330" fill="#424242" opacity="0.6"/>
        </svg>
    `,
    
    ocean: `
        <svg class="arena-background" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
            <defs>
                <linearGradient id="ocean-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#4FC3F7;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#0277BD;stop-opacity:1" />
                </linearGradient>
            </defs>
            <rect width="800" height="400" fill="url(#ocean-gradient)"/>
            <!-- Waves -->
            <path d="M 0 250 Q 100 230 200 250 T 400 250 T 600 250 T 800 250 L 800 400 L 0 400 Z" 
                  fill="#039BE5" opacity="0.6"/>
            <path d="M 0 280 Q 100 260 200 280 T 400 280 T 600 280 T 800 280 L 800 400 L 0 400 Z" 
                  fill="#0288D1" opacity="0.5"/>
            <!-- Water surface -->
            <ellipse cx="400" cy="320" rx="350" ry="30" fill="#81D4FA" opacity="0.3"/>
            <!-- Bubbles -->
            <circle cx="150" cy="200" r="8" fill="#FFF" opacity="0.4"/>
            <circle cx="300" cy="180" r="10" fill="#FFF" opacity="0.3"/>
            <circle cx="650" cy="220" r="7" fill="#FFF" opacity="0.4"/>
            <circle cx="500" cy="190" r="9" fill="#FFF" opacity="0.35"/>
        </svg>
    `,
    
    cave: `
        <svg class="arena-background" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
            <defs>
                <radialGradient id="cave-light">
                    <stop offset="0%" style="stop-color:#616161;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#212121;stop-opacity:1" />
                </radialGradient>
            </defs>
            <rect width="800" height="400" fill="url(#cave-light)"/>
            <!-- Ground -->
            <ellipse cx="400" cy="350" rx="350" ry="40" fill="#424242" opacity="0.8"/>
            <!-- Stalactites -->
            <polygon points="150,0 140,80 160,80" fill="#546E7A" opacity="0.7"/>
            <polygon points="350,0 340,60 360,60" fill="#546E7A" opacity="0.7"/>
            <polygon points="550,0 540,70 560,70" fill="#546E7A" opacity="0.7"/>
            <polygon points="700,0 690,50 710,50" fill="#546E7A" opacity="0.7"/>
            <!-- Rocks -->
            <ellipse cx="150" cy="340" rx="45" ry="25" fill="#37474F" opacity="0.6"/>
            <ellipse cx="650" cy="345" rx="50" ry="28" fill="#37474F" opacity="0.6"/>
            <!-- Crystals (glowing) -->
            <polygon points="200,300 190,330 210,330" fill="#9C27B0" opacity="0.6"/>
            <polygon points="600,310 590,335 610,335" fill="#9C27B0" opacity="0.6"/>
        </svg>
    `,
    
    storm: `
        <svg class="arena-background" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
            <defs>
                <linearGradient id="storm-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#37474F;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#607D8B;stop-opacity:1" />
                </linearGradient>
            </defs>
            <rect width="800" height="400" fill="url(#storm-sky)"/>
            <!-- Ground -->
            <ellipse cx="400" cy="350" rx="350" ry="40" fill="#455A64" opacity="0.7"/>
            <!-- Dark clouds -->
            <ellipse cx="200" cy="100" rx="80" ry="40" fill="#263238" opacity="0.8"/>
            <ellipse cx="250" cy="110" rx="70" ry="35" fill="#263238" opacity="0.8"/>
            <ellipse cx="600" cy="80" rx="90" ry="45" fill="#263238" opacity="0.8"/>
            <ellipse cx="650" cy="90" rx="75" ry="38" fill="#263238" opacity="0.8"/>
            <!-- Lightning -->
            <path d="M 220 140 L 200 180 L 215 180 L 195 230" stroke="#FDD835" stroke-width="3" fill="none" opacity="0.8"/>
            <path d="M 630 130 L 615 170 L 628 170 L 612 215" stroke="#FDD835" stroke-width="3" fill="none" opacity="0.8"/>
            <!-- Rain -->
            <line x1="150" y1="150" x2="145" y2="180" stroke="#B0BEC5" stroke-width="1" opacity="0.6"/>
            <line x1="350" y1="160" x2="345" y2="190" stroke="#B0BEC5" stroke-width="1" opacity="0.6"/>
            <line x1="550" y1="155" x2="545" y2="185" stroke="#B0BEC5" stroke-width="1" opacity="0.6"/>
            <line x1="700" y1="165" x2="695" y2="195" stroke="#B0BEC5" stroke-width="1" opacity="0.6"/>
        </svg>
    `,
    
    arctic: `
        <svg class="arena-background" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
            <defs>
                <linearGradient id="arctic-sky" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#B3E5FC;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#E1F5FE;stop-opacity:1" />
                </linearGradient>
            </defs>
            <rect width="800" height="400" fill="url(#arctic-sky)"/>
            <!-- Ground (snow) -->
            <ellipse cx="400" cy="350" rx="350" ry="40" fill="#ECEFF1" opacity="0.9"/>
            <!-- Ice formations -->
            <polygon points="150,300 130,250 170,300" fill="#B0BEC5" opacity="0.7"/>
            <polygon points="650,310 635,270 665,310" fill="#B0BEC5" opacity="0.7"/>
            <!-- Snowflakes -->
            <circle cx="200" cy="100" r="3" fill="#FFF" opacity="0.8"/>
            <circle cx="400" cy="80" r="3" fill="#FFF" opacity="0.8"/>
            <circle cx="600" cy="120" r="3" fill="#FFF" opacity="0.8"/>
            <circle cx="300" cy="150" r="2.5" fill="#FFF" opacity="0.7"/>
            <circle cx="500" cy="130" r="2.5" fill="#FFF" opacity="0.7"/>
        </svg>
    `
};

// Get arena based on creature types or random
function getArenaBackground(playerType, opponentType) {
    const typeArenaMap = {
        'Fire': 'volcano',
        'Water': 'ocean',
        'Grass': 'grassland',
        'Electric': 'storm',
        'Ice': 'arctic',
        'Rock': 'cave',
        'Flying': 'storm',
        'Psychic': 'cave',
        'Dark': 'cave',
        'Steel': 'cave'
    };
    
    // Prefer player's type, fallback to opponent, or grassland default
    const arena = typeArenaMap[playerType] || typeArenaMap[opponentType] || 'grassland';
    return BATTLE_ARENAS[arena];
}

// Attack Animation Effects
function createAttackEffect(moveType, targetElement) {
    const container = document.createElement('div');
    container.className = 'attack-effect-container';
    container.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 100;
    `;
    
    const arena = document.querySelector('.battle-arena');
    arena.style.position = 'relative';
    arena.appendChild(container);
    
    // Get target position
    const targetRect = targetElement.getBoundingClientRect();
    const arenaRect = arena.getBoundingClientRect();
    const x = targetRect.left - arenaRect.left + targetRect.width / 2;
    const y = targetRect.top - arenaRect.top + targetRect.height / 2;
    
    // Create effect based on move type
    switch(moveType) {
        case 'Fire':
            createFireEffect(container, x, y);
            break;
        case 'Water':
            createWaterEffect(container, x, y);
            break;
        case 'Grass':
            createGrassEffect(container, x, y);
            break;
        case 'Electric':
            createElectricEffect(container, x, y);
            break;
        case 'Ice':
            createIceEffect(container, x, y);
            break;
        case 'Rock':
            createRockEffect(container, x, y);
            break;
        case 'Flying':
            createFlyingEffect(container, x, y);
            break;
        case 'Psychic':
            createPsychicEffect(container, x, y);
            break;
        case 'Dark':
            createDarkEffect(container, x, y);
            break;
        case 'Steel':
            createSteelEffect(container, x, y);
            break;
        default:
            createGenericEffect(container, x, y);
    }
    
    // Remove effect after animation
    setTimeout(() => {
        container.remove();
    }, 1500);
}

function createFireEffect(container, x, y) {
    // Create multiple fire particles
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        const size = 10 + Math.random() * 20;
        const angle = Math.random() * Math.PI * 2;
        const distance = 20 + Math.random() * 60;
        
        particle.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, #FF6F00, #FF4500);
            border-radius: 50%;
            animation: fireParticle 0.8s ease-out forwards;
            transform-origin: center;
            --tx: ${Math.cos(angle) * distance}px;
            --ty: ${Math.sin(angle) * distance - 40}px;
        `;
        
        container.appendChild(particle);
    }
}

function createWaterEffect(container, x, y) {
    // Create water splash
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        const size = 8 + Math.random() * 15;
        const angle = Math.random() * Math.PI * 2;
        const distance = 30 + Math.random() * 50;
        
        particle.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, #4FC3F7, #0288D1);
            border-radius: 50%;
            animation: waterParticle 1s ease-out forwards;
            --tx: ${Math.cos(angle) * distance}px;
            --ty: ${Math.sin(angle) * distance + 30}px;
        `;
        
        container.appendChild(particle);
    }
}

function createGrassEffect(container, x, y) {
    // Create leaves
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        const size = 12 + Math.random() * 15;
        const angle = Math.random() * Math.PI * 2;
        const distance = 25 + Math.random() * 55;
        
        particle.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size * 1.5}px;
            background: linear-gradient(135deg, #66BB6A, #43A047);
            border-radius: 50% 0 50% 0;
            animation: leafParticle 1.2s ease-out forwards;
            --tx: ${Math.cos(angle) * distance}px;
            --ty: ${Math.sin(angle) * distance}px;
            --rotate: ${Math.random() * 360}deg;
        `;
        
        container.appendChild(particle);
    }
}

function createElectricEffect(container, x, y) {
    // Create lightning bolts
    for (let i = 0; i < 8; i++) {
        const bolt = document.createElement('div');
        const angle = (Math.PI * 2 * i) / 8;
        const length = 40 + Math.random() * 40;
        
        bolt.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 3px;
            height: ${length}px;
            background: linear-gradient(to bottom, #FFEB3B, #FFC107);
            transform: rotate(${angle}rad);
            transform-origin: top center;
            animation: electricBolt 0.5s ease-out forwards;
            box-shadow: 0 0 10px #FFEB3B;
        `;
        
        container.appendChild(bolt);
    }
    
    // Central flash
    const flash = document.createElement('div');
    flash.style.cssText = `
        position: absolute;
        left: ${x - 30}px;
        top: ${y - 30}px;
        width: 60px;
        height: 60px;
        background: radial-gradient(circle, #FFEB3B, transparent);
        border-radius: 50%;
        animation: flash 0.3s ease-out forwards;
    `;
    container.appendChild(flash);
}

function createIceEffect(container, x, y) {
    // Create ice crystals
    for (let i = 0; i < 12; i++) {
        const crystal = document.createElement('div');
        const size = 10 + Math.random() * 15;
        const angle = (Math.PI * 2 * i) / 12;
        const distance = 20 + Math.random() * 50;
        
        crystal.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: linear-gradient(135deg, #E1F5FE, #81D4FA);
            clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
            animation: iceParticle 1s ease-out forwards;
            --tx: ${Math.cos(angle) * distance}px;
            --ty: ${Math.sin(angle) * distance}px;
            box-shadow: 0 0 5px #81D4FA;
        `;
        
        container.appendChild(crystal);
    }
}

function createRockEffect(container, x, y) {
    // Create rocks
    for (let i = 0; i < 8; i++) {
        const rock = document.createElement('div');
        const size = 15 + Math.random() * 20;
        const angle = Math.random() * Math.PI * 2;
        const distance = 30 + Math.random() * 40;
        
        rock.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: linear-gradient(135deg, #8D6E63, #5D4037);
            transform: rotate(45deg);
            animation: rockParticle 0.9s ease-out forwards;
            --tx: ${Math.cos(angle) * distance}px;
            --ty: ${Math.sin(angle) * distance}px;
        `;
        
        container.appendChild(rock);
    }
}

function createFlyingEffect(container, x, y) {
    // Create wind effects
    for (let i = 0; i < 15; i++) {
        const wind = document.createElement('div');
        const width = 20 + Math.random() * 30;
        const yOffset = (Math.random() - 0.5) * 100;
        
        wind.style.cssText = `
            position: absolute;
            left: ${x - 50}px;
            top: ${y + yOffset}px;
            width: ${width}px;
            height: 2px;
            background: linear-gradient(to right, transparent, #B0BEC5, transparent);
            animation: windParticle 0.8s ease-out forwards;
            animation-delay: ${i * 0.05}s;
        `;
        
        container.appendChild(wind);
    }
}

function createPsychicEffect(container, x, y) {
    // Create psychic waves
    for (let i = 0; i < 4; i++) {
        const wave = document.createElement('div');
        const size = 40 + i * 20;
        
        wave.style.cssText = `
            position: absolute;
            left: ${x - size/2}px;
            top: ${y - size/2}px;
            width: ${size}px;
            height: ${size}px;
            border: 3px solid #E91E63;
            border-radius: 50%;
            animation: psychicWave 1s ease-out forwards;
            animation-delay: ${i * 0.15}s;
        `;
        
        container.appendChild(wave);
    }
}

function createDarkEffect(container, x, y) {
    // Create dark energy
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        const size = 5 + Math.random() * 10;
        const angle = Math.random() * Math.PI * 2;
        const distance = 40 + Math.random() * 60;
        
        particle.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, #9C27B0, #4A148C);
            border-radius: 50%;
            animation: darkParticle 1s ease-out forwards;
            --tx: ${Math.cos(angle) * distance}px;
            --ty: ${Math.sin(angle) * distance}px;
        `;
        
        container.appendChild(particle);
    }
}

function createSteelEffect(container, x, y) {
    // Create metal shards
    for (let i = 0; i < 10; i++) {
        const shard = document.createElement('div');
        const width = 4 + Math.random() * 6;
        const height = 15 + Math.random() * 25;
        const angle = Math.random() * Math.PI * 2;
        const distance = 35 + Math.random() * 45;
        
        shard.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${width}px;
            height: ${height}px;
            background: linear-gradient(to bottom, #CFD8DC, #90A4AE);
            animation: steelParticle 0.7s ease-out forwards;
            --tx: ${Math.cos(angle) * distance}px;
            --ty: ${Math.sin(angle) * distance}px;
            --rotate: ${Math.random() * 360}deg;
            box-shadow: 0 0 5px #90A4AE;
        `;
        
        container.appendChild(shard);
    }
}

function createGenericEffect(container, x, y) {
    // Create generic impact effect
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        const size = 8 + Math.random() * 12;
        const angle = Math.random() * Math.PI * 2;
        const distance = 25 + Math.random() * 45;
        
        particle.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, #FFF, #CCC);
            border-radius: 50%;
            animation: genericParticle 0.8s ease-out forwards;
            --tx: ${Math.cos(angle) * distance}px;
            --ty: ${Math.sin(angle) * distance}px;
        `;
        
        container.appendChild(particle);
    }
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getArenaBackground, createAttackEffect };
}

