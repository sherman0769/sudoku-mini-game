# Sudoku Mini Game

一個使用 Next.js、React、TypeScript 與 Tailwind CSS 製作的 9x9 數獨小遊戲。首頁直接進入遊戲，不需要登入，適合教學展示、前端作品集與 Vercel 靜態部署展示。

## 技術架構

- Next.js App Router
- React Client Component
- TypeScript
- Tailwind CSS
- 前端狀態管理：React `useState` / `useMemo` / `useEffect`
- 部署平台：Vercel

## 遊戲功能

- 預設載入一局簡單數獨題目
- 難度選擇：簡單 / 中等 / 困難
- 內建至少 3 組題目資料
- 固定題目數字不可修改
- 點選空格後可輸入 1-9
- 支援鍵盤輸入 1-9
- 支援 Backspace、Delete 或 0 清除本格
- 計時器
- 錯誤次數統計
- 清除本格
- 重新開始本題
- 新遊戲
- 檢查答案
- 顯示答案
- 錯誤輸入即時紅色提示
- 完成正確時顯示恭喜訊息
- 手機與桌機響應式 UI

## 本地啟動方式

```bash
npm install
npm run dev
```

開啟：

```text
http://localhost:3000
```

## Build

```bash
npm run build
```

## GitHub 上傳方式

```bash
git init
git add .
git commit -m "Initial Sudoku mini game"
gh repo create sudoku-mini-game --public --source=. --remote=origin --push
```

如果 GitHub CLI 尚未登入：

```bash
gh auth login
```

## Vercel 部署方式

若尚未安裝 Vercel CLI：

```bash
npm i -g vercel
```

登入：

```bash
vercel login
```

部署預覽站：

```bash
vercel
```

若要部署正式 production：

```bash
vercel --prod
```

## 專案結構

```text
sudoku-mini-game/
├─ src/
│  ├─ app/
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  └─ page.tsx
│  ├─ components/
│  │  ├─ SudokuBoard.tsx
│  │  └─ SudokuCell.tsx
│  └─ lib/
│     └─ sudoku.ts
├─ public/
├─ package.json
└─ README.md
```
