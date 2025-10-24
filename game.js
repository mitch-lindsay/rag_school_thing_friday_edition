// Type Effectiveness System
const TYPE_EFFECTIVENESS = {
    Fire: {
        Fire: 0.5, Water: 0.5, Grass: 2.0, Electric: 1.0, Ice: 2.0,
        Rock: 0.5, Flying: 1.0, Psychic: 1.0, Dark: 1.0, Steel: 2.0
    },
    Water: {
        Fire: 2.0, Water: 0.5, Grass: 0.5, Electric: 1.0, Ice: 1.0,
        Rock: 2.0, Flying: 1.0, Psychic: 1.0, Dark: 1.0, Steel: 1.0
    },
    Grass: {
        Fire: 0.5, Water: 2.0, Grass: 0.5, Electric: 1.0, Ice: 1.0,
        Rock: 2.0, Flying: 0.5, Psychic: 1.0, Dark: 1.0, Steel: 0.5
    },
    Electric: {
        Fire: 1.0, Water: 2.0, Grass: 0.5, Electric: 0.5, Ice: 1.0,
        Rock: 1.0, Flying: 2.0, Psychic: 1.0, Dark: 1.0, Steel: 1.0
    },
    Ice: {
        Fire: 0.5, Water: 0.5, Grass: 2.0, Electric: 1.0, Ice: 0.5,
        Rock: 1.0, Flying: 2.0, Psychic: 1.0, Dark: 1.0, Steel: 0.5
    },
    Rock: {
        Fire: 2.0, Water: 1.0, Grass: 1.0, Electric: 1.0, Ice: 2.0,
        Rock: 1.0, Flying: 2.0, Psychic: 1.0, Dark: 1.0, Steel: 0.5
    },
    Flying: {
        Fire: 1.0, Water: 1.0, Grass: 2.0, Electric: 0.5, Ice: 1.0,
        Rock: 0.5, Flying: 1.0, Psychic: 1.0, Dark: 1.0, Steel: 0.5
    },
    Psychic: {
        Fire: 1.0, Water: 1.0, Grass: 1.0, Electric: 1.0, Ice: 1.0,
        Rock: 1.0, Flying: 1.0, Psychic: 0.5, Dark: 0.5, Steel: 0.5
    },
    Dark: {
        Fire: 1.0, Water: 1.0, Grass: 1.0, Electric: 1.0, Ice: 1.0,
        Rock: 1.0, Flying: 1.0, Psychic: 2.0, Dark: 0.5, Steel: 1.0
    },
    Steel: {
        Fire: 0.5, Water: 0.5, Grass: 1.0, Electric: 0.5, Ice: 2.0,
        Rock: 2.0, Flying: 1.0, Psychic: 1.0, Dark: 1.0, Steel: 0.5
    }
};

function getTypeEffectiveness(attackType, defenseType) {
    return TYPE_EFFECTIVENESS[attackType]?.[defenseType] || 1.0;
}

function getEffectivenessMessage(multiplier) {
    if (multiplier >= 2.0) return "It's super effective!";
    if (multiplier <= 0.5) return "It's not very effective...";
    return "";
}

// Move Class
class Move {
    constructor(name, type, power, accuracy, description = "") {
        this.name = name;
        this.type = type;
        this.power = power;
        this.accuracy = accuracy;
        this.description = description;
    }

    hits() {
        return Math.random() * 100 <= this.accuracy;
    }
}

