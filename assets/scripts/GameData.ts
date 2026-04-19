// 一票成名 - 游戏数据配置 (TypeScript 版本)

export namespace GameData {
    // 游戏状态常量
    export const GAME_STATES = {
        MENU: "menu",
        INTRO: "intro",
        ASK_SCRATCH_WHEN_BROKE: "ask_scratch_when_broke",
        DAILY_PROCESS: "daily_process",
        LOTTERY_SCRATCH: "lottery_scratch",
        SHOP: "shop",
        EVENT: "event",
        GAME_OVER: "game_over",
        LOTTERY_PK_B_INTRO: "lottery_pk_b_intro",
        LOTTERY_PK_B_GRID: "lottery_pk_b_grid",
        LOTTERY_PK_B_RESULT: "lottery_pk_b_result",
        LEVEL_UP_SKILL_SELECT: "level_up_skill_select",
        SKILL_VIEW: "skill_view",
        SKILL_DEBUG: "skill_debug",
        CHOICE_EVENT: "choice_event",
        MY_LOTTERY: "my_lottery",
        OPENING_STORY: "opening_story",
        BACKPACK: "backpack",
        TREASURE_HUNT: "treasure_hunt",
        IDENTIFY: "identify",
        WAREHOUSE: "warehouse",
        GAME_SETTLE: "game_settle",
        ITEM_DETAIL: "item_detail",
        BACKPACK_FULL: "backpack_full",
        TREASURE_HUNT_BARGAIN: "treasure_hunt_bargain",
        WAREHOUSE_ITEM_DETAIL: "warehouse_item_detail",
        PUBLIC_WELFARE: "public_welfare",
        GAME_OVER_LOTTERY_PROMPT: "game_over_lottery_prompt",
        BARGAIN_LOTTERY_PROMPT: "bargain_lottery_prompt",
        CREDIT_NOT_ENOUGH_PROMPT: "credit_not_enough_prompt",
        START_GAME_CONFIRM: "start_game_confirm",
        WELFARE_LOTTERY_PROMPT: "welfare_lottery_prompt",
        WELFARE_DETAIL: "welfare_detail",
        MY_EQUIPMENT: "my_equipment",
        BACKPACK_ITEM_DETAIL: "backpack_item_detail"
    };

    // 菜单标签配置
    export const menuTags = [
        { id: "start", name: "开" },
        { id: "warehouse", name: "库" },
        { id: "lottery", name: "彩" },
        { id: "welfare", name: "益" },
        { id: "equipment", name: "装" }
    ];

    // 存储键名配置
    export const storageKeys = {
        hasPlayedOpeningStory: 'yipiaochengming_has_played_opening',
        warehouse: 'yipiaochengming_warehouse',
        playerData: 'yipiaochengming_player_data'
    };

    // 局外初始属性
    export interface PlayerData {
        money: number;
        fortune: number;
        luck: number;
        credit: number;
        fame: number;
        region: string;
        title: string;
        completedProjects: string[];
        welfareLevels: { [projectId: string]: number };
        lastWelfareCollectTime: { [projectId: string]: number };
        unclaimedFame: number;
    }

    export const playerInitialData: PlayerData = {
        money: 1000,
        fortune: 10,
        luck: 10,
        credit: 100,
        fame: 0,
        region: "北逗村",
        title: "默默无闻",
        completedProjects: [],
        welfareLevels: {},
        lastWelfareCollectTime: {},
        unclaimedFame: 0
    };

    // 局内游戏状态
    export interface GameState {
        money: number;
        hunger: number;
        hygiene: number;
        mood: number;
        stamina: number;
        day: number;
        currentLottery: any;
        level: number;
        exp: number;
        expToNextLevel: number;
        fortune: number;
        luck: number;
        dailyCost: number;
        priceMultiplier: number;
        eventLog: any[];
        lastSpecialEventType: string | null;
        lotteryPBSkills: { [skillId: string]: number };
        lastEvents: number[];
        backpack: {
            grid: (string | null)[][];
            items: any[];
        };
    }

