/**
 * WEALTH RUNNER - Financial Adventure Game
 * A Mario-style platformer teaching finance concepts
 */

// ==========================================
// Game Constants
// ==========================================

const GRAVITY = 0.4;
const FRICTION = 0.85;
const MAX_FALL_SPEED = 12;
const PLAYER_SPEED = 6;
const PLAYER_RUN_SPEED = 10;
const JUMP_FORCE = -16;
const JUMP_FORCE_BOOSTED = -18;
const TILE_SIZE = 40;
const AIR_CONTROL = 0.9; // Better air control for wider jumps
const COYOTE_TIME = 100; // ms of grace period after leaving platform
const JUMP_BUFFER = 100; // ms to buffer jump input

// ==========================================
// Finance Content Database
// ==========================================

const FINANCE_TIPS = {
    coins: [
        "Pay yourself first! Save before spending.",
        "Compound interest is the 8th wonder of the world!",
        "A budget is telling your money where to go.",
        "Diversification reduces investment risk.",
        "Start investing early - time is your greatest asset!",
        "Emergency fund: 3-6 months of expenses saved.",
        "The best time to invest was yesterday. The second best is today!",
        "Dollar-cost averaging smooths out market volatility.",
        "Index funds often outperform actively managed funds.",
        "Max out employer 401(k) match - it's free money!",
        "High-yield savings accounts beat regular savings.",
        "Track every expense for a month to understand spending.",
        "The 50/30/20 rule: Needs, Wants, Savings.",
        "Avoid lifestyle inflation when income increases.",
        "Automate your savings to build wealth effortlessly."
    ],
    powerups: [
        "Bull Market: When optimism drives prices up!",
        "Diversification protects your portfolio!",
        "Insurance protects against unexpected losses.",
        "Compound interest accelerates wealth growth!"
    ]
};

const DEATH_MESSAGES = [
    {
        title: "Credit Card Debt Overwhelmed You!",
        lesson: "High-interest credit card debt can spiral quickly. Always pay more than the minimum and prioritize paying off high-interest debt first. The average credit card APR is over 20%!"
    },
    {
        title: "You Fell for a Get-Rich-Quick Scheme!",
        lesson: "If it sounds too good to be true, it probably is. Legitimate investments don't promise guaranteed high returns. Always research before investing and be wary of pressure tactics."
    },
    {
        title: "Lifestyle Inflation Got You!",
        lesson: "When income increases, it's tempting to upgrade everything. Instead, maintain your lifestyle and invest the difference. Your future self will thank you!"
    },
    {
        title: "No Emergency Fund Safety Net!",
        lesson: "Without an emergency fund, unexpected expenses can derail your finances. Aim to save 3-6 months of expenses in an easily accessible account."
    },
    {
        title: "Market Timing Failure!",
        lesson: "Time in the market beats timing the market. Trying to predict market movements usually leads to buying high and selling low. Stay invested for the long term!"
    },
    {
        title: "Hidden Fees Drained Your Wealth!",
        lesson: "Investment fees compound over time and can cost you thousands. Look for low-cost index funds with expense ratios under 0.2%. A 1% fee difference can mean 25% less wealth over 35 years!"
    },
    {
        title: "Impulse Spending Trap!",
        lesson: "Impulse purchases add up quickly. Use the 24-hour rule: wait a day before non-essential purchases. You'll find many 'must-haves' become 'don't needs'."
    },
    {
        title: "Insufficient Insurance Coverage!",
        lesson: "Skipping insurance to save money can be devastating. Health emergencies, car accidents, or liability claims can wipe out years of savings. Protect your wealth with proper coverage."
    }
];

const LEVEL_LESSONS = {
    '1-1': "Great start! Creating a budget is the foundation of financial health. Track your income and expenses to see where your money goes.",
    '1-2': "Excellent! You learned to distinguish needs from wants. Prioritizing essential expenses ensures financial stability.",
    '1-3': "Well done! Cutting unnecessary subscriptions and small expenses can save thousands annually.",
    '1-4': "Amazing! You've mastered budgeting basics. A solid budget is your roadmap to financial freedom!",
    '2-1': "Fantastic! You started an emergency fund. This financial cushion protects against unexpected expenses.",
    '2-2': "Great job! Automating savings removes the temptation to spend. Pay yourself first!",
    '2-3': "Excellent! You learned about high-yield savings accounts. Make your money work harder!",
    '2-4': "Outstanding! You've built a solid savings foundation. Consistency is key to wealth building!",
    '3-1': "Impressive! You learned about stocks - owning a piece of companies you believe in.",
    '3-2': "Well done! Bonds provide steady income and balance your portfolio risk.",
    '3-3': "Excellent! Index funds offer diversification at low cost. Warren Buffett recommends them!",
    '3-4': "Amazing! You understand portfolio diversification. Don't put all eggs in one basket!",
    '4-1': "Great awareness! You learned to identify good debt vs bad debt.",
    '4-2': "Well done! The debt avalanche method saves the most on interest payments.",
    '4-3': "Excellent! You avoided high-interest traps like payday loans and credit card debt.",
    '4-4': "Outstanding! You're now debt-free! This freedom accelerates wealth building!",
    '5-1': "Fantastic! You learned about 401(k) accounts and employer matching.",
    '5-2': "Impressive! Roth IRA contributions grow tax-free for retirement.",
    '5-3': "Excellent! You understand the power of compound growth over decades.",
    '5-4': "CONGRATULATIONS! You've achieved Financial Freedom! You now have the knowledge to build lasting wealth!"
};