// Moves Database
const MOVES = {
    // Fire moves
    "Ember Blast": new Move("Ember Blast", "Fire", 40, 100, "A small fire attack"),
    "Flame Strike": new Move("Flame Strike", "Fire", 90, 85, "A powerful flame attack"),
    "Heat Wave": new Move("Heat Wave", "Fire", 95, 90, "Overwhelming heat damage"),
    
    // Water moves
    "Water Gun": new Move("Water Gun", "Water", 40, 100, "Shoots water at the opponent"),
    "Hydro Cannon": new Move("Hydro Cannon", "Water", 110, 80, "A massive water blast"),
    "Aqua Jet": new Move("Aqua Jet", "Water", 60, 100, "A quick water strike"),
    
    // Grass moves
    "Vine Whip": new Move("Vine Whip", "Grass", 45, 100, "Strikes with vines"),
    "Solar Beam": new Move("Solar Beam", "Grass", 120, 85, "Harnesses solar energy"),
    "Leaf Blade": new Move("Leaf Blade", "Grass", 70, 100, "Sharp leaf attack"),
    
    // Electric moves
    "Thunder Shock": new Move("Thunder Shock", "Electric", 40, 100, "A jolt of electricity"),
    "Lightning Bolt": new Move("Lightning Bolt", "Electric", 90, 85, "Powerful electric strike"),
    "Zap Cannon": new Move("Zap Cannon", "Electric", 120, 50, "Massive but inaccurate electric blast"),
    
    // Ice moves
    "Ice Shard": new Move("Ice Shard", "Ice", 40, 100, "Throws ice fragments"),
    "Blizzard": new Move("Blizzard", "Ice", 110, 70, "A devastating snowstorm"),
    "Frost Bite": new Move("Frost Bite", "Ice", 65, 100, "Freezing cold attack"),
    
    // Rock moves
    "Rock Throw": new Move("Rock Throw", "Rock", 50, 90, "Hurls rocks at the enemy"),
    "Stone Edge": new Move("Stone Edge", "Rock", 100, 80, "Sharp stone projectiles"),
    "Boulder Smash": new Move("Boulder Smash", "Rock", 75, 95, "Crushes with heavy stones"),
    
    // Flying moves
    "Gust": new Move("Gust", "Flying", 40, 100, "A gust of wind"),
    "Sky Strike": new Move("Sky Strike", "Flying", 90, 85, "Aerial attack from above"),
    "Wing Slash": new Move("Wing Slash", "Flying", 60, 100, "Slashes with wings"),
    
    // Psychic moves
    "Mind Blast": new Move("Mind Blast", "Psychic", 50, 100, "Psychic energy attack"),
    "Psycho Cut": new Move("Psycho Cut", "Psychic", 70, 100, "Sharp psychic blade"),
    "Brain Storm": new Move("Brain Storm", "Psychic", 95, 90, "Overwhelming mental assault"),
    
    // Dark moves
    "Shadow Claw": new Move("Shadow Claw", "Dark", 70, 100, "Attack from the shadows"),
    "Night Slash": new Move("Night Slash", "Dark", 70, 100, "Slash with dark energy"),
    "Dark Pulse": new Move("Dark Pulse", "Dark", 80, 100, "Dark energy wave"),
    
    // Steel moves
    "Metal Claw": new Move("Metal Claw", "Steel", 50, 95, "Steel-reinforced strike"),
    "Iron Hammer": new Move("Iron Hammer", "Steel", 100, 85, "Crushes with metal force"),
    "Steel Beam": new Move("Steel Beam", "Steel", 90, 95, "Focused metal energy")
};

// Creature Class
class Creature {
    constructor(name, type, maxHp, attack, defense, speed, moves, icon) {
        this.name = name;
        this.type = type;
        this.maxHp = maxHp;
        this.currentHp = maxHp;
        this.attack = attack;
        this.defense = defense;
        this.speed = speed;
        this.moves = moves;
        this.icon = icon;
        this.isFainted = false;
    }

    takeDamage(damage) {
        this.currentHp = Math.max(0, this.currentHp - damage);
        if (this.currentHp === 0) {
            this.isFainted = true;
        }
    }

    getHpPercentage() {
        return (this.currentHp / this.maxHp) * 100;
    }

    clone() {
        return new Creature(
            this.name, this.type, this.maxHp, this.attack,
            this.defense, this.speed, this.moves, this.icon
        );
    }
}