    export const initialState: GameState = {
        money: 0,
        hunger: 100,
        hygiene: 100,
        mood: 100,
        stamina: 100,
        day: 1,
        currentLottery: null,
        level: 0,
        exp: 0,
        expToNextLevel: 100,
        fortune: 10,
        luck: 10,
        dailyCost: 10,
        priceMultiplier: 1,
        eventLog: [],
        lastSpecialEventType: null,
        lotteryPBSkills: {
            'pb_prize_boost': 0,
            'pb_loss_reduction': 0,
            'pb_double_select': 0,
            'pb_precise_select': 0,
            'pb_prize_cut': 0,
            'pb_delay_select': 0,
            'pb_prize_double': 0,
            'pb_comeback': 0,
            'pb_guarantee': 0,
            'pb_draw_bonus': 0
        },
        lastEvents: [],
        backpack: {
            grid: [
                [null, null, null, null, null],
                [null, null, null, null, null]
            ],
            items: []
        }
    };

    // 道具品质配置
    export const itemQualities = {
        scrap: { name: '废品', color: '#95a5a6', priceMultiplier: 3 },
        common: { name: '普通', color: '#ffffff', priceMultiplier: 4 },
        rare: { name: '精品', color: '#3498db', priceMultiplier: 5 },
        epic: { name: '极品', color: '#9b59b6', priceMultiplier: 6 },
        legendary: { name: '传奇', color: '#f39c12', priceMultiplier: 8 }
    };

    // 道具配置
    export interface ItemConfig {
        id: string;
        name: string;
        baseQuality: string;
        gridSize: number;
        basePrice: number;
        description: string;
        icon: string;
        uuid: string; // 用于动态加载的 UUID
    }

