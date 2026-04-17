# CleanProof LP

清掃業者向けSaaS「CleanProof」のデモ用ランディングページ。

## 概要

「見えない清掃を、見える化する」をコンセプトに、GPS付き清掃レポート・スタッフ配置管理・勤怠管理の3機能を紹介するB2B向けデモLP。

- **フレームワーク**: Astro 5（静的サイト生成）
- **スタイリング**: Tailwind CSS 3 + CSS カスタムプロパティ
- **フォント**: Noto Sans JP Variable（セルフホスト）
- **アイコン**: lucide-astro
- **ホスティング**: Cloudflare Pages（想定）
- **フォーム**: Google Apps Script 連携

## セットアップ

```bash
npm install
npm run dev       # 開発サーバー起動 (localhost:4321)
npm run build     # 本番ビルド
npm run preview   # ビルド後プレビュー
```

## ページ構成

| パス | 説明 |
|------|------|
| `/` | メインLP（9セクション） |
| `/thanks` | 資料請求完了ページ |

## フォーム連携設定

`src/components/CtaSection.astro` の `endpoint` 変数を Google Apps Script の公開 URL に差し替える。

```ts
const endpoint = "https://script.google.com/macros/s/YOUR_ENDPOINT/exec";
```

## デプロイ

```bash
npm run build
# dist/ を Cloudflare Pages にアップロード
```
