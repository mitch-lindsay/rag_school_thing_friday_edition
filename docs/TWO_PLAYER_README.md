# Two Player Mode 👥

**Version 4.0 Feature - Local Multiplayer**

## Overview

Play against a friend on the same computer! Both players can select their own creatures and take turns choosing moves in an epic head-to-head battle.

## How to Play

### Starting a Two Player Game

1. **Select Two Player Mode**
   - From the main menu, click **"👥 Two Player (Local)"**

2. **Player 1 Chooses Creature**
   - Player 1 browses all creatures
   - Filter by type if desired
   - Click to select your creature
   - The screen shows: "Player 1: Choose Your Creature"

3. **Player 2 Chooses Creature**
   - After Player 1 selects, Player 2's turn
   - Player 2 browses all creatures
   - Can choose the same type or different
   - Click to select your creature
   - The screen shows: "Player 2: Choose Your Creature"

4. **Battle Begins!**
   - Both creatures appear on the arena
   - Labels show "Player 1:" and "Player 2:"
   - Battle starts with Player 1's turn

### During Battle

#### **Turn Structure**

**Player 1's Turn:**
- Screen shows: "Player 1: Choose Your Move"
- Player 1 selects a move from their creature's 3 moves
- Move is locked in (other player can't see which move)
- Battle log shows: "Player 1 selected [Move]. Waiting for Player 2..."

**Player 2's Turn:**
- Screen automatically updates to: "Player 2: Choose Your Move"  
- Player 2 selects a move from their creature's 3 moves
- Both moves execute immediately!

#### **Move Execution**
- **Speed determines order** (faster creature attacks first)
- Both attacks happen in the same turn
- Damage, type effectiveness, and critical hits calculated
- HP bars update in real-time
- Battle continues until one creature faints

### Strategy Tips for 2-Player

1. **Mind Games**
   - Predict your opponent's move
   - Type effectiveness is critical
   - Switch between offensive and defensive moves

2. **Speed Advantage**
   - Faster creature attacks first each turn
   - Can KO opponent before they attack
   - Consider speed when choosing creatures

3. **Type Matchups**
   - Super effective moves deal 2x damage
   - Not very effective deals 0.5x damage
   - Know the type chart!

4. **HP Management**
   - All creatures have 2x HP (extended battles)
   - 8-12 turns on average
   - Don't waste powerful moves early

## Game Flow Example

```
MENU
↓
Player 1 selects: Emberfox (Fire)
↓
Player 2 selects: Aquafin (Water)
↓
BATTLE BEGINS
↓
Turn 1:
  - Player 1 chooses: Flame Strike
  - Player 2 chooses: Water Gun
  - Aquafin faster → Water Gun hits first (super effective!)
  - Emberfox hits with Flame Strike
↓
Turn 2:
  - Player 1 chooses move
  - Player 2 chooses move
  - Repeat...
↓
BATTLE ENDS
  - One creature faints
  - Winner announced
  - Return to menu
```

## UI Features

### Battle Screen Labels

**Single Player Mode:**
- Left: "Your Creature: [Name]"
- Right: "Opponent: [Name]"
- Move header: "Choose Your Move"

**Two Player Mode:**
- Left: "Player 1: [Name]"
- Right: "Player 2: [Name]"
- Move header: "Player 1: Choose Your Move" (alternates)

### Turn Indicators

- **Battle Start**: "Battle Start! Player 1 goes first!"
- **Player 1's Turn**: "Player 1: Choose Your Move"
- **Player 2's Turn**: "Player 2: Choose Your Move"
- **Turn Counter**: "Turn 3" (etc.)

### Battle Log

The battle log shows all actions:
- "Player 1 (Emberfox) vs Player 2 (Aquafin)! Battle begins!"
- "Player 1 selected Flame Strike. Waiting for Player 2..."
- "Player 2 used Water Gun!"
- "Dealt 45 damage to Emberfox!"
- "It's super effective!"

## Technical Details

### Game State

Two player mode adds these properties:
```javascript
gameState: {
    isTwoPlayerMode: true,
    currentPlayer: 1 or 2,
    player1SelectedMove: Move object,
    player2SelectedMove: Move object
}
```

### Turn Flow

1. Player 1 selects move → stored in `player1SelectedMove`
2. UI switches to Player 2's moves
3. Player 2 selects move → stored in `player2SelectedMove`
4. Both moves execute based on speed
5. Reset for next turn back to Player 1

### Fair Play

- **Move secrecy**: Other player can't see what was selected
- **Simultaneous turns**: Both choose before seeing results
- **Speed-based execution**: Faster creature always goes first
- **Same rules**: Type effectiveness, damage, everything identical to single player

## Comparison: Single Player vs Two Player

| Feature | Single Player | Two Player |
|---------|---------------|------------|
| Opponent | AI (random moves) | Human player |
| Creature Selection | Player chooses, AI random | Both players choose |
| Move Selection | Player chooses, AI random | Both players choose |
| Turn Structure | One choice per turn | Two choices per turn |
| Strategy | Predict AI patterns | Predict opponent's strategy |
| Labels | "You" vs "Opponent" | "Player 1" vs "Player 2" |

## Best Practices

### For the Best Experience:

1. **Sit together** - Share one screen/computer
2. **Look away** during opponent's turn (honor system for move secrecy)
3. **Discuss strategy** after battles to improve
4. **Try different creatures** - all 25+ creatures available
5. **Use type chart** - keep CREATURES.md or type chart handy

### House Rules (Optional):

- **Draft mode**: Take turns picking from creature list
- **Best of 3**: Play multiple rounds
- **Type restriction**: Both pick same type
- **Random select**: Use Quick Battle for both
- **No duplicate creatures**: Can't both pick same creature

## Accessibility

- **Hot seat multiplayer** - One device, pass between players
- **Turn-based** - No time pressure
- **Clear indicators** - Always know whose turn it is
- **Battle log** - Review what happened
- **Same controls** - Click moves, no complex inputs

## Tips for Teaching New Players

1. Start with **Quick Battle** to learn mechanics
2. Explain **type effectiveness** (fire beats grass, etc.)
3. Show the **creature encyclopedia** before choosing
4. Play a **practice round** in single player first
5. Use **balanced creatures** (not just high attack)

## Troubleshooting

**Q: How do I keep moves secret?**
A: Player should look away during opponent's turn, or use hand to cover screen.

**Q: Can we play online?**
A: Not yet! This is local multiplayer only. Online mode planned for future version.

**Q: What if we both want the same creature?**
A: First player to select gets it, or use house rules to prevent this.

**Q: Can we have teams of multiple creatures?**
A: Not yet! Currently 1v1 only. Team battles planned for future.

**Q: How do we restart a battle?**
A: One player forfeits, then select Two Player mode again from menu.

## Future Features (Planned)

- [ ] Online multiplayer (network play)
- [ ] Spectator mode
- [ ] Replay system
- [ ] Tournament brackets
- [ ] Team battles (3v3)
- [ ] Draft mode (alternating picks)
- [ ] Timer per turn (optional)
- [ ] Move history display
- [ ] Rematch button

---

**Enjoy battling with friends!** 👥⚔️

May the best trainer win!

