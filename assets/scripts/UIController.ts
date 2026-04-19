// 一票成名 - UI 控制器 (TypeScript 版本)

import { _decorator, Component, Node, Button, Label, RichText, Vec3, Sprite, Color, UITransform, Prefab, instantiate, ScrollView, resources, SpriteFrame, assetManager } from 'cc';
import { GameManager } from './GameManager';
import { GameData } from './GameData';

const { ccclass, property } = _decorator;

@ccclass('UIController')
export class UIController extends Component {

    // ========== 保留 Prefab 引用（动态内容使用） ==========
    @property(Prefab)
    eventItemPrefab: Prefab | null = null;

    @property(Prefab)
    stallItemPrefab: Prefab | null = null;

    @property(Prefab)
    lotteryCellPrefab: Prefab | null = null;

    // ========== 代码创建的节点（私有字段） ==========

    // --- 主菜单 ---
    private _tabStart: Button | null = null;
    private _tabWarehouse: Button | null = null;
    private _tabLottery: Button | null = null;
    private _tabWelfare: Button | null = null;
    private _tabEquipment: Button | null = null;

    private _startContent: Node | null = null;
    private _warehouseContent: Node | null = null;
    private _lotteryContent: Node | null = null;
    private _welfareContent: Node | null = null;
    private _equipmentContent: Node | null = null;

    // --- 主界面属性标签 ---
    private _moneyLabel: RichText | null = null;
    private _fortuneLabel: RichText | null = null;
    private _luckLabel: RichText | null = null;
    private _creditLabel: RichText | null = null;
    private _regionLabel: RichText | null = null;
    private _fameLabel: RichText | null = null;
    private _titleLabel: RichText | null = null;

    // --- 开始游戏弹窗 ---
    private _startGameConfirmPopup: Node | null = null;
    private _startGameButton: Button | null = null;
    private _multiplierOnlyLabel: RichText | null = null;
    private _multiplierLabel: RichText | null = null;
    private _amountLabel: RichText | null = null;
    private _decreaseMultiplierButton: Button | null = null;
    private _increaseMultiplierButton: Button | null = null;
    private _confirmStartButton: Button | null = null;
    private _cancelStartButton: Button | null = null;

    // --- 公益界面 ---
    private _welfareUnclaimedFameLabel: RichText | null = null;
    private _welfareClaimFameButton: Button | null = null;

    // --- GameMain ---
    private _menuBackground: Node | null = null;
    private _menuTagBar: Node | null = null;
    private _gameMain: Node | null = null;
    private _topBarLevelText: RichText | null = null;
    private _topBarMoneyText: RichText | null = null;
    private _topBarLuckText: RichText | null = null;
    private _topBarFortuneText: RichText | null = null;
    private _eventBoxContent: Node | null = null;

    // --- BottomBar ---
    private _nextDayButton: Button | null = null;
    private _skillButton: Button | null = null;
    private _bagButton: Button | null = null;

    // --- 潘家园 ---
    private _panjiayuanUI: Node | null = null;
    private _panjiayuanContent: Node | null = null;
    private _panjiayuanCloseButton: Button | null = null;
    private _panjiayuanBeginButton: Button | null = null;

    // --- 砍价 ---
    private _bargainUI: Node | null = null;
    private _bargainItemNameLabel: Label | null = null;
    private _bargainItemIconSprite: Sprite | null = null;
    private _bargainPriceLabel: Label | null = null;
    private _bargainPersonalityLabel: Label | null = null;
        private _bargainMentalStateLabel: RichText | null = null;
    private _bargainLightButton: Button | null = null;
    private _bargainHeavyButton: Button | null = null;
    private _bargainPierceButton: Button | null = null;
    private _bargainConfirmButton: Button | null = null;
    private _bargainLeaveButton: Button | null = null;

    // --- 其他界面 ---
    private _welfareUI: Node | null = null;
    private _warehouseUI: Node | null = null;
    private _lotteryUI: Node | null = null;
    private _equipmentUI: Node | null = null;
    private _levelUpSkillUI: Node | null = null;
    private _skillButton1: Button | null = null;
    private _skillButton2: Button | null = null;
    private _skillButton3: Button | null = null;
    private _skillLabel1: Label | null = null;
    private _skillLabel2: Label | null = null;
    private _skillLabel3: Label | null = null;

    // --- 选择事件 UI ---
    private _choiceEventUI: Node | null = null;
    private _choiceEventBG: Node | null = null;
    private _optionAButton: Button | null = null;
    private _optionBButton: Button | null = null;
    private _choiceEventTitleLabel: Label | null = null;
    private _choiceEventDescLabel: Label | null = null;
    private _choiceEventOptionALabel: Label | null = null;
    private _choiceEventOptionBLabel: Label | null = null;

    // --- 技能列表 UI ---
    private _currentSkillUI: Node | null = null;
    private _skillScrollView: Node | null = null;
    private _skillScrollContent: Node | null = null;
    private _skillItemPrefab: Prefab | null = null;
    private _currentSkillExitButton: Button | null = null;

    // --- 背包 UI ---
    private _backpackUI: Node | null = null;
    private _backpackItemScrollView: Node | null = null;
    private _backpackScrollContent: Node | null = null;
    private _backpackCloseButton: Button | null = null;
    private _backpackMoneyLabel: Label | null = null;
    private _backpackWarehouseButton: Button | null = null;
    // 背包道具预制体
    private _itemCellPrefabs: { [gridSize: number]: Prefab } = {};
    // 背包道具实例缓存 (格子索引 -> 道具节点)
    private _itemCellInstances: Map<number, Node> = new Map();

    // --- 仓库 UI ---
    private _warehouseScrollContent: Node | null = null;
    private _warehouseCloseButton: Button | null = null;
    // 仓库道具实例缓存 (格子索引 -> 道具节点)
    private _warehouseItemCellInstances: Map<number, Node> = new Map();

    // --- 游戏结算 UI ---
    private _gameSettleUI: Node | null = null;
    private _settleEarningsLabel: Label | null = null;
    private _settleTotalMoneyLabel: Label | null = null;
    private _settleItemListLabel: Label | null = null;
    private _settleFameLabel: Label | null = null;
    private _settleWarehouseButton: Button | null = null;
    private _settleConfirmButton: Button | null = null;

    // --- 我的彩票 UI ---
    private _myLotteryUI: Node | null = null;
    private _myLotteryCloseButton: Button | null = null;
    private _myLotteryScrollContent: Node | null = null;
    private _myLotteryItemTemp: Node | null = null;

    // --- 开局剧情 UI ---
    private _openingStoryUI: Node | null = null;
    private _openingStoryLabel: Label | null = null;
    private _openingNextButton: Button | null = null;
    private _openingSkipButton: Button | null = null;

    // --- 游戏结束 UI ---
    private _gameOverUI: Node | null = null;
    private _gameOverTitleLabel: Label | null = null;
    private _gameOverMessageLabel: Label | null = null;
    private _gameOverScoreLabel: Label | null = null;
    private _gameOverRestartButton: Button | null = null;
    private _gameOverMenuButton: Button | null = null;

    // --- 物品详情 UI ---
    private _itemDetailUI: Node | null = null;
    private _itemDetailNameLabel: Label | null = null;
    private _itemDetailDescLabel: Label | null = null;
    private _itemDetailValueLabel: Label | null = null;
    private _itemDetailRarityLabel: Label | null = null;
    private _itemDetailIdentifyButton: Button | null = null;
    private _itemDetailSellButton: Button | null = null;
    private _itemDetailCloseButton: Button | null = null;

    // --- 鉴定 UI ---
    private _identifyUI: Node | null = null;
    private _identifyItemNameLabel: Label | null = null;
    private _identifyResultLabel: Label | null = null;
    private _identifyValueLabel: Label | null = null;
    private _identifyConfirmButton: Button | null = null;

    // --- 通用提示弹窗 ---
    private _commonPromptUI: Node | null = null;
    private _commonPromptTitleLabel: Label | null = null;
    private _commonPromptMessageLabel: Label | null = null;
    private _commonPromptConfirmButton: Button | null = null;
    private _commonPromptCancelButton: Button | null = null;
    private _commonPromptConfirmCallback: (() => void) | null = null;
    private _commonPromptCancelCallback: (() => void) | null = null;

    // --- 彩票刮奖 ---
    private _lotteryScratchUI: Node | null = null;
    private _lotteryGridContainer: Node | null = null;
    private _lotteryTitleLabel: Label | null = null;
    private _lotterySubtitleLabel: Label | null = null;
    private _lotteryResultLabel: Label | null = null;
    private _scratchAllButton: Button | null = null;
    private _claimPrizeButton: Button | null = null;
    private _btn5: Button | null = null;

    // --- 彩票PK UI ---
    private _lotteryPKUI: Node | null = null;
    private _pkIntroPanel: Node | null = null;
    private _pkGridPanel: Node | null = null;
    private _pkResultPanel: Node | null = null;
    // IntroPanel
    private _pkTitleLabel: Label | null = null;
    private _pkOpponentNameLabel: Label | null = null;
    private _pkOpponentLuckLabel: Label | null = null;
    private _pkRulesLabel: Label | null = null;
    private _pkStartButton: Button | null = null;
    // GridPanel
    private _pkGridTitleLabel: Label | null = null;
    private _pkTurnLabel: Label | null = null;
    private _pkSkillLogLabel: Label | null = null;
    private _pkSkillScrollView: Node | null = null;
    private _pkSkillScrollContent: Node | null = null;
    private _pkPlayerScoreLabel: Label | null = null;
    private _pkOpponentScoreLabel: Label | null = null;
    private _pkGridCells: Node[] = [];
    // ResultPanel
    private _pkResultTitleLabel: Label | null = null;
    private _pkPlayerCalcTitleLabel: Label | null = null;
    private _pkPlayerBasePrizeLabel: Label | null = null;
    private _pkPlayerLineMultLabel: Label | null = null;
    private _pkPlayerFortuneBonusLabel: Label | null = null;
    private _pkPlayerLuckBonusLabel: Label | null = null;
    private _pkPlayerFinalLabel: Label | null = null;
    private _pkVSLabel: Label | null = null;
    private _pkOppCalcTitleLabel: Label | null = null;
    private _pkOppBasePrizeLabel: Label | null = null;
    private _pkOppLineMultLabel: Label | null = null;
    private _pkOppFortuneBonusLabel: Label | null = null;
    private _pkOppLuckBonusLabel: Label | null = null;
    private _pkOppFinalLabel: Label | null = null;
    private _pkSummaryResultLabel: Label | null = null;
    private _pkTotalPoolLabel: Label | null = null;
    private _pkLotteryPrizeLabel: Label | null = null;
    private _pkFortuneBonusLabel: Label | null = null;
    private _pkFinalRewardLabel: Label | null = null;
    private _pkStartGameButton: Button | null = null;

    // ========== 组件引用 ==========
    private gameManager: GameManager | null = null;
    private lotteryCellNodes: Node[] = [];

    // ========== 节点引用（公开获取器） ==========
    // Tab 按钮
    public get tabStart(): Button | null { return this._tabStart; }
    public get tabWarehouse(): Button | null { return this._tabWarehouse; }
    public get tabLottery(): Button | null { return this._tabLottery; }
    public get tabWelfare(): Button | null { return this._tabWelfare; }
    public get tabEquipment(): Button | null { return this._tabEquipment; }

    // 内容区
    public get startContent(): Node | null { return this._startContent; }
    public get warehouseContent(): Node | null { return this._warehouseContent; }
    public get lotteryContent(): Node | null { return this._lotteryContent; }
    public get welfareContent(): Node | null { return this._welfareContent; }
    public get equipmentContent(): Node | null { return this._equipmentContent; }

    // 主界面属性
    public get moneyLabel(): RichText | null { return this._moneyLabel; }
    public get fortuneLabel(): RichText | null { return this._fortuneLabel; }
    public get luckLabel(): RichText | null { return this._luckLabel; }
    public get creditLabel(): RichText | null { return this._creditLabel; }
    public get regionLabel(): RichText | null { return this._regionLabel; }
    public get fameLabel(): RichText | null { return this._fameLabel; }
    public get titleLabel(): RichText | null { return this._titleLabel; }

    // 开始游戏
    public get startGameConfirmPopup(): Node | null { return this._startGameConfirmPopup; }
    public get startGameButton(): Button | null { return this._startGameButton; }
    public get multiplierOnlyLabel(): RichText | null { return this._multiplierOnlyLabel; }
    public get multiplierLabel(): RichText | null { return this._multiplierLabel; }
    public get amountLabel(): RichText | null { return this._amountLabel; }
    public get decreaseMultiplierButton(): Button | null { return this._decreaseMultiplierButton; }
    public get increaseMultiplierButton(): Button | null { return this._increaseMultiplierButton; }
    public get confirmStartButton(): Button | null { return this._confirmStartButton; }
    public get cancelStartButton(): Button | null { return this._cancelStartButton; }

    // 公益
    public get welfareUnclaimedFameLabel(): RichText | null { return this._welfareUnclaimedFameLabel; }
    public get welfareClaimFameButton(): Button | null { return this._welfareClaimFameButton; }

    // GameMain
    public get menuBackground(): Node | null { return this._menuBackground; }
    public get gameMain(): Node | null { return this._gameMain; }
    public get topBarLevelText(): RichText | null { return this._topBarLevelText; }
    public get topBarMoneyText(): RichText | null { return this._topBarMoneyText; }
    public get topBarLuckText(): RichText | null { return this._topBarLuckText; }
    public get topBarFortuneText(): RichText | null { return this._topBarFortuneText; }
    public get eventBoxContent(): Node | null { return this._eventBoxContent; }

    // BottomBar
    public get nextDayButton(): Button | null { return this._nextDayButton; }
    public get skillButton(): Button | null { return this._skillButton; }
    public get bagButton(): Button | null { return this._bagButton; }

    // 潘家园
    public get panjiayuanUI(): Node | null { return this._panjiayuanUI; }
    public get panjiayuanContent(): Node | null { return this._panjiayuanContent; }
    public get panjiayuanCloseButton(): Button | null { return this._panjiayuanCloseButton; }
    public get panjiayuanBeginButton(): Button | null { return this._panjiayuanBeginButton; }

    // 砍价
    public get bargainUI(): Node | null { return this._bargainUI; }
    public get bargainItemNameLabel(): Label | null { return this._bargainItemNameLabel; }
    public get bargainPriceLabel(): Label | null { return this._bargainPriceLabel; }
    public get bargainPersonalityLabel(): Label | null { return this._bargainPersonalityLabel; }
        public get bargainMentalStateLabel(): RichText | null { return this._bargainMentalStateLabel; }
    public get bargainLightButton(): Button | null { return this._bargainLightButton; }
    public get bargainHeavyButton(): Button | null { return this._bargainHeavyButton; }
    public get bargainPierceButton(): Button | null { return this._bargainPierceButton; }
    public get bargainConfirmButton(): Button | null { return this._bargainConfirmButton; }
    public get bargainLeaveButton(): Button | null { return this._bargainLeaveButton; }

    // 其他
    public get welfareUI(): Node | null { return this._welfareUI; }
    public get warehouseUI(): Node | null { return this._warehouseUI; }
    public get lotteryUI(): Node | null { return this._lotteryUI; }
    public get equipmentUI(): Node | null { return this._equipmentUI; }
    public get levelUpSkillUI(): Node | null { return this._levelUpSkillUI; }
    public get skillButton1(): Button | null { return this._skillButton1; }
    public get skillButton2(): Button | null { return this._skillButton2; }
    public get skillButton3(): Button | null { return this._skillButton3; }
    public get choiceEventUI(): Node | null { return this._choiceEventUI; }
    public get optionAButton(): Button | null { return this._optionAButton; }
    public get optionBButton(): Button | null { return this._optionBButton; }

    // 彩票刮奖
    public get lotteryScratchUI(): Node | null { return this._lotteryScratchUI; }
    public get lotteryGridContainer(): Node | null { return this._lotteryGridContainer; }
    public get lotteryTitleLabel(): Label | null { return this._lotteryTitleLabel; }
    public get lotterySubtitleLabel(): Label | null { return this._lotterySubtitleLabel; }
    public get lotteryResultLabel(): Label | null { return this._lotteryResultLabel; }
    public get scratchAllButton(): Button | null { return this._scratchAllButton; }
    public get claimPrizeButton(): Button | null { return this._claimPrizeButton; }

    // 彩票PK UI
    public get lotteryPKUI(): Node | null { return this._lotteryPKUI; }
    public get pkIntroPanel(): Node | null { return this._pkIntroPanel; }
    public get pkGridPanel(): Node | null { return this._pkGridPanel; }
    public get pkResultPanel(): Node | null { return this._pkResultPanel; }

    // ========== 生命周期 ==========

    onLoad() {
        this.gameManager = GameManager.instance;

        // 获取场景中的所有节点
        this.initNodesFromScene();

        this.setupButtonEvents();
        this.updateTabStates();
        this.updateContentVisibility();
        this.updateAttributeLabels();
    }