// Creature Database
const CREATURES_DATABASE = {
    // Fire Type - HP increased by 2x
    "Emberfox": new Creature("Emberfox", "Fire", 156, 84, 58, 100, 
        [MOVES["Ember Blast"], MOVES["Flame Strike"], MOVES["Wing Slash"]], "Emberfox"),
    "Volcanoth": new Creature("Volcanoth", "Fire", 240, 95, 75, 45,
        [MOVES["Flame Strike"], MOVES["Heat Wave"], MOVES["Rock Throw"]], "Volcanoth"),
    "Infernowl": new Creature("Infernowl", "Fire", 170, 90, 60, 95,
        [MOVES["Ember Blast"], MOVES["Flame Strike"], MOVES["Sky Strike"]], "Infernowl"),
    
    // Water Type - HP increased by 2x
    "Aquafin": new Creature("Aquafin", "Water", 158, 83, 100, 85,
        [MOVES["Water Gun"], MOVES["Aqua Jet"], MOVES["Ice Shard"]], "Aquafin"),
    "Tidalcrab": new Creature("Tidalcrab", "Water", 190, 88, 110, 35,
        [MOVES["Water Gun"], MOVES["Hydro Cannon"], MOVES["Metal Claw"]], "Tidalcrab"),
    "Wavewolf": new Creature("Wavewolf", "Water", 180, 92, 72, 98,
        [MOVES["Aqua Jet"], MOVES["Hydro Cannon"], MOVES["Frost Bite"]], "Wavewolf"),
    
    // Grass Type - HP increased by 2x
    "Leafstalker": new Creature("Leafstalker", "Grass", 164, 79, 88, 90,
        [MOVES["Vine Whip"], MOVES["Leaf Blade"], MOVES["Shadow Claw"]], "Leafstalker"),
    "Floramoth": new Creature("Floramoth", "Grass", 200, 75, 95, 70,
        [MOVES["Vine Whip"], MOVES["Solar Beam"], MOVES["Gust"]], "Floramoth"),
    "Vineking": new Creature("Vineking", "Grass", 210, 92, 85, 60,
        [MOVES["Vine Whip"], MOVES["Leaf Blade"], MOVES["Solar Beam"]], "Vineking"),
    
    // Electric Type - HP increased by 2x
    "Zaprabbit": new Creature("Zaprabbit", "Electric", 140, 88, 55, 115,
        [MOVES["Thunder Shock"], MOVES["Lightning Bolt"], MOVES["Metal Claw"]], "Zaprabbit"),
    "Voltdrake": new Creature("Voltdrake", "Electric", 176, 95, 68, 105,
        [MOVES["Thunder Shock"], MOVES["Lightning Bolt"], MOVES["Sky Strike"]], "Voltdrake"),
    "Stormhound": new Creature("Stormhound", "Electric", 170, 90, 70, 100,
        [MOVES["Thunder Shock"], MOVES["Zap Cannon"], MOVES["Shadow Claw"]], "Stormhound"),
    
    // Ice Type - HP increased by 2x
    "Frostfang": new Creature("Frostfang", "Ice", 176, 92, 78, 88,
        [MOVES["Ice Shard"], MOVES["Frost Bite"], MOVES["Aqua Jet"]], "Frostfang"),
    "Glaciowl": new Creature("Glaciowl", "Ice", 190, 85, 82, 85,
        [MOVES["Ice Shard"], MOVES["Blizzard"], MOVES["Wing Slash"]], "Glaciowl"),
    "Snowlynx": new Creature("Snowlynx", "Ice", 160, 100, 70, 105,
        [MOVES["Ice Shard"], MOVES["Frost Bite"], MOVES["Shadow Claw"]], "Snowlynx"),
    
    // Rock Type - HP increased by 2x
    "Bouldertusk": new Creature("Bouldertusk", "Rock", 220, 100, 115, 40,
        [MOVES["Rock Throw"], MOVES["Boulder Smash"], MOVES["Stone Edge"]], "Bouldertusk"),
    "Crystalgolem": new Creature("Crystalgolem", "Rock", 210, 88, 120, 35,
        [MOVES["Rock Throw"], MOVES["Stone Edge"], MOVES["Iron Hammer"]], "Crystalgolem"),
    
    // Flying Type - HP increased by 2x
    "Skyhawk": new Creature("Skyhawk", "Flying", 150, 85, 60, 120,
        [MOVES["Gust"], MOVES["Wing Slash"], MOVES["Sky Strike"]], "Skyhawk"),
    "Stormwing": new Creature("Stormwing", "Flying", 164, 92, 65, 115,
        [MOVES["Wing Slash"], MOVES["Sky Strike"], MOVES["Lightning Bolt"]], "Stormwing"),
    
    // Psychic Type - HP increased by 2x
    "Mindreaver": new Creature("Mindreaver", "Psychic", 170, 95, 75, 90,
        [MOVES["Mind Blast"], MOVES["Psycho Cut"], MOVES["Brain Storm"]], "Mindreaver"),
    "Telepathix": new Creature("Telepathix", "Psychic", 180, 100, 70, 95,
        [MOVES["Mind Blast"], MOVES["Brain Storm"], MOVES["Shadow Claw"]], "Telepathix"),
    
    // Dark Type - HP increased by 2x
    "Shadowpanther": new Creature("Shadowpanther", "Dark", 176, 105, 68, 110,
        [MOVES["Shadow Claw"], MOVES["Night Slash"], MOVES["Dark Pulse"]], "Shadowpanther"),
    "Nightbeast": new Creature("Nightbeast", "Dark", 190, 110, 70, 100,
        [MOVES["Shadow Claw"], MOVES["Dark Pulse"], MOVES["Psycho Cut"]], "Nightbeast"),
    
    // Steel Type - HP increased by 2x
    "Ironclad": new Creature("Ironclad", "Steel", 200, 95, 125, 45,
        [MOVES["Metal Claw"], MOVES["Steel Beam"], MOVES["Iron Hammer"]], "Ironclad"),
    "Chromewing": new Creature("Chromewing", "Steel", 176, 90, 110, 75,
        [MOVES["Metal Claw"], MOVES["Steel Beam"], MOVES["Wing Slash"]], "Chromewing")
};