    export const items: { [itemId: string]: ItemConfig } = {
        'old_enamel_cup': {
            id: 'old_enamel_cup',
            name: '旧搪瓷缸',
            baseQuality: 'scrap',
            gridSize: 1,
            basePrice: 20,
            description: '80年代的老搪瓷缸，有点掉漆',
            icon: 'Icon/Item/old_enamel_cup',
            uuid: '22b35ec5-a891-4918-a1c0-c037b0f64cf2'
        },
        'old_comic': {
            id: 'old_comic',
            name: '旧连环画',
            baseQuality: 'common',
            gridSize: 1,
            basePrice: 50,
            description: '一本80年代的小人书',
            icon: 'Icon/Item/old_comic',
            uuid: '400d20b2-1a87-4576-af2b-b9ffc2d6d7ee'
        },
        'old_stamp_album': {
            id: 'old_stamp_album',
            name: '老邮票册',
            baseQuality: 'common',
            gridSize: 2,
            basePrice: 80,
            description: '一本用过的邮票册',
            icon: 'Icon/Item/old_stamp_album',
            uuid: '5a6af71c-c66b-416a-850d-84a1b61a6b5f'
        },
        'old_watch': {
            id: 'old_watch',
            name: '旧手表',
            baseQuality: 'rare',
            gridSize: 2,
            basePrice: 150,
            description: '一块上海牌老手表',
            icon: 'Icon/Item/old_watch',
            uuid: '56f2b483-336c-4627-8d42-04b085fc7677'
        },
        'old_teapot': {
            id: 'old_teapot',
            name: '旧紫砂壶',
            baseQuality: 'rare',
            gridSize: 2,
            basePrice: 250,
            description: '一把手工紫砂壶',
            icon: 'Icon/Item/old_teapot',
            uuid: '4eb0dfc3-0891-49fe-a04a-e471d77589fd'
        },
        'old_bronze_mirror': {
            id: 'old_bronze_mirror',
            name: '老铜镜',
            baseQuality: 'epic',
            gridSize: 3,
            basePrice: 400,
            description: '一面清代小铜镜',
            icon: 'Icon/Item/old_bronze_mirror',
            uuid: '715bf5e1-29b1-4c3d-bc49-6d6c99bcc85e'
        },
        'old_jade_pendant': {
            id: 'old_jade_pendant',
            name: '旧翡翠挂坠',
            baseQuality: 'epic',
            gridSize: 2,
            basePrice: 600,
            description: '一块冰种翡翠小挂坠',
            icon: 'Icon/Item/old_jade_pendant',
            uuid: 'ce556446-ca0e-430a-aab1-ed2c4fc030b7'
        },
        'old_tianhuang': {
            id: 'old_tianhuang',
            name: '老田黄石',
            baseQuality: 'legendary',
            gridSize: 3,
            basePrice: 1500,
            description: '一小块寿山田黄石',
            icon: 'Icon/Item/old_tianhuang',
            uuid: 'e0a5f23a-fdda-4e2c-8605-7a01e7f0a400'
        },
        'old_porcelain_shard': {
            id: 'old_porcelain_shard',
            name: '旧官窑瓷片',
            baseQuality: 'legendary',
            gridSize: 3,
            basePrice: 2000,
            description: '一片明代官窑瓷片',
            icon: 'Icon/Item/old_porcelain_shard',
            uuid: 'bb123718-4abe-4706-88ed-32c264114025'
        },
        'old_chicken_blood': {
            id: 'old_chicken_blood',
            name: '老鸡血石',
            baseQuality: 'legendary',
            gridSize: 3,
            basePrice: 3000,
            description: '一小块昌化鸡血石',
            icon: 'Icon/Item/old_chicken_blood',
            uuid: '3c505a82-0071-4afc-a36c-f880be2a277d'
        },
        'emerald_ring': {
            id: 'emerald_ring',
            name: '祖母绿戒指',
            baseQuality: 'legendary',
            gridSize: 2,
            basePrice: 5000,
            description: '一枚祖传祖母绿戒指',
            icon: 'Icon/Item/emerald_ring',
            uuid: '6fcafc11-3a84-4b6e-b951-723b3eb2005e'
        },
        'qi_baishi_painting': {
            id: 'qi_baishi_painting',
            name: '齐白石小品',
            baseQuality: 'legendary',
            gridSize: 3,
            basePrice: 8000,
            description: '一幅齐白石小品画',
            icon: 'Icon/Item/qi_baishi_painting',
            uuid: 'ea4c0840-9f53-4223-85eb-cd9c0bd1b8bf'
        }
    };

    // 彩票格子
    export interface LotteryCell {
        scratched: boolean;
        isWin: boolean;
        prize: number;
        value?: number;
        symbol?: string;
        text: string;
        isWinningNumber?: boolean;
        type?: 'number' | 'symbol';
    }

    // 彩票票券
    export interface LotteryTicket {
        price: number;
        type: string;
        totalPrize: number;
        grid: LotteryCell[];
        scratched: number;
        won: boolean;
        winningNumber?: number;
        hasLineBonus?: boolean;
    }

    // 彩票PK状态
    export interface LotteryPKState {
        opponent: { name: string; luck: number; fortune: number };
        opponentLuck: number;
        opponentFortune: number;
        grid: Array<{ prize: number; cut: boolean }>;
        playerSelectedIndices: number[];
        opponentSelectedIndices: number[];
        currentTurn: 'player' | 'opponent';
        phase: 'intro' | 'grid' | 'result';
        result: { winner: 'player' | 'opponent'; prize: number } | null;
        skillLog: string[];
        extraTurns: number;
    }

    // 彩票配置
    export interface LotteryConfig {
        price: number;
        name: string;
        maxPrize: number;
        type: string;
        description: string;
        odds: { [prize: number]: number };
        gridSize: { rows: number; cols: number };
        prizeTable: { [prize: number]: number };
        symbols?: string[];
    }