    // 从场景节点获取所有UI节点
    private initNodesFromScene() {
        // UIController 挂载在 MenuRoot 上，所以 this.node 就是 MenuRoot
        const menuRoot = this.node;
        const menuBackground = menuRoot.getChildByName('MenuBackground');
        const gameMain = menuRoot.getChildByName('GameMain');

        // 保存 MenuBackground 引用
        this._menuBackground = menuBackground || null;

        // ---- MenuBackground 下的节点 ----
        if (menuBackground) {
            // 属性标签
            const attrsNode = menuBackground.getChildByName('AttrsNode');
            if (attrsNode) {
                const moneyLabelNode = attrsNode.getChildByName('MoneyLabel');
                if (moneyLabelNode) this._moneyLabel = moneyLabelNode.getComponent(RichText);

                const fortuneLabelNode = attrsNode.getChildByName('FortuneLabel');
                if (fortuneLabelNode) this._fortuneLabel = fortuneLabelNode.getComponent(RichText);

                const luckLabelNode = attrsNode.getChildByName('LuckLabel');
                if (luckLabelNode) this._luckLabel = luckLabelNode.getComponent(RichText);

                const creditLabelNode = attrsNode.getChildByName('CreditLabel');
                if (creditLabelNode) this._creditLabel = creditLabelNode.getComponent(RichText);

                const regionLabelNode = attrsNode.getChildByName('RegionLabel');
                if (regionLabelNode) this._regionLabel = regionLabelNode.getComponent(RichText);

                const fameLabelNode = attrsNode.getChildByName('FameLabel');
                if (fameLabelNode) this._fameLabel = fameLabelNode.getComponent(RichText);

                const titleLabelNode = attrsNode.getChildByName('TitleLabel');
                if (titleLabelNode) this._titleLabel = titleLabelNode.getComponent(RichText);
            }

            // 开始游戏按钮
            const startGameBtn = menuBackground.getChildByName('StartGameBtn');
            if (startGameBtn) this._startGameButton = startGameBtn.getComponent(Button);

            // 开始游戏弹窗 Windows
            const windowsNode = menuBackground.getChildByName('Windows');
            if (windowsNode) {
                this._startGameConfirmPopup = windowsNode;
                const cancelBtn = windowsNode.getChildByName('CancelBtn');
                if (cancelBtn) this._cancelStartButton = cancelBtn.getComponent(Button);
                const confirmBtn = windowsNode.getChildByName('ConfirmBtn');
                if (confirmBtn) this._confirmStartButton = confirmBtn.getComponent(Button);
                const plusBtn = windowsNode.getChildByName('Plus');
                if (plusBtn) this._increaseMultiplierButton = plusBtn.getComponent(Button);
                const minusBtn = windowsNode.getChildByName('Minus');
                if (minusBtn) this._decreaseMultiplierButton = minusBtn.getComponent(Button);
                const numNode = windowsNode.getChildByName('Num');
                if (numNode) this._multiplierOnlyLabel = numNode.getComponent(RichText);
                const amountNode = windowsNode.getChildByName('Enter the amount');
                if (amountNode) {
                    const amountChild = amountNode.getChildByName('amoutn');
                    if (amountChild) this._amountLabel = amountChild.getComponent(RichText);
                }
            }

        // ---- MenuTagBar 标签按钮 (是 MenuRoot 的直接子节点，不是 MenuBackground 的子节点) ----
        const menuTagBar = menuRoot.getChildByName('MenuTagBar');
        if (menuTagBar) {
            this._menuTagBar = menuTagBar;
            const tagBtnStart = menuTagBar.getChildByName('TagBtn_Start');
            if (tagBtnStart) this._tabStart = tagBtnStart.getComponent(Button);
            const tagBtnWarehouse = menuTagBar.getChildByName('TagBtn_Warehouse');
            if (tagBtnWarehouse) this._tabWarehouse = tagBtnWarehouse.getComponent(Button);
            const tagBtnLottery = menuTagBar.getChildByName('TagBtn_Lottery');
            if (tagBtnLottery) this._tabLottery = tagBtnLottery.getComponent(Button);
            const tagBtnWelfare = menuTagBar.getChildByName('TagBtn_Welfare');
            if (tagBtnWelfare) this._tabWelfare = tagBtnWelfare.getComponent(Button);
            const tagBtnEquipment = menuTagBar.getChildByName('TagBtn_Equipment');
            if (tagBtnEquipment) this._tabEquipment = tagBtnEquipment.getComponent(Button);
        }
    }

        // ---- GameMain 下的节点 ----
        if (gameMain) {
            this._gameMain = gameMain;

            // TopBar
            const topBar = gameMain.getChildByName('TopBar');
            if (topBar) {
                const levelText = topBar.getChildByName('LevelText');
                if (levelText) this._topBarLevelText = levelText.getComponent(RichText);
                const moneyText = topBar.getChildByName('MoneyText');
                if (moneyText) this._topBarMoneyText = moneyText.getComponent(RichText);
                const luckText = topBar.getChildByName('LuckText');
                if (luckText) this._topBarLuckText = luckText.getComponent(RichText);
                const fortuneText = topBar.getChildByName('FortuneText');
                if (fortuneText) this._topBarFortuneText = fortuneText.getComponent(RichText);
            }

            // EventBox
            const eventBox = gameMain.getChildByName('EventBox');
            if (eventBox) {
                const viewport = eventBox.getChildByName('Viewport');
                if (viewport) {
                    const content = viewport.getChildByName('Content');
                    if (content) this._eventBoxContent = content;
                }
            }

            // BottomBar
            const bottomBar = gameMain.getChildByName('BottomBar');
            if (bottomBar) {
                const nextDay = bottomBar.getChildByName('NextDay');
                if (nextDay) this._nextDayButton = nextDay.getComponent(Button);
                const skill = bottomBar.getChildByName('Skill');
                if (skill) this._skillButton = skill.getComponent(Button);
                const bag = bottomBar.getChildByName('Bag');
                if (bag) this._bagButton = bag.getComponent(Button);
            }
        }

        // ---- 潘家园 (MenuRoot 的子节点，不是 MenuBackground) ----
        const panjiayuanUI = menuRoot?.getChildByName('PanjiayuanUI');
        if (panjiayuanUI) {
            this._panjiayuanUI = panjiayuanUI;
            const closeButton = panjiayuanUI.getChildByName('CloseButton');
            if (closeButton) this._panjiayuanCloseButton = closeButton.getComponent(Button);
            const beginButton = panjiayuanUI.getChildByName('BeginButton');
            if (beginButton) this._panjiayuanBeginButton = beginButton.getComponent(Button);
            const stallScrollView = panjiayuanUI.getChildByName('StallScrollView');
            if (stallScrollView) {
                const view = stallScrollView.getChildByName('view');
                if (view) {
                    const content = view.getChildByName('content');
                    if (content) this._panjiayuanContent = content;
                }
            }

            // ---- 砍价UI (BargainUI - PanjiayuanUI 的子节点) ----
            const bargainUI = panjiayuanUI.getChildByName('BargainUI');
            if (bargainUI) {
                this._bargainUI = bargainUI;
                const itemNameLabel = bargainUI.getChildByName('BargainItemNameLabel');
                if (itemNameLabel) this._bargainItemNameLabel = itemNameLabel.getComponent(Label);
                const itemIconNode = bargainUI.getChildByName('BargainItemIcon');
                if (itemIconNode) this._bargainItemIconSprite = itemIconNode.getComponent(Sprite);
                const priceLabel = bargainUI.getChildByName('BargainPriceLabel');
                if (priceLabel) this._bargainPriceLabel = priceLabel.getComponent(Label);
                const personalityLabel = bargainUI.getChildByName('BargainPersonalityLabel');
                if (personalityLabel) this._bargainPersonalityLabel = personalityLabel.getComponent(Label);
                const mentalStateLabel = bargainUI.getChildByName('BargainMentalStateLabel');
                if (mentalStateLabel) this._bargainMentalStateLabel = mentalStateLabel.getComponent(RichText);
                const lightButton = bargainUI.getChildByName('BargainLightButton');
                if (lightButton) this._bargainLightButton = lightButton.getComponent(Button);
                const heavyButton = bargainUI.getChildByName('BargainHeavyButton');
                if (heavyButton) this._bargainHeavyButton = heavyButton.getComponent(Button);
                const pierceButton = bargainUI.getChildByName('BargainPierceButton');
                if (pierceButton) this._bargainPierceButton = pierceButton.getComponent(Button);
                const confirmButton = bargainUI.getChildByName('BargainConfirmButton');
                if (confirmButton) this._bargainConfirmButton = confirmButton.getComponent(Button);
                const leaveButton = bargainUI.getChildByName('BargainLeaveButton');
                if (leaveButton) this._bargainLeaveButton = leaveButton.getComponent(Button);
            }
        }

        // ---- 彩票选择UI (LotteryUI) ----
        const lotteryUI = menuRoot?.getChildByName('LotteryUI');
        if (lotteryUI) {
            this._lotteryUI = lotteryUI;
            const btn5 = lotteryUI.getChildByName('Btn5');
            if (btn5) this._btn5 = btn5.getComponent(Button);

            // ---- 彩票刮奖UI (LotteryScratchUI) - 在 LotteryUI 下面 ----
            const lotteryScratchUI = lotteryUI.getChildByName('LotteryScratchUI');
            if (lotteryScratchUI) {
                this._lotteryScratchUI = lotteryScratchUI;
                const titleLabel = lotteryScratchUI.getChildByName('TitleLabel');
                if (titleLabel) this._lotteryTitleLabel = titleLabel.getComponent(Label);
                const subtitleLabel = lotteryScratchUI.getChildByName('SubtitleLabel');
                if (subtitleLabel) this._lotterySubtitleLabel = subtitleLabel.getComponent(Label);
                const gridContainer = lotteryScratchUI.getChildByName('GridContainer');
                if (gridContainer) this._lotteryGridContainer = gridContainer;
                const resultLabel = lotteryScratchUI.getChildByName('ResultLabel');
                if (resultLabel) this._lotteryResultLabel = resultLabel.getComponent(Label);
                const scratchAllBtn = lotteryScratchUI.getChildByName('ScratchAllBtn');
                if (scratchAllBtn) this._scratchAllButton = scratchAllBtn.getComponent(Button);
                const claimPrizeBtn = lotteryScratchUI.getChildByName('ClaimPrizeBtn');
                if (claimPrizeBtn) this._claimPrizeButton = claimPrizeBtn.getComponent(Button);
            }
        }

        // ---- 仓库UI (WarehouseUI) ----
        const warehouseUI = menuRoot?.getChildByName('WarehouseUI');
        if (warehouseUI) {
            this._warehouseUI = warehouseUI;
            // 获取 ScrollView 的 content 节点
            const warehouseScrollView = warehouseUI.getChildByName('ScrollView');
            if (warehouseScrollView) {
                const warehouseView = warehouseScrollView.getChildByName('view');
                if (warehouseView) {
                    this._warehouseScrollContent = warehouseView.getChildByName('content');
                }
            }
            // 获取关闭按钮
            const warehouseCloseBtn = warehouseUI.getChildByName('CloseBtn');
            if (warehouseCloseBtn) {
                this._warehouseCloseButton = warehouseCloseBtn.getComponent(Button);
            }
        }

        // ---- 公益UI (WelfareUI) ----
        const welfareUI = menuRoot?.getChildByName('WelfareUI');
        if (welfareUI) this._welfareUI = welfareUI;

        // ---- 装备UI (EquipmentUI) ----
        const equipmentUI = menuRoot?.getChildByName('EquipmentUI');
        if (equipmentUI) this._equipmentUI = equipmentUI;

        // ---- 彩票PKUI (LotteryPKUI) ----
        const lotteryPKUI = gameMain?.getChildByName('LotteryPKUI');
        if (lotteryPKUI) {
            this._lotteryPKUI = lotteryPKUI;
            this._pkIntroPanel = lotteryPKUI.getChildByName('IntroPanel');
            this._pkGridPanel = lotteryPKUI.getChildByName('GridPanel');
            this._pkResultPanel = lotteryPKUI.getChildByName('ResultPanel');

            // 获取IntroPanel子节点
            if (this._pkIntroPanel) {
                const titleLabel = this._pkIntroPanel.getChildByName('TitleLabel');
                if (titleLabel) this._pkTitleLabel = titleLabel.getComponent(Label);
                const oppNameLabel = this._pkIntroPanel.getChildByName('OpponentNameLabel');
                if (oppNameLabel) this._pkOpponentNameLabel = oppNameLabel.getComponent(Label);
                const oppLuckLabel = this._pkIntroPanel.getChildByName('OpponentLuckLabel');
                if (oppLuckLabel) this._pkOpponentLuckLabel = oppLuckLabel.getComponent(Label);
                const rulesLabel = this._pkIntroPanel.getChildByName('RulesLabel');
                if (rulesLabel) this._pkRulesLabel = rulesLabel.getComponent(Label);
                const startBtn = this._pkIntroPanel.getChildByName('StartButton');
                if (startBtn) this._pkStartButton = startBtn.getComponent(Button);
            }

            // 获取GridPanel子节点
            if (this._pkGridPanel) {
                const gridTitleLabel = this._pkGridPanel.getChildByName('TurnLabel');
                if (gridTitleLabel) this._pkGridTitleLabel = gridTitleLabel.getComponent(Label);
                const turnLabel = this._pkGridPanel.getChildByName('ActionLabel');
                if (turnLabel) this._pkTurnLabel = turnLabel.getComponent(Label);
                const skillLogLabel = this._pkGridPanel.getChildByName('SkillLogLabel');
                if (skillLogLabel) this._pkSkillLogLabel = skillLogLabel.getComponent(Label);
                
                // 获取技能效果滚动视图
                const skillScrollView = this._pkGridPanel.getChildByName('SkillScrollView');
                if (skillScrollView) {
                    this._pkSkillScrollView = skillScrollView;
                    const view = skillScrollView.getChildByName('view');
                    if (view) {
                        this._pkSkillScrollContent = view.getChildByName('content');
                    }
                }
                
                const playerScoreLabel = this._pkGridPanel.getChildByName('PlayerScoreLabel');
                if (playerScoreLabel) this._pkPlayerScoreLabel = playerScoreLabel.getComponent(Label);
                const oppScoreLabel = this._pkGridPanel.getChildByName('OpponentScoreLabel');
                if (oppScoreLabel) this._pkOpponentScoreLabel = oppScoreLabel.getComponent(Label);

                // 获取共享网格格子（先尝试SharedGrid，回退到PlayerSection/PlayerGrid）
                this._pkGridCells = [];
                let gridContainer = this._pkGridPanel.getChildByName('SharedGrid');
                if (!gridContainer) {
                    const playerSection = this._pkGridPanel.getChildByName('PlayerSection');
                    if (playerSection) gridContainer = playerSection.getChildByName('PlayerGrid');
                }
                if (gridContainer) {
                    for (let i = 0; i < 16; i++) {
                        const cell = gridContainer.getChildByName('Cell' + i);
                        if (cell) this._pkGridCells.push(cell);
                    }
                }
            }

            // 获取ResultPanel子节点（标签在嵌套容器内）
            if (this._pkResultPanel) {
                const dc = this._pkResultPanel.getChildByName('DetailContainer') || this._pkResultPanel;
                const resultTitleLabel = dc.getChildByName('ResultTitleLabel') || this._pkResultPanel.getChildByName('Label');
                if (resultTitleLabel) this._pkResultTitleLabel = resultTitleLabel.getComponent(Label);

                // 玩家计算区域（在 PlayerCount 容器内）
                const playerCount = dc.getChildByName('PlayerCount');
                if (playerCount) {
                    const pCalcTitle = playerCount.getChildByName('PlayerCalcTitle');
                    if (pCalcTitle) this._pkPlayerCalcTitleLabel = pCalcTitle.getComponent(Label);
                    const pBasePrize = playerCount.getChildByName('PlayerBasePrizeLabel');
                    if (pBasePrize) this._pkPlayerBasePrizeLabel = pBasePrize.getComponent(Label);
                    const pLineMult = playerCount.getChildByName('PlayerLineMultLabel');
                    if (pLineMult) this._pkPlayerLineMultLabel = pLineMult.getComponent(Label);
                    const pFortune = playerCount.getChildByName('PlayerFortuneBonusLabel');
                    if (pFortune) this._pkPlayerFortuneBonusLabel = pFortune.getComponent(Label);
                    const pLuck = playerCount.getChildByName('PlayerLuckBonusLabel');
                    if (pLuck) this._pkPlayerLuckBonusLabel = pLuck.getComponent(Label);
                    const pFinal = playerCount.getChildByName('PlayerFinalLabel');
                    if (pFinal) this._pkPlayerFinalLabel = pFinal.getComponent(Label);
                }

                // VS
                const vsLabel = dc.getChildByName('VSLabel');
                if (vsLabel) this._pkVSLabel = vsLabel.getComponent(Label);

                // 对手计算区域（在 NpcCount 容器内）
                const npcCount = dc.getChildByName('NpcCount');
                if (npcCount) {
                    const oCalcTitle = npcCount.getChildByName('OppCalcTitle');
                    if (oCalcTitle) this._pkOppCalcTitleLabel = oCalcTitle.getComponent(Label);
                    const oBasePrize = npcCount.getChildByName('OppBasePrizeLabel');
                    if (oBasePrize) this._pkOppBasePrizeLabel = oBasePrize.getComponent(Label);
                    const oLineMult = npcCount.getChildByName('OppLineMultLabel');
                    if (oLineMult) this._pkOppLineMultLabel = oLineMult.getComponent(Label);
                    const oFortune = npcCount.getChildByName('OppFortuneBonusLabel');
                    if (oFortune) this._pkOppFortuneBonusLabel = oFortune.getComponent(Label);
                    const oLuck = npcCount.getChildByName('OppLuckBonusLabel');
                    if (oLuck) this._pkOppLuckBonusLabel = oLuck.getComponent(Label);
                    const oFinal = npcCount.getChildByName('OppFinalLabel');
                    if (oFinal) this._pkOppFinalLabel = oFinal.getComponent(Label);
                }

                // 汇总区域（在 TotalCount 容器内，TotalCount 是 ResultPanel 的直接子节点）
                const totalCount = this._pkResultPanel.getChildByName('TotalCount');
                if (totalCount) {
                    const summaryResult = totalCount.getChildByName('SummaryResultLabel');
                    if (summaryResult) this._pkSummaryResultLabel = summaryResult.getComponent(Label);
                    const totalPool = totalCount.getChildByName('TotalPoolLabel');
                    if (totalPool) this._pkTotalPoolLabel = totalPool.getComponent(Label);
                    const lotteryPrize = totalCount.getChildByName('LotteryPrizeLabel');
                    if (lotteryPrize) this._pkLotteryPrizeLabel = lotteryPrize.getComponent(Label);
                    const fortuneBonus = totalCount.getChildByName('FortuneBonusLabel');
                    if (fortuneBonus) this._pkFortuneBonusLabel = fortuneBonus.getComponent(Label);
                    const finalReward = totalCount.getChildByName('FinalRewardLabel');
                    if (finalReward) this._pkFinalRewardLabel = finalReward.getComponent(Label);
                }

                const startGameBtn = this._pkResultPanel.getChildByName('StartGameButton') || this._pkResultPanel.getChildByName('CloseButton');
                if (startGameBtn) this._pkStartGameButton = startGameBtn.getComponent(Button);
            }
        }

        // ---- 选择事件UI (ChoiceEventUI) ----
        // ChoiceEventUI 是 MenuRoot 的子节点
        const choiceEventUI = menuRoot?.getChildByName('ChoiceEventUI');
        if (choiceEventUI) {
            this._choiceEventUI = choiceEventUI;

            // 获取BG背景
            const choiceBG = choiceEventUI.getChildByName('BG');
            if (choiceBG) this._choiceEventBG = choiceBG;

            // 获取标题和描述
            const titleNode = choiceEventUI.getChildByName('TitleLabel');
            if (titleNode) this._choiceEventTitleLabel = titleNode.getComponent(Label);
            const descNode = choiceEventUI.getChildByName('DescriptionLabel');
            if (descNode) this._choiceEventDescLabel = descNode.getComponent(Label);

            // 获取选项按钮
            const optionA = choiceEventUI.getChildByName('OptionA');
            if (optionA) {
                this._optionAButton = optionA.getComponent(Button);
                const optionALabel = optionA.getChildByName('Label');
                if (optionALabel) this._choiceEventOptionALabel = optionALabel.getComponent(Label);
            }
            const optionB = choiceEventUI.getChildByName('OptionB');
            if (optionB) {
                this._optionBButton = optionB.getComponent(Button);
                const optionBLabel = optionB.getChildByName('Label');
                if (optionBLabel) this._choiceEventOptionBLabel = optionBLabel.getComponent(Label);
            }

            console.log("[UIController] ChoiceEventUI 初始化完成");
        } else {
            console.warn("[UIController] ChoiceEventUI 未找到!");
        }

        // ---- 升级技能UI (LevelUpSkillUI) ----
        const levelUpSkillUI = menuRoot?.getChildByName('LevelUpSkillUI');
        if (levelUpSkillUI) {
            this._levelUpSkillUI = levelUpSkillUI;
            const btn1 = levelUpSkillUI.getChildByName('SkillBtn1');
            if (btn1) {
                this._skillButton1 = btn1.getComponent(Button);
                const lbl1 = btn1.getChildByName('Label');
                if (lbl1) this._skillLabel1 = lbl1.getComponent(Label);
            }
            const btn2 = levelUpSkillUI.getChildByName('SkillBtn2');
            if (btn2) {
                this._skillButton2 = btn2.getComponent(Button);
                const lbl2 = btn2.getChildByName('Label');
                if (lbl2) this._skillLabel2 = lbl2.getComponent(Label);
            }
            const btn3 = levelUpSkillUI.getChildByName('SkillBtn3');
            if (btn3) {
                this._skillButton3 = btn3.getComponent(Button);
                const lbl3 = btn3.getChildByName('Label');
                if (lbl3) this._skillLabel3 = lbl3.getComponent(Label);
            }
            console.log("[UIController] LevelUpSkillUI 初始化完成");
        } else {
            console.warn("[UIController] LevelUpSkillUI 未找到!");
        }

        // ---- 技能列表UI (CurrentSkillUI) ----
        const currentSkillUI = menuRoot?.getChildByName('CurrentSkillUI');
        if (currentSkillUI) {
            this._currentSkillUI = currentSkillUI;
            // 初始状态隐藏
            currentSkillUI.active = false;
            
            // 获取 SkillScrollView
            const skillScrollView = currentSkillUI.getChildByName('SkillScrollView');
            if (skillScrollView) {
                this._skillScrollView = skillScrollView;
                const view = skillScrollView.getChildByName('view');
                if (view) {
                    const content = view.getChildByName('content');
                    if (content) {
                        this._skillScrollContent = content;
                    } else {
                        console.warn("[UIController] content 节点未找到!");
                    }
                } else {
                    console.warn("[UIController] view 节点未找到!");
                }
            } else {
                console.warn("[UIController] SkillScrollView 未找到!");
            }
            
            // 获取关闭按钮
            const exitBtn = currentSkillUI.getChildByName('ExitBtn');
            if (exitBtn) {
                this._currentSkillExitButton = exitBtn.getComponent(Button);
                exitBtn.on(Button.EventType.CLICK, this.onCurrentSkillExitClick, this);
            }
            
            // 加载技能项预制体
            resources.load('prefabs/SkillItem', Prefab, (err, prefab) => {
                if (err) {
                    console.warn("[UIController] 加载SkillItem预制体失败:", err);
                } else {
                    this._skillItemPrefab = prefab;
                    console.log("[UIController] SkillItem预制体加载成功");
                }
            });
            
            console.log("[UIController] CurrentSkillUI 初始化完成");
        } else {
            console.warn("[UIController] CurrentSkillUI 未找到!");
        }

        // ---- 背包UI (BackpackUI) ----
        const backpackUI = menuRoot?.getChildByName('BackpackUI');
        if (backpackUI) {
            this._backpackUI = backpackUI;
            // 获取物品滚动视图
            const itemScrollView = backpackUI.getChildByName('ItemGridScrollView');
            if (itemScrollView) {
                this._backpackItemScrollView = itemScrollView;
                const view = itemScrollView.getChildByName('view');
                if (view) {
                    const content = view.getChildByName('content');
                    if (content) {
                        this._backpackScrollContent = content;
                    }
                }
            }
            const bpCloseBtn = backpackUI.getChildByName('CloseButton');
            if (bpCloseBtn) this._backpackCloseButton = bpCloseBtn.getComponent(Button);
            const bpMoneyLabel = backpackUI.getChildByName('MoneyLabel');
            if (bpMoneyLabel) this._backpackMoneyLabel = bpMoneyLabel.getComponent(Label);
            const bpWhBtn = backpackUI.getChildByName('WarehouseButton');
            if (bpWhBtn) this._backpackWarehouseButton = bpWhBtn.getComponent(Button);
            console.log("[UIController] BackpackUI 初始化完成");
            
            // 加载背包道具预制体
            this.loadItemCellPrefabs();
        }

        // ---- 游戏结算UI (GameSettleUI) ----
        const gameSettleUI = menuRoot?.getChildByName('GameSettleUI');
        if (gameSettleUI) {
            this._gameSettleUI = gameSettleUI;
            const earningsLabel = gameSettleUI.getChildByName('EarningsLabel');
            if (earningsLabel) this._settleEarningsLabel = earningsLabel.getComponent(Label);
            const totalMoneyLabel = gameSettleUI.getChildByName('TotalMoneyLabel');
            if (totalMoneyLabel) this._settleTotalMoneyLabel = totalMoneyLabel.getComponent(Label);
            const itemListLabel = gameSettleUI.getChildByName('ItemListLabel');
            if (itemListLabel) this._settleItemListLabel = itemListLabel.getComponent(Label);
            const fameLabel = gameSettleUI.getChildByName('FameLabel');
            if (fameLabel) this._settleFameLabel = fameLabel.getComponent(Label);
            const stWhBtn = gameSettleUI.getChildByName('WarehouseButton');
            if (stWhBtn) this._settleWarehouseButton = stWhBtn.getComponent(Button);
            const stConfirmBtn = gameSettleUI.getChildByName('ConfirmButton');
            if (stConfirmBtn) this._settleConfirmButton = stConfirmBtn.getComponent(Button);
            console.log("[UIController] GameSettleUI 初始化完成");
        }

        // ---- 游戏结束UI (GameOverUI) ----
        const gameOverUI = menuRoot?.getChildByName('GameOverUI');
        if (gameOverUI) {
            this._gameOverUI = gameOverUI;
            const goTitleLabel = gameOverUI.getChildByName('TitleLabel');
            if (goTitleLabel) this._gameOverTitleLabel = goTitleLabel.getComponent(Label);
            const goMsgLabel = gameOverUI.getChildByName('MessageLabel');
            if (goMsgLabel) this._gameOverMessageLabel = goMsgLabel.getComponent(Label);
            const goScoreLabel = gameOverUI.getChildByName('ScoreLabel');
            if (goScoreLabel) this._gameOverScoreLabel = goScoreLabel.getComponent(Label);
            const goRestartBtn = gameOverUI.getChildByName('RestartButton');
            if (goRestartBtn) this._gameOverRestartButton = goRestartBtn.getComponent(Button);
            const goMenuBtn = gameOverUI.getChildByName('MenuButton');
            if (goMenuBtn) this._gameOverMenuButton = goMenuBtn.getComponent(Button);
            console.log("[UIController] GameOverUI 初始化完成");
        }

        // ---- 开局剧情UI (OpeningStoryUI) ----
        const openingStoryUI = menuRoot?.getChildByName('OpeningStoryUI');
        if (openingStoryUI) {
            this._openingStoryUI = openingStoryUI;
            const storyLabel = openingStoryUI.getChildByName('StoryLabel');
            if (storyLabel) this._openingStoryLabel = storyLabel.getComponent(Label);
            const nextBtn = openingStoryUI.getChildByName('NextButton');
            if (nextBtn) this._openingNextButton = nextBtn.getComponent(Button);
            const skipBtn = openingStoryUI.getChildByName('SkipButton');
            if (skipBtn) this._openingSkipButton = skipBtn.getComponent(Button);
            console.log("[UIController] OpeningStoryUI 初始化完成");
        }

        // ---- 物品详情UI (ItemDetailUI) ----
        const itemDetailUI = menuRoot?.getChildByName('ItemDetailUI');
        if (itemDetailUI) {
            this._itemDetailUI = itemDetailUI;
            const panel = itemDetailUI.getChildByName('Panel');
            if (panel) {
                const idNameLabel = panel.getChildByName('ItemNameLabel');
                if (idNameLabel) this._itemDetailNameLabel = idNameLabel.getComponent(Label);
                const idDescLabel = panel.getChildByName('ItemDescLabel');
                if (idDescLabel) this._itemDetailDescLabel = idDescLabel.getComponent(Label);
                const idValueLabel = panel.getChildByName('ItemValueLabel');
                if (idValueLabel) this._itemDetailValueLabel = idValueLabel.getComponent(Label);
                const idRarityLabel = panel.getChildByName('ItemRarityLabel');
                if (idRarityLabel) this._itemDetailRarityLabel = idRarityLabel.getComponent(Label);
                const idIdentifyBtn = panel.getChildByName('IdentifyButton');
                if (idIdentifyBtn) this._itemDetailIdentifyButton = idIdentifyBtn.getComponent(Button);
                const idSellBtn = panel.getChildByName('SellButton');
                if (idSellBtn) this._itemDetailSellButton = idSellBtn.getComponent(Button);
                const idCloseBtn = panel.getChildByName('CloseButton');
                if (idCloseBtn) this._itemDetailCloseButton = idCloseBtn.getComponent(Button);
            }
            console.log("[UIController] ItemDetailUI 初始化完成");
        }

        // ---- 鉴定UI (IdentifyUI) ----
        const identifyUI = menuRoot?.getChildByName('IdentifyUI');
        if (identifyUI) {
            this._identifyUI = identifyUI;
            const idyItemNameLabel = identifyUI.getChildByName('ItemNameLabel');
            if (idyItemNameLabel) this._identifyItemNameLabel = idyItemNameLabel.getComponent(Label);
            const idyResultLabel = identifyUI.getChildByName('ResultLabel');
            if (idyResultLabel) this._identifyResultLabel = idyResultLabel.getComponent(Label);
            const idyValueLabel = identifyUI.getChildByName('ValueLabel');
            if (idyValueLabel) this._identifyValueLabel = idyValueLabel.getComponent(Label);
            const idyConfirmBtn = identifyUI.getChildByName('ConfirmButton');
            if (idyConfirmBtn) this._identifyConfirmButton = idyConfirmBtn.getComponent(Button);
            console.log("[UIController] IdentifyUI 初始化完成");
        }

        // ---- 我的彩票UI (MyLotteryUI) ----
        const myLotteryUI = menuRoot?.getChildByName('MyLotteryUI');
        if (myLotteryUI) {
            this._myLotteryUI = myLotteryUI;
            const mlCloseBtn = myLotteryUI.getChildByName('CloseButton');
            if (mlCloseBtn) this._myLotteryCloseButton = mlCloseBtn.getComponent(Button);
            const mlScrollView = myLotteryUI.getChildByName('ScrollView');
            if (mlScrollView) {
                const mlView = mlScrollView.getChildByName('view');
                if (mlView) {
                    const mlContent = mlView.getChildByName('content');
                    if (mlContent) this._myLotteryScrollContent = mlContent;
                }
            }
            const mlItemTemp = myLotteryUI.getChildByName('LotteryItemTemp');
            if (mlItemTemp) this._myLotteryItemTemp = mlItemTemp;
            console.log("[UIController] MyLotteryUI 初始化完成");
        }

        // ---- 通用提示弹窗UI (CommonPromptUI) ----
        const commonPromptUI = menuRoot?.getChildByName('CommonPromptUI');
        if (commonPromptUI) {
            this._commonPromptUI = commonPromptUI;
            const cpTitleLabel = commonPromptUI.getChildByName('TitleLabel');
            if (cpTitleLabel) this._commonPromptTitleLabel = cpTitleLabel.getComponent(Label);
            const cpMsgLabel = commonPromptUI.getChildByName('MessageLabel');
            if (cpMsgLabel) this._commonPromptMessageLabel = cpMsgLabel.getComponent(Label);
            const cpConfirmBtn = commonPromptUI.getChildByName('ConfirmButton');
            if (cpConfirmBtn) this._commonPromptConfirmButton = cpConfirmBtn.getComponent(Button);
            const cpCancelBtn = commonPromptUI.getChildByName('CancelButton');
            if (cpCancelBtn) this._commonPromptCancelButton = cpCancelBtn.getComponent(Button);
            console.log("[UIController] CommonPromptUI 初始化完成");
        }
    }