// Game State
let gameState = {
    playerCreature: null,
    opponentCreature: null,
    turnCount: 0,
    battleLog: [],
    isPlayerTurn: true,
    selectedCreature: null,
    isTwoPlayerMode: false,
    player1SelectedMove: null,
    player2SelectedMove: null,
    currentPlayer: 1
};

// Battle Functions
function calculateDamage(attacker, defender, move) {
    const baseDamage = (move.power * attacker.attack) / (defender.defense * 2);
    const typeMultiplier = getTypeEffectiveness(move.type, defender.type);
    const randomFactor = 0.85 + Math.random() * 0.15;
    const isCritical = Math.random() < 0.0625;
    const criticalMultiplier = isCritical ? 1.5 : 1.0;
    
    const finalDamage = Math.max(1, Math.floor(baseDamage * typeMultiplier * randomFactor * criticalMultiplier));
    
    return {
        damage: finalDamage,
        typeMultiplier,
        isCritical
    };
}

function addBattleLog(message, important = false) {
    const log = document.getElementById('battle-log');
    const entry = document.createElement('div');
    entry.className = 'battle-log-entry' + (important ? ' important' : '');
    entry.textContent = message;
    log.appendChild(entry);
    log.scrollTop = log.scrollHeight;
}

function updateHP(creature, isPlayer) {
    const prefix = isPlayer ? 'player' : 'opponent';
    const hpBar = document.getElementById(`${prefix}-hp-bar`);
    const hpText = document.getElementById(`${prefix}-hp-text`);
    
    const percentage = creature.getHpPercentage();
    hpBar.style.width = percentage + '%';
    hpText.textContent = `${creature.currentHp}/${creature.maxHp}`;
    
    // Update color based on HP
    hpBar.classList.remove('low', 'critical');
    if (percentage <= 25) {
        hpBar.classList.add('critical');
    } else if (percentage <= 50) {
        hpBar.classList.add('low');
    }
}

function executeMove(attacker, defender, move, isPlayerAttacker) {
    addBattleLog(`${attacker.name} used ${move.name}!`, true);
    
    if (!move.hits()) {
        addBattleLog(`${attacker.name}'s attack missed!`);
        return false;
    }
    
    const result = calculateDamage(attacker, defender, move);
    
    if (result.isCritical) {
        addBattleLog("Critical hit!");
    }
    
    defender.takeDamage(result.damage);
    addBattleLog(`Dealt ${result.damage} damage to ${defender.name}!`);
    
    const effectivenessMsg = getEffectivenessMessage(result.typeMultiplier);
    if (effectivenessMsg) {
        addBattleLog(effectivenessMsg);
    }
    
    // Animate damage
    const displayId = isPlayerAttacker ? 'opponent-display' : 'player-display';
    const display = document.getElementById(displayId);
    display.classList.add('shake');
    setTimeout(() => display.classList.remove('shake'), 500);
    
    // Trigger 3D attack animation
    if (window.battleScene3D) {
        const attackerSide = isPlayerAttacker ? 'player' : 'opponent';
        window.battleScene3D.playAttackAnimation(attackerSide, attackerSide === 'player' ? 'opponent' : 'player', move.type);
    }
    
    // Trigger attack animation effect
    if (typeof createAttackEffect === 'function') {
        setTimeout(() => {
            createAttackEffect(move.type, display);
        }, 200);
    }
    
    updateHP(defender, !isPlayerAttacker);
    
    return true;
}

