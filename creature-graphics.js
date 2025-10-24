// Anime-Style SVG Graphics for Creatures
// Each creature has a unique SVG design with anime aesthetics

const CREATURE_GRAPHICS = {
    // Fire Type Creatures
    "Emberfox": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Body -->
            <ellipse cx="100" cy="120" rx="45" ry="50" fill="#FF6B35" stroke="#000" stroke-width="3"/>
            <!-- Head -->
            <circle cx="100" cy="70" r="40" fill="#FF8C42" stroke="#000" stroke-width="3"/>
            <!-- Ears -->
            <path d="M 70 50 L 60 20 L 80 45" fill="#FF6B35" stroke="#000" stroke-width="3"/>
            <path d="M 130 50 L 140 20 L 120 45" fill="#FF6B35" stroke="#000" stroke-width="3"/>
            <!-- Inner ears -->
            <path d="M 72 48 L 65 28 L 78 46" fill="#FFE5D9"/>
            <path d="M 128 48 L 135 28 L 122 46" fill="#FFE5D9"/>
            <!-- Eyes (big anime style) -->
            <ellipse cx="85" cy="70" rx="12" ry="16" fill="#FFF" stroke="#000" stroke-width="2"/>
            <ellipse cx="115" cy="70" rx="12" ry="16" fill="#FFF" stroke="#000" stroke-width="2"/>
            <circle cx="87" cy="72" r="8" fill="#2C3E50"/>
            <circle cx="117" cy="72" r="8" fill="#2C3E50"/>
            <circle cx="89" cy="69" r="4" fill="#FFF"/>
            <circle cx="119" cy="69" r="4" fill="#FFF"/>
            <!-- Nose -->
            <circle cx="100" cy="80" r="5" fill="#000"/>
            <!-- Smile -->
            <path d="M 90 85 Q 100 90 110 85" fill="none" stroke="#000" stroke-width="2"/>
            <!-- Tail flames -->
            <path d="M 135 110 Q 160 100 165 80 Q 160 90 155 85 Q 158 75 155 65" 
                  fill="#FF6B35" stroke="#FF4500" stroke-width="2"/>
            <path d="M 155 70 Q 165 60 162 45" fill="#FFD700" stroke="#FF8C00" stroke-width="2"/>
            <!-- Legs -->
            <rect x="75" y="155" width="15" height="30" rx="7" fill="#FF6B35" stroke="#000" stroke-width="2"/>
            <rect x="110" y="155" width="15" height="30" rx="7" fill="#FF6B35" stroke="#000" stroke-width="2"/>
        </svg>
    `,
    
    "Volcanoth": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Body (large) -->
            <ellipse cx="100" cy="130" rx="70" ry="55" fill="#8B4513" stroke="#000" stroke-width="3"/>
            <!-- Head -->
            <circle cx="100" cy="60" r="45" fill="#A0522D" stroke="#000" stroke-width="3"/>
            <!-- Volcano peaks on back -->
            <path d="M 60 120 L 50 80 L 70 110" fill="#696969" stroke="#000" stroke-width="2"/>
            <path d="M 100 115 L 90 70 L 110 105" fill="#696969" stroke="#000" stroke-width="2"/>
            <path d="M 140 120 L 130 85 L 150 110" fill="#696969" stroke="#000" stroke-width="2"/>
            <!-- Lava glow -->
            <circle cx="55" cy="85" r="5" fill="#FF4500"/>
            <circle cx="100" cy="75" r="6" fill="#FF4500"/>
            <circle cx="140" cy="90" r="5" fill="#FF4500"/>
            <!-- Eyes (powerful look) -->
            <ellipse cx="80" cy="55" rx="14" ry="18" fill="#FFF" stroke="#000" stroke-width="2"/>
            <ellipse cx="120" cy="55" rx="14" ry="18" fill="#FFF" stroke="#000" stroke-width="2"/>
            <circle cx="82" cy="58" r="10" fill="#FF4500"/>
            <circle cx="122" cy="58" r="10" fill="#FF4500"/>
            <circle cx="84" cy="54" r="4" fill="#FFF"/>
            <circle cx="124" cy="54" r="4" fill="#FFF"/>
            <!-- Mouth -->
            <path d="M 85 75 Q 100 82 115 75" fill="none" stroke="#000" stroke-width="3"/>
            <!-- Horns -->
            <path d="M 60 40 L 50 10 L 65 35" fill="#8B4513" stroke="#000" stroke-width="3"/>
            <path d="M 140 40 L 150 10 L 135 35" fill="#8B4513" stroke="#000" stroke-width="3"/>
            <!-- Legs -->
            <rect x="50" y="165" width="20" height="25" rx="5" fill="#A0522D" stroke="#000" stroke-width="2"/>
            <rect x="130" y="165" width="20" height="25" rx="5" fill="#A0522D" stroke="#000" stroke-width="2"/>
        </svg>
    `,
    
    "Infernowl": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Body -->
            <ellipse cx="100" cy="120" rx="40" ry="48" fill="#FF6347" stroke="#000" stroke-width="3"/>
            <!-- Wings -->
            <path d="M 60 110 Q 30 100 25 85 Q 30 95 35 90 Q 25 80 30 70 L 60 90" 
                  fill="#FF8C00" stroke="#000" stroke-width="2"/>
            <path d="M 140 110 Q 170 100 175 85 Q 170 95 165 90 Q 175 80 170 70 L 140 90" 
                  fill="#FF8C00" stroke="#000" stroke-width="2"/>
            <!-- Head -->
            <circle cx="100" cy="65" r="38" fill="#FF7F50" stroke="#000" stroke-width="3"/>
            <!-- Eyes (large owl eyes) -->
            <circle cx="85" cy="65" r="18" fill="#FFF" stroke="#000" stroke-width="2"/>
            <circle cx="115" cy="65" r="18" fill="#FFF" stroke="#000" stroke-width="2"/>
            <circle cx="85" cy="68" r="12" fill="#FFD700"/>
            <circle cx="115" cy="68" r="12" fill="#FFD700"/>
            <circle cx="85" cy="68" r="8" fill="#000"/>
            <circle cx="115" cy="68" r="8" fill="#000"/>
            <circle cx="88" cy="64" r="3" fill="#FFF"/>
            <circle cx="118" cy="64" r="3" fill="#FFF"/>
            <!-- Beak -->
            <path d="M 100 75 L 95 85 L 105 85 Z" fill="#FFA500" stroke="#000" stroke-width="2"/>
            <!-- Ear tufts -->
            <path d="M 70 45 L 65 25 L 75 40" fill="#FF6347" stroke="#000" stroke-width="2"/>
            <path d="M 130 45 L 135 25 L 125 40" fill="#FF6347" stroke="#000" stroke-width="2"/>
            <!-- Flame pattern on chest -->
            <path d="M 90 110 Q 100 120 110 110" fill="#FFD700" stroke="#FF8C00" stroke-width="2"/>
            <!-- Talons -->
            <path d="M 85 165 L 80 175 M 85 165 L 85 178 M 85 165 L 90 175" 
                  stroke="#000" stroke-width="3" fill="none"/>
            <path d="M 115 165 L 110 175 M 115 165 L 115 178 M 115 165 L 120 175" 
                  stroke="#000" stroke-width="3" fill="none"/>
        </svg>
    `,
    
    // Water Type Creatures
    "Aquafin": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Body (fish-like) -->
            <ellipse cx="100" cy="100" rx="50" ry="40" fill="#4A90E2" stroke="#000" stroke-width="3"/>
            <!-- Head merged with body -->
            <circle cx="75" cy="95" r="35" fill="#5DADE2" stroke="#000" stroke-width="3"/>
            <!-- Tail fin -->
            <path d="M 150 100 L 180 85 L 180 115 Z" fill="#3498DB" stroke="#000" stroke-width="3"/>
            <path d="M 175 90 L 185 100 L 175 110" fill="#85C1E9" stroke="#000" stroke-width="2"/>
            <!-- Top fin -->
            <path d="M 100 60 L 95 35 L 105 60" fill="#3498DB" stroke="#000" stroke-width="2"/>
            <path d="M 120 65 L 118 42 L 125 65" fill="#3498DB" stroke="#000" stroke-width="2"/>
            <!-- Bottom fins -->
            <ellipse cx="85" cy="125" rx="15" ry="8" fill="#3498DB" stroke="#000" stroke-width="2" transform="rotate(-25 85 125)"/>
            <ellipse cx="115" cy="125" rx="15" ry="8" fill="#3498DB" stroke="#000" stroke-width="2" transform="rotate(25 115 125)"/>
            <!-- Eyes -->
            <circle cx="65" cy="90" r="12" fill="#FFF" stroke="#000" stroke-width="2"/>
            <circle cx="67" cy="92" r="8" fill="#2C3E50"/>
            <circle cx="69" cy="88" r="3" fill="#FFF"/>
            <!-- Mouth (cute) -->
            <ellipse cx="55" cy="100" rx="6" ry="4" fill="#000"/>
            <!-- Scale pattern -->
            <circle cx="95" cy="95" r="6" fill="none" stroke="#3498DB" stroke-width="1.5"/>
            <circle cx="110" cy="100" r="6" fill="none" stroke="#3498DB" stroke-width="1.5"/>
            <circle cx="105" cy="110" r="6" fill="none" stroke="#3498DB" stroke-width="1.5"/>
            <!-- Water drops -->
            <circle cx="120" cy="75" r="3" fill="#85C1E9" opacity="0.7"/>
            <circle cx="130" cy="85" r="2.5" fill="#85C1E9" opacity="0.7"/>
        </svg>
    `,
    
    "Tidalcrab": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Main body (shell) -->
            <ellipse cx="100" cy="110" rx="55" ry="45" fill="#E74C3C" stroke="#000" stroke-width="3"/>
            <!-- Shell pattern -->
            <path d="M 60 110 Q 100 80 140 110" fill="none" stroke="#C0392B" stroke-width="3"/>
            <path d="M 65 125 Q 100 100 135 125" fill="none" stroke="#C0392B" stroke-width="3"/>
            <!-- Eyes on stalks -->
            <rect x="75" y="70" width="8" height="25" rx="4" fill="#E74C3C" stroke="#000" stroke-width="2"/>
            <rect x="117" y="70" width="8" height="25" rx="4" fill="#E74C3C" stroke="#000" stroke-width="2"/>
            <circle cx="79" cy="65" r="11" fill="#FFF" stroke="#000" stroke-width="2"/>
            <circle cx="121" cy="65" r="11" fill="#FFF" stroke="#000" stroke-width="2"/>
            <circle cx="80" cy="67" r="7" fill="#2C3E50"/>
            <circle cx="122" cy="67" r="7" fill="#2C3E50"/>
            <circle cx="82" cy="64" r="3" fill="#FFF"/>
            <circle cx="124" cy="64" r="3" fill="#FFF"/>
            <!-- Claws (big and powerful) -->
            <ellipse cx="45" cy="110" rx="18" ry="25" fill="#C0392B" stroke="#000" stroke-width="3" transform="rotate(-30 45 110)"/>
            <path d="M 35 95 L 25 80 L 30 95" fill="#C0392B" stroke="#000" stroke-width="3"/>
            <ellipse cx="155" cy="110" rx="18" ry="25" fill="#C0392B" stroke="#000" stroke-width="3" transform="rotate(30 155 110)"/>
            <path d="M 165 95 L 175 80 L 170 95" fill="#C0392B" stroke="#000" stroke-width="3"/>
            <!-- Legs -->
            <rect x="70" y="145" width="10" height="20" rx="3" fill="#E74C3C" stroke="#000" stroke-width="2"/>
            <rect x="90" y="148" width="10" height="17" rx="3" fill="#E74C3C" stroke="#000" stroke-width="2"/>
            <rect x="110" y="148" width="10" height="17" rx="3" fill="#E74C3C" stroke="#000" stroke-width="2"/>
            <rect x="130" y="145" width="10" height="20" rx="3" fill="#E74C3C" stroke="#000" stroke-width="2"/>
            <!-- Bubbles -->
            <circle cx="40" cy="90" r="4" fill="#85C1E9" opacity="0.6"/>
            <circle cx="50" cy="75" r="3" fill="#85C1E9" opacity="0.6"/>
            <circle cx="160" cy="90" r="4" fill="#85C1E9" opacity="0.6"/>
        </svg>
    `,
    
    "Wavewolf": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Body -->
            <ellipse cx="100" cy="125" rx="45" ry="40" fill="#3498DB" stroke="#000" stroke-width="3"/>
            <!-- Head -->
            <circle cx="100" cy="75" r="35" fill="#5DADE2" stroke="#000" stroke-width="3"/>
            <!-- Snout -->
            <ellipse cx="100" cy="90" rx="22" ry="18" fill="#85C1E9" stroke="#000" stroke-width="2"/>
            <!-- Ears -->
            <path d="M 75 50 L 65 25 L 85 48" fill="#3498DB" stroke="#000" stroke-width="3"/>
            <path d="M 125 50 L 135 25 L 115 48" fill="#3498DB" stroke="#000" stroke-width="3"/>
            <!-- Ear inner -->
            <path d="M 77 48 L 70 32 L 83 50" fill="#85C1E9"/>
            <path d="M 123 48 L 130 32 L 117 50" fill="#85C1E9"/>
            <!-- Eyes (wolf-like but anime) -->
            <ellipse cx="88" cy="70" rx="10" ry="14" fill="#FFF" stroke="#000" stroke-width="2"/>
            <ellipse cx="112" cy="70" rx="10" ry="14" fill="#FFF" stroke="#000" stroke-width="2"/>
            <ellipse cx="89" cy="72" r="7" fill="#1ABC9C"/>
            <ellipse cx="113" cy="72" r="7" fill="#1ABC9C"/>
            <circle cx="91" cy="69" r="3" fill="#FFF"/>
            <circle cx="115" cy="69" r="3" fill="#FFF"/>
            <!-- Nose -->
            <circle cx="100" cy="88" r="4" fill="#000"/>
            <!-- Mouth -->
            <path d="M 100 88 L 100 92 M 92 94 Q 100 98 108 94" stroke="#000" stroke-width="2" fill="none"/>
            <!-- Wavy mane/fur -->
            <path d="M 70 70 Q 60 65 55 75 Q 60 70 60 80" fill="#1ABC9C" stroke="#000" stroke-width="2"/>
            <path d="M 130 70 Q 140 65 145 75 Q 140 70 140 80" fill="#1ABC9C" stroke="#000" stroke-width="2"/>
            <!-- Tail (wavy) -->
            <path d="M 140 120 Q 165 115 170 105 Q 165 110 168 100 Q 163 105 165 95" 
                  fill="#3498DB" stroke="#000" stroke-width="2"/>
            <!-- Legs -->
            <rect x="75" y="155" width="14" height="30" rx="7" fill="#3498DB" stroke="#000" stroke-width="2"/>
            <rect x="111" y="155" width="14" height="30" rx="7" fill="#3498DB" stroke="#000" stroke-width="2"/>
            <!-- Water droplets -->
            <circle cx="65" cy="125" r="3" fill="#85C1E9" opacity="0.7"/>
            <circle cx="135" cy="125" r="3" fill="#85C1E9" opacity="0.7"/>
        </svg>
    `,
    
    // Grass Type Creatures
    "Leafstalker": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Body (lizard-like) -->
            <ellipse cx="105" cy="120" rx="40" ry="32" fill="#27AE60" stroke="#000" stroke-width="3"/>
            <!-- Head -->
            <ellipse cx="75" cy="95" rx="28" ry="25" fill="#2ECC71" stroke="#000" stroke-width="3"/>
            <!-- Snout -->
            <ellipse cx="60" cy="100" rx="15" ry="10" fill="#52BE80" stroke="#000" stroke-width="2"/>
            <!-- Eyes (reptilian anime style) -->
            <ellipse cx="75" cy="90" rx="11" ry="15" fill="#F4D03F" stroke="#000" stroke-width="2"/>
            <ellipse cx="77" cy="92" rx="5" ry="10" fill="#000"/>
            <circle cx="79" cy="88" r="2" fill="#FFF"/>
            <!-- Leafy crest -->
            <path d="M 80 75 Q 75 55 85 65 Q 80 50 90 60 Q 87 45 95 58" 
                  fill="#229954" stroke="#000" stroke-width="2"/>
            <!-- Tail (long with leaves) -->
            <path d="M 145 120 Q 170 115 180 110 Q 175 118 182 125" 
                  fill="#27AE60" stroke="#000" stroke-width="3"/>
            <path d="M 165 108 L 175 100 L 170 112" fill="#229954" stroke="#000" stroke-width="2"/>
            <path d="M 175 118 L 185 115 L 180 125" fill="#229954" stroke="#000" stroke-width="2"/>
            <!-- Legs -->
            <ellipse cx="85" cy="145" rx="10" ry="18" fill="#27AE60" stroke="#000" stroke-width="2"/>
            <ellipse cx="115" cy="145" rx="10" ry="18" fill="#27AE60" stroke="#000" stroke-width="2"/>
            <!-- Claws -->
            <path d="M 82 160 L 78 168 M 85 161 L 85 170 M 88 160 L 92 168" 
                  stroke="#000" stroke-width="2" fill="none"/>
            <path d="M 112 160 L 108 168 M 115 161 L 115 170 M 118 160 L 122 168" 
                  stroke="#000" stroke-width="2" fill="none"/>
            <!-- Leaf patterns on body -->
            <ellipse cx="110" cy="115" rx="8" ry="5" fill="#229954" transform="rotate(30 110 115)"/>
            <ellipse cx="105" cy="128" rx="7" ry="4" fill="#229954" transform="rotate(-20 105 128)"/>
        </svg>
    `,
    
    "Floramoth": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Wings (butterfly/moth style with flowers) -->
            <ellipse cx="60" cy="90" rx="35" ry="45" fill="#E8F8F5" stroke="#000" stroke-width="3" transform="rotate(-15 60 90)"/>
            <ellipse cx="140" cy="90" rx="35" ry="45" fill="#E8F8F5" stroke="#000" stroke-width="3" transform="rotate(15 140 90)"/>
            <!-- Wing patterns (flower-like) -->
            <circle cx="55" cy="85" r="12" fill="#E74C3C" opacity="0.6"/>
            <circle cx="50" cy="95" r="10" fill="#F39C12" opacity="0.6"/>
            <circle cx="60" cy="100" r="11" fill="#9B59B6" opacity="0.6"/>
            <circle cx="145" cy="85" r="12" fill="#E74C3C" opacity="0.6"/>
            <circle cx="150" cy="95" r="10" fill="#F39C12" opacity="0.6"/>
            <circle cx="140" cy="100" r="11" fill="#9B59B6" opacity="0.6"/>
            <!-- Body -->
            <ellipse cx="100" cy="105" rx="25" ry="40" fill="#27AE60" stroke="#000" stroke-width="3"/>
            <!-- Head -->
            <circle cx="100" cy="70" r="25" fill="#2ECC71" stroke="#000" stroke-width="3"/>
            <!-- Antennae -->
            <path d="M 90 50 Q 85 35 90 25" stroke="#000" stroke-width="3" fill="none"/>
            <path d="M 110 50 Q 115 35 110 25" stroke="#000" stroke-width="3" fill="none"/>
            <circle cx="90" cy="25" r="4" fill="#E91E63"/>
            <circle cx="110" cy="25" r="4" fill="#E91E63"/>
            <!-- Eyes (large and gentle) -->
            <ellipse cx="90" cy="70" rx="10" ry="13" fill="#FFF" stroke="#000" stroke-width="2"/>
            <ellipse cx="110" cy="70" rx="10" ry="13" fill="#FFF" stroke="#000" stroke-width="2"/>
            <circle cx="91" cy="72" r="7" fill="#8E44AD"/>
            <circle cx="111" cy="72" r="7" fill="#8E44AD"/>
            <circle cx="93" cy="69" r="3" fill="#FFF"/>
            <circle cx="113" cy="69" r="3" fill="#FFF"/>
            <!-- Smile -->
            <path d="M 92 80 Q 100 83 108 80" fill="none" stroke="#000" stroke-width="2"/>
            <!-- Flower on head -->
            <circle cx="100" cy="50" r="8" fill="#E91E63" stroke="#000" stroke-width="2"/>
            <circle cx="95" cy="48" r="5" fill="#F8BBD0"/>
            <circle cx="105" cy="48" r="5" fill="#F8BBD0"/>
            <circle cx="100" cy="45" r="5" fill="#F8BBD0"/>
        </svg>
    `,
    
    "Vineking": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Body (gorilla-like) -->
            <ellipse cx="100" cy="130" rx="55" ry="50" fill="#2E7D32" stroke="#000" stroke-width="3"/>
            <!-- Chest -->
            <ellipse cx="100" cy="115" rx="40" ry="35" fill="#388E3C" stroke="#000" stroke-width="2"/>
            <!-- Head -->
            <circle cx="100" cy="65" r="40" fill="#43A047" stroke="#000" stroke-width="3"/>
            <!-- Brow ridge -->
            <ellipse cx="100" cy="58" rx="35" ry="12" fill="#2E7D32" stroke="#000" stroke-width="2"/>
            <!-- Eyes (strong but kind) -->
            <ellipse cx="85" cy="65" rx="12" ry="15" fill="#FFF" stroke="#000" stroke-width="2"/>
            <ellipse cx="115" cy="65" rx="12" ry="15" fill="#FFF" stroke="#000" stroke-width="2"/>
            <circle cx="86" cy="68" r="8" fill="#1B5E20"/>
            <circle cx="116" cy="68" r="8" fill="#1B5E20"/>
            <circle cx="88" cy="65" r="3" fill="#FFF"/>
            <circle cx="118" cy="65" r="3" fill="#FFF"/>
            <!-- Nose -->
            <ellipse cx="100" cy="78" rx="12" ry="10" fill="#2E7D32" stroke="#000" stroke-width="2"/>
            <circle cx="95" cy="78" r="4" fill="#000"/>
            <circle cx="105" cy="78" r="4" fill="#000"/>
            <!-- Mouth -->
            <path d="M 90 88 Q 100 92 110 88" fill="none" stroke="#000" stroke-width="2"/>
            <!-- Vine crown -->
            <path d="M 70 45 Q 60 30 65 20 Q 75 25 70 35" fill="#4CAF50" stroke="#000" stroke-width="2"/>
            <path d="M 100 38 Q 100 20 105 10 Q 110 20 105 30" fill="#4CAF50" stroke="#000" stroke-width="2"/>
            <path d="M 130 45 Q 140 30 135 20 Q 125 25 130 35" fill="#4CAF50" stroke="#000" stroke-width="2"/>
            <!-- Leaves on crown -->
            <ellipse cx="65" cy="25" rx="8" ry="12" fill="#66BB6A" stroke="#000" stroke-width="1.5" transform="rotate(-20 65 25)"/>
            <ellipse cx="105" cy="15" rx="8" ry="12" fill="#66BB6A" stroke="#000" stroke-width="1.5"/>
            <ellipse cx="135" cy="25" rx="8" ry="12" fill="#66BB6A" stroke="#000" stroke-width="1.5" transform="rotate(20 135 25)"/>
            <!-- Arms (thick) -->
            <ellipse cx="55" cy="115" rx="18" ry="40" fill="#2E7D32" stroke="#000" stroke-width="3" transform="rotate(-20 55 115)"/>
            <ellipse cx="145" cy="115" rx="18" ry="40" fill="#2E7D32" stroke="#000" stroke-width="3" transform="rotate(20 145 115)"/>
            <!-- Hands -->
            <circle cx="45" cy="140" r="15" fill="#43A047" stroke="#000" stroke-width="2"/>
            <circle cx="155" cy="140" r="15" fill="#43A047" stroke="#000" stroke-width="2"/>
            <!-- Legs -->
            <rect x="75" y="165" width="20" height="25" rx="8" fill="#2E7D32" stroke="#000" stroke-width="2"/>
            <rect x="105" y="165" width="20" height="25" rx="8" fill="#2E7D32" stroke="#000" stroke-width="2"/>
        </svg>
    `,
    
    // Add more creatures (Electric, Ice, Rock, Flying, Psychic, Dark, Steel types)
    // For brevity, I'll add a few more key ones and you can expand
    
    "Zaprabbit": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Body -->
            <ellipse cx="100" cy="130" rx="35" ry="40" fill="#FFD700" stroke="#000" stroke-width="3"/>
            <!-- Head -->
            <circle cx="100" cy="80" r="35" fill="#FFF44F" stroke="#000" stroke-width="3"/>
            <!-- Long ears (rabbit) -->
            <ellipse cx="85" cy="35" rx="12" ry="35" fill="#FFD700" stroke="#000" stroke-width="3" transform="rotate(-10 85 35)"/>
            <ellipse cx="115" cy="35" rx="12" ry="35" fill="#FFD700" stroke="#000" stroke-width="3" transform="rotate(10 115 35)"/>
            <!-- Inner ears -->
            <ellipse cx="85" cy="35" rx="6" ry="25" fill="#FFF4E6" transform="rotate(-10 85 35)"/>
            <ellipse cx="115" cy="35" rx="6" ry="25" fill="#FFF4E6" transform="rotate(10 115 35)"/>
            <!-- Electric bolts on ears -->
            <path d="M 80 25 L 75 20 L 78 18" stroke="#FF6B00" stroke-width="2" fill="none"/>
            <path d="M 120 25 L 125 20 L 122 18" stroke="#FF6B00" stroke-width="2" fill="none"/>
            <!-- Eyes (energetic) -->
            <ellipse cx="88" cy="78" rx="11" ry="14" fill="#FFF" stroke="#000" stroke-width="2"/>
            <ellipse cx="112" cy="78" rx="11" ry="14" fill="#FFF" stroke="#000" stroke-width="2"/>
            <circle cx="89" cy="80" r="8" fill="#FF6B00"/>
            <circle cx="113" cy="80" r="8" fill="#FF6B00"/>
            <circle cx="91" cy="77" r="3" fill="#FFF"/>
            <circle cx="115" cy="77" r="3" fill="#FFF"/>
            <!-- Nose -->
            <circle cx="100" cy="88" r="4" fill="#FF69B4"/>
            <!-- Mouth -->
            <path d="M 100 88 L 100 92 M 94 94 Q 100 97 106 94" stroke="#000" stroke-width="2" fill="none"/>
            <!-- Lightning cheeks -->
            <path d="M 70 82 L 65 90 L 68 90 L 64 98" fill="#FFC107" stroke="#000" stroke-width="2"/>
            <path d="M 130 82 L 135 90 L 132 90 L 136 98" fill="#FFC107" stroke="#000" stroke-width="2"/>
            <!-- Tail (lightning bolt) -->
            <path d="M 130 140 L 145 135 L 140 140 L 155 135 L 145 145 L 150 145 L 140 155" 
                  fill="#FFC107" stroke="#000" stroke-width="2"/>
            <!-- Legs -->
            <ellipse cx="85" cy="165" rx="12" ry="20" fill="#FFD700" stroke="#000" stroke-width="2"/>
            <ellipse cx="115" cy="165" rx="12" ry="20" fill="#FFD700" stroke="#000" stroke-width="2"/>
            <!-- Electric sparks -->
            <circle cx="110" cy="115" r="3" fill="#FFC107" opacity="0.8"/>
            <circle cx="95" cy="120" r="2" fill="#FFC107" opacity="0.8"/>
        </svg>
    `,

    "Shadowpanther": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Body (sleek panther) -->
            <ellipse cx="110" cy="125" rx="50" ry="38" fill="#2C1654" stroke="#000" stroke-width="3"/>
            <!-- Head -->
            <circle cx="75" cy="95" r="32" fill="#1A0933" stroke="#000" stroke-width="3"/>
            <!-- Snout -->
            <ellipse cx="60" cy="100" rx="18" ry="15" fill="#34186E" stroke="#000" stroke-width="2"/>
            <!-- Ears (pointed) -->
            <path d="M 65 70 L 58 50 L 75 68" fill="#1A0933" stroke="#000" stroke-width="3"/>
            <path d="M 90 70 L 97 50 L 88 68" fill="#1A0933" stroke="#000" stroke-width="3"/>
            <!-- Eyes (glowing menacing) -->
            <ellipse cx="70" cy="90" rx="10" ry="13" fill="#9B59B6" stroke="#000" stroke-width="2"/>
            <ellipse cx="82" cy="90" rx="10" ry="13" fill="#9B59B6" stroke="#000" stroke-width="2"/>
            <ellipse cx="71" cy="91" rx="6" ry="9" fill="#E74C3C"/>
            <ellipse cx="83" cy="91" rx="6" ry="9" fill="#E74C3C"/>
            <circle cx="72" cy="88" r="2" fill="#FFF"/>
            <circle cx="84" cy="88" r="2" fill="#FFF"/>
            <!-- Nose -->
            <path d="M 58 98 L 55 102 L 61 102 Z" fill="#000"/>
            <!-- Whiskers -->
            <path d="M 45 95 L 30 93" stroke="#555" stroke-width="1.5"/>
            <path d="M 45 100 L 28 100" stroke="#555" stroke-width="1.5"/>
            <path d="M 45 105 L 30 107" stroke="#555" stroke-width="1.5"/>
            <!-- Tail (long and curved with shadow effect) -->
            <path d="M 160 125 Q 185 110 195 90 Q 190 100 195 80" 
                  fill="none" stroke="#1A0933" stroke-width="8" stroke-linecap="round"/>
            <path d="M 160 125 Q 185 110 195 90 Q 190 100 195 80" 
                  fill="none" stroke="#9B59B6" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
            <!-- Legs (muscular) -->
            <ellipse cx="85" cy="155" rx="12" ry="22" fill="#1A0933" stroke="#000" stroke-width="2"/>
            <ellipse cx="120" cy="155" rx="12" ry="22" fill="#1A0933" stroke="#000" stroke-width="2"/>
            <ellipse cx="135" cy="152" rx="10" ry="18" fill="#1A0933" stroke="#000" stroke-width="2"/>
            <!-- Claws -->
            <path d="M 83 175 L 80 183 M 85 176 L 85 184 M 87 175 L 90 183" 
                  stroke="#FFF" stroke-width="2" fill="none"/>
            <!-- Shadow aura -->
            <ellipse cx="110" cy="125" rx="55" ry="42" fill="none" stroke="#9B59B6" stroke-width="2" opacity="0.3"/>
        </svg>
    `,

    "Ironclad": `
        <svg viewBox="0 0 200 200" class="creature-svg">
            <!-- Body (robotic/armored) -->
            <rect x="70" y="100" width="60" height="70" rx="10" fill="#95A5A6" stroke="#000" stroke-width="3"/>
            <!-- Chest plate -->
            <rect x="75" y="105" width="50" height="35" rx="5" fill="#BDC3C7" stroke="#000" stroke-width="2"/>
            <!-- Head -->
            <rect x="80" y="55" width="40" height="45" rx="8" fill="#7F8C8D" stroke="#000" stroke-width="3"/>
            <!-- Helmet crest -->
            <path d="M 85 55 L 80 40 L 90 50" fill="#34495E" stroke="#000" stroke-width="2"/>
            <path d="M 100 52 L 100 35 L 105 50" fill="#34495E" stroke="#000" stroke-width="2"/>
            <path d="M 115 55 L 120 40 L 110 50" fill="#34495E" stroke="#000" stroke-width="2"/>
            <!-- Visor (glowing eyes) -->
            <rect x="85" y="70" width="30" height="12" rx="3" fill="#3498DB" stroke="#000" stroke-width="2"/>
            <rect x="87" y="72" width="26" height="8" rx="2" fill="#5DADE2"/>
            <circle cx="93" cy="76" r="3" fill="#FFF" opacity="0.8"/>
            <circle cx="107" cy="76" r="3" fill="#FFF" opacity="0.8"/>
            <!-- Mouth vent -->
            <rect x="88" y="88" width="24" height="6" rx="2" fill="#2C3E50" stroke="#000" stroke-width="1.5"/>
            <line x1="92" y1="88" x2="92" y2="94" stroke="#000" stroke-width="1"/>
            <line x1="100" y1="88" x2="100" y2="94" stroke="#000" stroke-width="1"/>
            <line x1="108" y1="88" x2="108" y2="94" stroke="#000" stroke-width="1"/>
            <!-- Shoulder pads -->
            <ellipse cx="60" cy="105" rx="15" ry="20" fill="#5D6D7E" stroke="#000" stroke-width="3"/>
            <ellipse cx="140" cy="105" rx="15" ry="20" fill="#5D6D7E" stroke="#000" stroke-width="3"/>
            <!-- Arms -->
            <rect x="50" y="115" width="15" height="40" rx="5" fill="#95A5A6" stroke="#000" stroke-width="2"/>
            <rect x="135" y="115" width="15" height="40" rx="5" fill="#95A5A6" stroke="#000" stroke-width="2"/>
            <!-- Hands (claws/fists) -->
            <circle cx="57" cy="160" r="12" fill="#7F8C8D" stroke="#000" stroke-width="2"/>
            <circle cx="143" cy="160" r="12" fill="#7F8C8D" stroke="#000" stroke-width="2"/>
            <!-- Legs -->
            <rect x="80" y="165" width="16" height="30" rx="5" fill="#95A5A6" stroke="#000" stroke-width="2"/>
            <rect x="104" y="165" width="16" height="30" rx="5" fill="#95A5A6" stroke="#000" stroke-width="2"/>
            <!-- Feet -->
            <rect x="78" y="190" width="20" height="8" rx="3" fill="#5D6D7E" stroke="#000" stroke-width="2"/>
            <rect x="102" y="190" width="20" height="8" rx="3" fill="#5D6D7E" stroke="#000" stroke-width="2"/>
            <!-- Panel details -->
            <circle cx="100" cy="122" r="6" fill="#34495E" stroke="#000" stroke-width="1.5"/>
            <rect x="82" y="145" width="36" height="3" fill="#34495E"/>
            <rect x="82" y="153" width="36" height="3" fill="#34495E"/>
        </svg>
    `,

    // For remaining creatures, I'll create simplified versions
    // You can expand these with more detail
    "Voltdrake": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="100" cy="130" rx="45" ry="40" fill="#FFC107" stroke="#000" stroke-width="3"/><circle cx="90" cy="75" r="35" fill="#FFD54F" stroke="#000" stroke-width="3"/><path d="M 70 60 L 60 35 L 75 55" fill="#FFC107" stroke="#000" stroke-width="3"/><path d="M 110 60 L 120 35 L 105 55" fill="#FFC107" stroke="#000" stroke-width="3"/><ellipse cx="80" cy="70" rx="10" ry="13" fill="#FFF" stroke="#000" stroke-width="2"/><ellipse cx="100" cy="70" rx="10" ry="13" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="81" cy="72" r="7" fill="#E65100"/><circle cx="101" cy="72" r="7" fill="#E65100"/><path d="M 135 120 Q 165 110 175 95 L 165 105 L 180 90" fill="#FF6F00" stroke="#000" stroke-width="2"/><path d="M 120 150 L 130 140 L 125 145 L 138 135" fill="#FFC107" stroke="#000" stroke-width="2"/></svg>`,
    
    "Stormhound": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="105" cy="125" rx="45" ry="38" fill="#FFB300" stroke="#000" stroke-width="3"/><circle cx="80" cy="85" r="30" fill="#FFC107" stroke="#000" stroke-width="3"/><path d="M 70 65 L 62 45 L 75 63" fill="#FFB300" stroke="#000" stroke-width="3"/><path d="M 95 65 L 103 45 L 93 63" fill="#FFB300" stroke="#000" stroke-width="3"/><ellipse cx="75" cy="82" rx="9" ry="12" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="76" cy="84" r="6" fill="#1976D2"/><path d="M 140 120 Q 165 115 175 105 Q 170 112 175 95" fill="#FFB300" stroke="#000" stroke-width="3"/><path d="M 160 108 L 170 102 L 168 115" fill="#FF6F00"/></svg>`,
    
    "Frostfang": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="105" cy="125" rx="42" ry="36" fill="#B3E5FC" stroke="#000" stroke-width="3"/><circle cx="85" cy="85" r="30" fill="#E1F5FE" stroke="#000" stroke-width="3"/><path d="M 75 65 L 68 45 L 80 63" fill="#B3E5FC" stroke="#000" stroke-width="3"/><path d="M 100 65 L 107 45 L 98 63" fill="#B3E5FC" stroke="#000" stroke-width="3"/><ellipse cx="80" cy="82" rx="9" ry="12" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="81" cy="84" r="6" fill="#0288D1"/><path d="M 140 120 Q 165 115 175 105" fill="none" stroke="#B3E5FC" stroke-width="5"/><path d="M 75 95 L 70 102 L 80 102 L 75 108" fill="#FFF" stroke="#000" stroke-width="2"/><path d="M 95 95 L 90 102 L 100 102 L 95 108" fill="#FFF" stroke="#000" stroke-width="2"/></svg>`,
    
    "Glaciowl": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="100" cy="120" rx="38" ry="45" fill="#E1F5FE" stroke="#000" stroke-width="3"/><circle cx="100" cy="70" r="35" fill="#F1F8FB" stroke="#000" stroke-width="3"/><circle cx="87" cy="70" r="16" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="113" cy="70" r="16" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="87" cy="72" r="11" fill="#0288D1"/><circle cx="113" cy="72" r="11" fill="#0288D1"/><path d="M 75 55 L 70 35 L 80 50" fill="#B3E5FC" stroke="#000" stroke-width="2"/><path d="M 125 55 L 130 35 L 120 50" fill="#B3E5FC" stroke="#000" stroke-width="2"/><path d="M 65 110 Q 35 105 28 90 L 40 100 L 30 85" fill="#B3E5FC" stroke="#000" stroke-width="2"/><path d="M 135 110 Q 165 105 172 90 L 160 100 L 170 85" fill="#B3E5FC" stroke="#000" stroke-width="2"/></svg>`,
    
    "Snowlynx": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="100" cy="125" rx="40" ry="35" fill="#E1F5FE" stroke="#000" stroke-width="3"/><circle cx="100" cy="80" r="32" fill="#F1F8FB" stroke="#000" stroke-width="3"/><path d="M 80 60 L 75 40 L 88 58" fill="#B3E5FC" stroke="#000" stroke-width="3"/><path d="M 120 60 L 125 40 L 112 58" fill="#B3E5FC" stroke="#000" stroke-width="3"/><ellipse cx="90" cy="78" rx="9" ry="12" fill="#FFF" stroke="#000" stroke-width="2"/><ellipse cx="110" cy="78" rx="9" ry="12" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="91" cy="80" r="6" fill="#0288D1"/><circle cx="111" cy="80" r="6" fill="#0288D1"/><path d="M 135 120 Q 160 115 170 105 Q 165 112 168 95" fill="#B3E5FC" stroke="#000" stroke-width="2"/></svg>`,
    
    "Bouldertusk": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="100" cy="130" rx="60" ry="50" fill="#8D6E63" stroke="#000" stroke-width="3"/><circle cx="100" cy="70" r="42" fill="#A1887F" stroke="#000" stroke-width="3"/><path d="M 75 55 L 65 30 L 80 50" fill="#8D6E63" stroke="#000" stroke-width="3"/><path d="M 125 55 L 135 30 L 120 50" fill="#8D6E63" stroke="#000" stroke-width="3"/><ellipse cx="85" cy="65" rx="11" ry="14" fill="#FFF" stroke="#000" stroke-width="2"/><ellipse cx="115" cy="65" rx="11" ry="14" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="86" cy="67" r="7" fill="#5D4037"/><circle cx="116" cy="67" r="7" fill="#5D4037"/><path d="M 75 85 L 70 95 L 80 95" fill="#FFF" stroke="#000" stroke-width="2"/><path d="M 125 85 L 130 95 L 120 95" fill="#FFF" stroke="#000" stroke-width="2"/><rect x="75" y="170" width="18" height="25" rx="5" fill="#8D6E63" stroke="#000" stroke-width="2"/><rect x="107" y="170" width="18" height="25" rx="5" fill="#8D6E63" stroke="#000" stroke-width="2"/></svg>`,
    
    "Crystalgolem": `<svg viewBox="0 0 200 200" class="creature-svg"><rect x="75" y="105" width="50" height="65" rx="8" fill="#B39DDB" stroke="#000" stroke-width="3"/><rect x="85" y="60" width="30" height="40" rx="6" fill="#CE93D8" stroke="#000" stroke-width="3"/><rect x="90" y="72" width="20" height="10" rx="3" fill="#7E57C2" stroke="#000" stroke-width="2"/><rect x="92" y="74" width="7" height="6" fill="#FFF" opacity="0.8"/><rect x="101" y="74" width="7" height="6" fill="#FFF" opacity="0.8"/><path d="M 90 55 L 85 40 L 95 50" fill="#9575CD" stroke="#000" stroke-width="2"/><path d="M 110 55 L 115 40 L 105 50" fill="#9575CD" stroke="#000" stroke-width="2"/><rect x="55" y="120" width="14" height="35" rx="4" fill="#B39DDB" stroke="#000" stroke-width="2"/><rect x="131" y="120" width="14" height="35" rx="4" fill="#B39DDB" stroke="#000" stroke-width="2"/><rect x="82" y="165" width="15" height="28" rx="4" fill="#B39DDB" stroke="#000" stroke-width="2"/><rect x="103" y="165" width="15" height="28" rx="4" fill="#B39DDB" stroke="#000" stroke-width="2"/><path d="M 90 120 L 100 110 L 110 120" fill="#7E57C2"/><path d="M 95 145 L 100 140 L 105 145" fill="#7E57C2"/></svg>`,
    
    "Skyhawk": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="100" cy="110" rx="32" ry="38" fill="#B39DDB" stroke="#000" stroke-width="3"/><circle cx="100" cy="70" r="28" fill="#CE93D8" stroke="#000" stroke-width="3"/><path d="M 55 100 Q 25 85 15 70 Q 20 80 25 75 Q 18 65 25 55 L 55 85" fill="#9575CD" stroke="#000" stroke-width="2"/><path d="M 145 100 Q 175 85 185 70 Q 180 80 175 75 Q 182 65 175 55 L 145 85" fill="#9575CD" stroke="#000" stroke-width="2"/><ellipse cx="92" cy="68" rx="8" ry="11" fill="#FFF" stroke="#000" stroke-width="2"/><ellipse cx="108" cy="68" rx="8" ry="11" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="93" cy="70" r="5" fill="#5D4037"/><circle cx="109" cy="70" r="5" fill="#5D4037"/><path d="M 100 78 L 96 83 L 104 83 Z" fill="#FFA726" stroke="#000" stroke-width="2"/><path d="M 95 150 L 90 165 M 95 150 L 95 168 M 95 150 L 100 165" stroke="#000" stroke-width="2"/><path d="M 105 150 L 100 165 M 105 150 L 105 168 M 105 150 L 110 165" stroke="#000" stroke-width="2"/></svg>`,
    
    "Stormwing": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="100" cy="115" rx="35" ry="40" fill="#7E57C2" stroke="#000" stroke-width="3"/><circle cx="100" cy="72" r="30" fill="#9575CD" stroke="#000" stroke-width="3"/><path d="M 58 105 Q 28 95 18 80 Q 23 90 28 85 Q 20 75 25 65 L 58 90" fill="#5E35B1" stroke="#000" stroke-width="2"/><path d="M 142 105 Q 172 95 182 80 Q 177 90 172 85 Q 180 75 175 65 L 142 90" fill="#5E35B1" stroke="#000" stroke-width="2"/><ellipse cx="90" cy="70" rx="9" ry="12" fill="#FFF" stroke="#000" stroke-width="2"/><ellipse cx="110" cy="70" rx="9" ry="12" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="91" cy="72" r="6" fill="#D32F2F"/><circle cx="111" cy="72" r="6" fill="#D32F2F"/><path d="M 120 102 L 132 95 L 128 105 L 140 98" fill="#FFC107" stroke="#000" stroke-width="2"/></svg>`,
    
    "Mindreaver": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="100" cy="120" rx="38" ry="42" fill="#EC407A" stroke="#000" stroke-width="3"/><circle cx="100" cy="75" r="35" fill="#F06292" stroke="#000" stroke-width="3"/><ellipse cx="88" cy="72" rx="13" ry="16" fill="#FFF" stroke="#000" stroke-width="2"/><ellipse cx="112" cy="72" rx="13" ry="16" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="89" cy="74" r="9" fill="#7E57C2"/><circle cx="113" cy="74" r="9" fill="#7E57C2"/><circle cx="91" cy="71" r="4" fill="#FFF"/><circle cx="115" cy="71" r="4" fill="#FFF"/><path d="M 75 50 Q 70 35 78 40 Q 72 28 82 35" fill="none" stroke="#9C27B0" stroke-width="3"/><path d="M 125 50 Q 130 35 122 40 Q 128 28 118 35" fill="none" stroke="#9C27B0" stroke-width="3"/><circle cx="100" cy="75" r="45" fill="none" stroke="#9C27B0" stroke-width="2" opacity="0.3"/><circle cx="100" cy="75" r="52" fill="none" stroke="#9C27B0" stroke-width="1.5" opacity="0.2"/></svg>`,
    
    "Telepathix": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="100" cy="125" rx="40" ry="45" fill="#AB47BC" stroke="#000" stroke-width="3"/><circle cx="100" cy="70" r="38" fill="#BA68C8" stroke="#000" stroke-width="3"/><ellipse cx="87" cy="68" rx="14" ry="17" fill="#FFF" stroke="#000" stroke-width="2"/><ellipse cx="113" cy="68" rx="14" ry="17" fill="#FFF" stroke="#000" stroke-width="2"/><circle cx="88" cy="70" r="10" fill="#4A148C"/><circle cx="114" cy="70" r="10" fill="#4A148C"/><circle cx="90" cy="67" r="4" fill="#FFF"/><circle cx="116" cy="67" r="4" fill="#FFF"/><path d="M 85 45 Q 75 25 85 30 Q 78 18 88 25 Q 85 12 95 20" fill="none" stroke="#7B1FA2" stroke-width="3"/><path d="M 115 45 Q 125 25 115 30 Q 122 18 112 25 Q 115 12 105 20" fill="none" stroke="#7B1FA2" stroke-width="3"/><circle cx="100" cy="70" r="50" fill="none" stroke="#CE93D8" stroke-width="2" opacity="0.4"/><path d="M 70 110 Q 60 115 55 125" stroke="#7B1FA2" stroke-width="2" fill="none"/><path d="M 130 110 Q 140 115 145 125" stroke="#7B1FA2" stroke-width="2" fill="none"/></svg>`,
    
    "Nightbeast": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="100" cy="130" rx="50" ry="45" fill="#1A0933" stroke="#000" stroke-width="3"/><circle cx="100" cy="75" r="38" fill="#2C1654" stroke="#000" stroke-width="3"/><path d="M 75 55 L 65 30 L 80 52" fill="#1A0933" stroke="#000" stroke-width="3"/><path d="M 125 55 L 135 30 L 120 52" fill="#1A0933" stroke="#000" stroke-width="3"/><ellipse cx="88" cy="72" rx="12" ry="15" fill="#8E44AD" stroke="#000" stroke-width="2"/><ellipse cx="112" cy="72" rx="12" ry="15" fill="#8E44AD" stroke="#000" stroke-width="2"/><ellipse cx="89" cy="74" rx="7" ry="11" fill="#C0392B"/><ellipse cx="113" cy="74" rx="7" ry="11" fill="#C0392B"/><path d="M 85 90 Q 100 95 115 90" fill="none" stroke="#000" stroke-width="2"/><path d="M 88 92 L 92 98 L 96 95" fill="#FFF" stroke="#000" stroke-width="1.5"/><path d="M 104 95 L 108 98 L 112 92" fill="#FFF" stroke="#000" stroke-width="1.5"/><circle cx="100" cy="75" r="48" fill="none" stroke="#8E44AD" stroke-width="2" opacity="0.3"/><circle cx="100" cy="75" r="56" fill="none" stroke="#8E44AD" stroke-width="1.5" opacity="0.2"/></svg>`,
    
    "Chromewing": `<svg viewBox="0 0 200 200" class="creature-svg"><ellipse cx="100" cy="115" rx="38" ry="40" fill="#90A4AE" stroke="#000" stroke-width="3"/><circle cx="100" cy="70" r="32" fill="#B0BEC5" stroke="#000" stroke-width="3"/><path d="M 58 105 Q 28 95 18 80 Q 23 90 28 85 Q 20 75 25 65 L 58 90" fill="#78909C" stroke="#000" stroke-width="2"/><path d="M 142 105 Q 172 95 182 80 Q 177 90 172 85 Q 180 75 175 65 L 142 90" fill="#78909C" stroke="#000" stroke-width="2"/><rect x="93" y="63" width="14" height="8" rx="2" fill="#37474F" stroke="#000" stroke-width="2"/><rect x="95" y="64" width="10" height="6" fill="#00BCD4" opacity="0.7"/><path d="M 100 78 L 96 83 L 104 83 Z" fill="#546E7A" stroke="#000" stroke-width="2"/><rect x="92" y="100" width="16" height="22" rx="3" fill="#546E7A" stroke="#000" stroke-width="1.5"/><path d="M 60 100 L 55 92 L 62 95" fill="#90A4AE"/><path d="M 140 100 L 145 92 L 138 95" fill="#90A4AE"/></svg>`
};

// Export for use in game
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CREATURE_GRAPHICS;
}