// ==========================================
// World Configurations
// ==========================================

const WORLDS = {
    1: {
        name: "Budgeting Basics",
        theme: "sky",
        description: "Learn to manage your money by creating a budget!",
        objectives: ["Collect at least $1,000", "Avoid impulse spending enemies", "Reach the savings goal"],
        bgColor: '#5C94FC',
        groundColor: '#8B4513',
        platformColor: '#654321'
    },
    2: {
        name: "Saving Strategies",
        theme: "forest",
        description: "Build your emergency fund and savings habits!",
        objectives: ["Save $2,000 in coins", "Find the high-yield bonus", "Reach the bank safely"],
        bgColor: '#228B22',
        groundColor: '#2F4F2F',
        platformColor: '#1E3B1E'
    },
    3: {
        name: "Investment Land",
        theme: "purple",
        description: "Enter the world of stocks, bonds, and portfolios!",
        objectives: ["Build a $3,000 portfolio", "Diversify with star coins", "Reach market close"],
        bgColor: '#4B0082',
        groundColor: '#2E1A47',
        platformColor: '#1A0F29'
    },
    4: {
        name: "Debt Danger Zone",
        theme: "lava",
        description: "Navigate through dangerous debt and emerge free!",
        objectives: ["Avoid debt collectors", "Pay off $2,000 in debt", "Reach debt freedom"],
        bgColor: '#8B0000',
        groundColor: '#4A0000',
        platformColor: '#2D0000'
    },
    5: {
        name: "Retirement Paradise",
        theme: "sunset",
        description: "Reach financial independence and retire happy!",
        objectives: ["Maximize your 401(k)", "Collect compound bonuses", "Achieve Financial Freedom!"],
        bgColor: '#FF6B6B',
        groundColor: '#C9A227',
        platformColor: '#8B7500'
    }
};

// ==========================================
// Game State
// ==========================================

let canvas, ctx;
let gameState = {
    screen: 'main-menu',
    paused: false,
    currentWorld: 1,
    currentLevel: 1,
    lives: 3,
    coins: 0,
    score: 0,
    time: 300,
    totalCoins: 0,
    enemiesDefeated: 0,
    questionsCorrect: 0,
    unlockedWorlds: [1],
    highScores: []
};

let player = null;
let level = null;
let camera = { x: 0, y: 0 };
let keys = {};
let animationFrame = null;
let lastTime = 0;
let timerInterval = null;

// ==========================================
// Initialization
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('game-canvas');
    ctx = canvas.getContext('2d');
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Load saved data
    loadGameData();
    
    // Initialize preloader
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
    }, 2500);
    
    // Setup input handlers
    setupInputHandlers();
    
    // Load high scores
    loadHighScores();
});

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function setupInputHandlers() {
    document.addEventListener('keydown', (e) => {
        keys[e.code] = true;
        
        if (e.code === 'KeyP' && gameState.screen === 'game') {
            togglePause();
        }
        
        if (e.code === 'Space' || e.code === 'ArrowUp') {
            e.preventDefault();
        }
    });
    
    document.addEventListener('keyup', (e) => {
        keys[e.code] = false;
    });
}

// ==========================================
// Screen Management
// ==========================================

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');
    gameState.screen = screenId;
    
    if (screenId === 'high-scores') {
        displayHighScores();
    }
}

// ==========================================
// Game Flow
// ==========================================

function startNewGame() {
    gameState.currentWorld = 1;
    gameState.currentLevel = 1;
    gameState.lives = 3;
    gameState.coins = 0;
    gameState.score = 0;
    gameState.totalCoins = 0;
    gameState.enemiesDefeated = 0;
    
    showWorldIntro(1);
}

function showWorldIntro(worldNum) {
    const world = WORLDS[worldNum];
    document.getElementById('intro-world-num').textContent = worldNum;
    document.getElementById('intro-world-name').textContent = world.name.toUpperCase();
    document.getElementById('intro-world-desc').textContent = world.description;
    
    const objectivesList = document.getElementById('intro-objectives-list');
    objectivesList.innerHTML = world.objectives.map(obj => `<li>${obj}</li>`).join('');
    
    // Set background color
    document.getElementById('world-intro').style.background = `linear-gradient(180deg, ${world.bgColor} 0%, ${shadeColor(world.bgColor, -30)} 100%)`;
    
    showScreen('world-intro');
}

function startWorld() {
    startLevel(gameState.currentWorld, gameState.currentLevel);
}

function startLevel(world, level) {
    gameState.currentWorld = world;
    gameState.currentLevel = level;
    gameState.time = 300;
    gameState.paused = false;
    
    // Update HUD
    updateHUD();
    
    // Generate level
    generateLevel(world, level);
    
    // Create player
    createPlayer();
    
    // Show game screen
    showScreen('game-screen');
    
    // Start game loop
    if (animationFrame) cancelAnimationFrame(animationFrame);
    lastTime = performance.now();
    gameLoop(lastTime);
    
    // Start timer
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (!gameState.paused && gameState.screen === 'game-screen') {
            gameState.time--;
            document.getElementById('time-display').textContent = gameState.time;
            if (gameState.time <= 0) {
                playerDeath('time');
            }
        }
    }, 1000);
}

function selectWorld(worldNum) {
    if (gameState.unlockedWorlds.includes(worldNum)) {
        gameState.currentWorld = worldNum;
        gameState.currentLevel = 1;
        showWorldIntro(worldNum);
    }
}

// ==========================================
// Player Class
// ==========================================

