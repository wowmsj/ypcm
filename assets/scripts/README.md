# 一票成名 - Cocos Creator 项目

## 项目结构

```
assets/
├── Scene/
│   └── Menu.scene          # 主菜单场景
├── UI/
│   └── (UI预制体)
└── scripts/
    ├── GameData.ts         # 游戏数据配置
    ├── GameManager.ts      # 游戏逻辑管理器
    └── UIController.ts     # UI控制器
```

## 节点创建指南

### Menu.scene 节点结构

```
Canvas
└── MenuRoot
    ├── Background          # 背景 (Sprite)
    ├── TopBar
    │   ├── TitleLabel      # 标题 (RichText)
    │   └── AttrsNode
    │       ├── MoneyLabel  # 金钱 (RichText)
    │       ├── FameLabel   # 名气 (RichText)
    │       └── ...
    ├── ContentArea         # 内容区域（根据标签切换显示）
    │   ├── StartContent    # 开始游戏内容
    │   ├── WarehouseContent # 仓库内容
    │   ├── LotteryContent  # 彩票内容
    │   ├── WelfareContent  # 公益事业内容
    │   └── EquipmentContent # 装备内容
    └── BottomTabBar
        ├── TabStart        # 标签按钮：开
        ├── TabWarehouse    # 标签按钮：库
        ├── TabLottery      # 标签按钮：彩
        ├── TabWelfare      # 标签按钮：益
        └── TabEquipment    # 标签按钮：装
```

### 节点属性配置

#### BottomTabBar (底部标签栏)
- 位置: (0, -300) 或屏幕底部
- 包含5个方形按钮，每个按钮大小约 100x100
- 每个按钮有普通和选中两种状态

#### 标签按钮 (TabXxxxx)
- 每个按钮需要:
  - Button 组件
  - Label 或 RichText 显示文字（开/库/彩/益/装）
  - 不同状态的 Sprite（选中时变大/变色）

#### ContentArea (内容区域)
- 位置: (0, 0)
- 大小: 占屏幕中间区域
- 包含5个子节点，默认只显示一个

## 脚本挂载说明

1. **GameManager.ts** - 挂载到 Canvas 或空节点
   - 单例模式，管理游戏状态
   - 保存/加载数据
   - 处理游戏逻辑

2. **UIController.ts** - 挂载到 MenuRoot
   - 引用所有UI节点
   - 处理按钮点击事件
   - 切换标签显示
   - 更新UI显示

3. **GameData.ts** - 静态数据，无需挂载

## 下一步

1. 在 Cocos Creator 中打开项目
2. 按照上述节点结构创建场景
3. 将脚本文件放入 assets/scripts/ 目录
4. 挂载脚本并设置节点引用
