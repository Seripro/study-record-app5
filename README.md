# 学習記録アプリ

## 概要

学習内容と時間を記録し、可視化するためのアプリケーションです

## 機能

- 学習内容、学習時間を記録することができる
- 記録した学習内容、学習時間を一覧表示できる

## 使用技術

- React（TypeScript）
- Hono（TypeScript）
- PostgreSQL（Database）
- Vite

## セットアップ

### 1. リポジトリをクローン

```bash
git clone https://github.com/Seripro/study-record-app5.git
cd study-record-app5
```

### 2. 依存関係のインストール

```bash
cd frontend
npm install
```

```bash
cd backend
npm install
```

### 3. コンテナの起動

PostgreSQL コンテナを起動する

```bash
docker compose up -d
```

### 4. マイグレーション

```bash
cd backend
npx drizzle-kit generate
npx drizzle-kit migrate
```

### 4. ダミーデータの挿入

```bash
cd backend
npx tsx src/db/seed.ts
```

## テーブル設計

このアプリでは `study-record` テーブルを使用します

| カラム名 | 説明     |
| -------- | -------- |
| id       | 主キー   |
| title    | 学習内容 |
| time     | 学習時間 |

## 起動方法

```bash
# フロントエンド
cd frontend
npm run dev
```

```bash
# バックエンド
cd backend
npm run dev
```

```bash
# Drizzle Studio
cd backend
npx drizzle-kit studio
```