    start() {
        if (this.gameManager) {
            this.gameManager.collectWelfareFame();
            this.updateAttributeLabels();
            
            // 初始化时同步游戏状态，确保 MenuBackground 显示/隐藏正确
            this.lastGameState = this.gameManager.gameState;
            this.onGameStateChanged(this.lastGameState);
        }
    }

    private lastGameState: string = '';

    update() {
        if (!this.gameManager) return;

        if (this.gameManager.gameState !== this.lastGameState) {
            this.lastGameState = this.gameManager.gameState;
            this.onGameStateChanged(this.lastGameState);
        }
    }

    // ========== UI 创建辅助方法（已迁移到场景编辑器） ==========

    // 以下方法已注释，不再使用
    /*
    private buildStaticUI() {
        // 所有UI节点已迁移到场景编辑器中
    }

    private createSprite(parent: Node, x: number, y: number, w: number, h: number, color: Color): Node {
        const node = new Node();
        node.parent = parent;
        node.setPosition(x, y);
        const transform = node.addComponent(UITransform);
        transform.setContentSize(w, h);
        const sprite = node.addComponent(Sprite);
        sprite.color = color;
        return node;
    }

    private createRichText(parent: Node, x: number, y: number, text: string): RichText {
        const node = new Node();
        node.parent = parent;
        node.setPosition(x, y);
        const richText = node.addComponent(RichText);
        richText.string = text;
        return richText;
    }

    private createLabel(parent: Node, x: number, y: number, text: string): Label {
        const node = new Node();
        node.parent = parent;
        node.setPosition(x, y);
        const label = node.addComponent(Label);
        label.string = text;
        label.color = new Color(255, 255, 255);
        return label;
    }

    private createButton(parent: Node, text: string, x: number, y: number, w: number, h: number): Button {
        const node = new Node();
        node.parent = parent;
        node.setPosition(x, y);
        const transform = node.addComponent(UITransform);
        transform.setContentSize(w, h);
        const button = node.addComponent(Button);
        const sprite = node.addComponent(Sprite);
        sprite.color = new Color(80, 80, 80);

        const labelNode = new Node();
        labelNode.parent = node;
        const labelTransform = labelNode.addComponent(UITransform);
        labelTransform.setContentSize(w, h);
        const label = labelNode.addComponent(Label);
        label.string = text;
        label.color = new Color(255, 255, 255);
        label.horizontalAlign = 1; // CENTER
        label.verticalAlign = 1; // CENTER

        return button;
    }

    private createTabButton(parent: Node, text: string, size: number, index: number): Button {
        const node = new Node('Tab_' + text);
        node.parent = parent;
        node.setPosition(-280 + index * 110, 440);
        const transform = node.addComponent(UITransform);
        transform.setContentSize(100, 100);
        const button = node.addComponent(Button);
        const sprite = node.addComponent(Sprite);
        sprite.color = index === 0 ? new Color(255, 215, 0) : new Color(100, 100, 100);

        const labelNode = new Node();
        labelNode.parent = node;
        const labelTransform = labelNode.addComponent(UITransform);
        labelTransform.setContentSize(100, 100);
        const label = labelNode.addComponent(Label);
        label.string = text;
        label.color = new Color(255, 255, 255);
        label.horizontalAlign = 1; // CENTER
        label.verticalAlign = 1; // CENTER

        return button;
    }

    private createMenuContent(parent: Node, name: string): Node {
        const node = new Node('Content_' + name);
        node.parent = parent;
        node.setPosition(0, 0);
        const transform = node.addComponent(UITransform);
        transform.setContentSize(400, 300);
        node.addComponent(Sprite);
        return node;
    }

    private createPopup(parent: Node, x: number, y: number, w: number, h: number, title: string): Node {
        const node = this.createSprite(parent, x, y, w, h, new Color(50, 50, 80));
        const titleLabel = this.createLabel(node, 0, h / 2 - 30, title);
        titleLabel.fontSize = 28;
        return node;
    }
    */

    private createSprite(parent: Node, x: number, y: number, w: number, h: number, color: Color): Node {
        const node = new Node();
        node.parent = parent;
        node.setPosition(x, y);
        const transform = node.addComponent(UITransform);
        transform.setContentSize(w, h);
        const sprite = node.addComponent(Sprite);
        sprite.color = color;
        return node;
    }

    private createRichText(parent: Node, x: number, y: number, text: string): RichText {
        const node = new Node();
        node.parent = parent;
        node.setPosition(x, y);
        const richText = node.addComponent(RichText);
        richText.string = text;
        return richText;
    }

    private createLabel(parent: Node, x: number, y: number, text: string): Label {
        const node = new Node();
        node.parent = parent;
        node.setPosition(x, y);
        const label = node.addComponent(Label);
        label.string = text;
        label.color = new Color(255, 255, 255);
        return label;
    }