    export const lotteries: { [price: number]: LotteryConfig } = {
        5: {
            price: 5,
            name: "五元幸运5",
            maxPrize: 100,
            type: "numberMatch",
            description: "匹配号码即中奖，奖金兼中兼得",
            odds: { 5: 0.15, 10: 0.08, 20: 0.03, 50: 0.01, 100: 0.002 },
            gridSize: { rows: 1, cols: 7 },
            prizeTable: { 5: 5, 10: 10, 20: 20, 50: 50, 100: 100 }
        },
        10: {
            price: 10,
            name: "十元碰碰胡",
            maxPrize: 500,
            type: "threeSame",
            description: "九个格子，三个相同即中奖",
            odds: { 10: 0.12, 20: 0.06, 50: 0.025, 100: 0.01, 500: 0.001 },
            gridSize: { rows: 3, cols: 3 },
            prizeTable: { 10: 10, 20: 20, 50: 50, 100: 100, 500: 500 }
        },
        20: {
            price: 20,
            name: "二十元财富梦",
            maxPrize: 2000,
            type: "symbolMatch",
            description: "刮出吉星符号，直接中对应奖金",
            odds: { 20: 0.10, 50: 0.05, 100: 0.02, 500: 0.005, 2000: 0.0005 },
            gridSize: { rows: 2, cols: 4 },
            prizeTable: { 20: 20, 50: 50, 100: 100, 500: 500, 2000: 2000 },
            symbols: ["吉星", "财运", "发财", "福旺"]
        },
        50: {
            price: 50,
            name: "五十元一击成名",
            maxPrize: 10000,
            type: "mixed",
            description: "多种玩法，头奖一万",
            odds: { 50: 0.08, 100: 0.04, 500: 0.01, 2000: 0.002, 10000: 0.0001 },
            gridSize: { rows: 4, cols: 4 },
            prizeTable: { 50: 50, 100: 100, 500: 500, 2000: 2000, 10000: 10000 }
        }
    };

    // 符号列表（用于随机生成）
    export const symbols: string[] = ["⭐", "🎲", "💰", "🎯", "🍀", "💎", "🏆", "🎉", "🌟"];

    // 公益项目配置
    export interface WelfareProject {
        id: string;
        name: string;
        cost: number;
        fameReward: number;
        description: string;
        upgradeCosts: Array<{
            money: number;
            items: Array<{ itemId: string; count: number }>;
        }>;
    }

