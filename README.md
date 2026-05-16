# ちゃえだ / Chaeda — Character Profile

シネマティックなキャラクタープロフィールの単一ページ。

## デプロイ手順 (GitHub Pages)

### 方法 1: 新しいリポジトリにそのまま push

1. GitHub で新規リポジトリを作成（例: `chaeda-profile`）
2. このフォルダの中身を全部 push

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-user>/<repo-name>.git
git push -u origin main
```

3. GitHub リポジトリの **Settings → Pages**
4. **Source** を `Deploy from a branch` に
5. **Branch** を `main` / `/ (root)` に設定して **Save**
6. 数分後、`https://<your-user>.github.io/<repo-name>/` で公開されます

### 方法 2: 既存リポジトリのサブフォルダ

そのフォルダ内に `index.html` を含めて push。Settings → Pages で同じく root を指定。

## ファイル構成

```
├── index.html          ← エントリーポイント
├── tweaks-panel.jsx    ← Tweaks UI コンポーネント
├── data.jsx            ← キャラクターデータ
├── icons.jsx           ← SVG アイコン
├── extras.jsx          ← 時計／認知機能／マーキー等
├── hero.jsx            ← ヒーローセクション
├── sections.jsx        ← 身上書／解剖／符号／キャッチコピー
├── app.jsx             ← ルート React コンポーネント
├── assets/
│   └── chaeda-char.png ← キャラクター画像
└── .nojekyll           ← Jekyll 処理を無効化
```

## 技術

- **React 18** (UMD) + **Babel Standalone** で JSX をブラウザコンパイル
- **Google Fonts**: Shippori Mincho / Cormorant Garamond / JetBrains Mono
- ビルド不要・サーバー不要・依存パッケージなし

## ローカルプレビュー

任意の HTTP サーバーでルートを serve してください：

```bash
# Python
python3 -m http.server 8000

# Node (npx)
npx serve .
```

ブラウザで `http://localhost:8000` を開く。

`file://` 直接開きは CORS 制約で JSX が読めないので、必ずサーバー経由で。

---

© Quiet Heat Monster / EST. 04·27
