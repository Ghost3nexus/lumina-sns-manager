# LUMINA SNS Manager

## プロダクト定義
Instagram自動運用アプリケーション。LUMINA MODEL AGENCYの15体のAIモデルのInstagramコンテンツを自動生成・スケジュール・投稿・分析する。

## 技術スタック
- Next.js 16 / React 19 / TypeScript / Tailwind CSS v4
- Claude API (Haiku: キャプション生成)
- Instagram Graph API (投稿・分析)
- FFmpeg (リール動画生成)
- Phase 1: localStorage / Phase 2: Supabase + BullMQ + Redis
- Hosting: Vercel (frontend) + Railway (backend Phase 2)

## アーキテクチャパターン
- fukugyo-content-studio準拠のRoute Handler設計
- Knowledge Base (.md) → Claude System Prompt パターン
- 非同期ジョブ: POST → ポーリング → 完了 (HeyGenパターン)
- 認証: proxy.ts + Cookie (パスワード認証)

## ディレクトリ
```
src/
├── app/api/        Route Handlers（外部API秘匿）
├── app/dashboard/  ダッシュボード
├── app/calendar/   投稿カレンダー
├── app/approval/   承認キュー
├── app/analytics/  分析
├── app/reels/      リール作成
├── app/login/      認証
├── components/     UIコンポーネント
├── lib/            ビジネスロジック
│   ├── claude.ts       Claude API連携
│   ├── instagram.ts    IG Graph API連携
│   ├── models.ts       モデルロスター
│   └── storage.ts      データ永続化
├── knowledge/      Knowledge Base (.md)
│   ├── models/     15体のペルソナ設定
│   ├── brand-voice.md
│   ├── caption-templates.md
│   └── hashtag-strategy.md
└── types/          TypeScript型定義
```

## 開発ルール
- 外部APIキーはRoute Handler経由のみ使用
- Knowledge Baseはコード外.mdで管理（デプロイなしで更新可能）
- IG Graph API: 200リクエスト/時間、投稿100/日
- Phase 1はlocalStorageで動作確認、Phase 2でSupabase移行

## Instagram Graph API メモ
- Content Publishing: 2ステップコンテナモデル（create → publish）
- 対応: Feed IMAGE / CAROUSEL / REELS / STORIES
- 音楽ライブラリ使用不可 → 動画に事前埋め込み
- ストーリーズのインタラクティブスタンプ不可
- Business/Creator アカウント必須
- `instagram_business_content_publish` 権限必須（Meta App Review）
