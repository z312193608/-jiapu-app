# 家谱应用 - 古典风格族谱图

这是一个采用中国古典风格设计的交互式家谱应用，使用树状图展示从一世到十一世的家族世系。

## ✨ 特性

- 📊 **交互式树状图**: 使用 ReactFlow 实现可缩放、可拖动的家谱树
- 🎨 **古朴风格**: 采用中国古典色调（古书色、墨色、金色）
- 🖱️ **丰富交互**: 
  - 鼠标滚轮缩放（支持0.05x-1.5x）
  - 拖拽移动画布
  - 点击节点查看详情
  - 小地图导航
- 👨‍👩‍👧‍👦 **完整世系**: 展示从一世祖到十一世的完整家族关系
- 📱 **响应式设计**: 适配不同屏幕尺寸
- ✨ **清晰布局**: 宽松的节点间距，大字体，确保在各种设备上都清晰可读

## 🎨 设计特色

- **色调**: 宣纸色、古书黄、墨色、朱砂红、金色
- **字体**: 使用楷体呈现传统风格
- **纹理**: 模拟古书纹理和宣纸质感
- **装饰**: 传统祥云、星纹等元素点缀

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 自动打开。

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📁 项目结构

```
jiapu/
├── src/
│   ├── components/        # React 组件
│   │   ├── Header.jsx     # 页面头部
│   │   ├── Controls.jsx   # 控制面板
│   │   ├── FamilyTree.jsx # 家谱树组件
│   │   └── CustomNode.jsx # 自定义节点
│   ├── data/
│   │   └── familyData.js  # 家谱数据
│   ├── App.jsx            # 主应用组件
│   ├── main.jsx           # 应用入口
│   └── index.css          # 全局样式
├── index.html
├── package.json
└── vite.config.js
```

## 🎯 使用说明

1. **查看家谱**: 页面加载后自动显示完整的家族树状图
2. **缩放视图**: 使用鼠标滚轮或右下角的缩放按钮
3. **移动画布**: 按住鼠标左键拖动画布
4. **查看节点**: 点击任意家族成员查看详细信息
5. **导航**: 使用右下角的小地图快速定位

## 🎨 自定义数据

修改 `src/data/familyData.js` 文件来更新家谱数据：

```javascript
export const familyData = {
  id: '1',
  name: '您的祖先名字',
  generation: 1,
  title: '一世祖',
  birth: '出生年代',
  description: '简介',
  children: [
    // 添加子孙信息...
  ]
}
```

## ⚙️ 布局调整说明

当前版本已针对清晰显示进行优化：

### 节点布局
- **节点间距**：水平400px，垂直250px（可在 `FamilyTree.jsx` 中调整 `horizontalSpacing` 和 `verticalSpacing`）
- **节点尺寸**：最小宽度240px，充足的内边距
- **字体大小**：
  - 姓名：22px
  - 世代标题：16-18px
  - 其他信息：13-14px

### 缩放与显示
- **初始缩放**：默认50%，便于查看整体结构
- **缩放范围**：5%-150%
- **连接线**：3px宽度，清晰可见

### 自定义调整
1. 修改节点间距：编辑 `src/components/FamilyTree.jsx` 中的间距变量
2. 修改字体大小：编辑 `src/components/CustomNode.css` 中的字体样式
3. 修改节点尺寸：编辑 `src/components/CustomNode.css` 中的 `min-width` 和 `padding`

## 🛠️ 技术栈

- **React 18**: 用户界面框架
- **ReactFlow 11**: 交互式流程图库
- **Vite 5**: 快速构建工具
- **CSS3**: 样式和动画

## 📝 数据结构

每个家族成员节点包含以下信息：
- `id`: 唯一标识符
- `name`: 姓名
- `generation`: 世代（1-11）
- `title`: 称谓（如"一世祖"、"二世"等）
- `birth`: 出生年代
- `description`: 简介（可选）
- `children`: 子女数组

## 🎨 颜色主题

```css
--ancient-paper: #F5E6D3    /* 古纸色 */
--ancient-yellow: #E8D4A0   /* 古书黄 */
--ancient-brown: #8B6914    /* 古褐色 */
--ancient-ink: #2C1810      /* 墨色 */
--ancient-red: #B8312F      /* 朱砂红 */
--ancient-gold: #D4AF37     /* 金色 */
```

## 📄 许可证

MIT License

## 👨‍💻 作者

使用 AI 辅助设计和开发