    private createButton(parent: Node, text: string, x: number, y: number, w: number, h: number): Button {
        const node = new Node();
        node.parent = parent;
        node.setPosition(x, y);
        const transform = node.addComponent(UITransform);
        transform.setContentSize(w, h);
        const button = node.addComponent(Button);
        const sprite = node.addComponent(Sprite);
        sprite.color = new Color(80, 80, 80);

        const labelNode = new Node();
        labelNode.parent = node;
        const labelTransform = labelNode.addComponent(UITransform);
        labelTransform.setContentSize(w, h);
        const label = labelNode.addComponent(Label);
        label.string = text;
        label.color = new Color(255, 255, 255);
        label.horizontalAlign = 1; // CENTER
        label.verticalAlign = 1; // CENTER

        return button;
    }

    private createTabButton(parent: Node, text: string, size: number, index: number): Button {
        const node = new Node('Tab_' + text);
        node.parent = parent;
        node.setPosition(-280 + index * 110, 440);
        const transform = node.addComponent(UITransform);
        transform.setContentSize(100, 100);
        const button = node.addComponent(Button);
        const sprite = node.addComponent(Sprite);
        sprite.color = index === 0 ? new Color(255, 215, 0) : new Color(100, 100, 100);

        const labelNode = new Node();
        labelNode.parent = node;
        const labelTransform = labelNode.addComponent(UITransform);
        labelTransform.setContentSize(100, 100);
        const label = labelNode.addComponent(Label);
        label.string = text;
        label.color = new Color(255, 255, 255);
        label.horizontalAlign = 1; // CENTER
        label.verticalAlign = 1; // CENTER

        return button;
    }

    private createMenuContent(parent: Node, name: string): Node {
        const node = new Node('Content_' + name);
        node.parent = parent;
        node.setPosition(0, 0);
        const transform = node.addComponent(UITransform);
        transform.setContentSize(400, 300);
        node.addComponent(Sprite);
        return node;
    }

    private createPopup(parent: Node, x: number, y: number, w: number, h: number, title: string): Node {
        const node = this.createSprite(parent, x, y, w, h, new Color(50, 50, 80));
        const titleLabel = this.createLabel(node, 0, h / 2 - 30, title);
        titleLabel.fontSize = 28;
        return node;
    }

    // ========== 游戏状态变化处理 ==========

    private onGameStateChanged(newState: string) {
        // 先关闭所有UI
        this.closeAllPopups();

        // 游戏中隐藏 MenuBackground 和 MenuTagBar，主菜单时显示
        const isInMenu = (newState === GameData.GAME_STATES.MENU || newState === GameData.GAME_STATES.START_GAME_CONFIRM);
        if (this._menuBackground) {
            this._menuBackground.active = isInMenu;
        }
        if (this._menuTagBar) {
            this._menuTagBar.active = isInMenu;
        }

        switch (newState) {
            // 日常处理
            case GameData.GAME_STATES.DAILY_PROCESS:
                this.closePanjiayuanUI();
                this.closeLotteryScratchUI();
                this.closeLotteryPKUI();
                this.closeChoiceEventUI();
                this.closeBackpackUI();
                this.closeGameSettleUI();
                break;

            // 潘家园淘宝
            case GameData.GAME_STATES.TREASURE_HUNT:
                this.openPanjiayuanUI();
                break;
            case GameData.GAME_STATES.TREASURE_HUNT_BARGAIN:
                // 确保潘家园UI保持打开
                if (this._panjiayuanUI) this._panjiayuanUI.active = true;
                this.refreshPanjiayuanBargainUI();
                break;

            // 彩票刮奖
            case GameData.GAME_STATES.LOTTERY_SCRATCH:
                this.openLotteryScratchUI();
                break;

            // 选择事件
            case GameData.GAME_STATES.CHOICE_EVENT:
                this.openChoiceEventUI();
                break;

            // 升级技能选择
            case GameData.GAME_STATES.LEVEL_UP_SKILL_SELECT:
                this.openLevelUpSkillUI();
                break;

            // 彩票PK
            case GameData.GAME_STATES.LOTTERY_PK_B_INTRO:
                this.openLotteryPKUI('intro');
                break;
            case GameData.GAME_STATES.LOTTERY_PK_B_GRID:
                this.openLotteryPKUI('grid');
                break;
            case GameData.GAME_STATES.LOTTERY_PK_B_RESULT:
                this.openLotteryPKUI('result');
                break;

            // 背包界面
            case GameData.GAME_STATES.BACKPACK:
                this.openBackpackUI();
                break;

            // 鉴定界面
            case GameData.GAME_STATES.IDENTIFY:
                this.openIdentifyUI();
                break;

            // 游戏结算
            case GameData.GAME_STATES.GAME_SETTLE:
                this.openGameSettleUI();
                break;

            // 我的彩票
            case GameData.GAME_STATES.MY_LOTTERY:
                this.openMyLotteryUI();
                break;

            // 开局剧情
            case GameData.GAME_STATES.OPENING_STORY:
                this.openOpeningStoryUI();
                break;

            // 游戏结束
            case GameData.GAME_STATES.GAME_OVER:
                this.openGameOverUI();
                break;

            // 物品详情
            case GameData.GAME_STATES.ITEM_DETAIL:
                this.openItemDetailUI();
                break;

            // 仓库界面
            case GameData.GAME_STATES.WAREHOUSE:
                this.openWarehouseUI();
                break;

            // 仓库物品详情
            case GameData.GAME_STATES.WAREHOUSE_ITEM_DETAIL:
                this.openWarehouseItemDetailUI();
                break;

            // 各种提示弹窗
            case GameData.GAME_STATES.ASK_SCRATCH_WHEN_BROKE:
                this.openAskScratchWhenBrokeUI();
                break;
            case GameData.GAME_STATES.BACKPACK_FULL:
                this.openBackpackFullUI();
                break;
            case GameData.GAME_STATES.CREDIT_NOT_ENOUGH_PROMPT:
                this.openCreditNotEnoughUI();
                break;
            case GameData.GAME_STATES.GAME_OVER_LOTTERY_PROMPT:
                this.openGameOverLotteryPromptUI();
                break;
            case GameData.GAME_STATES.BARGAIN_LOTTERY_PROMPT:
                this.openBargainLotteryPromptUI();
                break;
            case GameData.GAME_STATES.WELFARE_LOTTERY_PROMPT:
                this.openWelfareLotteryPromptUI();
                break;

            // 公益事业
            case GameData.GAME_STATES.PUBLIC_WELFARE:
                this.openWelfareUI();
                break;
            case GameData.GAME_STATES.WELFARE_DETAIL:
                this.openWelfareDetailUI();
                break;

            // 菜单
            case GameData.GAME_STATES.MENU:
            case GameData.GAME_STATES.START_GAME_CONFIRM:
                // 这些状态由菜单处理
                break;
        }
    }

    // 关闭所有弹窗
    private closeAllPopups() {
        this.closeChoiceEventUI();
        this.closeLevelUpSkillUI();
        this.closePanjiayuanUI();
        this.closeLotteryScratchUI();
        this.closeLotteryPKUI();
        this.closeBackpackUI();
        this.closeGameSettleUI();
    }

    // ========== 按钮事件绑定 ==========

    private setupButtonEvents() {
        console.log("[UIController] setupButtonEvents 开始绑定按钮事件");
        console.log("[UIController] _startGameButton:", this._startGameButton);
        console.log("[UIController] _tabStart:", this._tabStart);

        if (this._tabStart) {
            this._tabStart.node.on(Button.EventType.CLICK, this.onTabStartClick, this);
        }
        if (this._tabWarehouse) {
            this._tabWarehouse.node.on(Button.EventType.CLICK, this.onTabWarehouseClick, this);
        }
        if (this._tabLottery) {
            this._tabLottery.node.on(Button.EventType.CLICK, this.onTabLotteryClick, this);
        }
        if (this._tabWelfare) {
            this._tabWelfare.node.on(Button.EventType.CLICK, this.onTabWelfareClick, this);
        }
        if (this._tabEquipment) {
            this._tabEquipment.node.on(Button.EventType.CLICK, this.onTabEquipmentClick, this);
        }

        if (this._startGameButton) {
            this._startGameButton.node.on(Button.EventType.CLICK, this.onStartGameClick, this);
        }
        if (this._decreaseMultiplierButton) {
            this._decreaseMultiplierButton.node.on(Button.EventType.CLICK, this.onDecreaseMultiplier, this);
        }
        if (this._increaseMultiplierButton) {
            this._increaseMultiplierButton.node.on(Button.EventType.CLICK, this.onIncreaseMultiplier, this);
        }
        if (this._confirmStartButton) {
            this._confirmStartButton.node.on(Button.EventType.CLICK, this.onConfirmStart, this);
        }
        if (this._cancelStartButton) {
            this._cancelStartButton.node.on(Button.EventType.CLICK, this.onCancelStart, this);
        }
        if (this._welfareClaimFameButton) {
            this._welfareClaimFameButton.node.on(Button.EventType.CLICK, this.onClaimFameClick, this);
        }

        if (this._nextDayButton) {
            this._nextDayButton.node.on(Button.EventType.CLICK, this.onNextDayClick, this);
        }
        if (this._skillButton) {
            this._skillButton.node.on(Button.EventType.CLICK, this.onSkillClick, this);
        }
        if (this._bagButton) {
            this._bagButton.node.on(Button.EventType.CLICK, this.onBagClick, this);
        }
        if (this._backpackCloseButton) {
            this._backpackCloseButton.node.on(Button.EventType.CLICK, this.onBackpackCloseClick, this);
        }
        if (this._warehouseCloseButton) {
            this._warehouseCloseButton.node.on(Button.EventType.CLICK, this.onWarehouseCloseClick, this);
        }

        if (this._panjiayuanCloseButton) {
            this._panjiayuanCloseButton.node.on(Button.EventType.CLICK, this.onPanjiayuanCloseClick, this);
        }
        if (this._panjiayuanBeginButton) {
            this._panjiayuanBeginButton.node.on(Button.EventType.CLICK, this.onPanjiayuanBeginClick, this);
        }

        if (this._bargainLightButton) {
            this._bargainLightButton.node.on(Button.EventType.CLICK, this.onBargainLightClick, this);
        }
        if (this._bargainHeavyButton) {
            this._bargainHeavyButton.node.on(Button.EventType.CLICK, this.onBargainHeavyClick, this);
        }
        if (this._bargainPierceButton) {
            this._bargainPierceButton.node.on(Button.EventType.CLICK, this.onBargainPierceClick, this);
        }
        if (this._bargainConfirmButton) {
            this._bargainConfirmButton.node.on(Button.EventType.CLICK, this.onBargainConfirmClick, this);
        }
        if (this._bargainLeaveButton) {
            this._bargainLeaveButton.node.on(Button.EventType.CLICK, this.onBargainLeaveClick, this);
        }

        if (this._skillButton1) {
            this._skillButton1.node.on(Button.EventType.CLICK, () => this.onSkillSelect(0), this);
        }
        if (this._skillButton2) {
            this._skillButton2.node.on(Button.EventType.CLICK, () => this.onSkillSelect(1), this);
        }
        if (this._skillButton3) {
            this._skillButton3.node.on(Button.EventType.CLICK, () => this.onSkillSelect(2), this);
        }

        if (this._optionAButton) {
            this._optionAButton.node.on(Button.EventType.CLICK, this.onChoiceOptionA, this);
        }
        if (this._optionBButton) {
            this._optionBButton.node.on(Button.EventType.CLICK, this.onChoiceOptionB, this);
        }

        // 彩票刮奖按钮
        if (this._scratchAllButton) {
            this._scratchAllButton.node.on(Button.EventType.CLICK, this.onScratchAllClick, this);
        }
        if (this._claimPrizeButton) {
            this._claimPrizeButton.node.on(Button.EventType.CLICK, this.onClaimPrizeClick, this);
        }

        // 彩票选择按钮
        if (this._btn5) {
            this._btn5.node.on(Button.EventType.CLICK, this.onBtn5Click, this);
        }

        // 彩票PK按钮
        if (this._pkStartButton) {
            this._pkStartButton.node.on(Button.EventType.CLICK, this.onPKAcceptClick, this);
        }
        if (this._pkStartGameButton) {
            this._pkStartGameButton.node.on(Button.EventType.CLICK, this.onPKCloseClick, this);
        }

        // 彩票PK格子按钮
        for (let i = 0; i < this._pkGridCells.length; i++) {
            const cell = this._pkGridCells[i];
            if (cell) {
                const button = cell.getComponent(Button);
                if (button) {
                    const index = i;
                    button.node.on(Button.EventType.CLICK, () => {
                        this.onPKCellClick(index);
                    }, this);
                }
            }
        }
    }

    // ========== Tab 和内容切换 ==========

    // 关闭所有菜单UI（用于互斥切换）
    private closeAllMenuUIs() {
        if (this._menuBackground) this._menuBackground.active = false;
        if (this._warehouseUI) this._warehouseUI.active = false;
        if (this._lotteryUI) this._lotteryUI.active = false;
        if (this._welfareUI) this._welfareUI.active = false;
        if (this._equipmentUI) this._equipmentUI.active = false;
    }

    onTabStartClick() {
        if (this.gameManager) this.gameManager.setMenuTag('start');
        this.updateTabStates();
        this.closeAllMenuUIs();
        if (this._menuBackground) this._menuBackground.active = true;
    }

    onTabWarehouseClick() {
        if (this.gameManager) this.gameManager.setMenuTag('warehouse');
        this.updateTabStates();
        this.closeAllMenuUIs();
        if (this._warehouseUI) this._warehouseUI.active = true;
    }

    onTabLotteryClick() {
        if (this.gameManager) this.gameManager.setMenuTag('lottery');
        this.updateTabStates();
        this.closeAllMenuUIs();
        if (this._lotteryUI) this._lotteryUI.active = true;
    }

    onTabWelfareClick() {
        if (this.gameManager) {
            this.gameManager.setMenuTag('welfare');
            this.gameManager.collectWelfareFame();
        }
        this.updateTabStates();
        this.closeAllMenuUIs();
        if (this._welfareUI) this._welfareUI.active = true;
        this.updateAttributeLabels();
    }

    onTabEquipmentClick() {
        console.log("[UIController] onTabEquipmentClick 被点击");
        // 测试用：直接开始潘家园淘宝
        if (this.gameManager) {
            this.gameManager.testTreasureHunt();
            // 手动触发UI更新，因为update()可能还没运行
            this.onGameStateChanged(this.gameManager.gameState);
        } else {
            console.warn("[UIController] gameManager 为空!");
        }
        // 确保 GameMain 显示
        if (this._gameMain) {
            this._gameMain.active = true;
            console.log("[UIController] _gameMain 已激活");
        }
    }

    // 临时测试：彩票PK入口（备用）
    onTabEquipmentLongPress() {
        console.log("[UIController] onTabEquipmentLongPress 被调用 - 彩票PK测试");
        if (this.gameManager) {
            this.gameManager.testLotteryPK();
            this.onGameStateChanged(this.gameManager.gameState);
        }
        if (this._gameMain) {
            this._gameMain.active = true;
        }
    }

    updateTabStates() {
        const currentTag = this.gameManager ? this.gameManager.currentMenuTag : 'start';
        this.setTabSelected(this._tabStart, currentTag === 'start');
        this.setTabSelected(this._tabWarehouse, currentTag === 'warehouse');
        this.setTabSelected(this._tabLottery, currentTag === 'lottery');
        this.setTabSelected(this._tabWelfare, currentTag === 'welfare');
        this.setTabSelected(this._tabEquipment, currentTag === 'equipment');
    }

    setTabSelected(button: Button | null, selected: boolean) {
        if (!button) return;
        const node = button.node;
        const transform = node.getComponent(UITransform);
        const sprite = node.getComponent(Sprite);
        if (selected) {
            if (transform) transform.setContentSize(120, 120);
            if (sprite) sprite.color = new Color(255, 215, 0);
        } else {
            if (transform) transform.setContentSize(100, 100);
            if (sprite) sprite.color = new Color(100, 100, 100);
        }
    }

    updateContentVisibility() {
        const currentTag = this.gameManager ? this.gameManager.currentMenuTag : 'start';
        if (this._startContent) this._startContent.active = currentTag === 'start';
        if (this._warehouseContent) this._warehouseContent.active = currentTag === 'warehouse';
        if (this._lotteryContent) this._lotteryContent.active = currentTag === 'lottery';
        if (this._welfareContent) this._welfareContent.active = currentTag === 'welfare';
        if (this._equipmentContent) this._equipmentContent.active = currentTag === 'equipment';
    }

    updateAttributeLabels() {
        if (!this.gameManager || !this.gameManager.playerData) return;
        const playerData = this.gameManager.playerData;

        if (this._moneyLabel) this._moneyLabel.string = `<color=#FFD700>金钱: ${playerData.money}</color>`;
        if (this._fortuneLabel) this._fortuneLabel.string = `<color=#FF6B6B>财运: ${playerData.fortune}</color>`;
        if (this._luckLabel) this._luckLabel.string = `<color=#4ECDC4>气运: ${playerData.luck}</color>`;
        if (this._creditLabel) this._creditLabel.string = `<color=#9B59B6>信用值: ${playerData.credit}</color>`;
        if (this._regionLabel) this._regionLabel.string = `<color=#3498DB>地域: ${playerData.region}</color>`;
        if (this._fameLabel) this._fameLabel.string = `<color=#87CEEB>名气: ${playerData.fame}</color>`;
        if (this._titleLabel) this._titleLabel.string = `<color=#F39C12>头衔: ${playerData.title}</color>`;

        this.updateWelfareLabels();
    }

    updateWelfareLabels() {
        if (!this.gameManager || !this.gameManager.playerData) return;
        const playerData = this.gameManager.playerData;
        if (this._welfareUnclaimedFameLabel) {
            this._welfareUnclaimedFameLabel.string = `<color=#FFA500>累计产出: ${playerData.unclaimedFame || 0} 名气</color>`;
        }
        this.updateWelfareClaimFameButton();
    }

    updateWelfareClaimFameButton() {
        if (!this._welfareClaimFameButton || !this.gameManager || !this.gameManager.playerData) return;
        const hasUnclaimed = this.gameManager.playerData.unclaimedFame > 0;
        const sprite = this._welfareClaimFameButton.getComponent(Sprite);
        if (sprite) sprite.color = hasUnclaimed ? new Color(255, 255, 255) : new Color(128, 128, 128);
        this._welfareClaimFameButton.interactable = hasUnclaimed;
    }

    // ========== 开始游戏 ==========

