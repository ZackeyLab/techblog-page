# Template Page Next

ZackeyLabにおけるNext.js Webページの開発・運用テンプレート。

## 主な機能

- 共通レイアウト
- ヘッダー・フッター
- 共通カラーテーマ
- ダークモード対応
- レスポンシブ対応
- Dockerによる開発環境

## 使用技術

| 項目 | 技術 |
|---|---|
| 言語 | TypeScript |
| フレームワーク | Next.js 16 |
| UIライブラリ | React 19 |
| CSS | Tailwind CSS v4 |
| ランタイム | Node.js 24 |
| ルーティング | App Router |
| 実行環境 | Docker / Docker Compose |

## ディレクトリ構成

```text
template-page-next/
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── theme.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── layouts/
│       └── ui/
├── Dockerfile
├── compose.yaml
├── next.config.ts
├── package.json
└── .env.example
```

## コンテナ構成

| サービス名 | イメージ・ビルド | 用途 |
|---|---|---|
| page | Dockerfile | Next.js Webページ |

## ポート構成

| サービス | プロトコル | 内部ポート | ホストポート |
|---|---|---:|---:|
| page | TCP | 3000 | 3000 |

## 環境変数

| 環境変数 | 用途 |
|---|---|
| COMPOSE_PROJECT_NAME | プロジェクト名 |
| APP_PORT | ホスト側の公開ポート |
| BIND_IP | バインドIPアドレス |
| RESTART_POLICY | コンテナの再起動ポリシー |
| TZ | タイムゾーン |

## 初回起動

```bash
cp .env.example .env
docker compose build
docker compose run --rm page npm ci
docker compose up -d
```

現在のDockerfileは開発サーバーを起動する構成とする。

## ルーティング

| パス | ページ名 | 概要 |
|---|---|---|
| / | ホーム | トップページ |

## スタイル構成

| ファイル | 用途 |
|---|---|
| globals.css | アプリケーション固有のスタイル |
| theme.css | 共通カラー・フォント設定 |

## 関連ドキュメント

環境構築、開発およびコンテナ操作については、
以下の共通ドキュメントを参照する。

- [初回構築手順](https://github.com/ZackeyLab/.github/blob/main/docs/setup.md)
- [開発手順](https://github.com/ZackeyLab/.github/blob/main/docs/development.md)
- [コンテナ操作](https://github.com/ZackeyLab/.github/blob/main/docs/operation.md)