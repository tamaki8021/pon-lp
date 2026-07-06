# PO!N Landing Page

メモアプリ「PO!N」のランディングページプロジェクトです。

## 概要
「シンプル×創造性」をテーマにした、PO!Nのアプリ紹介ページです。
優しく、余白を活かしたデザインで構成されています。

## 閲覧方法
`index.html` をブラウザで開くことで確認できます。

## ディレクトリ構成
- `index.html`: メインのHTMLファイル
- `style.css`: スタイルシート
- `assets/`: 画像ファイル格納場所（現在はSVGプレースホルダーが入っています）

## 画像の差し替えについて
`assets/` フォルダ内のSVGファイルを、同名のPNGやJPGファイルに置き換えることで、実際のアプリ画面等の画像に差し替えることができます。

---

## 🚀 Firebase Hosting デプロイ手順

このプロジェクトを Firebase Hosting で公開する手順です。

### 1. 前提条件のインストール
Node.js がインストールされている環境で、Firebase CLI ツールをインストールします。

```bash
# Firebase CLIのインストール
npm install -g firebase-tools

# Firebaseへのログイン（ブラウザが開きます）
firebase login
```

### 2. 初期設定（初回のみ）
プロジェクトのルートディレクトリで以下のコマンドを実行し、セットアップを行います。

```bash
firebase init hosting
```

**セットアップ時の選択肢:**
1. **Project Setup**:
   - 新規作成、または既存のFirebaseプロジェクトを選択します。
2. **What do you want to use as your public directory?**:
   - `.` （ピリオド）と入力し、現在のディレクトリをそのまま公開対象（Public）に指定します。
3. **Configure as a single-page app?**:
   - `No` と選択します（複数ページ `privacy.html` や `terms.html` があるため）。
4. **Set up automatic builds and deploys with GitHub?**:
   - `No` （必要に応じてYesでGitHub Actionsと連携してください）。
5. **File ./index.html already exists. Overwrite?**:
   - **必ず `No` と答えてください**（作成したLPが上書きされるのを防ぎます）。

### 3. デプロイ
初期設定が完了したら、以下のコマンドで公開できます。

```bash
firebase deploy
```
コマンド実行後、ターミナルに表示される `Hosting URL` (例: `https://YOUR_PROJECT_ID.web.app`) にてアクセス可能になります。

---

## ⚠️ デプロイ後の重要事項（SEO・OGPの設定）
デプロイ後、公開URLが確定したら `index.html` 内の以下のプレースホルダー部分を実際の公開URLに変更してください。

* **canonical URL**:
  ```html
  <link rel="canonical" href="https://YOUR_PROJECT_ID.web.app/">
  ```
* **OGP画像 URL**:
  ```html
  <meta property="og:image" content="https://YOUR_PROJECT_ID.web.app/assets/ogp2.png">
  <meta name="twitter:image" content="https://YOUR_PROJECT_ID.web.app/assets/ogp2.png">
  ```