    export const publicWelfareProjects: WelfareProject[] = [
        { 
            id: "build_school", 
            name: "建小学", 
            cost: 10000, 
            fameReward: 50, 
            description: "建设一所村级小学",
            upgradeCosts: [
                { money: 5000, items: [{ itemId: "old_enamel_cup", count: 3 }] },
                { money: 8000, items: [{ itemId: "old_comic", count: 2 }] },
                { money: 12000, items: [{ itemId: "old_stamp_album", count: 2 }] },
                { money: 18000, items: [{ itemId: "old_watch", count: 1 }] },
                { money: 25000, items: [{ itemId: "old_teapot", count: 1 }] },
                { money: 35000, items: [{ itemId: "old_bronze_mirror", count: 1 }] },
                { money: 50000, items: [{ itemId: "old_jade_pendant", count: 1 }] },
                { money: 70000, items: [{ itemId: "old_tianhuang", count: 1 }] },
                { money: 100000, items: [{ itemId: "old_porcelain_shard", count: 1 }] }
            ]
        },
        { 
            id: "build_road", 
            name: "修路", 
            cost: 50000, 
            fameReward: 200, 
            description: "修建乡村公路",
            upgradeCosts: [
                { money: 20000, items: [{ itemId: "old_enamel_cup", count: 5 }] },
                { money: 35000, items: [{ itemId: "old_comic", count: 3 }] },
                { money: 50000, items: [{ itemId: "old_stamp_album", count: 3 }] },
                { money: 70000, items: [{ itemId: "old_watch", count: 2 }] },
                { money: 100000, items: [{ itemId: "old_teapot", count: 2 }] },
                { money: 140000, items: [{ itemId: "old_bronze_mirror", count: 2 }] },
                { money: 200000, items: [{ itemId: "old_jade_pendant", count: 2 }] },
                { money: 280000, items: [{ itemId: "old_tianhuang", count: 2 }] },
                { money: 400000, items: [{ itemId: "old_porcelain_shard", count: 2 }] }
            ]
        },
        { 
            id: "agricultural_coop", 
            name: "助农合作社", 
            cost: 30000, 
            fameReward: 150, 
            description: "成立农业合作社",
            upgradeCosts: [
                { money: 15000, items: [{ itemId: "old_enamel_cup", count: 4 }] },
                { money: 25000, items: [{ itemId: "old_comic", count: 3 }] },
                { money: 38000, items: [{ itemId: "old_stamp_album", count: 2 }] },
                { money: 55000, items: [{ itemId: "old_watch", count: 2 }] },
                { money: 75000, items: [{ itemId: "old_teapot", count: 1 }] },
                { money: 105000, items: [{ itemId: "old_bronze_mirror", count: 1 }] },
                { money: 150000, items: [{ itemId: "old_jade_pendant", count: 1 }] },
                { money: 210000, items: [{ itemId: "old_tianhuang", count: 1 }] },
                { money: 300000, items: [{ itemId: "old_porcelain_shard", count: 1 }] }
            ]
        },
        { 
            id: "medical_station", 
            name: "村医疗站", 
            cost: 20000, 
            fameReward: 100, 
            description: "建立村级医疗站",
            upgradeCosts: [
                { money: 10000, items: [{ itemId: "old_enamel_cup", count: 3 }] },
                { money: 16000, items: [{ itemId: "old_comic", count: 2 }] },
                { money: 24000, items: [{ itemId: "old_stamp_album", count: 2 }] },
                { money: 35000, items: [{ itemId: "old_watch", count: 1 }] },
                { money: 50000, items: [{ itemId: "old_teapot", count: 1 }] },
                { money: 70000, items: [{ itemId: "old_bronze_mirror", count: 1 }] },
                { money: 100000, items: [{ itemId: "old_jade_pendant", count: 1 }] },
                { money: 140000, items: [{ itemId: "old_tianhuang", count: 1 }] },
                { money: 200000, items: [{ itemId: "old_porcelain_shard", count: 1 }] }
            ]
        },
        { 
            id: "cultural_center", 
            name: "文化活动中心", 
            cost: 25000, 
            fameReward: 120, 
            description: "建设文化活动中心",
            upgradeCosts: [
                { money: 12000, items: [{ itemId: "old_enamel_cup", count: 3 }] },
                { money: 20000, items: [{ itemId: "old_comic", count: 3 }] },
                { money: 30000, items: [{ itemId: "old_stamp_album", count: 2 }] },
                { money: 44000, items: [{ itemId: "old_watch", count: 2 }] },
                { money: 62000, items: [{ itemId: "old_teapot", count: 1 }] },
                { money: 87000, items: [{ itemId: "old_bronze_mirror", count: 1 }] },
                { money: 124000, items: [{ itemId: "old_jade_pendant", count: 1 }] },
                { money: 174000, items: [{ itemId: "old_tianhuang", count: 1 }] },
                { money: 248000, items: [{ itemId: "old_porcelain_shard", count: 1 }] }
            ]
        },
        { 
            id: "elderly_center", 
            name: "老年活动中心", 
            cost: 15000, 
            fameReward: 80, 
            description: "建立老年活动中心",
            upgradeCosts: [
                { money: 7500, items: [{ itemId: "old_enamel_cup", count: 2 }] },
                { money: 12000, items: [{ itemId: "old_comic", count: 2 }] },
                { money: 18000, items: [{ itemId: "old_stamp_album", count: 2 }] },
                { money: 26000, items: [{ itemId: "old_watch", count: 1 }] },
                { money: 37000, items: [{ itemId: "old_teapot", count: 1 }] },
                { money: 52000, items: [{ itemId: "old_bronze_mirror", count: 1 }] },
                { money: 74000, items: [{ itemId: "old_jade_pendant", count: 1 }] },
                { money: 104000, items: [{ itemId: "old_tianhuang", count: 1 }] },
                { money: 148000, items: [{ itemId: "old_porcelain_shard", count: 1 }] }
            ]
        },
        { 
            id: "irrigation", 
            name: "水利灌溉工程", 
            cost: 80000, 
            fameReward: 300, 
            description: "建设水利灌溉工程",
            upgradeCosts: [
                { money: 40000, items: [{ itemId: "old_enamel_cup", count: 6 }] },
                { money: 65000, items: [{ itemId: "old_comic", count: 4 }] },
                { money: 95000, items: [{ itemId: "old_stamp_album", count: 4 }] },
                { money: 135000, items: [{ itemId: "old_watch", count: 3 }] },
                { money: 190000, items: [{ itemId: "old_teapot", count: 3 }] },
                { money: 265000, items: [{ itemId: "old_bronze_mirror", count: 2 }] },
                { money: 370000, items: [{ itemId: "old_jade_pendant", count: 2 }] },
                { money: 520000, items: [{ itemId: "old_tianhuang", count: 2 }] },
                { money: 660000, items: [{ itemId: "old_porcelain_shard", count: 2 }] }
            ]
        },
        { 
            id: "food_factory", 
            name: "农产品加工厂", 
            cost: 100000, 
            fameReward: 400, 
            description: "建立农产品加工厂",
            upgradeCosts: [
                { money: 50000, items: [{ itemId: "old_enamel_cup", count: 8 }] },
                { money: 80000, items: [{ itemId: "old_comic", count: 5 }] },
                { money: 120000, items: [{ itemId: "old_stamp_album", count: 5 }] },
                { money: 170000, items: [{ itemId: "old_watch", count: 4 }] },
                { money: 235000, items: [{ itemId: "old_teapot", count: 3 }] },
                { money: 335000, items: [{ itemId: "old_bronze_mirror", count: 3 }] },
                { money: 470000, items: [{ itemId: "old_jade_pendant", count: 2 }] },
                { money: 660000, items: [{ itemId: "old_tianhuang", count: 2 }] },
                { money: 940000, items: [{ itemId: "old_porcelain_shard", count: 2 }] }
            ]
        }
    ];