    onStartGameClick() {
        console.log("[UIController] onStartGameClick 被调用!");
        console.log("[UIController] _startGameConfirmPopup:", this._startGameConfirmPopup);
        if (this._startGameConfirmPopup) {
            console.log("[UIController] 激活 Windows 弹窗");
            this._startGameConfirmPopup.active = true;
        } else {
            console.log("[UIController] _startGameConfirmPopup 为 null!");
        }
        this.updateMultiplierLabel();
    }

    updateMultiplierLabel() {
        if (!this.gameManager) return;
        const multiplier = this.gameManager.selectedBringMultiplier;
        const amount = 1000 * multiplier;
        if (this._multiplierOnlyLabel) this._multiplierOnlyLabel.string = `<color=#FFFFFF>倍数: ${multiplier}</color>`;
        if (this._multiplierLabel) this._multiplierLabel.string = `<color=#FFFFFF>倍数: ${multiplier}x\n金额: ${amount}元</color>`;
        if (this._amountLabel) this._amountLabel.string = `<color=#FFD700>${amount}元</color>`;
    }

    onDecreaseMultiplier() {
        if (this.gameManager) {
            const current = this.gameManager.selectedBringMultiplier;
            this.gameManager.setBringMultiplier(current - 1);
        }
        this.updateMultiplierLabel();
    }

    onIncreaseMultiplier() {
        if (this.gameManager) {
            const current = this.gameManager.selectedBringMultiplier;
            this.gameManager.setBringMultiplier(current + 1);
        }
        this.updateMultiplierLabel();
    }

    onConfirmStart() {
        if (this.gameManager) this.gameManager.startGameDirectly();
        if (this._startGameConfirmPopup) this._startGameConfirmPopup.active = false;
        this.switchToGameMain();
    }

    onCancelStart() {
        if (this._startGameConfirmPopup) this._startGameConfirmPopup.active = false;
    }

    onClaimFameClick() {
        if (this.gameManager) {
            const result = this.gameManager.claimUnclaimedFame();
            if (result.success) this.updateAttributeLabels();
        }
    }

    donateToWelfare(projectId: string) {
        if (this.gameManager) {
            const success = this.gameManager.donateToPublicWelfare(projectId);
            if (success) this.updateAttributeLabels();
        }
    }

    // ========== GameMain ==========

    switchToGameMain() {
        console.log("[UIController] switchToGameMain() 被调用");
        if (this._menuBackground) this._menuBackground.active = false;
        if (this._gameMain) this._gameMain.active = true;
        this.updateTopBarLabels();
        this.refreshEventBoxFromLog();
    }

    updateTopBarLabels() {
        if (!this.gameManager || !this.gameManager.playerData || !this.gameManager.state) return;
        const state = this.gameManager.state;
        if (this._topBarLevelText) this._topBarLevelText.string = `<color=#FFFFFF>彩民等级: ${state.level}</color>`;
        if (this._topBarMoneyText) this._topBarMoneyText.string = `<color=#FFD700>金钱: ${state.money}</color>`;
        if (this._topBarLuckText) this._topBarLuckText.string = `<color=#4ECDC4>气运: ${state.luck}</color>`;
        if (this._topBarFortuneText) this._topBarFortuneText.string = `<color=#FF6B6B>财运: ${state.fortune}</color>`;
    }

    // ========== EventBox ==========

    addTestEventItems() {
        // 已迁移到场景编辑器，注释动态创建
        // if (!this._eventBoxContent) return;
        // this._eventBoxContent.removeAllChildren();
        // const testEvents = [
        //     "第1天 开始游戏",
        //     "恭喜！开局彩票中奖1000元！",
        //     "【小额中奖】你买的刮刮乐中了50元，小赚一笔！",
        //     "【财运提升】你最近手气不错，财运小幅提升！",
        //     "第2天 日常消费 -$12"
        // ];
        // for (const eventText of testEvents) {
        //     this.addEventItem(eventText);
        // }
    }

    addEventItem(text: string) {
        console.log("[UIController] addEventItem 被调用, text:", text);
        console.log("[UIController] _eventBoxContent:", this._eventBoxContent);
        console.log("[UIController] eventItemPrefab:", this.eventItemPrefab);

        if (!this._eventBoxContent) {
            console.warn("[UIController] _eventBoxContent 为空，无法添加事件项");
            return;
        }

        let eventItem: Node | null = null;

        if (this.eventItemPrefab) {
            eventItem = instantiate(this.eventItemPrefab);
        } else {
            console.warn("[UIController] eventItemPrefab 未设置，无法创建事件项");
            return;
        }

        if (eventItem) {
            console.log("[UIController] 创建事件项成功");
            eventItem.parent = this._eventBoxContent;
            this.setEventItemText(eventItem, text);
        }
    }

    private setEventItemText(itemNode: Node, text: string) {
        let richText = itemNode.getComponentInChildren(RichText, true);
        if (richText) { richText.string = text; return; }

        const spriteNode = itemNode.getChildByName("Sprite");
        if (spriteNode) {
            richText = spriteNode.getComponent(RichText);
            if (richText) { richText.string = text; return; }
        }

        const labelNode = itemNode.getChildByName("Label");
        if (labelNode) {
            richText = labelNode.getComponent(RichText);
            if (richText) { richText.string = text; return; }
        }

        const findRichText = (node: Node): RichText | null => {
            const rt = node.getComponent(RichText);
            if (rt) return rt;
            for (const child of node.children) {
                const found = findRichText(child);
                if (found) return found;
            }
            return null;
        };

        richText = findRichText(itemNode);
        if (richText) { richText.string = text; return; }

        console.warn("未找到 RichText 组件来设置文字:", text);
    }

    // ========== BottomBar ==========

    onNextDayClick() {
        if (!this.gameManager || !this.gameManager.state) return;
        this.gameManager.nextDay();
        this.updateTopBarLabels();
        this.refreshEventBoxFromLog();
    }

    onSkillClick() {
        console.log("[UIController] 技能按钮被点击");
        this.openCurrentSkillUI();
    }

    // 打开技能列表UI
    openCurrentSkillUI() {
        if (!this._currentSkillUI) {
            console.warn("[UIController] CurrentSkillUI 未初始化!");
            return;
        }
        
        // 刷新技能列表
        this.refreshCurrentSkillList();
        
        // 显示UI
        this._currentSkillUI.active = true;
    }

    // 关闭技能列表UI
    onCurrentSkillExitClick() {
        if (this._currentSkillUI) {
            this._currentSkillUI.active = false;
        }
    }

    // 刷新当前拥有的技能列表
    refreshCurrentSkillList() {
        console.log("[UIController] refreshCurrentSkillList 开始执行");
        console.log("[UIController] _currentSkillUI:", this._currentSkillUI);
        console.log("[UIController] _skillScrollContent:", this._skillScrollContent);
        console.log("[UIController] _skillItemPrefab:", this._skillItemPrefab);
        console.log("[UIController] gameManager:", this.gameManager);
        console.log("[UIController] gameManager.state:", this.gameManager?.state);
        
        if (!this._currentSkillUI) {
            console.warn("[UIController] CurrentSkillUI 未初始化!");
            return;
        }
        if (!this._skillScrollContent) {
            console.warn("[UIController] SkillScrollContent 未初始化!");
            return;
        }
        if (!this._skillItemPrefab) {
            console.warn("[UIController] SkillItemPrefab 未加载! 等待异步加载...");
            // 等待预制体加载
            const checkAndRefresh = () => {
                if (this._skillItemPrefab) {
                    this.doRefreshCurrentSkillList();
                } else {
                    // 预制体加载可能失败
                    console.warn("[UIController] SkillItemPrefab 加载失败!");
                }
            };
            // 延迟执行
            this.scheduleOnce(checkAndRefresh, 0.1);
            return;
        }

        this.doRefreshCurrentSkillList();
    }

    private doRefreshCurrentSkillList() {
        console.log("[UIController] doRefreshCurrentSkillList 开始");
        
        // 清空现有列表
        this._skillScrollContent!.removeAllChildren();

        const playerSkills = this.gameManager!.state.lotteryPBSkills;
        const skillConfigs = GameData.lotteryPBSkills;
        
        console.log("[UIController] playerSkills:", playerSkills);
        console.log("[UIController] skillConfigs keys:", Object.keys(skillConfigs));
        
        let itemCount = 0;
        // 遍历所有技能配置
        for (const skillKey in skillConfigs) {
            const currentLevel = playerSkills[skillKey] || 0;
            
            console.log(`[UIController] 技能 ${skillKey}: 等级 ${currentLevel}`);
            
            // 只显示已解锁的技能（等级 > 0）
            if (currentLevel <= 0) continue;
            
            const skillConfig = skillConfigs[skillKey];
            console.log(`[UIController] 创建技能项: ${skillConfig.name}`);
            
            // 创建技能项
            const skillItem = instantiate(this._skillItemPrefab!);
            skillItem.parent = this._skillScrollContent!;
            itemCount++;
            
            // 设置技能信息
            const nameLabel = skillItem.getChildByName('NameLabel');
            const desLabel = skillItem.getChildByName('DesLabel');
            const levelLabel = skillItem.getChildByName('LevelLabel');
            
            console.log(`[UIController] 节点查找: nameLabel=${!!nameLabel}, desLabel=${!!desLabel}, levelLabel=${!!levelLabel}`);
            
            if (nameLabel) {
                const label = nameLabel.getComponent(Label);
                if (label) label.string = skillConfig.name;
            }
            
            if (desLabel) {
                const label = desLabel.getComponent(Label);
                if (label) label.string = skillConfig.description;
            }
            
            if (levelLabel) {
                const label = levelLabel.getComponent(Label);
                if (label) label.string = `Lv.${currentLevel}`;
            }
        }
        
        console.log(`[UIController] 技能列表刷新完成，共创建 ${itemCount} 个技能项`);
    }

    onBagClick() {
        console.log("[UIController] 背包按钮被点击");
        // 打开背包界面
        this.openBackpackUI();
    }

    refreshEventBoxFromLog() {
        if (!this.gameManager || !this.gameManager.state) {
            console.warn("[UIController] gameManager 或 state 为空！");
            return;
        }
        if (!this._eventBoxContent) {
            console.warn("[UIController] eventBoxContent 为空！");
            return;
        }

        this._eventBoxContent.removeAllChildren();
        const eventLog = [...this.gameManager.state.eventLog].reverse();
        for (const logItem of eventLog) {
            this.addEventItem(logItem.text);
        }
    }

    // ========== 潘家园 ==========

    openPanjiayuanUI() {
        console.log("[UIController] openPanjiayuanUI() called");

        // 如果没有缓存，尝试重新获取
        if (!this._panjiayuanUI) {
            console.log("[UIController] _panjiayuanUI 为空，尝试重新获取");
            const menuRoot = this.node;
            // PanjiayuanUI 在 MenuRoot 下，而不是 MenuBackground 下
            this._panjiayuanUI = menuRoot.getChildByName('PanjiayuanUI');
            console.log("[UIController] 重新获取的 panjiayuanUI:", this._panjiayuanUI);

            // 重新获取子节点引用
            if (this._panjiayuanUI) {
                const closeButton = this._panjiayuanUI.getChildByName('CloseButton');
                if (closeButton) this._panjiayuanCloseButton = closeButton.getComponent(Button);
                const beginButton = this._panjiayuanUI.getChildByName('BeginButton');
                if (beginButton) this._panjiayuanBeginButton = beginButton.getComponent(Button);
                const stallScrollView = this._panjiayuanUI.getChildByName('StallScrollView');
                if (stallScrollView) {
                    const view = stallScrollView.getChildByName('view');
                    if (view) {
                        const content = view.getChildByName('content');
                        if (content) this._panjiayuanContent = content;
                    }
                }

                // ---- 砍价UI (BargainUI) ----
                const bargainUI = this._panjiayuanUI.getChildByName('BargainUI');
                if (bargainUI) {
                    this._bargainUI = bargainUI;
                    const itemNameLabel = bargainUI.getChildByName('BargainItemNameLabel');
                    if (itemNameLabel) this._bargainItemNameLabel = itemNameLabel.getComponent(Label);
                    const itemIconNode = bargainUI.getChildByName('BargainItemIcon');
                    if (itemIconNode) this._bargainItemIconSprite = itemIconNode.getComponent(Sprite);
                    const priceLabel = bargainUI.getChildByName('BargainPriceLabel');
                    if (priceLabel) this._bargainPriceLabel = priceLabel.getComponent(Label);
                    const personalityLabel = bargainUI.getChildByName('BargainPersonalityLabel');
                    if (personalityLabel) this._bargainPersonalityLabel = personalityLabel.getComponent(Label);
                    const mentalStateLabel = bargainUI.getChildByName('BargainMentalStateLabel');
                    if (mentalStateLabel) this._bargainMentalStateLabel = mentalStateLabel.getComponent(RichText);
                    const lightButton = bargainUI.getChildByName('BargainLightButton');
                    if (lightButton) this._bargainLightButton = lightButton.getComponent(Button);
                    const heavyButton = bargainUI.getChildByName('BargainHeavyButton');
                    if (heavyButton) this._bargainHeavyButton = heavyButton.getComponent(Button);
                    const pierceButton = bargainUI.getChildByName('BargainPierceButton');
                    if (pierceButton) this._bargainPierceButton = pierceButton.getComponent(Button);
                    const confirmButton = bargainUI.getChildByName('BargainConfirmButton');
                    if (confirmButton) this._bargainConfirmButton = confirmButton.getComponent(Button);
                    const leaveButton = bargainUI.getChildByName('BargainLeaveButton');
                    if (leaveButton) this._bargainLeaveButton = leaveButton.getComponent(Button);
                }
            } else {
                console.error("[UIController] menuRoot 下找不到 PanjiayuanUI!");
            }
        }

        if (this._panjiayuanUI) {
            this._panjiayuanUI.active = true;

            // 确保介绍页元素可见，砍价UI隐藏
            const beginBtn = this._panjiayuanUI.getChildByName('BeginButton');
            if (beginBtn) beginBtn.active = true;
            const title = this._panjiayuanUI.getChildByName('Title');
            if (title) title.active = true;
            const moneyLabel = this._panjiayuanUI.getChildByName('MoneyLabel');
            if (moneyLabel) moneyLabel.active = true;
            if (this._bargainUI) this._bargainUI.active = false;

            this.refreshPanjiayuanUI();
        } else {
            console.error("[UIController] panjiayuanUI is null!");
        }
    }

    closePanjiayuanUI() {
        if (this._panjiayuanUI) this._panjiayuanUI.active = false;
    }

    onPanjiayuanCloseClick() {
        if (this.gameManager) {
            this.gameManager.leaveTreasureHunt();
        }
        this.closePanjiayuanUI();
        this.updateTopBarLabels();
        this.refreshEventBoxFromLog();
    }

    onPanjiayuanBeginClick() {
        console.log("[UIController] onPanjiayuanBeginClick 被点击");
        // 调用 GameManager 处理开始淘宝逻辑
        if (this.gameManager) {
            this.gameManager.processTreasureHuntChoice('look_casually');
            console.log("[UIController] processTreasureHuntChoice 执行后, gameState:", this.gameManager.gameState);
            // 刷新砍价界面
            this.refreshPanjiayuanBargainUI();
        } else {
            console.error("[UIController] gameManager 为空!");
        }
    }

    refreshPanjiayuanUI() {
        this.updatePanjiayuanMoneyLabel();
        this.generateStallItems();
    }

    updatePanjiayuanMoneyLabel() {
        if (!this.gameManager || !this.gameManager.state || !this._panjiayuanUI) return;
        const moneyLabelNode = this._panjiayuanUI.getChildByName("MoneyLabel");
        if (moneyLabelNode) {
            const richText = moneyLabelNode.getComponent(RichText);
            if (richText) richText.string = `<color=#FFD700>金钱: ${this.gameManager.state.money}</color>`;
        }
    }

    generateStallItems() {
        if (!this._panjiayuanContent) return;
        this._panjiayuanContent.removeAllChildren();
        for (let i = 0; i < 6; i++) {
            this.createStallItem(i);
        }
    }

    private createStallItem(index: number) {
        // 已迁移到场景编辑器，注释动态创建
        // if (!this._panjiayuanContent) return;
        // let stallItem: Node | null = null;
        // if (this.stallItemPrefab) {
        //     stallItem = instantiate(this.stallItemPrefab);
        // } else {
        //     stallItem = new Node("StallItem_" + index);
        //     const uiTransform = stallItem.addComponent(UITransform);
        //     uiTransform.setContentSize(180, 180);
        //     const sprite = stallItem.addComponent(Sprite);
        //     sprite.color = new Color(139, 69, 19, 200);
        //     stallItem.addComponent(Button);
        //     const labelNode = new Node("Label");
        //     labelNode.parent = stallItem;
        //     const labelTransform = labelNode.addComponent(UITransform);
        //     labelTransform.setContentSize(160, 40);
        //     const richText = labelNode.addComponent(RichText);
        //     richText.string = `<color=#FFFFFF>摊位 ${index + 1}</color>`;
        //     richText.fontSize = 24;
        // }
        // if (stallItem) {
        //     stallItem.parent = this._panjiayuanContent;
        //     const button = stallItem.getComponent(Button);
        //     if (button) {
        //         button.node.on(Button.EventType.CLICK, () => {
        //             this.onStallItemClick(index);
        //         }, this);
        //     }
        // }
    }

    onStallItemClick(index: number) {
        console.log("摊位", index + 1, "被点击");
        if (this.gameManager && this.gameManager.gameState === GameData.GAME_STATES.TREASURE_HUNT) {
            this.gameManager.processTreasureHuntChoice('look_casually');
        }
    }

    // ========== 砍价 ==========