function createPlayer() {
    player = {
        x: 100,
        y: 300,
        width: 32,
        height: 48,
        vx: 0,
        vy: 0,
        onGround: false,
        wasOnGround: false,
        coyoteTimer: 0, // Allows jumping shortly after leaving platform
        jumpBufferTimer: 0, // Buffers jump input
        jumpHeld: false, // For variable jump height
        facing: 1, // 1 = right, -1 = left
        state: 'idle', // idle, walk, run, jump, fall
        animFrame: 0,
        animTimer: 0,
        invincible: false,
        invincibleTimer: 0,
        powerup: null,
        powerupTimer: 0,
        canDoubleJump: true, // Double jump ability
        hasDoubleJumped: false
    };
}

function updatePlayer(dt) {
    if (!player) return;
    
    const isRunning = keys['ShiftLeft'] || keys['ShiftRight'];
    let moveSpeed = isRunning ? PLAYER_RUN_SPEED : PLAYER_SPEED;
    
    // Apply speed boost from compound powerup
    if (player.powerup === 'compound') {
        moveSpeed *= 1.4;
    }
    
    // Horizontal movement with better air control
    const accel = player.onGround ? 1.0 : AIR_CONTROL;
    
    if (keys['ArrowLeft'] || keys['KeyA']) {
        player.vx = player.vx * (1 - accel) + (-moveSpeed) * accel;
        player.facing = -1;
        player.state = isRunning ? 'run' : 'walk';
    } else if (keys['ArrowRight'] || keys['KeyD']) {
        player.vx = player.vx * (1 - accel) + moveSpeed * accel;
        player.facing = 1;
        player.state = isRunning ? 'run' : 'walk';
    } else {
        player.vx *= FRICTION;
        if (Math.abs(player.vx) < 0.1) {
            player.vx = 0;
            player.state = 'idle';
        }
    }
    
    // Update coyote time (grace period after leaving platform)
    if (player.wasOnGround && !player.onGround) {
        player.coyoteTimer = COYOTE_TIME;
    }
    if (player.coyoteTimer > 0) {
        player.coyoteTimer -= dt;
    }
    
    // Jump buffer (allows pressing jump slightly before landing)
    if (keys['Space'] || keys['ArrowUp'] || keys['KeyW']) {
        if (!player.jumpHeld) {
            player.jumpBufferTimer = JUMP_BUFFER;
        }
        player.jumpHeld = true;
    } else {
        player.jumpHeld = false;
    }
    if (player.jumpBufferTimer > 0) {
        player.jumpBufferTimer -= dt;
    }
    
    // Check if can jump (on ground OR within coyote time)
    const canJump = player.onGround || player.coyoteTimer > 0;
    
    // Jump execution
    if (player.jumpBufferTimer > 0 && canJump) {
        // Use boosted jump if running
        const jumpPower = isRunning ? JUMP_FORCE_BOOSTED : JUMP_FORCE;
        player.vy = jumpPower;
        player.onGround = false;
        player.coyoteTimer = 0;
        player.jumpBufferTimer = 0;
        player.hasDoubleJumped = false;
        playSound('jump');
    }
    // Double jump (in air)
    else if (player.jumpBufferTimer > 0 && !player.onGround && !player.hasDoubleJumped && player.canDoubleJump) {
        player.vy = JUMP_FORCE * 0.85;
        player.hasDoubleJumped = true;
        player.jumpBufferTimer = 0;
        playSound('jump');
    }
    
    // Variable jump height - release early for shorter jump
    if (!player.jumpHeld && player.vy < -5) {
        player.vy *= 0.5; // Cut jump short if button released
    }
    
    // Apply gravity (reduced at peak of jump for floatier feel)
    const gravityMod = (Math.abs(player.vy) < 2) ? 0.6 : 1.0;
    player.vy += GRAVITY * gravityMod;
    if (player.vy > MAX_FALL_SPEED) player.vy = MAX_FALL_SPEED;
    
    // Store ground state for coyote time
    player.wasOnGround = player.onGround;
    
    // Update state based on vertical movement
    if (!player.onGround) {
        player.state = player.vy < 0 ? 'jump' : 'fall';
    }
    
    // Move horizontally
    player.x += player.vx;
    handleHorizontalCollisions();
    
    // Move vertically
    player.y += player.vy;
    handleVerticalCollisions();
    
    // Update animation
    player.animTimer += dt;
    if (player.animTimer > 100) {
        player.animTimer = 0;
        player.animFrame = (player.animFrame + 1) % 4;
    }
    
    // Update invincibility
    if (player.invincible) {
        player.invincibleTimer -= dt;
        if (player.invincibleTimer <= 0) {
            player.invincible = false;
        }
    }
    
    // Update powerup
    if (player.powerup) {
        player.powerupTimer -= dt;
        if (player.powerupTimer <= 0) {
            player.powerup = null;
        }
    }
    
    // Check boundaries
    if (player.x < 0) player.x = 0;
    if (player.x > level.width - player.width) player.x = level.width - player.width;
    
    // Check fall death
    if (player.y > level.height + 100) {
        playerDeath('fall');
    }
    
    // Check collectibles
    checkCollectibles();
    
    // Check enemies
    checkEnemyCollisions();
    
    // Check goal
    checkGoal();
}

function handleHorizontalCollisions() {
    for (const platform of level.platforms) {
        if (checkCollision(player, platform)) {
            if (player.vx > 0) {
                player.x = platform.x - player.width;
            } else if (player.vx < 0) {
                player.x = platform.x + platform.width;
            }
            player.vx = 0;
        }
    }
}