    // 地域晋升配置
    export const regionPromotions = [
        { title: "默默无闻", region: "北逗村", fameRequired: 0 },
        { title: "村民代表", region: "北逗村", fameRequired: 100 },
        { title: "村长", region: "北逗村", fameRequired: 500 },
        { title: "乡长", region: "幸福乡", fameRequired: 2000 },
        { title: "镇长", region: "繁荣镇", fameRequired: 8000 },
        { title: "县长", region: "富裕县", fameRequired: 30000 },
        { title: "市长", region: "昌盛市", fameRequired: 100000 }
    ];

    // 简单随机事件配置（简化版）
    export interface SimpleRandomEvent {
        text: string;
        isPositive: boolean;
        moneyChange?: number;
    }

    export const simpleRandomEvents: SimpleRandomEvent[] = [
        { text: "今天天气不错，心情舒畅！", isPositive: true },
        { text: "路上捡到了一些钱！", isPositive: true, moneyChange: 50 },
        { text: "今天有点倒霉，丢了点钱...", isPositive: false, moneyChange: -30 },
        { text: "遇到老朋友，聊得很开心！", isPositive: true },
        { text: "吃了一顿好饭，体力恢复！", isPositive: true },
        { text: "下雨没带伞，心情很差...", isPositive: false },
        { text: "彩票店老板给了小优惠！", isPositive: true, moneyChange: 20 },
        { text: "物价突然上涨了...", isPositive: false }
    ];

    // 选择事件配置
    export interface ChoiceEventOption {
        text: string;
        effects: {
            money?: number;
            money_percent?: number;
            fortune?: number;
            luck?: number;
            exp?: number;
            mood?: number;
            credit?: number;
            fame?: number;
            item?: string;
            itemCount?: number;
        };
    }

    export interface ChoiceEvent {
        id: string;
        title: string;
        optionA: ChoiceEventOption;
        optionB: ChoiceEventOption;
    }