function determineFirstAttacker() {
    const player = gameState.playerCreature;
    const opponent = gameState.opponentCreature;
    
    if (player.speed > opponent.speed) {
        return true; // Player goes first
    } else if (opponent.speed > player.speed) {
        return false; // Opponent goes first
    } else {
        return Math.random() < 0.5; // Random if tied
    }
}

function executeTurn(playerMove) {
    const player = gameState.playerCreature;
    const opponent = gameState.opponentCreature;
    
    // Disable moves during turn execution
    const moveButtons = document.querySelectorAll('.move-button');
    moveButtons.forEach(btn => btn.disabled = true);
    
    if (gameState.isTwoPlayerMode) {
        // Two player mode: store moves and wait for both players
        if (gameState.currentPlayer === 1) {
            gameState.player1SelectedMove = playerMove;
            gameState.currentPlayer = 2;
            
            // Update UI for player 2
            updateMoveSelection(opponent, 2);
            addBattleLog(`Player 1 selected ${playerMove.name}. Waiting for Player 2...`, true);
        } else {
            gameState.player2SelectedMove = playerMove;
            
            // Both players have selected, execute turn
            executeTwoPlayerTurn();
        }
    } else {
        // Single player mode: AI opponent
        const opponentMove = opponent.moves[Math.floor(Math.random() * opponent.moves.length)];
        
        gameState.turnCount++;
        document.getElementById('turn-indicator').textContent = `Turn ${gameState.turnCount}`;
        
        const playerFirst = determineFirstAttacker();
        
        setTimeout(() => {
            if (playerFirst) {
                executeMove(player, opponent, playerMove, true);
                
                if (!opponent.isFainted) {
                    setTimeout(() => {
                        executeMove(opponent, player, opponentMove, false);
                        checkBattleEnd();
                    }, 1500);
                } else {
                    checkBattleEnd();
                }
            } else {
                executeMove(opponent, player, opponentMove, false);
                
                if (!player.isFainted) {
                    setTimeout(() => {
                        executeMove(player, opponent, playerMove, true);
                        checkBattleEnd();
                    }, 1500);
                } else {
                    checkBattleEnd();
                }
            }
        }, 500);
    }
}

function executeTwoPlayerTurn() {
    const player = gameState.playerCreature;
    const opponent = gameState.opponentCreature;
    const p1Move = gameState.player1SelectedMove;
    const p2Move = gameState.player2SelectedMove;
    
    gameState.turnCount++;
    document.getElementById('turn-indicator').textContent = `Turn ${gameState.turnCount}`;
    
    const playerFirst = determineFirstAttacker();
    
    setTimeout(() => {
        if (playerFirst) {
            executeMove(player, opponent, p1Move, true);
            
            if (!opponent.isFainted) {
                setTimeout(() => {
                    executeMove(opponent, player, p2Move, false);
                    checkTwoPlayerBattleEnd();
                }, 1500);
            } else {
                checkTwoPlayerBattleEnd();
            }
        } else {
            executeMove(opponent, player, p2Move, false);
            
            if (!player.isFainted) {
                setTimeout(() => {
                    executeMove(player, opponent, p1Move, true);
                    checkTwoPlayerBattleEnd();
                }, 1500);
            } else {
                checkTwoPlayerBattleEnd();
            }
        }
    }, 500);
}

function checkTwoPlayerBattleEnd() {
    const player = gameState.playerCreature;
    const opponent = gameState.opponentCreature;
    
    if (player.isFainted || opponent.isFainted) {
        setTimeout(() => endBattle(opponent.isFainted), 1000);
    } else {
        // Reset for next turn
        gameState.currentPlayer = 1;
        gameState.player1SelectedMove = null;
        gameState.player2SelectedMove = null;
        
        // Update UI for player 1's turn
        updateMoveSelection(player, 1);
    }
}