function handleVerticalCollisions() {
    player.onGround = false;
    
    for (const platform of level.platforms) {
        if (checkCollision(player, platform)) {
            if (player.vy > 0) {
                player.y = platform.y - player.height;
                player.vy = 0;
                player.onGround = true;
            } else if (player.vy < 0) {
                player.y = platform.y + platform.height;
                player.vy = 0;
                
                // Check for breakable blocks
                if (platform.type === 'question') {
                    hitQuestionBlock(platform);
                }
            }
        }
    }
}

function checkCollision(a, b) {
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}

// ==========================================
// Level Generation
// ==========================================

function generateLevel(world, levelNum) {
    const worldConfig = WORLDS[world];
    
    level = {
        width: 4000 + (world * 500) + (levelNum * 200),
        height: canvas.height,
        platforms: [],
        coins: [],
        enemies: [],
        powerups: [],
        decorations: [],
        goal: null,
        theme: worldConfig.theme,
        bgColor: worldConfig.bgColor,
        groundColor: worldConfig.groundColor,
        platformColor: worldConfig.platformColor
    };
    
    // Generate ground
    let groundGaps = [];
    let numGaps = Math.floor(Math.random() * 3) + world;
    for (let i = 0; i < numGaps; i++) {
        let gapStart = 800 + Math.random() * (level.width - 1600);
        groundGaps.push({ start: gapStart, width: 120 + Math.random() * 80 });
    }
    
    let groundY = level.height - 60;
    let x = 0;
    while (x < level.width) {
        let inGap = groundGaps.some(g => x >= g.start && x < g.start + g.width);
        if (!inGap) {
            level.platforms.push({
                x: x,
                y: groundY,
                width: TILE_SIZE,
                height: 60,
                type: 'ground'
            });
        }
        x += TILE_SIZE;
    }
    
    // Generate floating platforms
    let numPlatforms = 15 + (world * 3) + (levelNum * 2);
    for (let i = 0; i < numPlatforms; i++) {
        let px = 200 + Math.random() * (level.width - 400);
        let py = 150 + Math.random() * (level.height - 300);
        let pwidth = (2 + Math.floor(Math.random() * 4)) * TILE_SIZE;
        
        level.platforms.push({
            x: px,
            y: py,
            width: pwidth,
            height: TILE_SIZE,
            type: 'platform'
        });
    }
    
    // Generate question blocks
    let numQuestionBlocks = 5 + world + levelNum;
    for (let i = 0; i < numQuestionBlocks; i++) {
        let qx = 300 + Math.random() * (level.width - 600);
        let qy = 200 + Math.random() * (level.height - 350);
        
        level.platforms.push({
            x: qx,
            y: qy,
            width: TILE_SIZE,
            height: TILE_SIZE,
            type: 'question',
            hit: false,
            content: Math.random() > 0.7 ? 'powerup' : 'coins'
        });
    }
    
    // Generate coins
    let numCoins = 30 + (world * 5) + (levelNum * 5);
    for (let i = 0; i < numCoins; i++) {
        let cx = 100 + Math.random() * (level.width - 200);
        let cy = 100 + Math.random() * (level.height - 200);
        let coinType = Math.random();
        
        level.coins.push({
            x: cx,
            y: cy,
            width: 24,
            height: 24,
            type: coinType > 0.9 ? 'star' : (coinType > 0.6 ? 'gold' : 'silver'),
            collected: false,
            animFrame: Math.floor(Math.random() * 4)
        });
    }
    
    // Generate enemies - place them properly on ground
    let numEnemies = 5 + world + levelNum;
    const enemyTypes = ['debt', 'fee', 'impulse', 'scam'];
    for (let i = 0; i < numEnemies; i++) {
        let ex = 500 + (i * (level.width - 1000) / numEnemies) + Math.random() * 200;
        
        // Set patrol boundaries for each enemy
        let patrolLeft = ex - 150 - Math.random() * 100;
        let patrolRight = ex + 150 + Math.random() * 100;
        
        level.enemies.push({
            x: ex,
            y: groundY - 40,
            width: 40,
            height: 40,
            vx: (Math.random() > 0.5 ? 1 : -1) * (1.5 + Math.random() * 1.5),
            baseSpeed: 1.5 + Math.random() * 1.5,
            type: enemyTypes[Math.floor(Math.random() * enemyTypes.length)],
            alive: true,
            animFrame: 0,
            patrolLeft: patrolLeft,
            patrolRight: patrolRight,
            startX: ex,
            grounded: true
        });
    }
    
    // Generate powerups
    let numPowerups = 2 + Math.floor(world / 2);
    const powerupTypes = ['bull', 'diversify', 'insurance', 'compound'];
    for (let i = 0; i < numPowerups; i++) {
        level.powerups.push({
            x: 300 + Math.random() * (level.width - 600),
            y: 150 + Math.random() * 200,
            width: 32,
            height: 32,
            type: powerupTypes[Math.floor(Math.random() * powerupTypes.length)],
            collected: false
        });
    }
    
    // Generate goal
    level.goal = {
        x: level.width - 150,
        y: groundY - 120,
        width: 60,
        height: 120
    };
    
    // Add clouds and decorations
    for (let i = 0; i < 20; i++) {
        level.decorations.push({
            x: Math.random() * level.width,
            y: 50 + Math.random() * 150,
            type: 'cloud',
            size: 0.5 + Math.random() * 0.5
        });
    }
}

// ==========================================
// Game Objects
// ==========================================