    refreshPanjiayuanBargainUI() {
        console.log("[UIController] refreshPanjiayuanBargainUI 被调用");
        console.log("[UIController] treasureHuntBargainState:", this.gameManager?.treasureHuntBargainState);
        console.log("[UIController] _bargainUI:", this._bargainUI);

        if (!this.gameManager || !this.gameManager.treasureHuntBargainState) {
            console.log("[UIController] treasureHuntBargainState 为空，隐藏 BargainUI");
            if (this._bargainUI) this._bargainUI.active = false;
            return;
        }

        // 隐藏介绍页元素，显示砍价UI
        if (this._panjiayuanUI) {
            const beginBtn = this._panjiayuanUI.getChildByName('BeginButton');
            if (beginBtn) beginBtn.active = false;
            const title = this._panjiayuanUI.getChildByName('Title');
            if (title) title.active = false;
            const moneyLabel = this._panjiayuanUI.getChildByName('MoneyLabel');
            if (moneyLabel) moneyLabel.active = false;
        }

        if (this._bargainUI) this._bargainUI.active = true;

        const state = this.gameManager.treasureHuntBargainState;

        if (this._bargainItemNameLabel && state.itemConfig) {
            this._bargainItemNameLabel.string = `【${state.itemConfig.name}】`;
        }
        // 加载道具图标 - 使用 UUID + @f9941 加载 SpriteFrame
        console.log(`[UIController] 准备加载道具图标: ${state.itemConfig.name}, uuid: ${state.itemConfig.uuid}`);
        if (this._bargainItemIconSprite && state.itemConfig && state.itemConfig.uuid) {
            // @f9941 表示 SpriteFrame 类型
            const uuid = state.itemConfig.uuid + '@f9941';
            console.log(`[UIController] 使用SpriteFrame UUID加载: ${uuid}`);
            
            assetManager.loadAny({ uuid: uuid }, (err: any, asset: any) => {
                console.log(`[UIController] loadAny回调, err:`, err, 'asset type:', asset?.constructor?.name);
                if (err) {
                    console.warn(`[UIController] loadAny失败: ${uuid}`, err.message || err);
                    return;
                }
                // asset 可能是 SpriteFrame 或其他类型
                if (this._bargainItemIconSprite && asset) {
                    if (asset instanceof SpriteFrame) {
                        this._bargainItemIconSprite.spriteFrame = asset;
                        console.log(`[UIController] 道具图标设置成功: ${state.itemConfig.name}`);
                    } else {
                        console.warn(`[UIController] 加载的资源不是SpriteFrame: ${asset.constructor?.name}`);
                    }
                }
            });
        } else {
            console.warn(`[UIController] 无法加载图标: ${!!this._bargainItemIconSprite}, ${!!state.itemConfig}, uuid=${state.itemConfig?.uuid}`);
        }
        if (this._bargainPriceLabel) {
            this._bargainPriceLabel.string = `当前价格: ${state.currentPrice}元`;
        }
        if (this._bargainPersonalityLabel) {
            const personalities = ['老实人', '奸商', '爽快人', '执拗人'];
            const personalityName = personalities[Math.floor(Math.random() * personalities.length)];
            this._bargainPersonalityLabel.string = `摊主: ${personalityName}`;
        }
        if (this._bargainMentalStateLabel) {
            const mentalStates: { [key: string]: string } = {
                'relaxed': '<color=#00FF00>😄</c> 轻松写意',
                'thinking': '<color=#FFFF00>🤔</c> 沉吟不语',
                'nervous': '<color=#FFA500>😰</c> 冷汗直流',
                'angry': '<color=#FF0000>😡</c> 怒不可遏'
            };
            this._bargainMentalStateLabel.string = mentalStates[state.mentalState] || state.mentalState;
        }

        this.updateBargainButtons();
    }

    // 回退加载方法：当 UUID 加载失败时使用路径加载
    private loadItemIconFallback(iconPath: string) {
        if (!this._bargainItemIconSprite || !iconPath) return;
        
        assetManager.resources.load(iconPath, SpriteFrame, (err: any, spriteFrame: SpriteFrame | null) => {
            if (err) {
                console.warn(`[UIController] 回退加载也失败: ${iconPath}`, err.message || err);
                return;
            }
            console.log(`[UIController] 回退加载成功: ${iconPath}`);
            if (this._bargainItemIconSprite && spriteFrame) {
                this._bargainItemIconSprite.spriteFrame = spriteFrame;
            }
        });
    }

    private updateBargainButtons() {
        if (!this.gameManager || !this.gameManager.treasureHuntBargainState) return;
        const state = this.gameManager.treasureHuntBargainState;

        // 如果已经谈崩，禁用所有砍价按钮，只保留确认和离开
        if (state.talkBroken) {
            if (this._bargainLightButton) this._bargainLightButton.interactable = false;
            if (this._bargainHeavyButton) this._bargainHeavyButton.interactable = false;
            if (this._bargainPierceButton) this._bargainPierceButton.interactable = false;
            return;
        }

        if (this._bargainPierceButton) {
            this._bargainPierceButton.interactable = (state.mentalState === 'nervous');
        }
        const hasPatience = state.patience > 0;
        if (this._bargainLightButton) this._bargainLightButton.interactable = hasPatience;
        if (this._bargainHeavyButton) this._bargainHeavyButton.interactable = hasPatience;
    }

    onBargainLightClick() { this.executeBargain('light'); }
    onBargainHeavyClick() { this.executeBargain('heavy'); }
    onBargainPierceClick() { this.executeBargain('pierce'); }

    private executeBargain(type: 'light' | 'heavy' | 'pierce') {
        if (!this.gameManager) return;
        const result = this.gameManager.executeBargain(type);
        
        // 谈崩但可原价购买（talkBroken=true）时，不关闭UI，让玩家选择
        if (!result.success && result.talkBroken) {
            // 谈崩但可原价购买，刷新UI显示原价
            this.refreshPanjiayuanBargainUI();
        } else if (!result.success && result.message.includes('谈崩')) {
            // 正常谈崩，关闭UI
            this.closePanjiayuanUI();
            this.updateTopBarLabels();
            this.refreshEventBoxFromLog();
        } else {
            this.refreshPanjiayuanBargainUI();
        }
    }

    onBargainConfirmClick() {
        if (!this.gameManager) return;
        const result = this.gameManager.confirmPurchase();
        if (result.success) {
            this.closePanjiayuanUI();
            this.updateTopBarLabels();
            this.refreshEventBoxFromLog();
        } else {
            console.warn("购买失败:", result.message);
        }
    }

    onBargainLeaveClick() {
        if (!this.gameManager) return;
        this.gameManager.leaveBargain();
        this.closePanjiayuanUI();
        this.updateTopBarLabels();
        this.refreshEventBoxFromLog();
    }

    // ========== 彩票选择 ==========

    onBtn5Click() {
        console.log("[UIController] onBtn5Click 被调用");
        if (!this.gameManager) {
            console.warn("[UIController] gameManager 为空");
            return;
        }

        // 确保 state 存在
        if (!this.gameManager.state) {
            console.warn("[UIController] gameManager.state 为空，初始化 state");
            this.gameManager.state = JSON.parse(JSON.stringify(GameData.initialState));
        }

        const config = GameData.lotteries[5];
        if (!config) {
            console.warn("[UIController] 找不到5元彩票配置");
            return;
        }
        console.log("[UIController] 生成5元彩票:", config);
        const lottery = this.gameManager.generateLottery(config);
        lottery.price = 5;
        this.gameManager.state.currentLottery = lottery;

        // 打开 LotteryScratchUI（父节点 LotteryUI 会在 openLotteryScratchUI 中自动激活）
        this.openLotteryScratchUI();
    }

    // ========== 彩票刮奖 ==========

    openLotteryScratchUI() {
        console.log("[UIController] openLotteryScratchUI 被调用");
        console.log("[UIController] _lotteryScratchUI:", this._lotteryScratchUI);
        console.log("[UIController] _lotteryGridContainer:", this._lotteryGridContainer);
        console.log("[UIController] lotteryCellPrefab:", this.lotteryCellPrefab);
        if (!this._lotteryScratchUI) {
            console.warn("[UIController] _lotteryScratchUI 为空!");
            return;
        }
        // 确保父节点 LotteryUI 也是激活状态
        if (this._lotteryUI) this._lotteryUI.active = true;
        this._lotteryScratchUI.active = true;
        this.renderLotteryScratch();
    }

    closeLotteryScratchUI() {
        if (!this._lotteryScratchUI) return;
        this._lotteryScratchUI.active = false;
        this.clearLotteryCells();
    }

    private clearLotteryCells() {
        // 不再销毁节点，只是重置显示
        // 格子节点已在场景中创建好
        this.lotteryCellNodes = [];
    }

    renderLotteryScratch() {
        console.log("[UIController] renderLotteryScratch 被调用");
        if (!this.gameManager || !this._lotteryScratchUI) {
            console.warn("[UIController] gameManager:", this.gameManager, "_lotteryScratchUI:", this._lotteryScratchUI);
            return;
        }
        const lottery = this.gameManager.state.currentLottery;
        console.log("[UIController] currentLottery:", lottery);
        if (!lottery) return;

        if (this._lotteryTitleLabel) this._lotteryTitleLabel.string = '五元幸运5';
        if (this._lotterySubtitleLabel) this._lotterySubtitleLabel.string = '匹配号码即中奖，奖金兼中兼得';

        this.clearLotteryCells();

        if (lottery.type === 'numberMatch') {
            this.renderNumberMatchGrid(lottery);
        }

        this.updateLotteryResultLabel();
    }

    private renderNumberMatchGrid(lottery: GameData.LotteryTicket) {
        if (!this._lotteryGridContainer) return;

        const cells = lottery.grid;
        if (!cells || cells.length === 0) return;

        // 使用场景中已有的格子节点
        const existingCells = this._lotteryGridContainer.children;
        console.log("[UIController] 已有格子数量:", existingCells.length, "需要:", cells.length);

        for (let i = 0; i < cells.length; i++) {
            const cellData = cells[i];
            const cellNode = existingCells[i];
            if (!cellNode) {
                console.warn("[UIController] 第", i, "个格子节点不存在");
                continue;
            }
            this.updateLotteryCellDisplay(cellNode, cellData, i);

            const button = cellNode.getComponent(Button);
            if (button) {
                // 移除旧事件监听器，重新绑定
                button.node.off(Button.EventType.CLICK);
                button.node.on(Button.EventType.CLICK, () => {
                    this.onLotteryCellClick(i);
                }, this);
            }
        }
    }

    private updateLotteryCellDisplay(cellNode: Node, cellData: GameData.NumberMatchCell, index: number) {
        const labelNode = cellNode.getChildByName('Label');
        const label = labelNode?.getComponent(Label);

        if (label) {
            if (cellData.scratched) {
                if (cellData.isWinningNumber) {
                    label.string = `${cellData.value}`;
                    label.color = new Color(255, 215, 0); // 金色
                } else if (cellData.isWin) {
                    label.string = `${cellData.value}`;
                    label.color = new Color(0, 255, 0); // 绿色
                } else {
                    label.string = `${cellData.value}`;
                    label.color = new Color(255, 255, 255); // 白色
                }
            } else {
                label.string = `?`;
                label.color = new Color(204, 204, 204); // 灰色
            }
        }

        const sprite = cellNode.getComponent(Sprite);
        if (sprite) {
            if (cellData.scratched) {
                if (cellData.isWinningNumber) sprite.color = new Color(139, 117, 0, 255);
                else if (cellData.isWin) sprite.color = new Color(0, 100, 0, 255);
                else sprite.color = new Color(60, 60, 60, 255);
            } else {
                sprite.color = new Color(100, 100, 100, 255);
            }
        }

        const button = cellNode.getComponent(Button);
        if (button) button.interactable = !cellData.scratched;
    }

    private updateLotteryResultLabel() {
        if (!this._lotteryResultLabel || !this.gameManager) return;
        const lottery = this.gameManager.state.currentLottery;
        if (!lottery) return;

        if (lottery.scratched >= lottery.grid.length) {
            if (lottery.totalWin > 0) {
                this._lotteryResultLabel.string = `恭喜中奖！共获得 ${lottery.totalWin} 元！`;
            } else {
                this._lotteryResultLabel.string = '很遗憾，未中奖';
            }
        } else {
            this._lotteryResultLabel.string = '点击格子刮开彩票';
        }
    }

    onLotteryCellClick(index: number) {
        if (!this.gameManager) return;
        const lottery = this.gameManager.state.currentLottery;
        if (!lottery) return;

        this.gameManager.scratchCell(lottery, index);
        this.refreshLotteryCell(index);
        this.updateLotteryResultLabel();

        if (lottery.scratched >= lottery.grid.length) {
            this.updateLotteryButtonsState();
        }
    }

    private refreshLotteryCell(index: number) {
        if (!this._lotteryGridContainer) return;

        const existingCells = this._lotteryGridContainer.children;
        if (index < 0 || index >= existingCells.length) return;

        const cellNode = existingCells[index];
        const lottery = this.gameManager?.state.currentLottery;
        if (!lottery || lottery.type !== 'numberMatch') return;

        const cellData = lottery.grid[index];
        this.updateLotteryCellDisplay(cellNode, cellData, index);
    }

    onScratchAllClick() {
        if (!this.gameManager) return;
        const lottery = this.gameManager.state.currentLottery;
        if (!lottery) return;

        this.gameManager.scratchAll(lottery);
        this.renderLotteryScratch();
        this.updateLotteryButtonsState();
    }

    onClaimPrizeClick() {
        if (!this.gameManager) return;
        this.gameManager.claimPrize();
        this.closeLotteryScratchUI();
        this.updateTopBarLabels();
    }

    private updateLotteryButtonsState() {
        if (!this.gameManager) return;
        const lottery = this.gameManager.state.currentLottery;
        if (!lottery) return;

        const isAllScratched = lottery.scratched >= lottery.grid.length;
        if (this._scratchAllButton) this._scratchAllButton.interactable = !isAllScratched;
        if (this._claimPrizeButton) this._claimPrizeButton.interactable = isAllScratched && lottery.totalWin > 0;
    }

    // ========== 升级技能 ==========

    onSkillSelect(index: number) {
        console.log("[UIController] 选择了技能:", index);
        if (this.gameManager) {
            this.gameManager.selectAndUpgradeSkill(index);
            this.closeLevelUpSkillUI();
            this.updateTopBarLabels();
            this.refreshEventBoxFromLog();
        }
    }

    // ========== 选择事件 ==========

    onChoiceOptionA() {
        console.log("[UIController] 选择了选项A");
        if (this.gameManager) {
            this.gameManager.selectChoiceOption('A');
            this.updateTopBarLabels();
            this.refreshEventBoxFromLog();
        }
    }

    onChoiceOptionB() {
        console.log("[UIController] 选择了选项B");
        if (this.gameManager) {
            this.gameManager.selectChoiceOption('B');
            this.updateTopBarLabels();
            this.refreshEventBoxFromLog();
        }
    }

    // ========== 彩票PK UI ==========

    openLotteryPKUI(phase: 'intro' | 'grid' | 'result') {
        console.log("[UIController] openLotteryPKUI 被调用, phase:", phase);
        if (!this._lotteryPKUI) {
            console.warn("[UIController] _lotteryPKUI 为空!");
            return;
        }
        this._lotteryPKUI.active = true;

        if (this._pkIntroPanel) this._pkIntroPanel.active = phase === 'intro';
        if (this._pkGridPanel) this._pkGridPanel.active = phase === 'grid';
        if (this._pkResultPanel) this._pkResultPanel.active = phase === 'result';

        if (phase === 'intro') {
            this.refreshPKIntroUI();
        } else if (phase === 'grid') {
            // 进入网格阶段时，先清空技能日志显示
            this.updatePKSkillScrollView([]);
            this.refreshPKGridUI();
        } else if (phase === 'result') {
            this.refreshPKResultUI();
        }
    }

    closeLotteryPKUI() {
        if (this._lotteryPKUI) this._lotteryPKUI.active = false;
    }

    // ========== 选择事件 UI ==========

    // 格式化效果预览文本，如：（金钱-5%，财运+10）
    private formatEffectsPreview(effects: any): string {
        const attrNames: { [key: string]: string } = {
            money: '金钱', fortune: '财运', luck: '气运',
            will: '意志', health: '健康', exp: '经验',
            mood: '心情', credit: '信用', fame: '名气'
        };
        const parts: string[] = [];
        for (const attr in effects) {
            const val = effects[attr];
            if (val === 0 || attr === 'item') continue;
            if (attr.endsWith('_percent')) {
                const baseAttr = attr.replace('_percent', '');
                const name = attrNames[baseAttr] || baseAttr;
                const sign = val > 0 ? '+' : '';
                parts.push(name + sign + val + '%');
            } else {
                const name = attrNames[attr] || attr;
                const sign = val > 0 ? '+' : '';
                parts.push(name + sign + val);
            }
        }
        if (effects.item) {
            const itemConfig = GameData.items?.[effects.item];
            if (itemConfig) parts.push('获得【' + itemConfig.name + '】');
        }
        return parts.length > 0 ? '（' + parts.join('，') + '）' : '';
    }

    openChoiceEventUI() {
        if (!this._choiceEventUI) {
            console.warn("[UIController] _choiceEventUI 为空!");
            return;
        }

        // UI节点已通过MCP创建，直接显示
        this._choiceEventUI.active = true;

        // 从 GameManager 获取当前选择事件并更新 UI
        if (this.gameManager && this.gameManager.choiceEventState) {
            const event = this.gameManager.choiceEventState.event;

            // 更新标题
            if (this._choiceEventTitleLabel) {
                this._choiceEventTitleLabel.string = event.title;
            }

            // 更新选项文本（附带效果预览）
            if (this._choiceEventOptionALabel) {
                this._choiceEventOptionALabel.string = event.optionA.text + this.formatEffectsPreview(event.optionA.effects);
            }
            if (this._choiceEventOptionBLabel) {
                this._choiceEventOptionBLabel.string = event.optionB.text + this.formatEffectsPreview(event.optionB.effects);
            }

            // 更新描述
            if (this._choiceEventDescLabel) {
                this._choiceEventDescLabel.string = '请做出你的选择';
            }

            console.log("[UIController] 选择事件UI已打开:", event.title);
        }
    }

    closeChoiceEventUI() {
        if (this._choiceEventUI) {
            this._choiceEventUI.active = false;
        }
    }

    openLevelUpSkillUI() {
        if (!this._levelUpSkillUI) {
            console.warn("[UIController] _levelUpSkillUI 为空!");
            return;
        }

        // 确保在最上层显示（避免被其他UI遮挡）
        const parent = this._levelUpSkillUI.parent;
        if (parent) {
            this._levelUpSkillUI.setSiblingIndex(parent.children.length - 1);
        }

        this._levelUpSkillUI.active = true;

        // 刷新技能按钮文本
        if (this.gameManager && this.gameManager.upgrading) {
            const keys = this.gameManager.upgrading.availableSkillKeys;
            const labels = [this._skillLabel1, this._skillLabel2, this._skillLabel3];
            for (let i = 0; i < 3; i++) {
                if (labels[i] && keys[i]) {
                    const config = GameData.lotteryPBSkills[keys[i]];
                    const currentLevel = this.gameManager.state?.lotteryPBSkills?.[keys[i]] || 0;
                    if (config) {
                        const levelText = currentLevel === 0 ? '未解锁' : ('Lv.' + currentLevel);
                        labels[i]!.string = config.name + '\n' + levelText + ' → Lv.' + (currentLevel + 1) + '\n' + config.description;
                    }
                }
            }
        }
        console.log("[UIController] 升级技能UI已打开");
    }

