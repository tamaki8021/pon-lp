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

## 🤖 CI/CD (GitHub Actions 自動デプロイ)

本プロジェクトには、**GitHub Actions を利用した Firebase Hosting への自動統合（CI/CD）パイプライン**が構築されています。ローカルから手動でデプロイする必要はなく、Git の操作に連動して安全に公開されます。

### ⚡ 自動デプロイの挙動

```mermaid
graph TD
    A[コードを変更] --> B{Git操作の選択}
    B -- Pull Request 作成 --> C[Preview Channel へ自動デプロイ]
    C --> D[確認用のプレビューURL発行]
    B -- mainブランチへマージ/Push --> E[Live Channel へ自動デプロイ]
    E --> F[本番公開サイトに即時反映]
```

#### ① プルリクエスト（PR）作成時：プレビュー環境の自動生成
機能の追加や修正の PR を作成すると、GitHub Actions がトリガーされ、Firebase Hosting に**確認専用のプレビュー用一時URL**を自動生成して PR コメントへ投稿します。
- メインサイトに影響を与えることなく、実機やブラウザでのレイアウト確認が行えます。

#### ② main ブランチへのマージ/Push時：本番環境への自動デプロイ
PR が `main` ブランチにマージ、または `main` ブランチに直接 Push されると、自動的にビルドが行われ、本番サイトへ即時デプロイされます。

---

## 🚀 手動デプロイ手順（開発環境での設定）

何らかの理由でローカルPCから直接 Firebase Hosting に手動デプロイする際の手順です。

### 1. Firebase CLI のログイン
```bash
# ツールが未導入の場合
npm install -g firebase-tools

# Firebaseへのログイン（認証用ブラウザが開きます）
firebase login
```

### 2. ローカルでの手動デプロイコマンド
```bash
# 本番環境（Live Channel）へ直接デプロイする
firebase deploy --only hosting

# 期限付き（例: 12時間有効）のプレビュー用URLを手動で発行する
firebase hosting:channel:deploy temporary-preview-name
```