function checkCollectibles() {
    // Coins
    for (const coin of level.coins) {
        if (!coin.collected && checkCollision(player, coin)) {
            coin.collected = true;
            let value = coin.type === 'star' ? 500 : (coin.type === 'gold' ? 100 : 50);
            
            if (player.powerup === 'diversify') value *= 2;
            
            gameState.coins += value;
            gameState.score += value;
            gameState.totalCoins++;
            
            playSound('coin');
            showFinanceTip(FINANCE_TIPS.coins[Math.floor(Math.random() * FINANCE_TIPS.coins.length)]);
            updateHUD();
        }
    }
    
    // Powerups
    for (const powerup of level.powerups) {
        if (!powerup.collected && checkCollision(player, powerup)) {
            powerup.collected = true;
            activatePowerup(powerup.type);
            playSound('powerup');
        }
    }
}

function activatePowerup(type) {
    player.powerup = type;
    player.powerupTimer = 10000; // 10 seconds
    
    let tipIndex = ['bull', 'diversify', 'insurance', 'compound'].indexOf(type);
    showFinanceTip(FINANCE_TIPS.powerups[tipIndex]);
    
    if (type === 'bull') {
        player.invincible = true;
        player.invincibleTimer = 10000;
    } else if (type === 'insurance') {
        gameState.lives++;
        updateHUD();
    } else if (type === 'compound') {
        // Speed boost handled in player update
    }
}

function hitQuestionBlock(block) {
    if (block.hit) return;
    block.hit = true;
    
    if (block.content === 'powerup') {
        const types = ['bull', 'diversify', 'insurance', 'compound'];
        level.powerups.push({
            x: block.x,
            y: block.y - 40,
            width: 32,
            height: 32,
            type: types[Math.floor(Math.random() * types.length)],
            collected: false
        });
    } else {
        // Spawn coins
        for (let i = 0; i < 3; i++) {
            level.coins.push({
                x: block.x + (i - 1) * 20,
                y: block.y - 30 - i * 10,
                width: 24,
                height: 24,
                type: 'gold',
                collected: false,
                animFrame: 0
            });
        }
    }
    
    playSound('block');
}

function checkEnemyCollisions() {
    for (const enemy of level.enemies) {
        if (!enemy.alive) continue;
        
        if (checkCollision(player, enemy)) {
            // Check if player is jumping on enemy
            if (player.vy > 0 && player.y + player.height - 10 < enemy.y + enemy.height / 2) {
                // Defeat enemy
                enemy.alive = false;
                player.vy = JUMP_FORCE * 0.6;
                gameState.score += 200;
                gameState.enemiesDefeated++;
                playSound('stomp');
                updateHUD();
            } else if (!player.invincible) {
                // Player takes damage
                playerDeath('enemy');
            }
        }
    }
}

function updateEnemies(dt) {
    for (const enemy of level.enemies) {
        if (!enemy.alive) continue;
        
        // Move enemy
        enemy.x += enemy.vx;
        
        // Patrol AI - reverse direction at patrol boundaries
        // This ensures enemies visibly patrol back and forth
        if (enemy.x <= enemy.patrolLeft) {
            enemy.x = enemy.patrolLeft;
            enemy.vx = Math.abs(enemy.baseSpeed); // Move right
        } else if (enemy.x + enemy.width >= enemy.patrolRight) {
            enemy.x = enemy.patrolRight - enemy.width;
            enemy.vx = -Math.abs(enemy.baseSpeed); // Move left
        }
        
        // Also check level boundaries
        if (enemy.x < 0) {
            enemy.x = 0;
            enemy.vx = Math.abs(enemy.baseSpeed);
        } else if (enemy.x > level.width - enemy.width) {
            enemy.x = level.width - enemy.width;
            enemy.vx = -Math.abs(enemy.baseSpeed);
        }
        
        // Animation - faster animation for more lively enemies
        enemy.animFrame = (enemy.animFrame + dt * 0.015) % 2;
    }
}

function checkGoal() {
    if (checkCollision(player, level.goal)) {
        levelComplete();
    }
}

// ==========================================
// Game Events
// ==========================================

function playerDeath(cause) {
    gameState.lives--;
    playSound('death');
    
    if (gameState.lives <= 0) {
        gameOver(cause);
    } else {
        // Respawn
        player.x = 100;
        player.y = 300;
        player.vx = 0;
        player.vy = 0;
        player.invincible = true;
        player.invincibleTimer = 2000;
        updateHUD();
    }
}

function gameOver(cause) {
    if (timerInterval) clearInterval(timerInterval);
    if (animationFrame) cancelAnimationFrame(animationFrame);
    
    const deathMsg = DEATH_MESSAGES[Math.floor(Math.random() * DEATH_MESSAGES.length)];
    
    document.getElementById('death-title').textContent = deathMsg.title;
    document.getElementById('death-lesson').textContent = deathMsg.lesson;
    document.getElementById('go-coins').textContent = '$' + gameState.coins.toLocaleString();
    document.getElementById('go-score').textContent = gameState.score.toLocaleString();
    document.getElementById('go-world').textContent = `World ${gameState.currentWorld}-${gameState.currentLevel}`;
    
    // Save high score
    saveHighScore();
    
    showScreen('game-over');
}