function updateMoveSelection(creature, playerNum) {
    const movesGrid = document.getElementById('moves-grid');
    movesGrid.innerHTML = '';
    
    const header = document.querySelector('.battle-controls h3');
    header.textContent = `Player ${playerNum}: Choose Your Move`;
    
    creature.moves.forEach(move => {
        const btn = document.createElement('button');
        btn.className = 'move-button';
        btn.innerHTML = `
            <div class="move-name">${move.name}</div>
            <div class="move-details">
                <span class="creature-type type-${move.type}" style="padding: 2px 8px; font-size: 0.8em;">${move.type}</span>
                Power: ${move.power} | Accuracy: ${move.accuracy}%
            </div>
        `;
        btn.onclick = () => executeTurn(move);
        movesGrid.appendChild(btn);
    });
}

function checkBattleEnd() {
    const player = gameState.playerCreature;
    const opponent = gameState.opponentCreature;
    
    if (player.isFainted || opponent.isFainted) {
        setTimeout(() => endBattle(opponent.isFainted), 1000);
    } else {
        // Re-enable move buttons
        const moveButtons = document.querySelectorAll('.move-button');
        moveButtons.forEach(btn => btn.disabled = false);
    }
}

function endBattle(playerWon) {
    const resultDiv = document.getElementById('battle-result');
    resultDiv.className = 'battle-result ' + (playerWon ? 'victory' : 'defeat');
    
    const message = playerWon 
        ? `<h2>🎉 Victory! 🎉</h2><p>${gameState.opponentCreature.name} fainted!</p>`
        : `<h2>😔 Defeat 😔</h2><p>${gameState.playerCreature.name} fainted!</p>`;
    
    resultDiv.innerHTML = message + '<button class="btn btn-primary" onclick="showMenu()">Back to Menu</button>';
    resultDiv.classList.remove('hidden');
    
    // Hide battle controls
    document.querySelector('.battle-controls').classList.add('hidden');
    
    // Play victory or defeat music
    if (typeof musicSystem !== 'undefined') {
        if (playerWon) {
            musicSystem.playVictoryTheme();
        } else {
            musicSystem.playDefeatTheme();
        }
    }
}

function forfeitBattle() {
    if (confirm('Are you sure you want to forfeit this battle?')) {
        addBattleLog('You fled from the battle!', true);
        endBattle(false);
    }
}

// UI Functions
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showMenu() {
    showScreen('menu-screen');
    gameState = {
        playerCreature: null,
        opponentCreature: null,
        turnCount: 0,
        battleLog: [],
        isPlayerTurn: true,
        selectedCreature: null
    };
    
    // Play menu music
    if (typeof musicSystem !== 'undefined') {
        musicSystem.playMenuTheme();
    }
}

function getCreatureGraphic(creatureName) {
    return CREATURE_GRAPHICS[creatureName] || '<div style="font-size: 3em;">❓</div>';
}

function createCreatureCard(creature, onClick, selectable = true) {
    const card = document.createElement('div');
    card.className = 'creature-card';
    if (selectable) {
        card.onclick = () => onClick(creature);
    }
    
    card.innerHTML = `
        <div class="creature-type type-${creature.type}">${creature.type}</div>
        <div class="creature-icon-container">
            ${getCreatureGraphic(creature.icon)}
        </div>
        <div class="creature-name">${creature.name}</div>
        <div class="creature-stats">
            <div class="stat"><span class="stat-label">HP:</span> ${creature.maxHp}</div>
            <div class="stat"><span class="stat-label">ATK:</span> ${creature.attack}</div>
            <div class="stat"><span class="stat-label">DEF:</span> ${creature.defense}</div>
            <div class="stat"><span class="stat-label">SPD:</span> ${creature.speed}</div>
        </div>
        <div style="margin-top: 10px; font-size: 0.85em; color: #666;">
            ${creature.moves.map(m => m.name).join(', ')}
        </div>
    `;
    
    return card;
}

function createTypeFilter(containerId, onFilter) {
    const container = document.getElementById(containerId);
    const types = ['All', ...new Set(Object.values(CREATURES_DATABASE).map(c => c.type))];
    
    types.forEach(type => {
        const btn = document.createElement('button');
        btn.className = 'type-filter-btn' + (type === 'All' ? ' active' : '');
        if (type !== 'All') {
            btn.className += ` type-${type}`;
        } else {
            btn.style.background = '#e0e0e0';
            btn.style.color = '#333';
        }
        btn.textContent = type;
        btn.onclick = () => {
            document.querySelectorAll(`#${containerId} .type-filter-btn`).forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            onFilter(type);
        };
        container.appendChild(btn);
    });
}