    closeLevelUpSkillUI() {
        if (this._levelUpSkillUI) {
            this._levelUpSkillUI.active = false;
        }
    }

    refreshPKIntroUI() {
        if (!this.gameManager || !this.gameManager.lotteryPKState) return;
        const state = this.gameManager.lotteryPKState;

        if (this._pkTitleLabel) {
            this._pkTitleLabel.string = '彩票PK挑战！';
        }
        if (this._pkOpponentNameLabel) {
            this._pkOpponentNameLabel.string = `对手: ${state.opponent.name}`;
        }
        if (this._pkOpponentLuckLabel) {
            this._pkOpponentLuckLabel.string = `气运: ${state.opponentLuck}`;
        }
        if (this._pkRulesLabel) {
            this._pkRulesLabel.string = '玩法规则：\n· 16个格子的彩票\n· 你和对手轮流选择格子\n· 井字棋连线加成！\n· 3连x1.2, 4连x1.5, 可叠加！';
        }
    }

    /**
     * 更新彩票PK技能效果滚动视图
     * @param skillLogs 技能日志数组
     */
    private updatePKSkillScrollView(skillLogs: string[]) {
        if (!this._pkSkillScrollContent) {
            console.warn("[UIController] _pkSkillScrollContent 为空!");
            return;
        }

        // 清空现有内容
        const existingItems = this._pkSkillScrollContent.children;
        for (let i = existingItems.length - 1; i >= 0; i--) {
            existingItems[i].destroy();
        }

        // 添加技能日志项
        for (const log of skillLogs) {
            this.addPKSkillLogItem(log);
        }

        // 如果有内容，自动滚动到底部显示最新日志
        if (this._pkSkillScrollView) {
            const scrollView = this._pkSkillScrollView.getComponent(ScrollView);
            if (scrollView) {
                // 延迟一帧确保内容已添加
                this.scheduleOnce(() => {
                    scrollView.scrollToBottom(0.1);
                }, 0);
            }
        }
    }

    /**
     * 添加单条技能日志项
     * @param logText 日志文本
     */
    private addPKSkillLogItem(logText: string) {
        if (!this._pkSkillScrollContent) return;

        // 创建日志项节点
        const logItem = new Node('SkillLogItem');
        const transform = logItem.addComponent(UITransform);
        transform.setContentSize(200, 24);

        // 添加背景
        const bg = logItem.addComponent(Sprite);
        bg.type = Sprite.Type.SLICED;
        bg.color = new Color(80, 80, 80, 180);

        // 添加文本
        const label = logItem.addComponent(Label);
        label.string = logText;
        label.fontSize = 14;
        label.color = new Color(255, 255, 200);
        label.horizontalAlign = 0; // LEFT
        label.verticalAlign = 1; // CENTER
        label.overflow = Label.Overflow.CLAMP;

        // 设置锚点和位置（通过 UITransform）
        const itemTransform = logItem.getComponent(UITransform);
        if (itemTransform) {
            itemTransform.setAnchorPoint(0.5, 0.5);
        }
        const itemCount = this._pkSkillScrollContent.children.length;
        logItem.setPosition(0, -itemCount * 24 - 12, 0);

        // 添加到 content
        this._pkSkillScrollContent.addChild(logItem);
    }

    refreshPKGridUI() {
        if (!this.gameManager || !this.gameManager.lotteryPKState) return;
        const state = this.gameManager.lotteryPKState;

        // 更新标题
        if (this._pkGridTitleLabel) {
            this._pkGridTitleLabel.string = '16格彩票PK';
        }

        // 更新回合提示
        if (this._pkTurnLabel) {
            this._pkTurnLabel.string = state.currentTurn === 'player' ? '轮到你了！' : '对手正在选择...';
        }

        // 更新技能日志 - 同时更新标签和滚动视图
        if (this._pkSkillLogLabel) {
            this._pkSkillLogLabel.string = state.skillLog.length > 0 ? '技能触发' : '技能触发';
        }
        
        // 更新技能效果滚动视图
        this.updatePKSkillScrollView(state.skillLog);

        // 计算双方实时分数
        let playerScore = 0;
        for (const idx of state.playerSelectedIndices) {
            playerScore += state.grid[idx].prize;
        }
        let opponentScore = 0;
        for (const idx of state.opponentSelectedIndices) {
            opponentScore += state.grid[idx].prize;
        }

        if (this._pkPlayerScoreLabel) {
            this._pkPlayerScoreLabel.string = `你: $${playerScore}`;
        }
        if (this._pkOpponentScoreLabel) {
            this._pkOpponentScoreLabel.string = `${state.opponent.name}: $${opponentScore}`;
        }

        // 更新共享网格格子显示（16个格子）
        for (let i = 0; i < 16; i++) {
            const cellNode = this._pkGridCells[i];
            if (!cellNode) continue;

            const isPlayerSelected = state.playerSelectedIndices.includes(i);
            const isOpponentSelected = state.opponentSelectedIndices.includes(i);
            const isAvailable = !isPlayerSelected && !isOpponentSelected;
            const gridData = state.grid[i];

            // 获取 Label 显示奖金
            let label = cellNode.getComponentInChildren(Label);
            if (!label) {
                const labelNode = cellNode.getChildByName('Label');
                if (labelNode) label = labelNode.getComponent(Label);
            }

            if (label) {
                if ((isPlayerSelected || isOpponentSelected) && gridData) {
                    label.string = `$${gridData.prize}`;
                    label.color = new Color(255, 255, 255);
                } else if (isAvailable) {
                    // 未选择的格子：检查精准选择技能
                    const preciseSelectLevel = this.gameManager?.state?.lotteryPBSkills['pb_precise_select'] || 0;
                    if (preciseSelectLevel > 0 && gridData) {
                        const skillConfig = GameData.lotteryPBSkills['pb_precise_select'];
                        const precision = skillConfig.effects[preciseSelectLevel - 1];
                        
                        if (precision === 'exact') {
                            // 3级：显示精确值
                            label.string = `$${gridData.prize}`;
                            label.color = new Color(200, 255, 200); // 浅绿色
                        } else {
                            // 1-2级：显示范围
                            const prize = gridData.prize;
                            const range = precision; // 3或5
                            const low = Math.max(0, prize - range);
                            const high = prize + range;
                            label.string = `$${low}-${high}`;
                            label.color = new Color(255, 255, 200); // 浅黄色
                        }
                    } else {
                        label.string = '?';
                        label.color = new Color(200, 200, 200);
                    }
                }
            }

            const button = cellNode.getComponent(Button);
            if (button) {
                button.interactable = isAvailable && state.currentTurn === 'player';
            }

            const sprite = cellNode.getComponent(Sprite);
            if (sprite) {
                if (isPlayerSelected) {
                    sprite.color = new Color(255, 215, 0); // 金色表示玩家已开
                } else if (isOpponentSelected) {
                    sprite.color = new Color(255, 100, 100); // 红色表示对手已开
                } else {
                    sprite.color = new Color(100, 100, 100); // 灰色表示可点
                }
            }
        }
    }

    refreshPKResultUI() {
        if (!this.gameManager || !this.gameManager.lotteryPKState) return;
        const state = this.gameManager.lotteryPKState;
        const r = state.result;
        if (!r) return;

        const oppName = r.opponentName || state.opponent.name;

        // 结果标题
        if (this._pkResultTitleLabel) {
            this._pkResultTitleLabel.string = r.winner === 'player' ? '恭喜获胜！' : r.winner === 'draw' ? '平局！' : '很遗憾...';
        }

        // 玩家计算
        if (this._pkPlayerCalcTitleLabel) this._pkPlayerCalcTitleLabel.string = '—— 你的计算 ——';
        if (this._pkPlayerBasePrizeLabel) this._pkPlayerBasePrizeLabel.string = `奖票奖金: $${r.playerBasePrize || 0}`;
        if (this._pkPlayerLineMultLabel) this._pkPlayerLineMultLabel.string = `连线倍数: x${(r.playerLineMultiplier || 1).toFixed(2)}`;
        if (this._pkPlayerFortuneBonusLabel) this._pkPlayerFortuneBonusLabel.string = `财运奖励: $${r.playerFortunePart || 0}`;
        if (this._pkPlayerLuckBonusLabel) this._pkPlayerLuckBonusLabel.string = `气运奖励: $${r.playerLuckPart || 0}`;
        if (this._pkPlayerFinalLabel) this._pkPlayerFinalLabel.string = `最终奖金: $${r.playerFinal || 0}`;

        // VS
        if (this._pkVSLabel) this._pkVSLabel.string = 'VS';

        // 对手计算
        if (this._pkOppCalcTitleLabel) this._pkOppCalcTitleLabel.string = `—— ${oppName}计算 ——`;
        if (this._pkOppBasePrizeLabel) this._pkOppBasePrizeLabel.string = `奖票奖金: $${r.opponentBasePrize || 0}`;
        if (this._pkOppLineMultLabel) this._pkOppLineMultLabel.string = `连线倍数: x${(r.opponentLineMultiplier || 1).toFixed(2)}`;
        if (this._pkOppFortuneBonusLabel) this._pkOppFortuneBonusLabel.string = `财运奖励: $${r.opponentFortunePart || 0}`;
        if (this._pkOppLuckBonusLabel) this._pkOppLuckBonusLabel.string = `气运奖励: $${r.opponentLuckPart || 0}`;
        if (this._pkOppFinalLabel) this._pkOppFinalLabel.string = `最终奖金: $${r.opponentFinal || 0}`;

        // 汇总
        if (this._pkSummaryResultLabel) {
            this._pkSummaryResultLabel.string = r.winner === 'player' ? '恭喜你获胜！' : r.winner === 'draw' ? '平局！' : '很遗憾，你输了';
        }
        if (this._pkTotalPoolLabel) this._pkTotalPoolLabel.string = `最终奖励池: $${r.totalPool || 0}`;
        if (this._pkLotteryPrizeLabel) this._pkLotteryPrizeLabel.string = `彩票奖金: $${r.lotteryPrize || 0}`;
        if (this._pkFortuneBonusLabel) this._pkFortuneBonusLabel.string = `财运加成: +$${r.fortuneBonus || 0}`;
        if (this._pkFinalRewardLabel) {
            this._pkFinalRewardLabel.string = r.winner === 'player' ? `你获得: +$${r.finalMoneyChange}` : '你获得: $0';
        }
    }

    onPKAcceptClick() {
        if (this.gameManager) {
            this.gameManager.acceptPKChallenge();
        }
    }

    onPKRefuseClick() {
        if (this.gameManager) {
            this.gameManager.refusePKChallenge();
        }
        this.closeLotteryPKUI();
    }

    onPKCellClick(index: number) {
        if (!this.gameManager) return;

        const result = this.gameManager.executePKSelection(index);
        if (result.success) {
            this.refreshPKGridUI();

            // 自动触发对手回合
            if (this.gameManager.lotteryPKState?.currentTurn === 'opponent') {
                setTimeout(() => {
                    if (!this.gameManager || !this.gameManager.lotteryPKState) return;
                    const oppResult = this.gameManager.opponentPKTurn();
                    if (oppResult.success) {
                        this.refreshPKGridUI();

                        // 检查游戏是否结束（对手已经计算了结果）
                        if (oppResult.gameOver) {
                            console.log('[UIController] 游戏结束，显示结果');
                        }
                    }
                }, 500);
            }
        }
    }

    onPKConfirmClick() {
        // 确认按钮不再使用，流程改为自动
    }

    onPKCloseClick() {
        if (this.gameManager) {
            // 先领取PK奖金
            const claimResult = this.gameManager.claimPKPrize();
            console.log('[UIController] PK奖金领取:', claimResult.message);
            // 关闭PK状态
            this.gameManager.closePKUI();
        }
        this.closeLotteryPKUI();
        // 更新顶栏和事件日志
        this.updateTopBarLabels();
        this.refreshEventBoxFromLog();
    }

    // ========== 背包界面 ==========

    openBackpackUI() {
        console.log("[UIController] openBackpackUI 被调用");

        if (this._backpackUI) {
            this._backpackUI.active = true;
            this.refreshBackpackUI();
        }
    }

    closeBackpackUI() {
        if (this._backpackUI) {
            this._backpackUI.active = false;
        }
    }

    onBackpackCloseClick() {
        console.log("[UIController] 背包关闭按钮被点击");
        this.closeBackpackUI();
    }

    // 加载背包道具预制体
    private loadItemCellPrefabs() {
        const prefabPaths = [
            { gridSize: 1, path: 'prefabs/ItemCell_1Grid' },
            { gridSize: 2, path: 'prefabs/ItemCell_2Grid' },
            { gridSize: 3, path: 'prefabs/ItemCell_3Grid' }
        ];

        for (const prefabInfo of prefabPaths) {
            resources.load(prefabInfo.path, Prefab, (err: any, prefab: Prefab) => {
                if (err) {
                    console.warn(`[UIController] 预制体加载失败: ${prefabInfo.path}`, err);
                    return;
                }
                this._itemCellPrefabs[prefabInfo.gridSize] = prefab;
                console.log(`[UIController] ItemCell预制体加载成功: ${prefabInfo.path}`);
            });
        }
    }

    // 根据品质获取背景颜色
    private getItemBgColor(quality: string): Color {
        switch (quality) {
            case 'scrap':   return new Color(128, 128, 128, 255);  // 灰色
            case 'common':   return new Color(255, 255, 255, 255);  // 白色
            case 'rare':    return new Color(0, 255, 0, 255);     // 绿色
            case 'epic':    return new Color(0, 112, 255, 255);   // 蓝色
            case 'legendary': return new Color(163, 53, 238, 255); // 紫色
            default:        return new Color(255, 255, 255, 255);  // 默认白色
        }
    }

