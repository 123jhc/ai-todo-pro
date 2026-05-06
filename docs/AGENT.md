# AI-Todo-Pro — Agent 开发指南

本文档面向 AI 编码助手（如 Claude Code），描述本项目开发过程中应遵循的约束、优先级和规范。

---

## 1. 项目概览

轻量级待办事项单页应用，纯前端，数据存储在浏览器 localStorage。

| 属性 | 值 |
|------|-----|
| 技术栈 | React 18 + TypeScript + Vite + Tailwind CSS |
| 状态管理 | Context + useReducer |
| 数据持久化 | localStorage |
| 构建命令 | `npm run dev`（开发）/ `npm run build`（生产） |

---

## 2. 开发顺序（优先级）

按此顺序实现，P0 完成后再推进 P1：

### Phase 1 — Core (P0)
1. 项目脚手架：Vite + React + TS + Tailwind
2. 类型定义 `types/todo.ts`
3. localStorage 工具 `utils/storage.ts`
4. 全局状态 `context/TodoContext.tsx`（reducer + actions）
5. `TodoList` + `TodoItem` 渲染任务列表
6. `AddTodoForm` 添加任务
7. `EditTodoModal` 编辑任务
8. 删除 + 勾选完成
9. 搜索功能

### Phase 2 — Enhancement (P1)
10. 分类 / 优先级 / 状态筛选
11. 排序切换
12. 统计面板 `TodoStats`
13. 导出 CSV

### Phase 3 — Polish (P2)
14. 响应式适配
15. 空状态 / 边界状态处理
16. 代码清理

---

## 3. 架构约束

```
src/
├── types/          # 仅类型定义，无逻辑
├── context/        # 全局状态，仅一个 Context
├── hooks/          # 自定义 Hook
├── components/     # UI 组件，纯展示 + 事件回调
└── utils/          # 纯工具函数
```

- **components** 不直接访问 localStorage，通过 Context 读写数据
- **utils** 是纯函数，不引用 React
- **每个组件职责单一**，一个文件只导出一个主要组件

---

## 4. 编码规范

### 4.1 通用
- 使用 TypeScript strict 模式
- 优先 `const` 而非 `let`
- Props 接口统一用 `{组件名}Props` 命名（如 `TodoItemProps`）
- 避免使用 `any`，未知类型用 `unknown`

### 4.2 样式
- 全部使用 Tailwind 原子类，不写自定义 CSS（全局样式除外）
- 颜色主题通过 Tailwind 配置统一管理

### 4.3 状态管理
- 所有业务数据走 `TodoContext`
- UI 局部状态（弹窗开闭、筛选面板展开等）用 `useState` 局部管理
- 派生数据（统计、筛选结果）用 `useMemo` 计算

### 4.4 错误处理
- localStorage 读写异常用 try-catch 包裹，失败时静默降级
- 表单校验：标题必填且不超过 100 字符；截止日期不能为空
- 编辑弹窗关闭前如果有未保存更改应提示

---

## 5. 边界状态要求

每个列表类/数据展示组件必须处理以下状态：

| 状态 | 处理方式 |
|------|---------|
| **Loading** | 首次从 localStorage 读取时的骨架屏或加载提示 |
| **Empty** | 暂无数据时的引导文案 + 添加任务按钮 |
| **Error** | localStorage 读取失败时提示用户 |
| **Filter Empty** | 搜索/筛选无结果时显示"没有匹配的任务" |
| **Edge Case** | 标题过长截断显示；截止日期过期以红色标记 |

---

## 6. 数据模型

```typescript
// 核心类型，所有组件以此为准
type Priority = 'high' | 'medium' | 'low';
type TodoStatus = 'pending' | 'completed';

interface Todo {
  id: string;
  title: string;
  description?: string;
  dueDate: string;       // YYYY-MM-DD
  priority: Priority;
  category: string;
  status: TodoStatus;
  createdAt: string;     // ISO string
}

interface FilterState {
  searchQuery: string;
  category: string | 'all';
  priority: Priority | 'all';
  status: 'all' | 'pending' | 'completed';
  sortBy: 'dueDate' | 'priority' | 'createdAt';
  sortOrder: 'asc' | 'desc';
}
```

---

## 7. 注意事项

- 不用设计系统/UI 库，纯 Tailwind 手写样式
- 不用路由（单页应用无页面跳转）
- 不用后端、数据库、API
- 不做用户认证
- 所有时间使用 `YYYY-MM-DD` 格式展示和存储
- 生成 ID 使用 `crypto.randomUUID()`（现代浏览器内置）