function levelComplete() {
    if (timerInterval) clearInterval(timerInterval);
    if (animationFrame) cancelAnimationFrame(animationFrame);
    
    // Calculate scores
    let timeBonus = gameState.time * 10;
    let totalScore = gameState.score + timeBonus;
    
    // Determine stars
    let stars = 1;
    if (gameState.coins >= 1500) stars = 2;
    if (gameState.coins >= 3000 && gameState.time > 100) stars = 3;
    
    // Update display
    document.getElementById('complete-coins').textContent = '$' + gameState.coins.toLocaleString();
    document.getElementById('complete-enemies').textContent = gameState.enemiesDefeated;
    document.getElementById('complete-time').textContent = '+' + timeBonus.toLocaleString();
    document.getElementById('complete-total').textContent = totalScore.toLocaleString();
    
    // Set stars
    const starElements = document.querySelectorAll('.stars-earned .star');
    starElements.forEach((star, i) => {
        star.classList.toggle('earned', i < stars);
    });
    
    // Show lesson
    const lessonKey = `${gameState.currentWorld}-${gameState.currentLevel}`;
    document.getElementById('lesson-text').textContent = LEVEL_LESSONS[lessonKey] || "Great job completing this level!";
    
    gameState.score = totalScore;
    
    // Unlock next world if needed
    if (gameState.currentLevel >= 4 && !gameState.unlockedWorlds.includes(gameState.currentWorld + 1)) {
        if (gameState.currentWorld < 5) {
            gameState.unlockedWorlds.push(gameState.currentWorld + 1);
            unlockWorldCard(gameState.currentWorld + 1);
        }
    }
    
    saveGameData();
    saveHighScore();
    
    showScreen('level-complete');
}

function nextLevel() {
    if (gameState.currentLevel < 4) {
        gameState.currentLevel++;
        startLevel(gameState.currentWorld, gameState.currentLevel);
    } else if (gameState.currentWorld < 5) {
        gameState.currentWorld++;
        gameState.currentLevel = 1;
        showWorldIntro(gameState.currentWorld);
    } else {
        // Game complete!
        showScreen('main-menu');
    }
}

function replayLevel() {
    startLevel(gameState.currentWorld, gameState.currentLevel);
}

function restartLevel() {
    hidePauseMenu();
    startLevel(gameState.currentWorld, gameState.currentLevel);
}

function restartGame() {
    startNewGame();
}

function continueGame() {
    if (gameState.coins >= 500) {
        gameState.coins -= 500;
        gameState.lives = 3;
        startLevel(gameState.currentWorld, gameState.currentLevel);
    }
}

function quitToMenu() {
    if (timerInterval) clearInterval(timerInterval);
    if (animationFrame) cancelAnimationFrame(animationFrame);
    hidePauseMenu();
    showScreen('main-menu');
}

// ==========================================
// Pause Menu
// ==========================================

function togglePause() {
    gameState.paused = !gameState.paused;
    
    if (gameState.paused) {
        document.getElementById('pause-coins').textContent = '$' + gameState.coins.toLocaleString();
        document.getElementById('pause-score').textContent = gameState.score.toLocaleString();
        document.getElementById('pause-menu').classList.remove('hidden');
    } else {
        document.getElementById('pause-menu').classList.add('hidden');
    }
}

function resumeGame() {
    gameState.paused = false;
    document.getElementById('pause-menu').classList.add('hidden');
}

function hidePauseMenu() {
    gameState.paused = false;
    document.getElementById('pause-menu').classList.add('hidden');
}

// ==========================================
// HUD Updates
// ==========================================

function updateHUD() {
    document.getElementById('lives-count').textContent = gameState.lives;
    document.getElementById('coin-count').textContent = '$' + gameState.coins.toLocaleString();
    document.getElementById('score-display').textContent = gameState.score.toLocaleString();
    document.getElementById('time-display').textContent = gameState.time;
    document.getElementById('world-display').textContent = `WORLD ${gameState.currentWorld}-${gameState.currentLevel}`;
    document.getElementById('level-name-display').textContent = WORLDS[gameState.currentWorld].name;
}

function showFinanceTip(tip) {
    const tipElement = document.getElementById('finance-tip');
    document.getElementById('tip-text').textContent = tip;
    tipElement.classList.remove('hidden');
    
    setTimeout(() => {
        tipElement.classList.add('hidden');
    }, 4000);
}

// ==========================================
// Rendering
// ==========================================

function render() {
    if (!level || !player) return;
    
    // Clear canvas
    ctx.fillStyle = level.bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update camera
    camera.x = player.x - canvas.width / 2 + player.width / 2;
    camera.y = 0;
    if (camera.x < 0) camera.x = 0;
    if (camera.x > level.width - canvas.width) camera.x = level.width - canvas.width;
    
    ctx.save();
    ctx.translate(-camera.x, -camera.y);
    
    // Draw decorations (clouds)
    drawDecorations();
    
    // Draw platforms
    drawPlatforms();
    
    // Draw coins
    drawCoins();
    
    // Draw powerups
    drawPowerups();
    
    // Draw enemies
    drawEnemies();
    
    // Draw goal
    drawGoal();
    
    // Draw player
    drawPlayer();
    
    ctx.restore();
}