    export const choiceEvents: ChoiceEvent[] = [
        // 基础事件
        {
            id: 'wish_pool',
            title: '许愿池',
            optionA: { text: '祝愿世界和平！', effects: { money_percent: -10, exp: 50 } },
            optionB: { text: '祝我财运亨通！', effects: { fortune: 20, luck: 20 } }
        },
        {
            id: 'internet_cafe',
            title: '网吧',
            optionA: { text: '开个包间摸会金', effects: { money: 300, exp: 35 } },
            optionB: { text: '叫个陪玩一起开黑', effects: { money_percent: -10, luck: 30 } }
        },
        {
            id: 'coffee_shop_1',
            title: '咖啡店',
            optionA: { text: '来一杯美式！', effects: { money_percent: -5, exp: 30 } },
            optionB: { text: '来一杯拿铁！', effects: { money_percent: -5, luck: 10 } }
        },
        {
            id: 'coffee_shop_2',
            title: '咖啡店',
            optionA: { text: '来一杯卡布奇诺！', effects: { money_percent: -5, fortune: 10 } },
            optionB: { text: '来一杯摩卡！', effects: { money_percent: -5, luck: 5, fortune: 5 } }
        },
        {
            id: 'garbage_station',
            title: '垃圾站',
            optionA: { text: '翻', effects: { money: 30, exp: 25 } },
            optionB: { text: '不翻', effects: { fortune: 10, exp: 10 } }
        },
        {
            id: 'bookstore',
            title: '书店',
            optionA: { text: '买一本算命书看看', effects: { money_percent: -10, fortune: 20, exp: 20 } },
            optionB: { text: '买一本彩票手册看看', effects: { money_percent: -10, luck: 20, exp: 20 } }
        },
        {
            id: 'game_hall',
            title: '游戏店',
            optionA: { text: '玩一会复古街机', effects: { money_percent: -5, exp: 30 } },
            optionB: { text: '玩一会最新的PS5', effects: { money_percent: -15, exp: 90 } }
        },

        // 进阶事件
        {
            id: 'lottery_shop',
            title: '彩票站',
            optionA: { text: '买一注大乐透试试', effects: { money_percent: -5, luck: 15, exp: 20 } },
            optionB: { text: '买一注刮刮乐', effects: { money_percent: -5, fortune: 10, exp: 15 } }
        },
        {
            id: 'temple',
            title: '寺庙',
            optionA: { text: '烧香拜佛求好运', effects: { money_percent: -8, fortune: 25, luck: 15 } },
            optionB: { text: '抽个签看看运势', effects: { money_percent: -3, exp: 40 } }
        },
        {
            id: 'stock_market',
            title: '证券交易所',
            optionA: { text: '买A股试试水', effects: { money_percent: -10, exp: 50, luck: 5 } },
            optionB: { text: '买基金稳稳当当', effects: { money_percent: -5, fortune: 15, exp: 30 } }
        },
        {
            id: 'auction_house',
            title: '拍卖行',
            optionA: { text: '竞拍一件古董', effects: { money_percent: -20, fortune: 30, exp: 60 } },
            optionB: { text: '只看看不买了', effects: { exp: 20 } }
        },
        {
            id: 'fortune_teller',
            title: '算命先生',
            optionA: { text: '花大钱算一卦', effects: { money_percent: -15, fortune: 40, luck: 20 } },
            optionB: { text: '免费听他说两句', effects: { fortune: 10, luck: 10, exp: 15 } }
        },
        {
            id: 'antique_market',
            title: '古玩市场',
            optionA: { text: '淘一件小玩意', effects: { money_percent: -8, fortune: 20, exp: 45 } },
            optionB: { text: '学习鉴别知识', effects: { exp: 60, fortune: 15 } }
        },
        {
            id: 'casino_entrance',
            title: '赌场门口',
            optionA: { text: '进去小试一把', effects: { money_percent: -20, exp: 80, luck: 10 } },
            optionB: { text: '远远观望就好', effects: { fortune: 15, exp: 25 } }
        },
        {
            id: 'junkyard',
            title: '废品回收站',
            optionA: { text: '仔细翻翻找宝贝', effects: { money: 50, exp: 40 } },
            optionB: { text: '和专业老板聊聊', effects: { fortune: 25, exp: 35 } }
        },

        // 高风险高回报事件
        {
            id: 'high_stakes_lottery',
            title: '彩票中心',
            optionA: { text: 'all in梭哈！', effects: { money_percent: -50, luck: 50, exp: 100 } },
            optionB: { text: '稳健投注', effects: { money_percent: -10, luck: 20, exp: 40 } }
        },
        {
            id: 'investment_seminar',
            title: '投资讲座',
            optionA: { text: '买课学习！', effects: { money_percent: -25, fortune: 50, exp: 120 } },
            optionB: { text: '蹭课听一听', effects: { exp: 60, fortune: 20 } }
        },
        {
            id: 'mysterious_stranger',
            title: '神秘人',
            optionA: { text: '接受神秘投资建议', effects: { money_percent: -30, fortune: 60, luck: 30, exp: 80 } },
            optionB: { text: '礼貌拒绝', effects: { fortune: 10, luck: 10, exp: 15 } }
        },
        {
            id: 'treasure_map',
            title: '藏宝图',
            optionA: { text: '按图索骥去找宝', effects: { money_percent: -15, fortune: 80, exp: 100 } },
            optionB: { text: '继续正常生活', effects: { fortune: 15, exp: 30 } }
        }
    ];

