// 一票成名 - 游戏逻辑管理器 (TypeScript 版本)

import { _decorator, Component, sys } from 'cc';
import { GameData } from './GameData';

const { ccclass, property } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {
    private static _instance: GameManager | null = null;

    public static get instance(): GameManager {
        if (!GameManager._instance) {
            console.error('GameManager not initialized!');
        }
        return GameManager._instance!;
    }

    // 游戏状态
    public gameState: string = GameData.GAME_STATES.MENU;
    public state: GameData.GameState | null = null;
    public playerData: GameData.PlayerData | null = null;

    // 当前菜单标签
    public currentMenuTag: string = 'start';

    // 带入倍数
    public selectedBringMultiplier: number = 1;

    // 潘家园相关
    public lastTreasureHuntDay: number = 0;
    public treasureHuntBargainState: any = null;

    // 选择事件状态
    public choiceEventState: { event: GameData.ChoiceEvent } | null = null;

    // 彩票PK状态
    public lotteryPKState: any = null;

    // 彩票PK配置引用
    public lotteryPKConfig = GameData.lotteryPKConfig;

    // 升级技能选择状态
    public upgrading: { availableSkillKeys: string[]; selectedIndex: number | null } | null = null;

    // 待处理的升级标志
    public pendingUpgrade: boolean = false;

    // 待放入背包的物品（背包满时暂存）
    public pendingItem: any = null;

    // 当前彩票（局内）
    public currentLottery: any = null;

    // 当前事件
    public currentEvent: any = null;

    // 开场剧情状态
    public openingStoryState: any = null;

    // 结算时暂存的背包物品
    public finalBackpackItems: any[] | null = null;

    onLoad() {
        if (GameManager._instance) {
            this.destroy();
            return;
        }
        GameManager._instance = this;

        this.loadPlayerData();
        // 不在这里初始化 state，等点击开始游戏时才初始化
    }

    onDestroy() {
        if (GameManager._instance === this) {
            GameManager._instance = null;
        }
    }

    // 加载局外属性
    loadPlayerData() {
        try {
            let data: any = null;
            if (sys.localStorage) {
                const stored = sys.localStorage.getItem(GameData.storageKeys.playerData);
                if (stored) {
                    data = JSON.parse(stored);
                }
            }
            if (data) {
                this.playerData = data;
            } else {
                this.playerData = JSON.parse(JSON.stringify(GameData.playerInitialData));
            }
        } catch (e) {
            console.error('加载局外属性失败:', e);
            this.playerData = JSON.parse(JSON.stringify(GameData.playerInitialData));
        }
    }

    // 保存局外属性
    savePlayerData() {
        try {
            const data = JSON.stringify(this.playerData);
            if (sys.localStorage) {
                sys.localStorage.setItem(GameData.storageKeys.playerData, data);
            }
        } catch (e) {
            console.error('保存局外属性失败:', e);
        }
    }

    // 开始新游戏
    startNewGame() {
        this.state = JSON.parse(JSON.stringify(GameData.initialState));
        this.gameState = GameData.GAME_STATES.MENU;
        this.selectedBringMultiplier = 1;
        this.loadPlayerData();
    }

    // 检查是否已经播放过开场剧情
    hasPlayedOpeningStory(): boolean {
        try {
            if (sys.localStorage) {
                return !!sys.localStorage.getItem(GameData.storageKeys.hasPlayedOpeningStory);
            }
        } catch (e) {
            console.error('检查开场剧情状态失败:', e);
        }
        return false;
    }

    // 标记已播放开场剧情
    markOpeningStoryPlayed() {
        try {
            if (sys.localStorage) {
                sys.localStorage.setItem(GameData.storageKeys.hasPlayedOpeningStory, 'true');
            }
        } catch (e) {
            console.error('保存开场剧情状态失败:', e);
        }
    }

    // 开始游戏
    beginGame() {
        if (!this.state) {
            this.state = JSON.parse(JSON.stringify(GameData.initialState));
        }
        if (this.hasPlayedOpeningStory()) {
            this.finishOpeningStory();
        } else {
            this.startOpeningStory();
        }
    }

    // 开始开场剧情
    startOpeningStory() {
        if (!this.state) {
            this.state = JSON.parse(JSON.stringify(GameData.initialState));
        }
        this.gameState = GameData.GAME_STATES.OPENING_STORY;
    }

    // 完成开场剧情
    finishOpeningStory() {
        this.markOpeningStoryPlayed();

        const bringAmount = 1000 * this.selectedBringMultiplier;
        if (this.playerData && this.playerData.money >= bringAmount) {
            this.playerData.money -= bringAmount;
            this.savePlayerData();

            if (this.state) {
                this.state.money = bringAmount;
                this.state.fortune = 10;
                this.state.luck = 10;

                this.state.eventLog.push({
                    text: '第' + this.state.day + '天 ' + '开始游戏',
                    isWhite: true,
                    timestamp: this.state.day
                });

                this.state.eventLog.push({
                    text: '恭喜！开局彩票中奖1000元！',
                    isWhite: true,
                    timestamp: this.state.day
                });
            }

            this.gameState = GameData.GAME_STATES.DAILY_PROCESS;
        } else {
            this.gameState = GameData.GAME_STATES.ASK_SCRATCH_WHEN_BROKE;
        }
    }

    // 捐赠公益项目
    donateToPublicWelfare(projectId: string): boolean {
        if (!this.playerData) return false;

        const project = GameData.publicWelfareProjects.find(p => p.id === projectId);
        if (!project) return false;

        if (this.playerData.completedProjects && this.playerData.completedProjects.indexOf(projectId) !== -1) {
            return false;
        }

        if (this.playerData.money < project.cost) {
            return false;
        }

        this.playerData.money -= project.cost;
        this.playerData.fame += project.fameReward;

        if (!this.playerData.completedProjects) {
            this.playerData.completedProjects = [];
        }
        this.playerData.completedProjects.push(projectId);

        if (!this.playerData.welfareLevels) {
            this.playerData.welfareLevels = {};
        }
        this.playerData.welfareLevels[projectId] = 1;

        if (!this.playerData.lastWelfareCollectTime) {
            this.playerData.lastWelfareCollectTime = {};
        }
        this.playerData.lastWelfareCollectTime[projectId] = Date.now();

        this.checkAndUpdateRegionPromotion();
        this.savePlayerData();
        return true;
    }

    // 升级公益项目
    upgradeWelfareProject(projectId: string): { success: boolean; message?: string; newLevel?: number } {
        if (!this.playerData || !this.state) {
            return { success: false, message: '游戏未初始化！' };
        }

        const project = GameData.publicWelfareProjects.find(p => p.id === projectId);
        if (!project) return { success: false, message: '项目不存在！' };

        const currentLevel = this.playerData.welfareLevels ? this.playerData.welfareLevels[projectId] : 0;
        if (!currentLevel || currentLevel >= 10) {
            return { success: false, message: '项目已达最高等级！' };
        }

        const upgradeCost = project.upgradeCosts ? project.upgradeCosts[currentLevel - 1] : null;
        if (!upgradeCost) {
            return { success: false, message: '升级配置不存在！' };
        }

        if (this.playerData.money < upgradeCost.money) {
            return { success: false, message: '金钱不足！' };
        }

        this.playerData.money -= upgradeCost.money;
        this.playerData.welfareLevels[projectId] = currentLevel + 1;
        this.savePlayerData();

        return { success: true, newLevel: currentLevel + 1 };
    }

    // 收集公益项目名气值
    collectWelfareFame() {
        if (!this.playerData || !this.playerData.welfareLevels) return;

        const now = Date.now();
        const maxHours = 10;

        for (const projectId in this.playerData.welfareLevels) {
            const level = this.playerData.welfareLevels[projectId];
            if (!level || level < 1) continue;

            const lastCollect = this.playerData.lastWelfareCollectTime ? this.playerData.lastWelfareCollectTime[projectId] : 0;
            if (!lastCollect) continue;

            const timeDiff = now - lastCollect;
            const hours = timeDiff / (1000 * 60 * 60);

            if (hours >= 1) {
                const cappedHours = Math.min(hours, maxHours);
                const fameGain = Math.floor(cappedHours) * level;

                if (!this.playerData.unclaimedFame) {
                    this.playerData.unclaimedFame = 0;
                }
                this.playerData.unclaimedFame += fameGain;

                const elapsedMs = Math.floor(cappedHours) * 60 * 60 * 1000;
                this.playerData.lastWelfareCollectTime[projectId] = lastCollect + elapsedMs;
            }
        }

        this.savePlayerData();
    }

    // 领取未领取的名气值
    claimUnclaimedFame(): { success: boolean; message?: string; amount?: number } {
        if (!this.playerData || !this.playerData.unclaimedFame || this.playerData.unclaimedFame <= 0) {
            return { success: false, message: '没有可领取的名气值！' };
        }

        const amount = this.playerData.unclaimedFame;
        this.playerData.fame += amount;
        this.playerData.unclaimedFame = 0;

        this.checkAndUpdateRegionPromotion();
        this.savePlayerData();

        return { success: true, amount: amount };
    }

    // 检查并更新地域晋升
    checkAndUpdateRegionPromotion(): boolean {
        if (!this.playerData) return false;

        const promotions = GameData.regionPromotions;
        const currentFame = this.playerData.fame;
        const currentTitle = this.playerData.title;
        const currentRegion = this.playerData.region;

        let targetPromotion = promotions[0];
        for (let i = promotions.length - 1; i >= 0; i--) {
            if (currentFame >= promotions[i].fameRequired) {
                targetPromotion = promotions[i];
                break;
            }
        }

        if (targetPromotion.title !== currentTitle || targetPromotion.region !== currentRegion) {
            this.playerData.title = targetPromotion.title;
            this.playerData.region = targetPromotion.region;
            this.savePlayerData();
            return true;
        }
        return false;
    }

    // 切换菜单标签
    setMenuTag(tag: string) {
        this.currentMenuTag = tag;
    }

    // 调整带入倍数
    setBringMultiplier(multiplier: number) {
        this.selectedBringMultiplier = Math.max(1, Math.min(10, multiplier));
    }

    // 直接开始游戏（用于点击开始游戏按钮）
    startGameDirectly() {
        this.startNewGame();

        const bringAmount = 1000 * this.selectedBringMultiplier;

        if (this.playerData && this.playerData.money >= bringAmount) {
            this.playerData.money -= bringAmount;
            this.savePlayerData();
        }

        // 无论如何都设置初始状态和添加事件日志
        if (this.state) {
            this.state.money = bringAmount;
            this.state.fortune = 10;
            this.state.luck = 10;

            this.state.eventLog.push({
                text: '第' + this.state.day + '天 ' + '开始游戏',
                isWhite: true,
                timestamp: this.state.day
            });

            this.state.eventLog.push({
                text: '恭喜！开局彩票中奖1000元！',
                isWhite: true,
                timestamp: this.state.day
            });

            // 初始化背包（会添加3个测试物品）
            this.initBackpack();
        }

        this.gameState = GameData.GAME_STATES.DAILY_PROCESS;
    }

    // 下一天
    nextDay() {
        if (!this.state) return;

        // 收集公益项目名气值
        this.collectWelfareFame();

        // 尝试触发随机事件
        this.tryTriggerRandomEvent();

        // 扣除每日生活费用
        const currentDay = this.state.day;
        const baseCost = 10 + 2 * currentDay;
        const priceMultiplier = this.state.priceMultiplier || 1;
        const dailyCost = Math.round(baseCost * priceMultiplier);

        this.state.money -= dailyCost;

        // 添加消费日志
        this.state.eventLog.push({
            text: '第' + currentDay + '天 日常消费 -$' + dailyCost,
            isWhite: true,
            timestamp: currentDay
        });

        // 日期递增
        this.state.day++;

        // 每4天随机触发一个事件（3选1）
        if (this.state.day > 0 && this.state.day % 4 === 0) {
            this.triggerRandomSpecialEvent();
        }

        // 检查升级（随机事件可能给了经验值）
        // 如果有特殊事件正在进行，升级会被标记为 pendingUpgrade，事件完成后处理
        this.checkLevelUp();
    }

    // 完整的随机事件配置（临时放在这里）
    private getRandomEventConfig() {
        return {
            fortuneProbabilityTable: [
                { min: 90, max: 100, greatGood: 30, good: 50, smallGood: 20, smallBad: 0, bad: 0, greatBad: 0 },
                { min: 80, max: 89, greatGood: 20, good: 55, smallGood: 25, smallBad: 0, bad: 0, greatBad: 0 },
                { min: 70, max: 79, greatGood: 10, good: 60, smallGood: 30, smallBad: 0, bad: 0, greatBad: 0 },
                { min: 60, max: 69, greatGood: 5, good: 55, smallGood: 38, smallBad: 2, bad: 0, greatBad: 0 },
                { min: 50, max: 59, greatGood: 3, good: 50, smallGood: 42, smallBad: 5, bad: 0, greatBad: 0 },
                { min: 40, max: 49, greatGood: 2, good: 45, smallGood: 43, smallBad: 8, bad: 2, greatBad: 0 },
                { min: 30, max: 39, greatGood: 1, good: 40, smallGood: 44, smallBad: 12, bad: 3, greatBad: 0 },
                { min: 20, max: 29, greatGood: 0, good: 35, smallGood: 45, smallBad: 17, bad: 3, greatBad: 0 },
                { min: 10, max: 19, greatGood: 0, good: 10, smallGood: 65, smallBad: 20, bad: 5, greatBad: 0 },
                { min: 5, max: 9, greatGood: 0, good: 8.5, smallGood: 41.5, smallBad: 43, bad: 5, greatBad: 2 },
                { min: 0, max: 4, greatGood: 0, good: 5, smallGood: 20, smallBad: 50, bad: 20, greatBad: 5 }
            ],
            greatGoodEvents: [
                { id: 'G001', title: '【天降横财】', description: '你在彩票店门口捡到一张未兑奖的刮刮乐，刮开一看，中了5000元大奖！', effects: { money: 5000, luck: 10, exp: 50 } },
                { id: 'G002', title: '【彩票之神附体】', description: '你突然灵感爆发，仿佛被彩票之神附体，本期大乐透精准命中头奖！', effects: { money: 10000, fortune: 20, luck: 20, exp: 100 } }
            ],
            goodEvents: [
                { id: 'G006', title: '【刮刮乐爆奖】', description: '你随手买的一张刮刮乐，直接中了1000元大奖！', effects: { money: 100, fortune: 3, exp: 30 } },
                { id: 'G007', title: '【专家荐号命中】', description: '你跟了专家的荐号，大乐透中了三等奖，奖金500元！', effects: { money: 50, luck: 3, exp: 10 } }
            ],
            smallGoodEvents: [
                { id: 'G016', title: '【小额中奖】', description: '你买的刮刮乐中了50元，小赚一笔！', effects: { money: 50, fortune: 2, exp: 30 } },
                { id: 'G017', title: '【老板赏钱】', description: '彩票店老板看你顺眼，赏你点零花钱！', effects: { money: 50, luck: 2, exp: 30 } }
            ],
            greatBadEvents: [
                { id: 'B001', title: '【彩票被盗】', description: '你刚中了10000元的刮刮乐，被小偷当场抢走，一分钱没拿到！', effects: { fortune: -30, luck: -20 } }
            ],
            badEvents: [
                { id: 'B006', title: '【刮刮乐空奖】', description: '你花100元买了10张刮刮乐，全是空奖，血本无归！', effects: { fortune: -10, luck: -5 } }
            ],
            smallBadEvents: [
                { id: 'B016', title: '【小额空奖】', description: '你买的刮刮乐是空奖，白花了2元钱！', effects: { fortune: -3, luck: -3 } }
            ]
        };
    }

    // 应用事件效果
    private applyEventEffects(event: any) {
        if (!this.state || !event.effects) return;

        for (const attr in event.effects) {
            const value = this.randomRange(event.effects[attr]);

            switch (attr) {
                case 'money':
                    this.state.money = this.state.money + value;
                    break;
                case 'level':
                    this.state.level += value;
                    if (this.state.level < 0) this.state.level = 0;
                    break;
                case 'exp':
                    this.state.exp += value;
                    if (this.state.exp < 0) this.state.exp = 0;
                    break;
                case 'fortune':
                    this.state.fortune += value;
                    if (this.state.fortune < 0) this.state.fortune = 0;
                    if (this.state.fortune > 999) this.state.fortune = 999;
                    break;
                case 'luck':
                    this.state.luck += value;
                    if (this.state.luck < 0) this.state.luck = 0;
                    if (this.state.luck > 100) this.state.luck = 100;
                    break;
                case 'mood':
                    if (this.state.hasOwnProperty('mood')) {
                        this.state.mood += value;
                        if (this.state.mood < 0) this.state.mood = 0;
                        if (this.state.mood > 100) this.state.mood = 100;
                    }
                    break;
                case 'priceMultiplier':
                    if (this.state.hasOwnProperty('priceMultiplier')) {
                        this.state.priceMultiplier *= value;
                        if (this.state.priceMultiplier < 0.1) this.state.priceMultiplier = 0.1;
                        if (this.state.priceMultiplier > 10) this.state.priceMultiplier = 10;
                    }
                    break;
                default:
                    break;
            }
        }
    }

    // 尝试触发随机事件（完整版）
    private tryTriggerRandomEvent() {
        if (!this.state) return;

        const config = this.getRandomEventConfig();
        const luck = this.state.luck;
        const roll = Math.random() * 100;

        let table = null;
        for (let i = 0; i < config.fortuneProbabilityTable.length; i++) {
            if (luck >= config.fortuneProbabilityTable[i].min && luck <= config.fortuneProbabilityTable[i].max) {
                table = config.fortuneProbabilityTable[i];
                break;
            }
        }

        if (!table) return;

        let eventTier: string | null = null;
        if (roll < table.greatGood && config.greatGoodEvents.length > 0) {
            eventTier = 'greatGood';
        } else if (roll < table.greatGood + table.good && config.goodEvents.length > 0) {
            eventTier = 'good';
        } else if (roll < table.greatGood + table.good + table.smallGood && config.smallGoodEvents.length > 0) {
            eventTier = 'smallGood';
        } else if (roll < table.greatGood + table.good + table.smallGood + table.smallBad && config.smallBadEvents.length > 0) {
            eventTier = 'smallBad';
        } else if (roll < table.greatGood + table.good + table.smallGood + table.smallBad + table.bad && config.badEvents.length > 0) {
            eventTier = 'bad';
        } else if (config.greatBadEvents.length > 0) {
            eventTier = 'greatBad';
        }

        let eventPool: any[] = [];
        switch (eventTier) {
            case 'greatGood': eventPool = config.greatGoodEvents; break;
            case 'good': eventPool = config.goodEvents; break;
            case 'smallGood': eventPool = config.smallGoodEvents; break;
            case 'smallBad': eventPool = config.smallBadEvents; break;
            case 'bad': eventPool = config.badEvents; break;
            case 'greatBad': eventPool = config.greatBadEvents; break;
            default: return;
        }

        if (eventPool.length === 0) return;

        const eventIndex = this.getRandomInt(eventPool.length);
        const selectedEvent = eventPool[eventIndex];

        const attrNames: { [key: string]: string } = {
            money: '金钱',
            fortune: '财运',
            luck: '气运',
            exp: '经验值',
            level: '彩民等级',
            mood: '心情'
        };

        let effectsText = '';
        if (selectedEvent.effects) {
            const effectParts: string[] = [];
            for (const attr in selectedEvent.effects) {
                const val = selectedEvent.effects[attr];
                const displayVal = this.randomRange(val);
                const attrName = attrNames[attr] || attr;
                const sign = displayVal > 0 ? '+' : '';
                effectParts.push(attrName + sign + displayVal);
            }
            effectsText = effectParts.join('，');
        }

        let tierName = '';
        switch (eventTier) {
            case 'greatGood': tierName = '大吉'; break;
            case 'good': tierName = '中吉'; break;
            case 'smallGood': tierName = '小吉'; break;
            case 'smallBad': tierName = '小凶'; break;
            case 'bad': tierName = '中凶'; break;
            case 'greatBad': tierName = '大凶'; break;
            default: tierName = ''; break;
        }

        this.applyEventEffects(selectedEvent);

        let logText = selectedEvent.title + ' ' + selectedEvent.description;
        if (effectsText) {
            logText += ' [' + effectsText + ']';
        }
        this.state.eventLog.push({
            text: logText,
            isWhite: true,
            timestamp: this.state.day
        });

        this.state.eventLog.push({
            text: '第' + this.state.day + '天 ' + tierName,
            isWhite: true,
            timestamp: this.state.day
        });
    }

    // 生成范围随机数
    private randomRange(range: number | number[]): number {
        if (typeof range === 'number') return range;
        if (Array.isArray(range)) {
            return Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
        }
        return range;
    }

    // 获取随机整数
    private getRandomInt(max: number): number {
        return Math.floor(Math.random() * max);
    }

    // 检查是否应该触发特殊事件
    checkSpecialEventTrigger(): boolean {
        if (!this.state) return false;
        return this.state.day > 0 && this.state.day % this.lotteryPKConfig.triggerInterval === 0;
    }

    // 判断应该触发哪种事件（选择事件或PK事件）
    getNextSpecialEventType(): 'choice' | 'pk' {
        if (!this.state) return 'choice';
        const lastType = this.state.lastSpecialEventType;
        if (lastType === 'choice') {
            return 'pk';
        } else if (lastType === 'pk') {
            return 'choice';
        } else {
            // 第一次随机选择
            return Math.random() < 0.5 ? 'choice' : 'pk';
        }
    }

    // ========== 调试方法 ==========

    // 直接触发选择事件（用于调试）
    debugTriggerChoiceEvent() {
        if (!this.state) {
            console.warn('[GameManager] 请先开始游戏');
            return;
        }

        this.startChoiceEvent();
    }

    // 触发指定选择事件（用于调试）
    debugTriggerChoiceEventById(eventId: string) {
        if (!this.state) {
            console.warn('[GameManager] 请先开始游戏');
            return;
        }

        const event = GameData.choiceEvents.find(e => e.id === eventId);
        if (!event) {
            console.warn('[GameManager] 未找到选择事件:', eventId);
            return;
        }

        this.choiceEventState = { event };
        this.state.lastSpecialEventType = 'choice';
        this.gameState = GameData.GAME_STATES.CHOICE_EVENT;
    }

    // 获取所有选择事件列表（用于调试）
    debugListChoiceEvents() {
        GameData.choiceEvents.forEach((event, index) => {
            console.log(`${index + 1}. [${event.id}] ${event.title}`);
        });
    }

    // 开始选择事件
    startChoiceEvent() {
        // 随机选择一个选择事件
        const events = GameData.choiceEvents;
        const randomIndex = this.getRandomInt(events.length);
        const selectedEvent = events[randomIndex];

        this.choiceEventState = {
            event: selectedEvent
        };

        this.state.lastSpecialEventType = 'choice';
        this.gameState = GameData.GAME_STATES.CHOICE_EVENT;
    }

    // 选择事件选项
    selectChoiceOption(option: 'A' | 'B') {
        if (!this.choiceEventState || !this.state) return;

        const event = this.choiceEventState.event;
        const selectedOption = option === 'A' ? event.optionA : event.optionB;

        // 构建效果描述文本
        const effectsText = this.buildEffectDescription(selectedOption.effects);

        // 应用效果
        this.applyChoiceEventEffects(selectedOption.effects);

        // 添加日志 - 先记录选择，再记录效果
        this.state.eventLog.push({
            text: event.title + ' - 选择了"' + selectedOption.text + '"',
            isWhite: true,
            timestamp: this.state.day
        });

        if (effectsText) {
            this.state.eventLog.push({
                text: effectsText,
                isWhite: true,
                timestamp: this.state.day
            });
        }

        // 清理状态
        this.choiceEventState = null;

        // 特殊事件占用一天
        this.consumeSpecialEventDay();

        this.gameState = GameData.GAME_STATES.DAILY_PROCESS;

        // 检查待处理的升级
        this.checkPendingUpgrade();
    }

    // 构建效果描述文本
    private buildEffectDescription(effects: any): string {
        const attrNames: { [key: string]: string } = {
            money: '金钱',
            fortune: '财运',
            luck: '气运',
            will: '意志',
            health: '健康',
            exp: '经验',
            mood: '心情',
            credit: '信用值',
            fame: '名气值'
        };

        const parts: string[] = [];

        // 添加道具奖励
        if (effects.item) {
            const itemConfig = GameData.items[effects.item];
            if (itemConfig) {
                parts.push('【' + itemConfig.name + '】');
            }
        }

        // 添加其他效果
        for (const attr in effects) {
            const val = effects[attr];
            if (val === 0) continue;
            if (attr === 'item') continue; // 道具已经单独添加了

            if (attr.endsWith('_percent')) {
                // 百分比字段
                const baseAttr = attr.replace('_percent', '');
                const attrName = attrNames[baseAttr] || baseAttr;
                const sign = val > 0 ? '+' : '';
                parts.push(attrName + sign + val + '%');
            } else {
                // 固定值字段
                const attrName = attrNames[attr] || attr;
                const sign = val > 0 ? '+' : '';
                parts.push(attrName + sign + val);
            }
        }

        if (parts.length === 0) return '';
        return '获得: ' + parts.join('，');
    }

    // 应用选择事件效果
    private applyChoiceEventEffects(effects: any, state = this.state) {
        if (!state) return;

        // 先保存原始值（用于百分比计算）
        const originalMoney = state.money;
        const originalFortune = state.fortune;
        const originalLuck = state.luck;

        // 第一步：先应用固定值
        for (const attr in effects) {
            // 跳过百分比字段和item字段
            if (attr.endsWith('_percent') || attr === 'item') continue;

            const value = effects[attr];
            if (attr === 'money') {
                state.money = state.money + value;
            } else if (attr === 'fortune') {
                state.fortune = Math.max(0, Math.min(999, state.fortune + value));
            } else if (attr === 'luck') {
                state.luck = Math.max(0, Math.min(100, state.luck + value));
            } else if (attr === 'exp') {
                state.exp = Math.max(0, state.exp + value);
            } else if (attr === 'mood') {
                if (state.hasOwnProperty('mood')) {
                    state.mood = Math.max(0, Math.min(100, state.mood + value));
                }
            } else if (attr === 'credit') {
                // 信用值是局外属性
                if (this.playerData) {
                    this.playerData.credit = Math.max(0, this.playerData.credit + value);
                    this.savePlayerData();
                }
            } else if (attr === 'fame') {
                // 名气值是局外属性
                if (this.playerData) {
                    this.playerData.fame = Math.max(0, this.playerData.fame + value);
                    this.savePlayerData();
                }
            } else if (attr === 'will') {
                // 意志属性
                if (state.hasOwnProperty('will')) {
                    state.will = Math.max(0, Math.min(100, state.will + value));
                }
            } else if (attr === 'health') {
                // 健康属性
                if (state.hasOwnProperty('health')) {
                    state.health = Math.max(0, Math.min(100, state.health + value));
                }
            }
        }

        // 第二步：再应用百分比（基于原始值计算）
        for (const attr in effects) {
            if (!attr.endsWith('_percent')) continue;

            const baseAttr = attr.replace('_percent', '');
            const percent = effects[attr];
            if (percent === 0) continue;

            if (baseAttr === 'money') {
                const moneyChange = Math.floor(originalMoney * (percent / 100));
                state.money = state.money + moneyChange;
            } else if (baseAttr === 'fortune') {
                const fortuneChange = Math.floor(originalFortune * (percent / 100));
                state.fortune = Math.max(0, Math.min(999, state.fortune + fortuneChange));
            } else if (baseAttr === 'luck') {
                const luckChange = Math.floor(originalLuck * (percent / 100));
                state.luck = Math.max(0, Math.min(100, state.luck + luckChange));
            }
        }

        // 第三步：应用道具奖励
        if (effects.item) {
            const itemConfig = GameData.items[effects.item];
            if (itemConfig) {
                // 检查是否有空间添加道具
                const addResult = this.addItemToBackpack(itemConfig);
                if (!addResult.success) {
                    // 背包已满
                    this.pendingItem = addResult.item;
                    this.gameState = GameData.GAME_STATES.BACKPACK_FULL;
                    return; // 直接返回，不继续后续检查
                }
            }
        }

        // 检查升级
        this.checkLevelUp();

        // 检查是否游戏结束
        this.checkGameOver();
    }

    // 触发特殊事件
    private triggerRandomSpecialEvent() {
        if (!this.state) return;

        // 初始化事件历史记录
        if (!this.state.lastEvents) {
            this.state.lastEvents = [];
        }

        // 随机选择事件类型：0=捡垃圾，1=选择事件，2=彩票PK
        let eventType = Math.floor(Math.random() * 3);

        // 避免连续相同事件
        if (this.state.lastEvents.length >= 1 &&
            this.state.lastEvents[this.state.lastEvents.length - 1] === eventType) {
            eventType = (eventType + 1) % 3;
        }

        // 如果上次是捡垃圾，这次不能再是捡垃圾
        if (this.state.lastEvents.length >= 1 && this.state.lastEvents[this.state.lastEvents.length - 1] === 0 && eventType === 0) {
            eventType = (eventType + 1) % 3;
        }

        // 记录本次事件
        this.state.lastEvents.push(eventType);
        if (this.state.lastEvents.length > 5) {
            this.state.lastEvents.shift();
        }

        // 添加事件日志
        const eventNames = ['潘家园淘宝', '随机事件', '彩票PK'];
        this.state.eventLog.push({
            text: '第' + this.state.day + '天 触发' + eventNames[eventType] + '！',
            isWhite: true,
            timestamp: this.state.day
        });

        // 触发对应事件
        if (eventType === 0) {
            // 捡垃圾事件
            this.triggerTreasureHunt();
        } else if (eventType === 1) {
            // 选择事件
            this.state.lastSpecialEventType = 'choice';
            this.startChoiceEvent();
        } else {
            // 彩票PK事件
            this.state.lastSpecialEventType = 'pk';
            this.startLotteryPK();
        }
    }

    // ========== 彩票PK相关方法 ==========

    // 特殊事件占用一天（扣除日常消费 + 天数递增）
    consumeSpecialEventDay() {
        if (!this.state) return;

        const currentDay = this.state.day;
        const baseCost = 10 + 2 * currentDay;
        const priceMultiplier = this.state.priceMultiplier || 1;
        const dailyCost = Math.round(baseCost * priceMultiplier);

        this.state.money -= dailyCost;

        // 添加消费日志
        this.state.eventLog.push({
            text: '第' + currentDay + '天 日常消费 -$' + dailyCost,
            isWhite: true,
            timestamp: currentDay
        });

        // 日期递增
        this.state.day++;

        // 检查是否游戏结束
        this.checkGameOver();
    }
    
    // 生成对手
    generateOpponent() {
        // 对手的气运和财运在5-30之间随机
        const luck = 5 + Math.floor(Math.random() * 26);
        const fortune = 5 + Math.floor(Math.random() * 26);
        // 随机选择一个名字
        const names = GameData.opponentNames;
        const name = names[Math.floor(Math.random() * names.length)];
        return { name, luck, fortune };
    }

    // 生成单格奖金
    generatePKTicket(baseProbabilityBoost: number): number {
        const prizeTable = [
            { prize: 0, probability: 65.000 },
            { prize: 5, probability: 20.000 },
            { prize: 10, probability: 8.000 },
            { prize: 20, probability: 4.000 },
            { prize: 50, probability: 1.500 },
            { prize: 100, probability: 0.800 },
            { prize: 500, probability: 0.150 },
            { prize: 5000, probability: 0.008 },
            { prize: 10000, probability: 0.003 },
            { prize: 50000, probability: 0.001 }
        ];

        if (baseProbabilityBoost !== 0) {
            const emptyPrizeIndex = 0;
            if (baseProbabilityBoost > 0) {
                let reduceAmount = prizeTable[emptyPrizeIndex].probability * (baseProbabilityBoost / 100);
                reduceAmount = Math.min(reduceAmount, prizeTable[emptyPrizeIndex].probability * 0.5);
                prizeTable[emptyPrizeIndex].probability -= reduceAmount;
                const bonusCount = prizeTable.length - 1;
                const eachBonus = reduceAmount / bonusCount;
                for (let i = 1; i < prizeTable.length; i++) {
                    prizeTable[i].probability += eachBonus;
                }
            }
        }

        const rand = Math.random() * 100;
        let cumulative = 0;
        for (const item of prizeTable) {
            cumulative += item.probability;
            if (rand <= cumulative) {
                return item.prize;
            }
        }
        return 0;
    }

    // 测试用：直接开始彩票PK
    testLotteryPK() {
        console.log('[GameManager] testLotteryPK 被调用');
        console.log('[GameManager] state:', this.state);
        console.log('[GameManager] gameState before:', this.gameState);

        // 如果 state 为空，初始化一个测试用的 state
        if (!this.state) {
            console.log('[GameManager] state 为空，初始化测试 state');
            this.state = JSON.parse(JSON.stringify(GameData.initialState));
            this.state.money = 10000; // 给点初始金钱
            this.state.lotteryPBSkills = {
                'pb_prize_cut': 0,
                'pb_extra_turn': 0,
                'pb_luck_boost': 0
            };
        }

        this.startLotteryPK();
        console.log('[GameManager] gameState after startLotteryPK:', this.gameState);
    }

    // 临时测试：潘家园淘宝入口
    testTreasureHunt() {
        console.log('[GameManager] testTreasureHunt 被调用');

        // 如果 state 为空，初始化一个测试用的 state
        if (!this.state) {
            console.log('[GameManager] state 为空，初始化测试 state');
            this.state = JSON.parse(JSON.stringify(GameData.initialState));
            this.state.money = 10000;
        }

        this.triggerTreasureHunt();
        console.log('[GameManager] gameState after triggerTreasureHunt:', this.gameState);
    }

    // 开始彩票PK
    startLotteryPK() {
        console.log('[GameManager] startLotteryPK 开始执行');
        console.log('[GameManager] this.state:', this.state);
        console.log('[GameManager] this.state.lotteryPBSkills:', this.state?.lotteryPBSkills);
        // 1. 生成对手
        const opponent = this.generateOpponent();
        console.log('[GameManager] 对手生成完成:', opponent);
        
        // 2. 生成16个格子并预生成奖金
        const grid: any[] = [];
        for (let i = 0; i < 16; i++) {
            const prize = this.generatePKTicket(0);
            grid.push({
                index: i,
                prize: prize,
                owner: null,      // 'player' / 'opponent' / null
                revealed: false   // 是否已翻开
            });
        }
        
        // 3. 打乱格子顺序
        grid.sort(() => 0.5 - Math.random());
        
        // 4. 初始化PK技能日志数组
        const pkSkillLog: string[] = [];
        
        // 5. 应用技能：奖金削减（pb_prize_cut）- 减少对手格子奖金
        const cutLevel = this.state.lotteryPBSkills['pb_prize_cut'] || 0;
        if (cutLevel > 0) {
            const skillConfig = GameData.lotteryPBSkills['pb_prize_cut'];
            const effect = skillConfig.effects[cutLevel - 1];
            const cutCount = effect.count;
            const cutRatio = effect.cut;
            
            // 找到奖金最高的N个格子，削减它们
            const sortedIndices = grid.map((g, idx) => ({idx: idx, prize: g.prize}))
                                   .sort((a, b) => b.prize - a.prize)
                                   .slice(0, cutCount)
                                   .map(item => item.idx);
            
            for (let i = 0; i < sortedIndices.length; i++) {
                const idx = sortedIndices[i];
                const oldPrize = grid[idx].prize;
                grid[idx].prize = Math.floor(grid[idx].prize * (1 - cutRatio));
                
                pkSkillLog.push('【奖金削减】对手第' + (idx + 1) + '格从' + oldPrize + '元→' + grid[idx].prize + '元');
            }
        }
        
        // 5.5 精准选择技能日志
        const preciseSelectLevel = this.state?.lotteryPBSkills['pb_precise_select'] || 0;
        if (preciseSelectLevel > 0) {
            const skillConfig = GameData.lotteryPBSkills['pb_precise_select'];
            const precision = skillConfig.effects[preciseSelectLevel - 1];
            let precisionText = '';
            if (precision === 'exact') {
                precisionText = '可看到精确奖金';
            } else {
                precisionText = '可看到±' + precision + '范围';
            }
            pkSkillLog.push('【精准选择 Lv.' + preciseSelectLevel + '】' + precisionText);
        }
        
        // 6. 初始化PK状态
        this.lotteryPKState = {
            opponent: opponent,
            opponentLuck: opponent.luck,
            opponentFortune: opponent.fortune,
            grid: grid,
            playerSelectedIndices: [],
            opponentSelectedIndices: [],
            currentTurn: 'player',
            phase: 'intro',
            result: null,
            skillLog: pkSkillLog,
            extraTurns: 0
        };
        
        // 7. 切换到介绍状态
        this.gameState = GameData.GAME_STATES.LOTTERY_PK_B_INTRO;
    }

    // 接受PK挑战
    acceptPKChallenge() {
        if (!this.lotteryPKState) return;
        this.lotteryPKState.phase = 'grid';
        this.gameState = GameData.GAME_STATES.LOTTERY_PK_B_GRID;
    }

    // 拒绝PK挑战
    refusePKChallenge() {
        if (!this.lotteryPKState) return;
        this.lotteryPKState = null;
        this.gameState = GameData.GAME_STATES.DAILY_PROCESS;
    }

    // 执行PK选择格子
    executePKSelection(index: number): { success: boolean; message: string } {
        if (!this.lotteryPKState) return { success: false, message: 'PK状态未初始化' };

        const state = this.lotteryPKState;
        if (state.phase !== 'grid') return { success: false, message: '当前不是选择阶段' };
        if (state.currentTurn !== 'player') return { success: false, message: '当前不是你的回合' };

        // 检查是否已被选择
        if (state.playerSelectedIndices.includes(index) || state.opponentSelectedIndices.includes(index)) {
            return { success: false, message: '该格子已被选择' };
        }

        // 检查索引范围
        if (index < 0 || index >= state.grid.length) {
            return { success: false, message: '无效的格子索引' };
        }

        state.playerSelectedIndices.push(index);

        // 应用双倍选择技能（pb_double_select）
        const doubleSelectLevel = this.state?.lotteryPBSkills['pb_double_select'] || 0;
        if (doubleSelectLevel > 0) {
            const skillConfig = GameData.lotteryPBSkills['pb_double_select'];
            const doubleChance = skillConfig.effects[doubleSelectLevel - 1];
            if (Math.random() < doubleChance) {
                // 找出未被选择的格子
                const availableIndices: number[] = [];
                for (let i = 0; i < state.grid.length; i++) {
                    if (!state.playerSelectedIndices.includes(i) && !state.opponentSelectedIndices.includes(i)) {
                        availableIndices.push(i);
                    }
                }
                // 随机选择一个额外的格子
                if (availableIndices.length > 0) {
                    const extraIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
                    state.playerSelectedIndices.push(extraIndex);
                    if (state.skillLog) {
                        state.skillLog.push(`【双倍选择】额外选择了格子 ${extraIndex}`);
                    }
                }
            }
        }

        // 切换到对手回合
        state.currentTurn = 'opponent';
        console.log(`[GameManager] 玩家点开了格子 ${index}，奖金: ${state.grid[index].prize}`);

        return { success: true, message: `点开了格子，奖金: ${state.grid[index].prize}` };
    }

    // 确认PK选择
    confirmPKSelection(): { success: boolean; message: string } {
        if (!this.lotteryPKState) return { success: false, message: 'PK状态未初始化' };

        const state = this.lotteryPKState;
        if (state.playerSelectedIndices.length === 0) {
            return { success: false, message: '请先选择至少一个格子' };
        }

        // 切换到对手回合
        state.currentTurn = 'opponent';
        console.log('[GameManager] 切换到对手回合');

        return { success: true, message: '确认选择，对手回合' };
    }

    // 对手回合AI
    opponentPKTurn(): { success: boolean; message: string; selectedIndex?: number; prize?: number; gameOver?: boolean } {
        if (!this.lotteryPKState) return { success: false, message: 'PK状态未初始化' };

        const state = this.lotteryPKState;
        if (state.phase !== 'grid') return { success: false, message: '当前不是选择阶段' };
        if (state.currentTurn !== 'opponent') return { success: false, message: '当前不是对手回合' };

        // 找出未被选择的格子
        const availableIndices: number[] = [];
        for (let i = 0; i < state.grid.length; i++) {
            if (!state.playerSelectedIndices.includes(i) && !state.opponentSelectedIndices.includes(i)) {
                availableIndices.push(i);
            }
        }

        if (availableIndices.length === 0) {
            // 所有格子都被选择，计算结果
            const result = this.calculatePKResult();
            return { success: true, message: '游戏结束', gameOver: true, ...result };
        }

        // AI选择策略：优先选择奖金高的格子（根据对手运气略有随机）
        const luckBonus = state.opponentLuck * 0.01; // 运气影响选到高奖金的概率
        let selectedIndex = availableIndices[0];
        let maxPrize = state.grid[selectedIndex].prize;

        for (const idx of availableIndices) {
            const prize = state.grid[idx].prize;
            // 运气好时更可能选到高奖金
            if (prize > maxPrize && Math.random() < (0.5 + luckBonus)) {
                maxPrize = prize;
                selectedIndex = idx;
            }
        }

        state.opponentSelectedIndices.push(selectedIndex);

        console.log(`[GameManager] 对手选择了格子 ${selectedIndex}，奖金: ${state.grid[selectedIndex].prize}`);

        // 检查是否所有格子都被选择了
        const totalSelected = state.playerSelectedIndices.length + state.opponentSelectedIndices.length;
        if (totalSelected >= state.grid.length) {
            // 所有格子都被选择，计算结果
            const result = this.calculatePKResult();
            return {
                success: true,
                message: '游戏结束',
                selectedIndex,
                prize: state.grid[selectedIndex].prize,
                gameOver: true,
                ...result
            };
        }

        // 切换到玩家回合
        state.currentTurn = 'player';

        return {
            success: true,
            message: `对手选择了格子，奖金: ${state.grid[selectedIndex].prize}`,
            selectedIndex,
            prize: state.grid[selectedIndex].prize,
            gameOver: false
        };
    }

    // 计算4x4网格连线加成倍数
    // 4行 + 4列 + 2对角线 = 10条线
    // 3连 -> x1.2，4连 -> x1.5，倍数相乘叠加
    calculateLineBonus(selectedIndices: number[]): number {
        // 定义10条可能的连线（每条线4个格子索引）
        const lines: number[][] = [
            // 4行
            [0, 1, 2, 3],
            [4, 5, 6, 7],
            [8, 9, 10, 11],
            [12, 13, 14, 15],
            // 4列
            [0, 4, 8, 12],
            [1, 5, 9, 13],
            [2, 6, 10, 14],
            [3, 7, 11, 15],
            // 2条对角线
            [0, 5, 10, 15],
            [3, 6, 9, 12]
        ];

        let multiplier = 1.0;
        const indexSet = new Set(selectedIndices);

        for (const line of lines) {
            let count = 0;
            for (const idx of line) {
                if (indexSet.has(idx)) count++;
            }
            if (count === 4) {
                multiplier *= 1.5;
            } else if (count === 3) {
                multiplier *= 1.2;
            }
        }

        return multiplier;
    }

    // 计算PK结果（完整算法，含连线加成）
    calculatePKResult(): any {
        if (!this.lotteryPKState) return { winner: 'opponent', finalMoneyChange: 0 };

        const state = this.lotteryPKState;
        const opponentName = state.opponent.name;

        // 第一步：计算基础奖金
        let playerBasePrize = 0;
        let opponentBasePrize = 0;

        for (const idx of state.playerSelectedIndices) {
            playerBasePrize += state.grid[idx].prize;
        }
        for (const idx of state.opponentSelectedIndices) {
            opponentBasePrize += state.grid[idx].prize;
        }

        // 第二步：计算连线倍数
        const playerLineMultiplier = this.calculateLineBonus(state.playerSelectedIndices);
        const opponentLineMultiplier = this.calculateLineBonus(state.opponentSelectedIndices);

        // 第三步：计算财运和气运加成
        const playerFortunePart = Math.floor((this.state?.fortune || 0) * 0.8);
        const playerLuckMin = Math.pow(this.state?.luck || 0, 0.5) * 1.5;
        const playerLuckMax = Math.pow(this.state?.luck || 0, 0.6) * 2;
        const playerLuckPart = Math.floor(playerLuckMin + Math.random() * (playerLuckMax - playerLuckMin));

        const opponentFortunePart = Math.floor(state.opponentFortune * 0.8);
        const opponentLuckMin = Math.pow(state.opponentLuck, 0.5) * 1.5;
        const opponentLuckMax = Math.pow(state.opponentLuck, 0.6) * 2;
        const opponentLuckPart = Math.floor(opponentLuckMin + Math.random() * (opponentLuckMax - opponentLuckMin));

        // 第四步：计算最终奖金 = 基础奖金 x 连线倍数 + 财运 + 气运
        const playerFinal = Math.floor(playerBasePrize * playerLineMultiplier) + playerFortunePart + playerLuckPart;
        const opponentFinal = Math.floor(opponentBasePrize * opponentLineMultiplier) + opponentFortunePart + opponentLuckPart;

        console.log(`[GameManager] 玩家: $${playerBasePrize} x${playerLineMultiplier.toFixed(2)} + $${playerFortunePart} + $${playerLuckPart} = $${playerFinal}`);
        console.log(`[GameManager] 对手: $${opponentBasePrize} x${opponentLineMultiplier.toFixed(2)} + $${opponentFortunePart} + $${opponentLuckPart} = $${opponentFinal}`);

        // 第五步：判断胜负
        let winner: 'player' | 'opponent' | 'draw';
        let finalMoneyChange = 0;
        let totalPool = playerFinal + opponentFinal;
        let lotteryPrize = 0;
        let fortuneBonus = 0;

        if (playerFinal > opponentFinal) {
            winner = 'player';
            lotteryPrize = playerFinal + opponentFinal;
            finalMoneyChange = lotteryPrize;

            // 应用技能加成（pb_prize_boost）
            const boostLevel = this.state?.lotteryPBSkills['pb_prize_boost'] || 0;
            if (boostLevel > 0) {
                const skillConfig = GameData.lotteryPBSkills['pb_prize_boost'];
                const boostRate = skillConfig.effects[boostLevel - 1];
                fortuneBonus = Math.floor(finalMoneyChange * boostRate);
                finalMoneyChange += fortuneBonus;
            }
        } else if (Math.abs(playerFinal - opponentFinal) < 0.01) {
            winner = 'draw';
            finalMoneyChange = 0;
        } else {
            winner = 'opponent';
            finalMoneyChange = 0;

            // 应用损失减免技能（pb_loss_reduction）
            const lossReductionLevel = this.state?.lotteryPBSkills['pb_loss_reduction'] || 0;
            if (lossReductionLevel > 0 && state) {
                const skillConfig = GameData.lotteryPBSkills['pb_loss_reduction'];
                const reductionRate = skillConfig.effects[lossReductionLevel - 1];
                // 失败时本应损失 opponentFinal，现在减少一定比例
                const lossAmount = Math.floor(opponentFinal * reductionRate);
                if (this.state) {
                    this.state.money += lossAmount; // 减少损失，相当于获得一部分金钱
                }
                if (state.skillLog) {
                    state.skillLog.push(`【损失减免】减少了 $${lossAmount} 的损失`);
                }
            }
        }

        // 构建详细结果数据
        const detailedResult = {
            winner,
            opponentName,
            playerBasePrize,
            opponentBasePrize,
            playerLineMultiplier,
            opponentLineMultiplier,
            playerFortunePart,
            opponentFortunePart,
            playerLuckPart,
            opponentLuckPart,
            playerFinal,
            opponentFinal,
            totalPool,
            lotteryPrize,
            fortuneBonus,
            finalMoneyChange
        };

        state.result = { winner, prize: finalMoneyChange, ...detailedResult };
        state.phase = 'result';
        this.gameState = GameData.GAME_STATES.LOTTERY_PK_B_RESULT;

        console.log(`[GameManager] PK结果:`, detailedResult);

        return detailedResult;
    }

    // 获得PK奖金
    claimPKPrize(): { success: boolean; message: string; prize: number } {
        if (!this.lotteryPKState) return { success: false, message: 'PK状态未初始化', prize: 0 };

        const state = this.lotteryPKState;
        if (state.phase !== 'result') return { success: false, message: '当前不是结果阶段', prize: 0 };

        let prize = 0;
        let message = '';

        if (state.result) {
            if (state.result.winner === 'player') {
                prize = state.result.prize;
                if (this.state) {
                    this.state.money += prize;
                    this.state.eventLog.push({
                        text: `彩票PK获胜，获得奖金 ${prize} 元！`,
                        isWhite: false,
                        timestamp: this.state.day
                    });
                }
                message = `获得奖金 ${prize} 元`;
            } else if (state.result.winner === 'draw') {
                // 平局奖励（pb_draw_bonus）
                const drawLevel = this.state?.lotteryPBSkills['pb_draw_bonus'] || 0;
                if (drawLevel > 0) {
                    const skillConfig = GameData.lotteryPBSkills['pb_draw_bonus'];
                    prize = skillConfig.effects[drawLevel - 1];
                    if (this.state) {
                        this.state.money += prize;
                        this.state.eventLog.push({
                            text: `彩票PK平局，获得安慰奖 ${prize} 元！`,
                            isWhite: false,
                            timestamp: this.state.day
                        });
                    }
                    message = `平局，获得安慰奖 ${prize} 元`;
                } else {
                    message = '平局，没有奖金';
                }
            } else {
                // 输了
                // 检查是否有失败损失减免（pb_loss_reduction）
                const reductionLevel = this.state?.lotteryPBSkills['pb_loss_reduction'] || 0;
                if (reductionLevel > 0) {
                    const skillConfig = GameData.lotteryPBSkills['pb_loss_reduction'];
                    const reductionRate = skillConfig.effects[reductionLevel - 1];
                    const lossAmount = Math.abs(state.result.prize);
                    const reducedLoss = Math.floor(lossAmount * reductionRate);
                    message = `你输了，损失减免 ${reducedLoss} 元`;
                    console.log(`[GameManager] 失败损失减免: 原损失 ${lossAmount}, 减免后 ${reducedLoss}`);
                } else {
                    message = '你输了，没有奖金';
                }
            }
        } else {
            message = '无法领取奖金';
        }

        return { success: true, message, prize };
    }

    // 关闭PK界面
    closePKUI() {
        this.lotteryPKState = null;
        // 特殊事件占用一天
        this.consumeSpecialEventDay();
        this.gameState = GameData.GAME_STATES.DAILY_PROCESS;
    }

    // ========== 潘家园地摊淘宝相关方法 ==========

    // 检查是否触发潘家园事件
    checkTreasureHunt(): boolean {
        if (!this.state) return false;

        // 简化版：每5-7天触发一次
        const interval = 5 + Math.floor(Math.random() * 3);
        if (this.state.day - this.lastTreasureHuntDay >= interval) {
            this.lastTreasureHuntDay = this.state.day;
            return true;
        }
        return false;
    }

    // 触发潘家园事件
    triggerTreasureHunt() {
        if (!this.state) return;
        this.gameState = GameData.GAME_STATES.TREASURE_HUNT;
        console.log("触发潘家园地摊淘宝事件！");
    }

    // 离开潘家园（不淘宝直接走人）
    leaveTreasureHunt() {
        if (!this.state) return;

        this.state.eventLog.push({
            text: '潘家园随便逛了逛，什么也没买...',
            isWhite: false,
            timestamp: this.state.day
        });

        // 特殊事件占用一天
        this.consumeSpecialEventDay();

        this.gameState = GameData.GAME_STATES.DAILY_PROCESS;

        // 检查待处理的升级
        this.checkPendingUpgrade();
    }

    // 处理潘家园选项（随便看看）
    processTreasureHuntChoice(choice: string) {
        if (!this.state) return;

        // 简化版：先直接进入砍价流程
        // 随机选择一个道具
        const itemIds = Object.keys(GameData.items);
        if (itemIds.length > 0) {
            const randomItemId = itemIds[Math.floor(Math.random() * itemIds.length)];
            const itemConfig = GameData.items[randomItemId];
            this.startBargain(itemConfig);
        } else {
            // 没有道具，空手而归
            this.state.eventLog.push({
                text: '潘家园淘宝，空手而归...',
                isWhite: false,
                timestamp: this.state.day
            });
            // 特殊事件占用一天
            this.consumeSpecialEventDay();
            this.gameState = GameData.GAME_STATES.DAILY_PROCESS;
        }
    }

    // 开始砍价
    startBargain(itemConfig: any) {
        if (!this.state) return;

        // 简化版砍价配置
        const initialPriceMultiplier = 1.5 + Math.random() * 1.5; // 1.5-3倍
        const basePrice = itemConfig.basePrice || 100;
        const initialPrice = Math.floor(basePrice * initialPriceMultiplier);

        this.treasureHuntBargainState = {
            itemConfig: itemConfig,
            currentPrice: initialPrice,
            initialPrice: initialPrice, // 保存初始价格（愤怒时恢复用）
            basePrice: basePrice,
            patience: 3 + Math.floor(Math.random() * 3), // 3-5次耐心
            mentalState: 'relaxed', // 轻松、沉吟、冷汗、愤怒
            talkBroken: false // 是否已谈崩
        };

        this.gameState = GameData.GAME_STATES.TREASURE_HUNT_BARGAIN;
        console.log("开始砍价：", itemConfig.name, "初始价格：", initialPrice);
    }

    // 执行砍价
    executeBargain(bargainType: 'light' | 'heavy' | 'pierce'): { success: boolean; message: string; newPrice?: number; talkBroken?: boolean } {
        if (!this.state || !this.treasureHuntBargainState) {
            return { success: false, message: '砍价状态未初始化！' };
        }

        const state = this.treasureHuntBargainState;
        let priceReduce = 0;
        let risk = 0;
        let message = '';

        switch (bargainType) {
            case 'light':
                // 轻刀试探：-5%~-10%
                priceReduce = 0.05 + Math.random() * 0.05;
                risk = 0.05;
                message = '轻刀试探';
                break;
            case 'heavy':
                // 重刀砍半：-20%~-40%
                priceReduce = 0.20 + Math.random() * 0.20;
                risk = 0.2;
                message = '重刀砍半';
                break;
            case 'pierce':
                // 斩穿成本：-50%~-70%
                priceReduce = 0.50 + Math.random() * 0.20;
                risk = 0.6;
                message = '斩穿成本';
                break;
        }

        // 计算新价格
        const priceReductionAmount = Math.floor(state.currentPrice * priceReduce);
        const newPrice = Math.max(state.basePrice, state.currentPrice - priceReductionAmount);

        // 检查是否谈崩
        if (Math.random() < risk) {
            // 谈崩了！价格恢复到初始价格
            state.currentPrice = state.initialPrice;
            state.talkBroken = true; // 标记谈崩状态
            this.state.eventLog.push({
                text: '砍价谈崩！摊主怒了！价格恢复到 ' + state.initialPrice + ' 元，可以选择原价购买或离开！',
                isWhite: false,
                timestamp: this.state.day
            });
            // 不结束游戏状态，让玩家选择
            return { success: false, message: '谈崩了！价格恢复到初始价格！可选择原价购买或离开！', newPrice: state.initialPrice, talkBroken: true };
        }

        // 更新价格和耐心
        state.currentPrice = newPrice;
        state.patience--;

        // 更新心理状态
        if (state.patience <= 0) {
            state.mentalState = 'angry';
        } else if (newPrice <= state.basePrice * 1.1) {
            state.mentalState = 'nervous';
        } else if (newPrice <= state.basePrice * 1.5) {
            state.mentalState = 'thinking';
        } else {
            state.mentalState = 'relaxed';
        }

        // 检查是否可以成交
        if (newPrice <= state.basePrice * 1.2) {
            // 可以成交了（接近底价）
            return { success: true, message: `${message}成功！价格降到 ${newPrice} 元，可以成交了！`, newPrice };
        }

        return { success: true, message: `${message}成功！价格降到 ${newPrice} 元，继续砍！`, newPrice };
    }

    // 确认购买
    confirmPurchase(): { success: boolean; message: string } {
        if (!this.state || !this.treasureHuntBargainState) {
            return { success: false, message: '砍价状态未初始化！' };
        }

        const state = this.treasureHuntBargainState;

        if (this.state.money < state.currentPrice) {
            return { success: false, message: '金钱不足！' };
        }

        // 扣除金钱
        this.state.money -= state.currentPrice;

        // 添加道具到背包
        const itemConfig = state.itemConfig;
        const addResult = this.addItemToBackpack(itemConfig);
        if (!addResult.success) {
            console.warn("[GameManager] 添加道具到背包失败:", addResult.message);
        }

        // 记录日志
        this.state.eventLog.push({
            text: `潘家园砍价成功！以${state.currentPrice}元购得【${state.itemConfig.name}】！`,
            isWhite: true,
            timestamp: this.state.day
        });

        this.treasureHuntBargainState = null;

        // 特殊事件占用一天
        this.consumeSpecialEventDay();

        this.gameState = GameData.GAME_STATES.DAILY_PROCESS;

        // 检查待处理的升级
        this.checkPendingUpgrade();

        return { success: true, message: `购买成功！获得【${state.itemConfig.name}】！` };
    }

    // 离开砍价
    leaveBargain() {
        if (!this.state) return;

        // 记录日志
        this.state.eventLog.push({
            text: '潘家园淘宝，空手而归...',
            isWhite: false,
            timestamp: this.state.day
        });

        this.treasureHuntBargainState = null;

        // 特殊事件占用一天
        this.consumeSpecialEventDay();

        this.gameState = GameData.GAME_STATES.DAILY_PROCESS;

        // 检查待处理的升级
        this.checkPendingUpgrade();
    }

    // ===== 升级技能选择系统 =====

    // 触发升级技能选择
    triggerLevelUpSkillSelect() {
        console.log('[DEBUG] triggerLevelUpSkillSelect CALLED!');

        // 1. 获取所有技能ID列表
        const allSkillKeys = Object.keys(GameData.lotteryPBSkills);
        console.log('[DEBUG] All skills:', allSkillKeys);

        // 2. 随机打乱顺序
        const shuffled = allSkillKeys.sort(() => 0.5 - Math.random());

        // 3. 取前3个
        const selected3 = shuffled.slice(0, 3);
        console.log('[DEBUG] Selected 3 skills:', selected3);

        // 4. 初始化升级状态
        this.upgrading = {
            availableSkillKeys: selected3,
            selectedIndex: null
        };

        // 5. 切换到升级技能选择状态
        console.log('[DEBUG] Switching game state to LEVEL_UP_SKILL_SELECT');
        this.gameState = GameData.GAME_STATES.LEVEL_UP_SKILL_SELECT;
    }

    // 选择并升级技能
    selectAndUpgradeSkill(index: number) {
        if (!this.upgrading || !this.state) return;

        const skillKey = this.upgrading.availableSkillKeys[index];
        const skillConfig = GameData.lotteryPBSkills[skillKey];
        const currentLevel = this.state.lotteryPBSkills[skillKey];

        // 检查是否可以升级
        if (currentLevel < skillConfig.maxLevel) {
            // 升级技能
            this.state.lotteryPBSkills[skillKey]++;

            // 添加日志
            const levelText = currentLevel === 0 ? '解锁' : ('升级到' + (currentLevel + 1) + '级');
            this.state.eventLog.push({
                text: '【' + skillConfig.name + '】' + levelText + '！',
                isWhite: true,
                timestamp: this.state.day
            });
        }

        // 清理升级状态，返回日常界面
        this.upgrading = null;
        this.gameState = GameData.GAME_STATES.DAILY_PROCESS;

        // 检查是否还有待处理的升级（连续升级）
        this.checkPendingUpgrade();

        // 检查是否还有更多升级（经验值超多时可能连续升级）
        if (this.gameState === GameData.GAME_STATES.DAILY_PROCESS) {
            this.checkLevelUp();
        }
    }

    // 检查升级
    checkLevelUp() {
        console.log('[DEBUG] checkLevelUp called! exp=' + this.state?.exp + ', expToNext=' + this.state?.expToNextLevel + ', state=' + this.gameState);

        while (this.state && this.state.exp >= this.state.expToNextLevel && this.state.level < 99) {
            console.log('[DEBUG] Level UP! current level=' + this.state.level);

            // 升级
            this.state.exp -= this.state.expToNextLevel;
            this.state.level++;
            // 更新升级所需经验（固定100）
            this.state.expToNextLevel = Math.floor(this.state.expToNextLevel * 1.5);

            // 添加升级日志
            this.state.eventLog.push({
                text: '恭喜你升到 ' + this.state.level + ' 级！',
                isWhite: true,
                timestamp: this.state.day
            });

            // 检查当前是否在安全界面可以弹出技能选择
            const isSafeState = this.gameState === GameData.GAME_STATES.DAILY_PROCESS;

            console.log('[DEBUG] isSafeState=' + isSafeState + ', gameState=' + this.gameState);

            if (isSafeState) {
                console.log('[DEBUG] Safe! Trigger skill select now!');
                // 安全界面，直接弹出技能选择
                this.triggerLevelUpSkillSelect();
                return; // 只处理一次升级，进入技能选择界面
            } else {
                console.log('[DEBUG] Busy! Set pendingUpgrade=true');
                // 忙界面，设置待处理标志，稍后处理
                this.pendingUpgrade = true;
                return;
            }
        }

        console.log('[DEBUG] No level up needed.');
    }

    // 检查并处理待处理的升级
    checkPendingUpgrade() {
        // 如果已经在技能选择界面，直接返回，不要干扰
        if (this.gameState === GameData.GAME_STATES.LEVEL_UP_SKILL_SELECT) {
            return;
        }

        console.log('[DEBUG] checkPendingUpgrade called! pending=' + this.pendingUpgrade + ', state=' + this.gameState);

        if (this.pendingUpgrade && this.gameState === GameData.GAME_STATES.DAILY_PROCESS) {
            console.log('[DEBUG] Processing pending upgrade NOW!');
            this.pendingUpgrade = false;
            // 升级已在 checkLevelUp() 中完成（等级已增加、经验已扣除），
            // 直接触发技能选择界面，而不是重新调用 checkLevelUp()
            this.triggerLevelUpSkillSelect();
        }
    }

    // 检查游戏是否结束（金钱<=0）
    checkGameOver(): boolean {
        if (this.state && this.state.money <= 0) {
            // 先显示刮彩票弹窗询问玩家
            this.gameState = GameData.GAME_STATES.GAME_OVER_LOTTERY_PROMPT;
            return true;
        }
        return false;
    }

    // ===== 仓库系统 =====

    // 加载仓库数据
    loadWarehouse(): any {
        try {
            let data: any = null;
            if (sys.localStorage) {
                const stored = sys.localStorage.getItem(GameData.storageKeys.warehouse);
                if (stored) {
                    data = JSON.parse(stored);
                }
            }
            if (data) {
                return data;
            }
        } catch (e) {
            console.error('加载仓库失败:', e);
        }
        // 返回默认空仓库
        return {
            items: []
        };
    }

    // 保存仓库数据
    saveWarehouse(warehouse: any) {
        try {
            if (sys.localStorage) {
                sys.localStorage.setItem(GameData.storageKeys.warehouse, JSON.stringify(warehouse));
            }
        } catch (e) {
            console.error('保存仓库失败:', e);
        }
    }

    // 添加道具到仓库
    addItemToWarehouse(warehouse: any, item: any) {
        warehouse.items.push(item);
    }

    // ===== 局外属性系统 =====

    // 将局内金钱累加到局外
    carryOverToPlayerData() {
        if (this.state && this.playerData) {
            this.playerData.money += this.state.money;
            this.savePlayerData();
        }
    }

    // ===== 结算系统 =====

    // 游戏结束
    gameOver() {
        // 确保背包已初始化
        this.initBackpack();
        // 暂存背包物品用于结算界面显示
        this.finalBackpackItems = [...this.state!.backpack.items];
        console.log('游戏结束，背包物品数量:', this.finalBackpackItems.length);
        console.log('背包物品:', this.finalBackpackItems);
        this.gameState = GameData.GAME_STATES.GAME_SETTLE;
    }

    // 返回主菜单
    returnToMenu() {
        // 将背包道具转移到仓库
        if (this.finalBackpackItems && this.finalBackpackItems.length > 0) {
            const warehouse = this.loadWarehouse();
            for (const item of this.finalBackpackItems) {
                this.addItemToWarehouse(warehouse, item);
            }
            this.saveWarehouse(warehouse);
        }

        // 将局内属性带到局外
        this.carryOverToPlayerData();

        this.state = null;
        this.currentLottery = null;
        this.currentEvent = null;
        this.lotteryPKState = null;
        this.choiceEventState = null;
        this.upgrading = null;
        this.openingStoryState = null;
        this.finalBackpackItems = null;
        this.gameState = GameData.GAME_STATES.MENU;
    }

    // ===== 背包系统 =====

    // 初始化背包
    initBackpack() {
        if (!this.state) return;
        
        // 重新初始化背包数据
        this.state.backpack = {
            grid: [
                [null, null, null, null, null, null, null],  // 7列
                [null, null, null, null, null, null, null],  // 7列
                [null, null, null, null, null, null, null]   // 7列
            ],
            items: []
        };
        
        // 添加3个测试物品
        this.addTestItems();
    }
    
    // 添加测试物品（多个1格、2格、3格物品）
    private addTestItems() {
        const itemKeys = Object.keys(GameData.items);
        if (itemKeys.length < 3) {
            console.warn("[GameManager] 道具配置不足3个，无法添加测试物品");
            return;
        }

        // 收集不同 gridSize 的道具
        const gridSize1Items: GameData.ItemConfig[] = [];
        const gridSize2Items: GameData.ItemConfig[] = [];
        const gridSize3Items: GameData.ItemConfig[] = [];

        for (const key of itemKeys) {
            const item = GameData.items[key];
            if (item.gridSize === 1) gridSize1Items.push(item);
            else if (item.gridSize === 2) gridSize2Items.push(item);
            else if (item.gridSize === 3) gridSize3Items.push(item);
        }

        // 添加多个1格物品（填满第一行7个 + 第二行1个 = 8个）
        for (let i = 0; i < 8 && i < gridSize1Items.length; i++) {
            this.addItemToBackpack(gridSize1Items[i]);
        }

        // 添加多个2格物品（填满剩余位置）
        for (let i = 0; i < 4 && i < gridSize2Items.length; i++) {
            this.addItemToBackpack(gridSize2Items[i]);
        }

        // 添加多个3格物品（测试大物品）
        for (let i = 0; i < 3 && i < gridSize3Items.length; i++) {
            this.addItemToBackpack(gridSize3Items[i]);
        }
    }

    // 检查是否可以在指定位置放置道具
    canPlaceItemAt(item: any, startRow: number, startCol: number): boolean {
        if (!this.state || !this.state.backpack) return false;

        const grid = this.state.backpack.grid;
        const gridSize = item.gridSize;

        // 计算道具占用的行数和列数（简化为1xN）
        const colsNeeded = gridSize;
        const rowsNeeded = 1;

        // 检查边界 (3行7列)
        if (startRow + rowsNeeded > 3 || startCol + colsNeeded > 7) {
            return false;
        }

        // 检查格子是否被占用
        for (let r = startRow; r < startRow + rowsNeeded; r++) {
            for (let c = startCol; c < startCol + colsNeeded; c++) {
                if (grid[r][c] !== null) {
                    return false;
                }
            }
        }

        return true;
    }

    // 寻找合适的位置放置道具
    findPlaceForItem(item: any): { row: number; col: number } | null {
        const gridSize = item.gridSize;
        const cols = 7;  // 7列布局

        // 尝试每行从左到右放置
        for (let row = 0; row < 3; row++) {  // 3行
            for (let col = 0; col <= cols - gridSize; col++) {
                if (this.canPlaceItemAt(item, row, col)) {
                    return { row: row, col: col };
                }
            }
        }

        return null; // 没有找到合适的位置
    }

    // 添加道具到背包
    addItemToBackpack(itemConfig: GameData.ItemConfig): { success: boolean; message?: string; item?: any } {
        if (!this.state) {
            console.warn("[GameManager] state 未初始化，无法添加道具");
            return { success: false, message: '游戏状态未初始化' };
        }
        
        // 确保背包已初始化
        if (!this.state.backpack) {
            this.state.backpack = {
                grid: [
                    [null, null, null, null, null, null, null],
                    [null, null, null, null, null, null, null],
                    [null, null, null, null, null, null, null]
                ],
                items: []
            };
        }

        // 创建道具实例
        const itemInstance = {
            id: 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            configId: itemConfig.id,
            name: itemConfig.name,
            quality: itemConfig.baseQuality,
            gridSize: itemConfig.gridSize,
            basePrice: itemConfig.basePrice,
            description: itemConfig.description,
            icon: itemConfig.icon,
            identified: false, // 默认未鉴定
            identifiedQuality: null,
            identifiedPrice: null // 鉴定后的价格
        };

        // 寻找放置位置
        const position = this.findPlaceForItem(itemInstance);
        if (!position) {
            return { success: false, message: '背包已满！', item: itemInstance };
        }

        // 放置道具
        const grid = this.state!.backpack.grid;
        for (let c = position.col; c < position.col + itemInstance.gridSize; c++) {
            grid[position.row][c] = itemInstance.id;
        }

        // 添加到物品列表
        itemInstance.position = position;
        this.state!.backpack.items.push(itemInstance);

        return { success: true, item: itemInstance };
    }

    // 从背包移除道具
    removeItemFromBackpack(itemId: string): { success: boolean; message?: string; item?: any } {
        if (!this.state || !this.state.backpack) {
            return { success: false, message: '背包未初始化！' };
        }

        const backpack = this.state.backpack;
        const itemIndex = backpack.items.findIndex(item => item.id === itemId);

        if (itemIndex === -1) {
            return { success: false, message: '物品不存在！' };
        }

        const item = backpack.items[itemIndex];

        // 清除格子
        const grid = backpack.grid;
        if (item.position) {
            for (let c = item.position.col; c < item.position.col + item.gridSize; c++) {
                grid[item.position.row][c] = null;
            }
        }

        // 从列表移除
        backpack.items.splice(itemIndex, 1);

        return { success: true, item: item };
    }

    // ========== 彩票系统 ==========

    // 购买彩票
    buyLottery(price: number): boolean {
        if (!this.state) return false;

        if (this.state.money >= price) {
            this.state.money -= price;

            // 检查是否游戏结束
            if (this.checkGameOver()) {
                return false;
            }

            const config = GameData.lotteries[price];
            this.state.currentLottery = this.generateLottery(config);
            this.gameState = GameData.GAME_STATES.LOTTERY_SCRATCH;

            return true;
        }
        return false;
    }

    // 生成彩票
    generateLottery(config: GameData.LotteryConfig): GameData.LotteryTicket {
        const lottery: GameData.LotteryTicket = {
            price: config.price,
            type: config.type,
            totalPrize: 0,
            grid: [],
            scratched: 0,
            won: false
        };

        const rows = config.gridSize ? config.gridSize.rows : 4;
        const cols = config.gridSize ? config.gridSize.cols : 3;
        const gridCount = rows * cols;

        if (config.type === 'numberMatch') {
            // ==========================================
            // 数字比对玩法（5元幸运5）
            // ==========================================
            // 生成中奖号码（1-99）
            lottery.winningNumber = Math.floor(Math.random() * 99) + 1;

            // 生成6个你的号码
            for (let i = 0; i < 6; i++) {
                const yourNumber = Math.floor(Math.random() * 99) + 1;
                const isMatch = yourNumber === lottery.winningNumber;
                let prize = 0;

                if (isMatch) {
                    // 根据配置找对应奖金（简化：匹配就中5元）
                    prize = config.prizeTable[5] || 5;
                    lottery.totalPrize += prize;
                }

                lottery.grid.push({
                    scratched: false,
                    isWin: isMatch,
                    prize: prize,
                    value: yourNumber,
                    text: yourNumber.toString()
                });
            }

            // 第7个格子是中奖号码（固定）
            lottery.grid.push({
                scratched: false,
                isWin: false,
                prize: 0,
                value: lottery.winningNumber,
                text: lottery.winningNumber!.toString(),
                isWinningNumber: true
            });
        }

        return lottery;
    }

    // 刮开单个格子
    scratchCell(lottery: GameData.LotteryTicket, index: number): void {
        if (!lottery.grid[index].scratched) {
            lottery.grid[index].scratched = true;
            lottery.scratched++;
        }
    }

    // 刮开所有格子
    scratchAll(lottery: GameData.LotteryTicket): void {
        for (let i = 0; i < lottery.grid.length; i++) {
            if (!lottery.grid[i].scratched) {
                lottery.grid[i].scratched = true;
                lottery.scratched++;
            }
        }
    }

    // 领取奖金
    claimPrize(): void {
        if (!this.state || !this.state.currentLottery) return;

        const lottery = this.state.currentLottery;
        let prize = 0;

        if (lottery.type === 'numberMatch') {
            for (let i = 0; i < lottery.grid.length; i++) {
                if (lottery.grid[i].isWin && lottery.grid[i].scratched) {
                    prize += lottery.grid[i].prize;
                }
            }
        }

        // 正常模式：加金钱和经验
        this.state.money += prize;

        // 获得经验 (每10元1经验)
        const expGain = Math.floor(prize / 10);
        this.state.exp += expGain;

        this.gameState = GameData.GAME_STATES.DAILY_PROCESS;
        this.state.currentLottery = null;

        // 检查待处理的升级
        this.checkPendingUpgrade();
    }

    // 试玩彩票（使用信用值）
    tryLottery(price: number): boolean {
        if (!this.playerData) return false;

        if (this.playerData.credit < 10) {
            return false; // 信用值不足
        }

        this.playerData.credit -= 10;
        this.savePlayerData();

        const config = GameData.lotteries[price];
        if (!this.state) {
            this.state = JSON.parse(JSON.stringify(GameData.initialState));
        }
        this.state.currentLottery = this.generateLottery(config);
        this.gameState = GameData.GAME_STATES.LOTTERY_SCRATCH;

        return true;
    }
}