function drawDecorations() {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    for (const dec of level.decorations) {
        if (dec.type === 'cloud') {
            const cx = dec.x - camera.x * 0.3; // Parallax
            const size = dec.size * 40;
            
            ctx.beginPath();
            ctx.arc(cx, dec.y, size, 0, Math.PI * 2);
            ctx.arc(cx + size * 0.8, dec.y - size * 0.2, size * 0.7, 0, Math.PI * 2);
            ctx.arc(cx + size * 1.5, dec.y, size * 0.8, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

function drawPlatforms() {
    for (const platform of level.platforms) {
        if (platform.type === 'ground') {
            // Ground
            ctx.fillStyle = level.groundColor;
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            
            // Grass top
            ctx.fillStyle = '#4CAF50';
            ctx.fillRect(platform.x, platform.y, platform.width, 8);
        } else if (platform.type === 'platform') {
            // Floating platform
            ctx.fillStyle = level.platformColor;
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            
            // Highlight
            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.fillRect(platform.x, platform.y, platform.width, 5);
            
            // Shadow
            ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            ctx.fillRect(platform.x, platform.y + platform.height - 5, platform.width, 5);
        } else if (platform.type === 'question') {
            // Question block
            ctx.fillStyle = platform.hit ? '#8B4513' : '#FFD700';
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            
            // Border
            ctx.strokeStyle = '#8B4513';
            ctx.lineWidth = 3;
            ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
            
            // Question mark
            if (!platform.hit) {
                ctx.fillStyle = '#8B4513';
                ctx.font = 'bold 24px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('?', platform.x + platform.width / 2, platform.y + platform.height / 2);
            }
        }
    }
}

function drawCoins() {
    for (const coin of level.coins) {
        if (coin.collected) continue;
        
        // Animate coin
        coin.animFrame = (coin.animFrame + 0.1) % 4;
        const scale = 0.8 + Math.sin(coin.animFrame * Math.PI / 2) * 0.2;
        
        ctx.save();
        ctx.translate(coin.x + coin.width / 2, coin.y + coin.height / 2);
        ctx.scale(scale, 1);
        
        // Coin color based on type
        if (coin.type === 'star') {
            const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 15);
            gradient.addColorStop(0, '#FFD700');
            gradient.addColorStop(1, '#FF6B6B');
            ctx.fillStyle = gradient;
        } else if (coin.type === 'gold') {
            ctx.fillStyle = '#FFD700';
        } else {
            ctx.fillStyle = '#C0C0C0';
        }
        
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        
        // Dollar sign
        ctx.fillStyle = coin.type === 'star' ? '#FFF' : '#8B4513';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(coin.type === 'star' ? '★' : '$', 0, 0);
        
        ctx.restore();
    }
}

function drawPowerups() {
    for (const powerup of level.powerups) {
        if (powerup.collected) continue;
        
        // Floating animation
        const floatY = Math.sin(Date.now() * 0.003) * 5;
        
        ctx.save();
        ctx.translate(powerup.x + powerup.width / 2, powerup.y + powerup.height / 2 + floatY);
        
        // Background circle
        let color;
        let icon;
        switch (powerup.type) {
            case 'bull':
                color = '#4CAF50';
                icon = '📈';
                break;
            case 'diversify':
                color = '#9C27B0';
                icon = '💎';
                break;
            case 'insurance':
                color = '#2196F3';
                icon = '🛡️';
                break;
            case 'compound':
                color = '#FF9800';
                icon = '⚡';
                break;
        }
        
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        
        // Glow effect
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // Icon
        ctx.font = '18px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(icon, 0, 0);
        
        ctx.restore();
    }
}

function drawEnemies() {
    for (const enemy of level.enemies) {
        if (!enemy.alive) continue;
        
        ctx.save();
        ctx.translate(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2);
        
        // Bounce animation
        const bounce = Math.sin(Date.now() * 0.01) * 2;
        ctx.translate(0, bounce);
        
        // Enemy body
        let color, icon;
        switch (enemy.type) {
            case 'debt':
                color = '#E53935';
                icon = '💳';
                break;
            case 'fee':
                color = '#7B1FA2';
                icon = '💸';
                break;
            case 'impulse':
                color = '#FF5722';
                icon = '🛒';
                break;
            case 'scam':
                color = '#424242';
                icon = '🦹';
                break;
        }
        
        // Body
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
        
        // Eyes
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(-6, -4, 5, 0, Math.PI * 2);
        ctx.arc(6, -4, 5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(-5 + (enemy.vx > 0 ? 2 : -2), -4, 2, 0, Math.PI * 2);
        ctx.arc(7 + (enemy.vx > 0 ? 2 : -2), -4, 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Icon label
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(icon, 0, 24);
        
        ctx.restore();
    }
}

function drawGoal() {
    const goal = level.goal;
    
    // Flag pole
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(goal.x + 25, goal.y, 10, goal.height);
    
    // Flag
    const waveOffset = Math.sin(Date.now() * 0.003) * 5;
    ctx.fillStyle = '#4CAF50';
    ctx.beginPath();
    ctx.moveTo(goal.x + 35, goal.y + 10);
    ctx.lineTo(goal.x + 35 + 40 + waveOffset, goal.y + 30);
    ctx.lineTo(goal.x + 35, goal.y + 50);
    ctx.closePath();
    ctx.fill();
    
    // Star on flag
    ctx.fillStyle = '#FFD700';
    ctx.font = '20px Arial';
    ctx.fillText('★', goal.x + 45, goal.y + 35);
    
    // "GOAL" text
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('GOAL', goal.x + 30, goal.y - 10);
}

function drawPlayer() {
    if (!player) return;
    
    ctx.save();
    ctx.translate(player.x + player.width / 2, player.y + player.height / 2);
    
    // Flip based on facing direction
    ctx.scale(player.facing, 1);
    
    // Invincibility flashing
    if (player.invincible && Math.floor(Date.now() / 100) % 2 === 0) {
        ctx.globalAlpha = 0.5;
    }
    
    // Powerup glow
    if (player.powerup) {
        let glowColor;
        switch (player.powerup) {
            case 'bull': glowColor = '#4CAF50'; break;
            case 'diversify': glowColor = '#9C27B0'; break;
            case 'compound': glowColor = '#FF9800'; break;
            default: glowColor = '#2196F3';
        }
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 20;
    }
    
    // Body (red outfit like Mario)
    ctx.fillStyle = '#E53935';
    ctx.fillRect(-12, -5, 24, 25);
    
    // Head
    ctx.fillStyle = '#FFCCBC';
    ctx.beginPath();
    ctx.arc(0, -15, 14, 0, Math.PI * 2);
    ctx.fill();
    
    // Hat (green like a money/investor theme)
    ctx.fillStyle = '#4CAF50';
    ctx.beginPath();
    ctx.ellipse(0, -25, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-10, -30, 20, 8);
    
    // Hat emblem ($)
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 10px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('$', 0, -23);
    
    // Eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(-4, -16, 2, 0, Math.PI * 2);
    ctx.arc(4, -16, 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Mustache
    ctx.fillStyle = '#5D4037';
    ctx.beginPath();
    ctx.ellipse(0, -10, 8, 3, 0, 0, Math.PI);
    ctx.fill();
    
    // Legs
    ctx.fillStyle = '#1565C0';
    const legOffset = player.state === 'walk' || player.state === 'run' ? 
        Math.sin(player.animFrame * Math.PI / 2) * 5 : 0;
    ctx.fillRect(-10, 20, 8, 14);
    ctx.fillRect(2, 20, 8, 14);
    
    // Shoes
    ctx.fillStyle = '#5D4037';
    ctx.fillRect(-12, 32, 10, 6);
    ctx.fillRect(2, 32, 10, 6);
    
    ctx.restore();
}

// ==========================================
// Game Loop
// ==========================================

function gameLoop(currentTime) {
    if (gameState.screen !== 'game-screen') return;
    
    const dt = currentTime - lastTime;
    lastTime = currentTime;
    
    if (!gameState.paused) {
        updatePlayer(dt);
        updateEnemies(dt);
    }
    
    render();
    
    animationFrame = requestAnimationFrame(gameLoop);
}

// ==========================================
// Sound Effects
// ==========================================

function playSound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch (type) {
            case 'jump':
                oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
                
            case 'coin':
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.05);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.15);
                break;
                
            case 'powerup':
                const notes = [523, 659, 784, 1047];
                notes.forEach((freq, i) => {
                    const osc = audioContext.createOscillator();
                    const gain = audioContext.createGain();
                    osc.connect(gain);
                    gain.connect(audioContext.destination);
                    osc.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.1);
                    gain.gain.setValueAtTime(0.15, audioContext.currentTime + i * 0.1);
                    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.1 + 0.2);
                    osc.start(audioContext.currentTime + i * 0.1);
                    osc.stop(audioContext.currentTime + i * 0.1 + 0.2);
                });
                return;
                
            case 'stomp':
                oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
                
            case 'death':
                oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.5);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.5);
                break;
                
            case 'block':
                oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(400, audioContext.currentTime + 0.05);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
        }
    } catch (e) {
        // Audio not supported
    }
}