function displayCreatures(gridId, filterType = 'All', onClick, selectable = true) {
    const grid = document.getElementById(gridId);
    grid.innerHTML = '';
    
    const creatures = Object.values(CREATURES_DATABASE)
        .filter(c => filterType === 'All' || c.type === filterType)
        .sort((a, b) => a.name.localeCompare(b.name));
    
    creatures.forEach(creature => {
        grid.appendChild(createCreatureCard(creature, onClick, selectable));
    });
}

function startSinglePlayer() {
    gameState.isTwoPlayerMode = false;
    showCreatureSelection(1);
}

function startTwoPlayer() {
    gameState.isTwoPlayerMode = true;
    showCreatureSelection(1);
}

function showCreatureSelection(playerNum) {
    showScreen('selection-screen');
    
    const header = document.querySelector('#selection-screen h2');
    if (gameState.isTwoPlayerMode) {
        header.textContent = `Player ${playerNum}: Choose Your Creature`;
    } else {
        header.textContent = 'Choose Your Creature';
    }
    
    const grid = document.getElementById('creature-grid');
    const filterContainer = document.getElementById('type-filter');
    filterContainer.innerHTML = '';
    
    createTypeFilter('type-filter', (type) => {
        displayCreatures('creature-grid', type, (creature) => selectCreature(creature, playerNum));
    });
    
    displayCreatures('creature-grid', 'All', (creature) => selectCreature(creature, playerNum));
}

function startBattle() {
    startSinglePlayer();
}

