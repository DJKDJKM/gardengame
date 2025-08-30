class GardenGame {
    constructor() {
        this.gameState = {
            money: 50,
            harvestCount: 0,
            stars: 0,
            rebirths: 0,
            totalMoneyEarned: 0,
            upgrades: {
                faster_growth: 0,
                auto_harvest: 0,
                better_prices: 0,
                starting_money: 0,
                lucky_harvest: 0,
                mega_plot: 0
            },
            seeds: {
                carrot: 0, tomato: 0, corn: 0, potato: 0, lettuce: 0, pepper: 0,
                cucumber: 0, pumpkin: 0, strawberry: 0, eggplant: 0, watermelon: 0,
                wheat: 0, broccoli: 0, onion: 0, radish: 0, cabbage: 0, apple: 0,
                orange: 0, banana: 0, grape: 0, cherry: 0, peach: 0, pear: 0,
                pineapple: 0, coconut: 0, avocado: 0, lemon: 0, lime: 0, blueberry: 0,
                kiwi: 0, mango: 0, bell_pepper: 0, mushroom: 0, garlic: 0, ginger: 0,
                carambola: 0
            },
            harvest: {
                carrot: 0, tomato: 0, corn: 0, potato: 0, lettuce: 0, pepper: 0,
                cucumber: 0, pumpkin: 0, strawberry: 0, eggplant: 0, watermelon: 0,
                wheat: 0, broccoli: 0, onion: 0, radish: 0, cabbage: 0, apple: 0,
                orange: 0, banana: 0, grape: 0, cherry: 0, peach: 0, pear: 0,
                pineapple: 0, coconut: 0, avocado: 0, lemon: 0, lime: 0, blueberry: 0,
                kiwi: 0, mango: 0, bell_pepper: 0, mushroom: 0, garlic: 0, ginger: 0,
                carambola: 0
            },
            plots: []
        };

        this.seedData = {
            carrot: {
                name: 'Carrot',
                emoji: '🥕',
                seedPrice: 5,
                sellPrice: 8,
                growthTime: 10000,
                stages: ['🌱', '🌿', '🥕']
            },
            tomato: {
                name: 'Tomato',
                emoji: '🍅',
                seedPrice: 10,
                sellPrice: 18,
                growthTime: 15000,
                stages: ['🌱', '🌿', '🍃', '🍅']
            },
            corn: {
                name: 'Corn',
                emoji: '🌽',
                seedPrice: 15,
                sellPrice: 28,
                growthTime: 20000,
                stages: ['🌱', '🌿', '🌾', '🌽']
            },
            potato: {
                name: 'Potato',
                emoji: '🥔',
                seedPrice: 8,
                sellPrice: 14,
                growthTime: 12000,
                stages: ['🌱', '🌿', '🥔']
            },
            lettuce: {
                name: 'Lettuce',
                emoji: '🥬',
                seedPrice: 6,
                sellPrice: 10,
                growthTime: 8000,
                stages: ['🌱', '🥬']
            },
            pepper: {
                name: 'Pepper',
                emoji: '🌶️',
                seedPrice: 12,
                sellPrice: 22,
                growthTime: 18000,
                stages: ['🌱', '🌿', '🌶️']
            },
            cucumber: {
                name: 'Cucumber',
                emoji: '🥒',
                seedPrice: 9,
                sellPrice: 16,
                growthTime: 14000,
                stages: ['🌱', '🌿', '🥒']
            },
            pumpkin: {
                name: 'Pumpkin',
                emoji: '🎃',
                seedPrice: 20,
                sellPrice: 40,
                growthTime: 30000,
                stages: ['🌱', '🌿', '🍃', '🎃']
            },
            strawberry: {
                name: 'Strawberry',
                emoji: '🍓',
                seedPrice: 18,
                sellPrice: 35,
                growthTime: 25000,
                stages: ['🌱', '🌿', '🌸', '🍓']
            },
            eggplant: {
                name: 'Eggplant',
                emoji: '🍆',
                seedPrice: 14,
                sellPrice: 26,
                growthTime: 22000,
                stages: ['🌱', '🌿', '🍃', '🍆']
            },
            watermelon: {
                name: 'Watermelon',
                emoji: '🍉',
                seedPrice: 25,
                sellPrice: 50,
                growthTime: 35000,
                stages: ['🌱', '🌿', '🍃', '🌿', '🍉']
            },
            wheat: {
                name: 'Wheat',
                emoji: '🌾',
                seedPrice: 7,
                sellPrice: 12,
                growthTime: 11000,
                stages: ['🌱', '🌾']
            },
            broccoli: {
                name: 'Broccoli',
                emoji: '🥦',
                seedPrice: 11,
                sellPrice: 20,
                growthTime: 16000,
                stages: ['🌱', '🌿', '🥦']
            },
            onion: {
                name: 'Onion',
                emoji: '🧅',
                seedPrice: 6,
                sellPrice: 11,
                growthTime: 9000,
                stages: ['🌱', '🧅']
            },
            radish: {
                name: 'Radish',
                emoji: '🔴',
                seedPrice: 4,
                sellPrice: 7,
                growthTime: 7000,
                stages: ['🌱', '🔴']
            },
            cabbage: {
                name: 'Cabbage',
                emoji: '🥬',
                seedPrice: 9,
                sellPrice: 17,
                growthTime: 13000,
                stages: ['🌱', '🌿', '🥬']
            },
            apple: {
                name: 'Apple',
                emoji: '🍎',
                seedPrice: 30,
                sellPrice: 60,
                growthTime: 45000,
                stages: ['🌱', '🌿', '🌳', '🌸', '🍎']
            },
            orange: {
                name: 'Orange',
                emoji: '🍊',
                seedPrice: 32,
                sellPrice: 65,
                growthTime: 47000,
                stages: ['🌱', '🌿', '🌳', '🌸', '🍊']
            },
            banana: {
                name: 'Banana',
                emoji: '🍌',
                seedPrice: 35,
                sellPrice: 70,
                growthTime: 50000,
                stages: ['🌱', '🌿', '🌴', '🍌']
            },
            grape: {
                name: 'Grape',
                emoji: '🍇',
                seedPrice: 28,
                sellPrice: 55,
                growthTime: 40000,
                stages: ['🌱', '🌿', '🍃', '🍇']
            },
            cherry: {
                name: 'Cherry',
                emoji: '🍒',
                seedPrice: 26,
                sellPrice: 52,
                growthTime: 38000,
                stages: ['🌱', '🌿', '🌳', '🌸', '🍒']
            },
            peach: {
                name: 'Peach',
                emoji: '🍑',
                seedPrice: 24,
                sellPrice: 48,
                growthTime: 36000,
                stages: ['🌱', '🌿', '🌳', '🌸', '🍑']
            },
            pear: {
                name: 'Pear',
                emoji: '🍐',
                seedPrice: 22,
                sellPrice: 44,
                growthTime: 34000,
                stages: ['🌱', '🌿', '🌳', '🍐']
            },
            pineapple: {
                name: 'Pineapple',
                emoji: '🍍',
                seedPrice: 40,
                sellPrice: 80,
                growthTime: 55000,
                stages: ['🌱', '🌿', '🍃', '🍍']
            },
            coconut: {
                name: 'Coconut',
                emoji: '🥥',
                seedPrice: 45,
                sellPrice: 90,
                growthTime: 60000,
                stages: ['🌱', '🌿', '🌴', '🥥']
            },
            avocado: {
                name: 'Avocado',
                emoji: '🥑',
                seedPrice: 38,
                sellPrice: 76,
                growthTime: 52000,
                stages: ['🌱', '🌿', '🌳', '🥑']
            },
            lemon: {
                name: 'Lemon',
                emoji: '🍋',
                seedPrice: 29,
                sellPrice: 58,
                growthTime: 42000,
                stages: ['🌱', '🌿', '🌳', '🍋']
            },
            lime: {
                name: 'Lime',
                emoji: '🍋‍🟩',
                seedPrice: 27,
                sellPrice: 54,
                growthTime: 39000,
                stages: ['🌱', '🌿', '🌳', '🍋‍🟩']
            },
            blueberry: {
                name: 'Blueberry',
                emoji: '🫐',
                seedPrice: 21,
                sellPrice: 42,
                growthTime: 32000,
                stages: ['🌱', '🌿', '🫐']
            },
            kiwi: {
                name: 'Kiwi',
                emoji: '🥝',
                seedPrice: 33,
                sellPrice: 66,
                growthTime: 48000,
                stages: ['🌱', '🌿', '🌿', '🥝']
            },
            mango: {
                name: 'Mango',
                emoji: '🥭',
                seedPrice: 36,
                sellPrice: 72,
                growthTime: 51000,
                stages: ['🌱', '🌿', '🌳', '🥭']
            },
            bell_pepper: {
                name: 'Bell Pepper',
                emoji: '🫑',
                seedPrice: 13,
                sellPrice: 24,
                growthTime: 17000,
                stages: ['🌱', '🌿', '🫑']
            },
            mushroom: {
                name: 'Mushroom',
                emoji: '🍄',
                seedPrice: 16,
                sellPrice: 30,
                growthTime: 12000,
                stages: ['🌱', '🍄']
            },
            garlic: {
                name: 'Garlic',
                emoji: '🧄',
                seedPrice: 8,
                sellPrice: 15,
                growthTime: 10000,
                stages: ['🌱', '🧄']
            },
            ginger: {
                name: 'Ginger',
                emoji: '🫚',
                seedPrice: 19,
                sellPrice: 35,
                growthTime: 23000,
                stages: ['🌱', '🌿', '🫚']
            },
            carambola: {
                name: 'Star Fruit',
                emoji: '⭐',
                seedPrice: 42,
                sellPrice: 84,
                growthTime: 58000,
                stages: ['🌱', '🌿', '🌳', '⭐']
            }
        };

        this.selectedSeed = null;
        this.autoHarvestInterval = null;
        
        this.upgradeData = {
            faster_growth: { baseCost: 5, multiplier: 1.5, maxLevel: 20 },
            auto_harvest: { baseCost: 50, multiplier: 2, maxLevel: 1 },
            better_prices: { baseCost: 10, multiplier: 1.8, maxLevel: 15 },
            starting_money: { baseCost: 15, multiplier: 1.6, maxLevel: 10 },
            lucky_harvest: { baseCost: 25, multiplier: 2.2, maxLevel: 5 },
            mega_plot: { baseCost: 100, multiplier: 3, maxLevel: 3 }
        };
        
        this.init();
    }

    init() {
        this.createGarden();
        this.setupEventListeners();
        this.updateDisplay();
        this.updateUpgradeDisplay();
        this.setupAutoHarvest();
    }

    createGarden() {
        const gardenGrid = document.querySelector('.garden-grid');
        const plotCount = 60 + (this.gameState.upgrades.mega_plot * 20);
        for (let i = 0; i < plotCount; i++) {
            const plot = document.createElement('div');
            plot.className = 'plot';
            plot.dataset.plotId = i;
            plot.innerHTML = '🟤';
            gardenGrid.appendChild(plot);

            this.gameState.plots.push({
                id: i,
                planted: false,
                seedType: null,
                plantedAt: null,
                stage: 0,
                ready: false
            });
        }
    }

    setupEventListeners() {
        // Buy seed buttons
        document.querySelectorAll('.buy-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const seedType = e.target.dataset.seed;
                const price = parseInt(e.target.dataset.price);
                this.buySeed(seedType, price);
            });
        });

        // Garden plots
        document.querySelectorAll('.plot').forEach(plot => {
            plot.addEventListener('click', (e) => {
                const plotId = parseInt(e.target.dataset.plotId);
                this.handlePlotClick(plotId);
            });
        });

        // Sell all button
        document.getElementById('sell-all').addEventListener('click', () => {
            this.sellAllHarvest();
        });
        
        // Upgrade tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });
        
        // Upgrade buttons
        document.querySelectorAll('.upgrade-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const upgradeType = e.target.closest('.upgrade-btn').dataset.upgrade;
                this.buyUpgrade(upgradeType);
            });
        });
        
        // Rebirth button
        document.getElementById('rebirth-btn').addEventListener('click', () => {
            this.performRebirth();
        });

        // Seed selection (click on inventory)
        document.querySelectorAll('.inventory-item').forEach(item => {
            if (item.textContent.includes('Seeds')) {
                item.addEventListener('click', (e) => {
                    const seedType = this.getSeedTypeFromText(item.textContent);
                    if (seedType && this.gameState.seeds[seedType] > 0) {
                        this.selectSeed(seedType);
                    }
                });
            }
        });
    }

    getSeedTypeFromText(text) {
        if (text.includes('Carrot')) return 'carrot';
        if (text.includes('Tomato')) return 'tomato';
        if (text.includes('Corn')) return 'corn';
        if (text.includes('Potato')) return 'potato';
        if (text.includes('Lettuce')) return 'lettuce';
        if (text.includes('Pepper') && !text.includes('Bell')) return 'pepper';
        if (text.includes('Cucumber')) return 'cucumber';
        if (text.includes('Pumpkin')) return 'pumpkin';
        if (text.includes('Strawberry')) return 'strawberry';
        if (text.includes('Eggplant')) return 'eggplant';
        if (text.includes('Watermelon')) return 'watermelon';
        if (text.includes('Wheat')) return 'wheat';
        if (text.includes('Broccoli')) return 'broccoli';
        if (text.includes('Onion')) return 'onion';
        if (text.includes('Radish')) return 'radish';
        if (text.includes('Cabbage')) return 'cabbage';
        if (text.includes('Apple')) return 'apple';
        if (text.includes('Orange')) return 'orange';
        if (text.includes('Banana')) return 'banana';
        if (text.includes('Grape')) return 'grape';
        if (text.includes('Cherry')) return 'cherry';
        if (text.includes('Peach')) return 'peach';
        if (text.includes('Pear')) return 'pear';
        if (text.includes('Pineapple')) return 'pineapple';
        if (text.includes('Coconut')) return 'coconut';
        if (text.includes('Avocado')) return 'avocado';
        if (text.includes('Lemon')) return 'lemon';
        if (text.includes('Lime')) return 'lime';
        if (text.includes('Blueberry')) return 'blueberry';
        if (text.includes('Kiwi')) return 'kiwi';
        if (text.includes('Mango')) return 'mango';
        if (text.includes('Bell Pepper')) return 'bell_pepper';
        if (text.includes('Mushroom')) return 'mushroom';
        if (text.includes('Garlic')) return 'garlic';
        if (text.includes('Ginger')) return 'ginger';
        if (text.includes('Star Fruit')) return 'carambola';
        return null;
    }

    selectSeed(seedType) {
        this.selectedSeed = seedType;
        document.querySelectorAll('.inventory-item').forEach(item => {
            item.classList.remove('selected');
        });
        
        // Highlight selected seed in inventory
        const seedText = this.seedData[seedType].name;
        document.querySelectorAll('.inventory-item').forEach(item => {
            if (item.textContent.includes(seedText) && item.textContent.includes('Seeds')) {
                item.style.background = '#e8f5e8';
                item.style.border = '2px solid #4CAF50';
            } else if (item.textContent.includes('Seeds')) {
                item.style.background = 'white';
                item.style.border = '1px solid #ddd';
            }
        });
    }

    buySeed(seedType, price) {
        if (this.gameState.money >= price) {
            this.gameState.money -= price;
            this.gameState.seeds[seedType]++;
            this.updateDisplay();
        }
    }

    handlePlotClick(plotId) {
        const plot = this.gameState.plots[plotId];
        const plotElement = document.querySelector(`[data-plot-id="${plotId}"]`);

        if (plot.ready) {
            // Harvest the crop
            this.harvestPlot(plotId);
        } else if (!plot.planted && this.selectedSeed && this.gameState.seeds[this.selectedSeed] > 0) {
            // Plant a seed
            this.plantSeed(plotId, this.selectedSeed);
        }
    }

    plantSeed(plotId, seedType) {
        const plot = this.gameState.plots[plotId];
        const plotElement = document.querySelector(`[data-plot-id="${plotId}"]`);

        plot.planted = true;
        plot.seedType = seedType;
        plot.plantedAt = Date.now();
        plot.stage = 0;
        plot.ready = false;

        this.gameState.seeds[seedType]--;
        
        plotElement.className = 'plot planted';
        plotElement.innerHTML = this.seedData[seedType].stages[0];

        // Start growth process
        this.startGrowth(plotId);
        this.updateDisplay();
    }

    startGrowth(plotId) {
        const plot = this.gameState.plots[plotId];
        const seedData = this.seedData[plot.seedType];
        const plotElement = document.querySelector(`[data-plot-id="${plotId}"]`);
        
        const speedMultiplier = 1 - (this.gameState.upgrades.faster_growth * 0.1);
        const adjustedGrowthTime = seedData.growthTime * speedMultiplier;
        const stageTime = adjustedGrowthTime / seedData.stages.length;
        let currentStage = 0;

        const growthInterval = setInterval(() => {
            if (currentStage < seedData.stages.length - 1) {
                currentStage++;
                plot.stage = currentStage;
                plotElement.innerHTML = seedData.stages[currentStage];
                
                if (currentStage === seedData.stages.length - 1) {
                    // Fully grown
                    plot.ready = true;
                    plotElement.className = 'plot ready';
                    clearInterval(growthInterval);
                } else {
                    plotElement.className = 'plot growing';
                }
            }
        }, stageTime);
    }

    harvestPlot(plotId) {
        const plot = this.gameState.plots[plotId];
        const plotElement = document.querySelector(`[data-plot-id="${plotId}"]`);

        if (plot.ready) {
            let harvestAmount = 1;
            
            // Lucky harvest chance
            const luckChance = this.gameState.upgrades.lucky_harvest * 0.05;
            if (Math.random() < luckChance) {
                harvestAmount = 2;
                this.showNotification('🍀 Lucky harvest! Double crops!');
            }
            
            this.gameState.harvest[plot.seedType] += harvestAmount;
            this.gameState.harvestCount += harvestAmount;

            // Reset plot
            plot.planted = false;
            plot.seedType = null;
            plot.plantedAt = null;
            plot.stage = 0;
            plot.ready = false;

            plotElement.className = 'plot';
            plotElement.innerHTML = '🟤';

            this.updateDisplay();
        }
    }

    sellAllHarvest() {
        let totalEarnings = 0;
        const priceMultiplier = 1 + (this.gameState.upgrades.better_prices * 0.15);

        Object.keys(this.gameState.harvest).forEach(cropType => {
            const amount = this.gameState.harvest[cropType];
            const basePrice = this.seedData[cropType].sellPrice;
            const finalPrice = Math.floor(basePrice * priceMultiplier);
            totalEarnings += amount * finalPrice;
            this.gameState.harvest[cropType] = 0;
        });

        this.gameState.money += totalEarnings;
        this.gameState.totalMoneyEarned += totalEarnings;
        this.updateDisplay();
        this.updateRebirthRequirement();

        if (totalEarnings > 0) {
            this.showNotification(`Sold harvest for $${totalEarnings}!`);
        }
    }

    updateDisplay() {
        // Update money and harvest count
        document.getElementById('money').textContent = this.gameState.money;
        document.getElementById('harvest-count').textContent = this.gameState.harvestCount;
        document.getElementById('stars').textContent = this.gameState.stars;
        document.getElementById('rebirths').textContent = this.gameState.rebirths;

        // Update seed inventory
        Object.keys(this.gameState.seeds).forEach(seedType => {
            const element = document.getElementById(`${seedType}-seeds`);
            if (element) {
                element.textContent = this.gameState.seeds[seedType];
            }
        });

        // Update harvest inventory
        Object.keys(this.gameState.harvest).forEach(cropType => {
            const pluralName = this.getPluralName(cropType);
            const element = document.getElementById(pluralName);
            if (element) {
                element.textContent = this.gameState.harvest[cropType];
            }
        });

        // Update buy button states
        document.querySelectorAll('.buy-btn').forEach(btn => {
            const price = parseInt(btn.dataset.price);
            btn.disabled = this.gameState.money < price;
        });
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.position = 'fixed';
        notification.style.top = '50%';
        notification.style.left = '50%';
        notification.style.transform = 'translate(-50%, -50%)';
        notification.style.background = '#4CAF50';
        notification.style.color = 'white';
        notification.style.padding = '20px';
        notification.style.borderRadius = '10px';
        notification.style.fontSize = '1.2em';
        notification.style.zIndex = '1000';
        notification.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            document.body.removeChild(notification);
        }, 2000);
    }

    getPluralName(cropType) {
        const pluralMap = {
            carrot: 'carrots', tomato: 'tomatoes', corn: 'corn', potato: 'potatoes',
            lettuce: 'lettuce', pepper: 'peppers', cucumber: 'cucumbers',
            pumpkin: 'pumpkins', strawberry: 'strawberries', eggplant: 'eggplants',
            watermelon: 'watermelons', wheat: 'wheat', broccoli: 'broccoli',
            onion: 'onions', radish: 'radishes', cabbage: 'cabbages',
            apple: 'apples', orange: 'oranges', banana: 'bananas',
            grape: 'grapes', cherry: 'cherries', peach: 'peaches',
            pear: 'pears', pineapple: 'pineapples', coconut: 'coconuts',
            avocado: 'avocados', lemon: 'lemons', lime: 'limes',
            blueberry: 'blueberries', kiwi: 'kiwis', mango: 'mangos',
            bell_pepper: 'bell_peppers', mushroom: 'mushrooms',
            garlic: 'garlic', ginger: 'ginger', carambola: 'carambolas'
        };
        return pluralMap[cropType] || cropType;
    }
    
    switchTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.upgrade-tab').forEach(tab => tab.classList.remove('active'));
        
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }
    
    buyUpgrade(upgradeType) {
        const upgrade = this.upgradeData[upgradeType];
        const currentLevel = this.gameState.upgrades[upgradeType];
        
        if (currentLevel >= upgrade.maxLevel) return;
        
        const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.multiplier, currentLevel));
        
        if (this.gameState.stars >= cost) {
            this.gameState.stars -= cost;
            this.gameState.upgrades[upgradeType]++;
            
            // Apply special upgrade effects
            if (upgradeType === 'mega_plot') {
                this.expandGarden();
            }
            if (upgradeType === 'auto_harvest') {
                this.setupAutoHarvest();
            }
            
            this.updateDisplay();
            this.updateUpgradeDisplay();
            this.showNotification(`Upgraded ${upgradeType.replace('_', ' ')}!`);
        }
    }
    
    updateUpgradeDisplay() {
        Object.keys(this.upgradeData).forEach(upgradeType => {
            const currentLevel = this.gameState.upgrades[upgradeType];
            const upgrade = this.upgradeData[upgradeType];
            const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.multiplier, currentLevel));
            
            document.getElementById(`${upgradeType}-level`).textContent = currentLevel;
            document.getElementById(`${upgradeType}-cost`).textContent = cost;
            
            const btn = document.querySelector(`[data-upgrade="${upgradeType}"]`);
            const canAfford = this.gameState.stars >= cost;
            const maxedOut = currentLevel >= upgrade.maxLevel;
            
            btn.disabled = !canAfford || maxedOut;
            
            if (maxedOut) {
                btn.innerHTML = '<span class="upgrade-cost">MAX</span>';
            }
        });
    }
    
    calculateRebirthStars() {
        if (this.gameState.totalMoneyEarned < 1000) return 0;
        return Math.floor(Math.sqrt(this.gameState.totalMoneyEarned / 100));
    }
    
    updateRebirthRequirement() {
        const starsToGain = this.calculateRebirthStars();
        const requirement = Math.pow(this.gameState.rebirths + 1, 2) * 1000;
        
        document.getElementById('rebirth-stars').textContent = starsToGain;
        document.getElementById('rebirth-requirement').textContent = requirement;
        
        const canRebirth = this.gameState.totalMoneyEarned >= requirement && starsToGain > 0;
        document.getElementById('rebirth-btn').disabled = !canRebirth;
    }
    
    performRebirth() {
        const starsToGain = this.calculateRebirthStars();
        
        if (starsToGain > 0) {
            // Gain stars
            this.gameState.stars += starsToGain;
            this.gameState.rebirths++;
            
            // Calculate starting money bonus
            const startingMoneyBonus = this.gameState.upgrades.starting_money * 50;
            
            // Reset progress
            this.gameState.money = 50 + startingMoneyBonus;
            this.gameState.harvestCount = 0;
            this.gameState.totalMoneyEarned = 0;
            
            // Reset seeds and harvest
            Object.keys(this.gameState.seeds).forEach(seed => {
                this.gameState.seeds[seed] = 0;
            });
            Object.keys(this.gameState.harvest).forEach(crop => {
                this.gameState.harvest[crop] = 0;
            });
            
            // Reset garden
            this.gameState.plots = [];
            document.querySelector('.garden-grid').innerHTML = '';
            this.createGarden();
            
            // Update displays
            this.updateDisplay();
            this.updateUpgradeDisplay();
            this.updateRebirthRequirement();
            
            this.showNotification(`🎆 Rebirth! Gained ${starsToGain} stars!`);
        }
    }
    
    expandGarden() {
        const currentPlots = this.gameState.plots.length;
        const newPlotCount = 60 + (this.gameState.upgrades.mega_plot * 20);
        
        const gardenGrid = document.querySelector('.garden-grid');
        
        for (let i = currentPlots; i < newPlotCount; i++) {
            const plot = document.createElement('div');
            plot.className = 'plot';
            plot.dataset.plotId = i;
            plot.innerHTML = '🟤';
            plot.addEventListener('click', (e) => {
                const plotId = parseInt(e.target.dataset.plotId);
                this.handlePlotClick(plotId);
            });
            gardenGrid.appendChild(plot);

            this.gameState.plots.push({
                id: i,
                planted: false,
                seedType: null,
                plantedAt: null,
                stage: 0,
                ready: false
            });
        }
    }
    
    setupAutoHarvest() {
        if (this.autoHarvestInterval) {
            clearInterval(this.autoHarvestInterval);
        }
        
        if (this.gameState.upgrades.auto_harvest > 0) {
            this.autoHarvestInterval = setInterval(() => {
                this.gameState.plots.forEach((plot, index) => {
                    if (plot.ready) {
                        this.harvestPlot(index);
                    }
                });
            }, 1000); // Check every second
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new GardenGame();
});