// ==========================================
// Data Persistence
// ==========================================

function saveGameData() {
    const data = {
        unlockedWorlds: gameState.unlockedWorlds,
        highScores: gameState.highScores
    };
    localStorage.setItem('wealthrunner-save', JSON.stringify(data));
}

function loadGameData() {
    try {
        const data = JSON.parse(localStorage.getItem('wealthrunner-save'));
        if (data) {
            gameState.unlockedWorlds = data.unlockedWorlds || [1];
            gameState.highScores = data.highScores || [];
            
            // Update world cards
            gameState.unlockedWorlds.forEach(world => {
                unlockWorldCard(world);
            });
        }
    } catch (e) {
        console.log('No save data found');
    }
}

function unlockWorldCard(worldNum) {
    const card = document.getElementById(`world-${worldNum}-card`);
    if (card) {
        card.classList.add('unlocked');
        card.querySelector('.world-status').classList.remove('locked');
        card.querySelector('.world-status').textContent = '★★★';
    }
}

function saveHighScore() {
    const entry = {
        name: 'Player',
        score: gameState.score,
        world: `${gameState.currentWorld}-${gameState.currentLevel}`,
        date: new Date().toISOString()
    };
    
    gameState.highScores.push(entry);
    gameState.highScores.sort((a, b) => b.score - a.score);
    gameState.highScores = gameState.highScores.slice(0, 10);
    
    saveGameData();
}

function loadHighScores() {
    loadGameData();
    displayHighScores();
}

function displayHighScores() {
    const container = document.getElementById('scores-list');
    
    if (gameState.highScores.length === 0) {
        container.innerHTML = '<div class="empty-scores">No high scores yet. Start playing!</div>';
        return;
    }
    
    container.innerHTML = gameState.highScores.map((score, index) => {
        let rankClass = '';
        if (index === 0) rankClass = 'gold';
        else if (index === 1) rankClass = 'silver';
        else if (index === 2) rankClass = 'bronze';
        
        return `
            <div class="score-row ${rankClass}">
                <span>${index + 1}</span>
                <span>${score.name}</span>
                <span>${score.score.toLocaleString()}</span>
                <span>W${score.world}</span>
            </div>
        `;
    }).join('');
}

// ==========================================
// Utility Functions
// ==========================================

function shadeColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 +
        (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
        (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
        (B < 255 ? (B < 1 ? 0 : B) : 255)
    ).toString(16).slice(1);
}