    private refreshBackpackUI() {
        if (!this.gameManager || !this.gameManager.state) {
            return;
        }

        // 刷新背包金钱显示
        if (this._backpackMoneyLabel) {
            this._backpackMoneyLabel.string = `金钱: ${this.gameManager.state.money}`;
        }

        const backpack = this.gameManager.state.backpack;
        if (!backpack) return;

        if (!this._backpackScrollContent) return;

        // 获取所有 Item 格子背景节点
        const bgNodes: (Node | undefined)[] = [];
        for (let i = 0; i < 100; i++) {
            const name = i === 0 ? 'Item' : `Item-00${i}`;
            const node = this._backpackScrollContent.getChildByName(name);
            if (node) {
                bgNodes[i] = node;
            } else {
                const altName = i < 10 ? `Item-00${i}` : `Item-0${i}`;
                const altNode = this._backpackScrollContent.getChildByName(altName);
                bgNodes[i] = altNode || undefined;
            }
        }
        // 清空所有格子的道具实例（包括所有 ItemCell_* 节点）
        for (const bgNode of bgNodes) {
            if (!bgNode) continue;
            // 先收集要删除的节点，避免在遍历时修改数组
            const toDelete: Node[] = [];
            const children = bgNode.children;
            for (let i = 0; i < children.length; i++) {
                const child = children[i];
                if (child && child.name && child.name.startsWith('ItemCell_')) {
                    toDelete.push(child);
                }
            }
            // 再删除
            for (const child of toDelete) {
                if (child.isValid) {
                    child.destroy();
                }
            }
        }
        this._itemCellInstances.clear();

        // 遍历背包中的物品
        const items = backpack.items;
        if (!items || items.length === 0) return;

        // 获取单格预制体
        const cellPrefab = this._itemCellPrefabs[1];
        if (!cellPrefab) {
            console.warn("[UIController] ItemCell_1Grid 预制体未加载");
            return;
        }

        // 单格尺寸（与编辑器中 Item 格子背景尺寸一致）
        const cellWidth = 80;
        // 图标大小 60x60
        const iconSize = 60;

        for (const item of items) {
            if (!item || !item.position) continue;

            const { row, col } = item.position;
            const gridSize = item.gridSize || 1;

            // 获取物品配置
            const itemConfig = GameData.items[item.configId];
            if (!itemConfig) continue;

            // 获取品质颜色
            const qualityColor = this.getItemBgColor(item.quality || item.baseQuality);

            // 加载图标 UUID
            const iconUuid = itemConfig.uuid ? itemConfig.uuid + '@f9941' : null;

            // 获取起始格子背景节点（用于放置道具显示）
            const startCellIndex = row * 7 + col;
            const startBgNode = bgNodes[startCellIndex];
            if (!startBgNode) continue;

            // 计算图标居中偏移：
            // 图标应该显示在整个道具区域的中心
            // 起始格子在左边，所以图标需要往右偏移 (gridSize * cellWidth - iconSize) / 2
            const iconOffsetX = (gridSize * cellWidth - iconSize) / 2;

            // 实例化一个单格预制体用于显示道具
            const itemDisplayNode = instantiate(cellPrefab);
            if (!itemDisplayNode || !itemDisplayNode.isValid) continue;

            // 设置父节点为起始格子背景
            itemDisplayNode.parent = startBgNode;
            itemDisplayNode.setPosition(0, 0, 0);

            // 设置正确的层级顺序：Frame(0) < BG(1) < Icon(2)
            // 获取起始格子 ItemCell_1Grid 的子节点
            const frameChild = itemDisplayNode.getChildByName('Frame');
            const bgChild = itemDisplayNode.getChildByName('BG');
            const iconChild = itemDisplayNode.getChildByName('Icon');

            // 设置层级顺序：Frame(0) < BG(1) < Icon(2)
            if (frameChild) {
                frameChild.setSiblingIndex(0);
            }
            if (bgChild) {
                bgChild.setSiblingIndex(1);
            }
            if (iconChild) {
                iconChild.setSiblingIndex(2);
            }

            // 设置品质背景颜色
            if (bgChild) {
                const bgSprite = bgChild.getComponent(Sprite);
                if (bgSprite) {
                    bgSprite.color = qualityColor;
                }
            }

            // 隐藏起始格子的 Icon（因为 Icon 会在最后一个格子独立显示）
            if (iconChild) {
                const iconSprite = iconChild.getComponent(Sprite);
                if (iconSprite) {
                    iconSprite.enabled = false;
                }
            }

            // 在所有占用的格子创建 Frame + BG（不含 Icon）
            for (let i = 0; i < gridSize; i++) {
                const cellIndex = row * 7 + col + i;
                if (cellIndex >= bgNodes.length) continue;

                const bgNode = bgNodes[cellIndex];
                if (!bgNode) continue;

                // 实例化单格预制体
                const cellNode = instantiate(cellPrefab);
                if (!cellNode || !cellNode.isValid) continue;

                cellNode.parent = bgNode;
                cellNode.setPosition(0, 0, 0);

                // 获取 BG 节点用于拉伸
                const cellBG = cellNode.getChildByName('BG');
                const cellBGUITransform = cellBG ? cellBG.getComponent(UITransform) : null;

                // BG 拉伸逻辑：
                // 1格：不变
                // 2格：右侧格子(i=1) BG 左右各增加 10px（总宽度100），超出部分被格子剪切
                // 3格：中间格子(i=1)和右侧格子(i=2) BG 都左右各增加 10px
                if (gridSize >= 2 && i > 0) {
                    // 多格物品：除了最左边的格子，其他格子的 BG 都向两侧拉伸
                    if (cellBGUITransform) {
                        const currentSize = cellBGUITransform.contentSize;
                        // 左右各增加10px，总共增加20px
                        cellBGUITransform.setContentSize(currentSize.width + 20, currentSize.height);
                        // 锚点保持(0.5, 0.5)，位置保持(0, 0)
                        // 这样左右各增加10px，超出部分被格子背景剪切
                        cellBG.setPosition(0, 0, 0);
                    }
                }

                // 设置品质背景颜色
                if (cellBG) {
                    const cellBGSprite = cellBG.getComponent(Sprite);
                    if (cellBGSprite) {
                        cellBGSprite.color = qualityColor;
                    }
                }

                // 隐藏 Frame（只保留 BG 用于显示品质色）
                const cellFrame = cellNode.getChildByName('Frame');
                if (cellFrame) {
                    const cellFrameSprite = cellFrame.getComponent(Sprite);
                    if (cellFrameSprite) {
                        cellFrameSprite.enabled = false;
                    }
                }

                // 隐藏 Icon
                const cellIcon = cellNode.getChildByName('Icon');
                if (cellIcon) {
                    const cellIconSprite = cellIcon.getComponent(Sprite);
                    if (cellIconSprite) {
                        cellIconSprite.enabled = false;
                    }
                }
            }

            // 在最后一个格子上创建独立的 Icon（60x60，居中显示）
            if (iconUuid) {
                const lastCellIndex = row * 7 + col + gridSize - 1;
                if (lastCellIndex < bgNodes.length) {
                    const lastBgNode = bgNodes[lastCellIndex];
                    if (lastBgNode) {
                        // 创建一个独立的 Icon 节点
                        const iconNode = new Node('Icon');
                        iconNode.parent = lastBgNode;

                        // 添加 UITransform 设置尺寸和锚点
                        const iconTransform = iconNode.addComponent(UITransform);
                        iconTransform.setContentSize(iconSize, iconSize);
                        iconTransform.setAnchorPoint(0.5, 0.5);

                        // 设置位置使 Icon 居中
                        // 1格：Icon在格子中心（40）
                        // 2格：Icon在物品中心（80）
                        // 3格：Icon在中间格子中心（120）
                        // 公式：Icon中心 = 40 * (gridSize + 0) = 40 * gridSize
                        // 最后一格中心 = gridSize * 40
                        // Icon位置（相对于最后一格）= 40 * gridSize - gridSize * 40 = 0
                        // 但用户说3格要在中间，所以：
                        // 1格：Icon位置 = 0（相对于格子中心）
                        // 2格：Icon位置 = 0 - 40 = -40
                        // 3格：Icon位置 = 0 - 80 = -80
                        const iconX = -40 * (gridSize - 1);
                        iconNode.setPosition(iconX, 0, 0);

                        // 设置层级最高
                        iconNode.setSiblingIndex(999);

                        // 添加 Sprite 组件，设置 sizeMode 为 TRIMMED 以使用原始像素尺寸
                        const iconSprite = iconNode.addComponent(Sprite);
                        iconSprite.sizeMode = Sprite.SizeMode.CUSTOM;

                        // 加载图标资源
                        assetManager.loadAny({ uuid: iconUuid }, (err: any, asset: any) => {
                            if (err || !(asset instanceof SpriteFrame)) return;
                            if (iconSprite) {
                                iconSprite.spriteFrame = asset;
                                // 确保使用设置的尺寸
                                iconSprite.sizeMode = Sprite.SizeMode.CUSTOM;
                            }
                        });
                    }
                }
            }

            // 记录实例
            this._itemCellInstances.set(startCellIndex, itemDisplayNode);
        }
    }

    // ========== 仓库界面 ==========

    openWarehouseUI() {
        console.log("[UIController] openWarehouseUI 被调用");
        if (this._warehouseUI) {
            this._warehouseUI.active = true;
            this.refreshWarehouseUI();
        }
    }

    closeWarehouseUI() {
        if (this._warehouseUI) {
            this._warehouseUI.active = false;
        }
        // 恢复菜单背景
        if (this._menuBackground) {
            this._menuBackground.active = true;
        }
    }

    onWarehouseCloseClick() {
        console.log("[UIController] 仓库关闭按钮被点击");
        this.closeWarehouseUI();
    }

    private refreshWarehouseUI() {
        if (!this.gameManager) return;
        console.log("[UIController] 刷新仓库UI");

        // 加载仓库数据
        const warehouse = this.gameManager.loadWarehouse();
        if (!warehouse || !warehouse.items) return;

        if (!this._warehouseScrollContent) return;

        // 获取所有 Item 格子背景节点
        const bgNodes: (Node | undefined)[] = [];
        for (let i = 0; i < 90; i++) {
            const name = i === 0 ? 'Item' : `Item-${i.toString().padStart(3, '0')}`;
            const node = this._warehouseScrollContent.getChildByName(name);
            bgNodes[i] = node || undefined;
        }

        // 清空所有格子的道具实例
        for (const bgNode of bgNodes) {
            if (!bgNode) continue;
            const toDelete: Node[] = [];
            const children = bgNode.children;
            for (let i = 0; i < children.length; i++) {
                const child = children[i];
                if (child && child.name && child.name.startsWith('ItemCell_')) {
                    toDelete.push(child);
                }
            }
            for (const child of toDelete) {
                if (child.isValid) {
                    child.destroy();
                }
            }
        }
        this._warehouseItemCellInstances.clear();

        // 获取单格预制体
        const cellPrefab = this._itemCellPrefabs[1];
        if (!cellPrefab) {
            console.warn("[UIController] ItemCell_1Grid 预制体未加载");
            return;
        }

        // 仓库格子是7列布局
        const cols = 7;
        // 单格尺寸
        const cellWidth = 80;
        // 图标大小
        const iconSize = 60;

        // 遍历仓库中的物品
        const items = warehouse.items;
        for (const item of items) {
            if (!item || item.position === undefined) continue;

            const { row, col } = item.position;
            const gridSize = item.gridSize || 1;

            // 获取物品配置
            const itemConfig = GameData.items[item.configId];
            if (!itemConfig) continue;

            // 获取品质颜色
            const qualityColor = this.getItemBgColor(item.quality || item.baseQuality);

            // 加载图标 UUID
            const iconUuid = itemConfig.uuid ? itemConfig.uuid + '@f9941' : null;

            // 计算格子索引
            const cellIndex = row * cols + col;
            const startBgNode = bgNodes[cellIndex];
            if (!startBgNode) continue;

            // 实例化一个单格预制体用于显示道具
            const itemDisplayNode = instantiate(cellPrefab);
            if (!itemDisplayNode || !itemDisplayNode.isValid) continue;

            itemDisplayNode.parent = startBgNode;
            itemDisplayNode.setPosition(0, 0, 0);

            // 设置层级顺序
            const frameChild = itemDisplayNode.getChildByName('Frame');
            const bgChild = itemDisplayNode.getChildByName('BG');
            const iconChild = itemDisplayNode.getChildByName('Icon');

            if (frameChild) frameChild.setSiblingIndex(0);
            if (bgChild) bgChild.setSiblingIndex(1);
            if (iconChild) iconChild.setSiblingIndex(2);

            // 设置品质背景颜色
            if (bgChild) {
                const bgSprite = bgChild.getComponent(Sprite);
                if (bgSprite) bgSprite.color = qualityColor;
            }

            // 隐藏起始格子的 Icon
            if (iconChild) {
                const iconSprite = iconChild.getComponent(Sprite);
                if (iconSprite) iconSprite.enabled = false;
            }

            // 在所有占用的格子创建 Frame + BG（不含 Icon）
            for (let i = 0; i < gridSize; i++) {
                const occupyIndex = cellIndex + i;
                if (occupyIndex >= bgNodes.length) continue;

                const bgNode = bgNodes[occupyIndex];
                if (!bgNode) continue;

                const cellNode = instantiate(cellPrefab);
                if (!cellNode || !cellNode.isValid) continue;

                cellNode.parent = bgNode;
                cellNode.setPosition(0, 0, 0);

                // 获取 BG 节点用于拉伸
                const cellBG = cellNode.getChildByName('BG');
                const cellBGUITransform = cellBG ? cellBG.getComponent(UITransform) : null;

                // 多格物品拉伸逻辑
                if (gridSize >= 2 && i > 0) {
                    if (cellBGUITransform) {
                        const currentSize = cellBGUITransform.contentSize;
                        cellBGUITransform.setContentSize(currentSize.width + 20, currentSize.height);
                        cellBG.setPosition(0, 0, 0);
                    }
                }

                // 设置品质背景颜色
                if (cellBG) {
                    const cellBGSprite = cellBG.getComponent(Sprite);
                    if (cellBGSprite) cellBGSprite.color = qualityColor;
                }

                // 隐藏 Frame
                const cellFrame = cellNode.getChildByName('Frame');
                if (cellFrame) {
                    const cellFrameSprite = cellFrame.getComponent(Sprite);
                    if (cellFrameSprite) cellFrameSprite.enabled = false;
                }

                // 隐藏 Icon
                const cellIcon = cellNode.getChildByName('Icon');
                if (cellIcon) {
                    const cellIconSprite = cellIcon.getComponent(Sprite);
                    if (cellIconSprite) cellIconSprite.enabled = false;
                }
            }

            // 在最后一个格子上创建独立的 Icon
            if (iconUuid) {
                const lastCellIndex = cellIndex + gridSize - 1;
                if (lastCellIndex < bgNodes.length) {
                    const lastBgNode = bgNodes[lastCellIndex];
                    if (lastBgNode) {
                        const iconNode = new Node('Icon');
                        iconNode.parent = lastBgNode;

                        const iconTransform = iconNode.addComponent(UITransform);
                        iconTransform.setContentSize(iconSize, iconSize);
                        iconTransform.setAnchorPoint(0.5, 0.5);

                        const iconX = -40 * (gridSize - 1);
                        iconNode.setPosition(iconX, 0, 0);
                        iconNode.setSiblingIndex(999);

                        const iconSprite = iconNode.addComponent(Sprite);
                        iconSprite.sizeMode = Sprite.SizeMode.CUSTOM;

                        assetManager.loadAny({ uuid: iconUuid }, (err: any, asset: any) => {
                            if (err || !(asset instanceof SpriteFrame)) return;
                            if (iconSprite) {
                                iconSprite.spriteFrame = asset;
                                iconSprite.sizeMode = Sprite.SizeMode.CUSTOM;
                            }
                        });
                    }
                }
            }

            // 记录实例
            this._warehouseItemCellInstances.set(cellIndex, itemDisplayNode);
        }
    }

    // ========== 游戏结算界面 ==========

    openGameSettleUI() {
        console.log("[UIController] openGameSettleUI 被调用");

        if (this._gameSettleUI) {
            this._gameSettleUI.active = true;
            this.refreshGameSettleUI();
        }
    }

    closeGameSettleUI() {
        if (this._gameSettleUI) {
            this._gameSettleUI.active = false;
        }
    }

    private refreshGameSettleUI() {
        if (!this.gameManager || !this.state) return;

        const s = this.state;
        if (this._settleDayLabel) {
            this._settleDayLabel.string = `你活了 ${s.day} 天`;
        }
        if (this._settleMoneyLabel) {
            this._settleMoneyLabel.string = `总共获得金钱: $${s.money}`;
        }
        if (this._settleItemsLabel) {
            const items = this.gameManager.finalBackpackItems || [];
            this._settleItemsLabel.string = items.length > 0
                ? `本局获得 ${items.length} 个道具`
                : '本局没有获得道具';
        }
    }

    onSettleReturnClick() {
        if (this.gameManager) {
            this.gameManager.returnToMenu();
        }
        this.closeGameSettleUI();
    }

    // ========== 我的彩票界面 ==========

    openMyLotteryUI() {
        console.log("[UIController] openMyLotteryUI 被调用");
        if (this._myLotteryUI) {
            this._myLotteryUI.active = true;
        }
    }

    closeMyLotteryUI() {
        if (this._myLotteryUI) {
            this._myLotteryUI.active = false;
        }
    }

    // ========== 开局剧情界面 ==========

    openOpeningStoryUI() {
        console.log("[UIController] openOpeningStoryUI 被调用");
        if (this._openingStoryUI) {
            this._openingStoryUI.active = true;
        }
    }

    closeOpeningStoryUI() {
        if (this._openingStoryUI) {
            this._openingStoryUI.active = false;
        }
    }

    // ========== 游戏结束界面 ==========

    openGameOverUI() {
        console.log("[UIController] openGameOverUI 被调用");
        if (this._gameOverUI) {
            this._gameOverUI.active = true;
        }
    }

    closeGameOverUI() {
        if (this._gameOverUI) {
            this._gameOverUI.active = false;
        }
    }

    // ========== 物品详情界面 ==========

    openItemDetailUI() {
        console.log("[UIController] openItemDetailUI 被调用");
        if (this._itemDetailUI) {
            this._itemDetailUI.active = true;
        }
    }

    closeItemDetailUI() {
        if (this._itemDetailUI) {
            this._itemDetailUI.active = false;
        }
    }

    // ========== 仓库物品详情界面 ==========

    openWarehouseItemDetailUI() {
        console.log("[UIController] openWarehouseItemDetailUI 被调用");
    }

    // ========== 各种提示弹窗 ==========

    openAskScratchWhenBrokeUI() {
        console.log("[UIController] openAskScratchWhenBrokeUI 被调用");
        // 使用通用提示弹窗
        this.showConfirmDialog("提示", "是否继续刮开彩票？", () => {
            console.log("用户选择继续刮奖");
        });
    }

    openBackpackFullUI() {
        console.log("[UIController] openBackpackFullUI 被调用");
        this.showToast("背包已满！");
    }

    openCreditNotEnoughUI() {
        console.log("[UIController] openCreditNotEnoughUI 被调用");
        this.showToast("积分不足！");
    }

    openGameOverLotteryPromptUI() {
        console.log("[UIController] openGameOverLotteryPromptUI 被调用");
    }

    openBargainLotteryPromptUI() {
        console.log("[UIController] openBargainLotteryPromptUI 被调用");
    }

    openWelfareLotteryPromptUI() {
        console.log("[UIController] openWelfareLotteryPromptUI 被调用");
    }

    // ========== 公益事业界面 ==========

    openWelfareUI() {
        console.log("[UIController] openWelfareUI 被调用");
    }

    openWelfareDetailUI() {
        console.log("[UIController] openWelfareDetailUI 被调用");
    }

    // ========== 鉴定界面 ==========

    openIdentifyUI() {
        console.log("[UIController] openIdentifyUI 被调用");
        if (this._identifyUI) {
            this._identifyUI.active = true;
        }
    }

    closeIdentifyUI() {
        if (this._identifyUI) {
            this._identifyUI.active = false;
        }
    }

    // ========== 辅助方法 ==========

    // 显示提示消息（使用 CommonPromptUI）
    showToast(message: string, duration: number = 2000) {
        console.log(`[UIController] Toast: ${message}`);

        if (this._commonPromptUI) {
            // 设置为非取消模式（只有确定按钮）
            if (this._commonPromptTitleLabel) {
                this._commonPromptTitleLabel.string = '提示';
            }
            if (this._commonPromptMessageLabel) {
                this._commonPromptMessageLabel.string = message;
            }

            // 保存回调
            this._commonPromptConfirmCallback = () => {
                this.closeCommonPromptUI();
            };
            this._commonPromptCancelCallback = null;

            // 显示
            this._commonPromptUI.active = true;

            // 自动关闭
            this.scheduleOnce(() => {
                if (this._commonPromptUI && this._commonPromptUI.active) {
                    this.closeCommonPromptUI();
                }
            }, duration / 1000);
        }
    }

    // 显示确认对话框
    showConfirmDialog(title: string, message: string, onConfirm: () => void, onCancel?: () => void) {
        console.log(`[UIController] Confirm: ${title} - ${message}`);

        if (this._commonPromptUI) {
            if (this._commonPromptTitleLabel) {
                this._commonPromptTitleLabel.string = title;
            }
            if (this._commonPromptMessageLabel) {
                this._commonPromptMessageLabel.string = message;
            }

            // 保存回调
            this._commonPromptConfirmCallback = () => {
                this.closeCommonPromptUI();
                onConfirm();
            };
            this._commonPromptCancelCallback = () => {
                this.closeCommonPromptUI();
                if (onCancel) onCancel();
            };

            // 显示
            this._commonPromptUI.active = true;
        }
    }

    // 关闭通用提示弹窗
    closeCommonPromptUI() {
        if (this._commonPromptUI) {
            this._commonPromptUI.active = false;
        }
    }

    // 通用提示弹窗的确定按钮回调
    onCommonPromptConfirm() {
        if (this._commonPromptConfirmCallback) {
            this._commonPromptConfirmCallback();
            this._commonPromptConfirmCallback = null;
        }
        this.closeCommonPromptUI();
    }

    // 通用提示弹窗的取消按钮回调
    onCommonPromptCancel() {
        if (this._commonPromptCancelCallback) {
            this._commonPromptCancelCallback();
            this._commonPromptCancelCallback = null;
        }
        this.closeCommonPromptUI();
    }
}