function selectCreature(creature, playerNum) {
    const selectedCreature = creature.clone();
    
    // Visual feedback
    document.querySelectorAll('#creature-grid .creature-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.target.closest('.creature-card').classList.add('selected');
    
    if (gameState.isTwoPlayerMode) {
        if (playerNum === 1) {
            gameState.playerCreature = selectedCreature;
            // Show player 2 selection after short delay
            setTimeout(() => {
                showCreatureSelection(2);
            }, 500);
        } else {
            gameState.opponentCreature = selectedCreature;
            // Start battle after both selected
            setTimeout(() => {
                initializeTwoPlayerBattle();
            }, 500);
        }
    } else {
        // Single player mode
        gameState.selectedCreature = selectedCreature;
        setTimeout(() => {
            initializeBattle();
        }, 500);
    }
}

function quickBattle() {
    gameState.isTwoPlayerMode = false;
    const creatureNames = Object.keys(CREATURES_DATABASE);
    const randomPlayer = creatureNames[Math.floor(Math.random() * creatureNames.length)];
    let randomOpponent = creatureNames[Math.floor(Math.random() * creatureNames.length)];
    
    // Make sure opponent is different
    while (randomOpponent === randomPlayer) {
        randomOpponent = creatureNames[Math.floor(Math.random() * creatureNames.length)];
    }
    
    gameState.selectedCreature = CREATURES_DATABASE[randomPlayer].clone();
    initializeBattle();
}

function initializeBattle() {
    const player = gameState.selectedCreature;
    
    // Choose random opponent
    const creatureNames = Object.keys(CREATURES_DATABASE).filter(name => name !== player.name);
    const opponentName = creatureNames[Math.floor(Math.random() * creatureNames.length)];
    const opponent = CREATURES_DATABASE[opponentName].clone();
    
    gameState.playerCreature = player;
    gameState.opponentCreature = opponent;
    
    setupBattleScreen(player, opponent, false);
}

function initializeTwoPlayerBattle() {
    const player = gameState.playerCreature;
    const opponent = gameState.opponentCreature;
    
    setupBattleScreen(player, opponent, true);
}

function setupBattleScreen(player, opponent, isTwoPlayer) {
    gameState.turnCount = 0;
    gameState.battleLog = [];
    gameState.currentPlayer = 1;
    gameState.player1SelectedMove = null;
    gameState.player2SelectedMove = null;
    
    showScreen('battle-screen');
    
    // Play battle music
    if (typeof musicSystem !== 'undefined') {
        musicSystem.playBattleTheme();
    }
    
    // Initialize 3D Battle Scene
    if (typeof BattleScene3D !== 'undefined' && typeof THREE !== 'undefined') {
        // Dispose old scene if exists
        if (window.battleScene3D) {
            window.battleScene3D.dispose();
        }
        
        // Create new 3D scene
        window.battleScene3D = new BattleScene3D('battle-arena-3d');
        
        // Set arena type
        const arenaType = [player.type, opponent.type].includes('Fire') ? 'Fire' :
                          [player.type, opponent.type].includes('Water') ? 'Water' :
                          [player.type, opponent.type].includes('Ice') ? 'Ice' :
                          [player.type, opponent.type].includes('Rock') ? 'Rock' :
                          'Grass';
        window.battleScene3D.createArena(arenaType);
        
        // Set creatures
        window.battleScene3D.setPlayerCreature(player.name, player.type);
        window.battleScene3D.setOpponentCreature(opponent.name, opponent.type);
    }
    
    // Setup battle UI with player labels
    const playerLabel = isTwoPlayer ? 'Player 1' : 'Your Creature';
    const opponentLabel = isTwoPlayer ? 'Player 2' : 'Opponent';
    
    document.getElementById('player-icon').innerHTML = getCreatureGraphic(player.icon);
    document.getElementById('player-name').textContent = isTwoPlayer ? `${playerLabel}: ${player.name}` : player.name;
    document.getElementById('player-type').textContent = player.type;
    document.getElementById('player-type').className = `creature-type type-${player.type}`;
    
    document.getElementById('opponent-icon').innerHTML = getCreatureGraphic(opponent.icon);
    document.getElementById('opponent-name').textContent = isTwoPlayer ? `${opponentLabel}: ${opponent.name}` : opponent.name;
    document.getElementById('opponent-type').textContent = opponent.type;
    document.getElementById('opponent-type').className = `creature-type type-${opponent.type}`;
    
    updateHP(player, true);
    updateHP(opponent, false);
    
    // Setup moves for current player
    if (isTwoPlayer) {
        updateMoveSelection(player, 1);
    } else {
        const movesGrid = document.getElementById('moves-grid');
        movesGrid.innerHTML = '';
        
        const header = document.querySelector('.battle-controls h3');
        header.textContent = 'Choose Your Move';
        
        player.moves.forEach(move => {
            const btn = document.createElement('button');
            btn.className = 'move-button';
            btn.innerHTML = `
                <div class="move-name">${move.name}</div>
                <div class="move-details">
                    <span class="creature-type type-${move.type}" style="padding: 2px 8px; font-size: 0.8em;">${move.type}</span>
                    Power: ${move.power} | Accuracy: ${move.accuracy}%
                </div>
            `;
            btn.onclick = () => executeTurn(move);
            movesGrid.appendChild(btn);
        });
    }
    
    // Reset battle log and result
    document.getElementById('battle-log').innerHTML = '';
    document.getElementById('battle-result').innerHTML = '';
    document.getElementById('battle-result').classList.add('hidden');
    document.querySelector('.battle-controls').classList.remove('hidden');
    
    const turnText = isTwoPlayer ? 'Battle Start! Player 1 goes first!' : 'Battle Start!';
    document.getElementById('turn-indicator').textContent = turnText;
    
    const vsText = isTwoPlayer ? 
        `Player 1 (${player.name}) vs Player 2 (${opponent.name})! Battle begins!` :
        `${player.name} vs ${opponent.name}! Battle begins!`;
    addBattleLog(vsText, true);
}

function showCreatures() {
    showScreen('encyclopedia-screen');
    
    const filterContainer = document.getElementById('encyclopedia-filter');
    filterContainer.innerHTML = '';
    
    createTypeFilter('encyclopedia-filter', (type) => {
        displayCreatures('encyclopedia-grid', type, () => {}, false);
    });
    
    displayCreatures('encyclopedia-grid', 'All', () => {}, false);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    showMenu();
    
    // Setup music toggle button
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', () => {
            const isMuted = musicSystem.toggleMute();
            musicToggle.textContent = isMuted ? '🔇' : '🎵';
            musicToggle.classList.toggle('muted', isMuted);
        });
    }
});