    // 彩票PK对手名字库
    export const opponentNames: string[] = [
        '张大姐', '李老板', '王阿姨', '赵大叔', '刘师傅',
        '陈大妈', '杨老师', '黄大哥', '周大嫂', '吴老头',
        '郑小弟', '孙大爷', '马大姐', '胡老板', '林阿姨',
        '何大叔', '高师傅', '罗大妈', '谢老师', '唐大哥'
    ];

    // 彩票PK配置
    export const lotteryPKConfig = {
        triggerInterval: 5,
        playerBoostCoefficient: 2,
        minBoost: -30,
        maxBoost: 50,
        winRewardMultiplier: 1.5
    };

    // 彩票PK技能树配置
    export interface LotteryPBSkillConfig {
        id: string;
        name: string;
        description: string;
        type: 'bonus' | 'defense' | 'grid' | 'debuff';
        maxLevel: number;
        effects: any[];
    }

    export const lotteryPBSkills: { [skillId: string]: LotteryPBSkillConfig } = {
        'pb_prize_boost': {
            id: 'pb_prize_boost',
            name: 'PK奖金加成',
            description: '彩票PK事件中，我方奖金额外加成',
            type: 'bonus',
            maxLevel: 3,
            effects: [0.2, 0.3, 0.35]
        },
        'pb_loss_reduction': {
            id: 'pb_loss_reduction',
            name: '损失减免',
            description: '彩票PK事件失败时，损失减少',
            type: 'defense',
            maxLevel: 3,
            effects: [0.2, 0.3, 0.35]
        },
        'pb_double_select': {
            id: 'pb_double_select',
            name: '双倍选择',
            description: '有几率一次选择2个格子',
            type: 'grid',
            maxLevel: 3,
            effects: [0.15, 0.25, 0.30]
        },
        'pb_precise_select': {
            id: 'pb_precise_select',
            name: '精准选择',
            description: '可以看到格子的大致奖金范围',
            type: 'grid',
            maxLevel: 3,
            effects: [3, 5, 'exact']
        },
        'pb_prize_cut': {
            id: 'pb_prize_cut',
            name: '奖金削减',
            description: '随机减少对手1个格子的奖金',
            type: 'debuff',
            maxLevel: 3,
            effects: [
                { cut: 0.3, count: 1 },
                { cut: 0.45, count: 2 },
                { cut: 0.55, count: 2 }
            ]
        }
    };
}
