# AGENTS.md — CleanProof LP

> このファイルはAIエージェントがこのリポジトリで作業する際のガイドです。
> **段階的に読み進めてください**。必要な深さで止めてかまいません。

---

## Level 1 — 1行サマリー

清掃業者向けSaaS「CleanProof」のデモLP。Astro + Tailwind CSS で構築した静的サイト。メインCTAは資料請求フォーム（Google Apps Script連携）。

---

## Level 2 — プロジェクト概要

- **目的**: B2Bクライアントへの提案用デモLP。実運用を前提としたUI/UX品質を目指す
- **ターゲット**: 中〜大規模清掃業者の経営者・管理者（紙・電話ベースの運用からの脱却）
- **スタック**: Astro 5 / Tailwind CSS 3 / TypeScript（strict）/ Noto Sans JP Variable / lucide-astro
- **出力**: 静的HTML（Cloudflare Pages向け）
- **ブランチ戦略**: `main` が本番。作業は `feature/` ブランチで行い PR を経由する

---

## Level 3 — ファイル構成

```
src/
  layouts/
    Layout.astro          # HTML骨格・meta/OGP・JSON-LD・フォント読み込み
  pages/
    index.astro           # メインLP（全セクション組み立て）
    thanks.astro          # フォーム送信完了ページ
  components/
    Header.astro          # スティッキーナビ + モバイルハンバーガーメニュー
    Hero.astro            # ファーストビュー（見出し + CSSモックアップ）
    PainPoints.astro      # 課題提起（4カード）
    ServiceOverview.astro # サービス概要 + 効果数値カード
    Features.astro        # 3機能紹介（zig-zagレイアウト）
    HowItWorks.astro      # 導入3ステップフロー
    Comparison.astro      # 紙管理 vs CleanProof 比較表
    FAQ.astro             # アコーディオンFAQ
    CtaSection.astro      # 資料請求フォーム（メインCTA）
    CtaBand.astro         # セクション間の中間CTAバナー
    CtaButton.astro       # 再利用CTAボタン（primary / secondary / white）
    SectionHeading.astro  # 再利用セクション見出し（バッジ + タイトル）
    Footer.astro          # フッター
  styles/
    global.css            # CSS変数・ベーススタイル・ユーティリティクラス
tailwind.config.mjs       # カラーパレット・フォント・アニメーション定義
```

---

## Level 4 — 開発ワークフロー

### よく使うコマンド

```bash
npm run dev      # 開発サーバー (localhost:4321)
npm run build    # 本番ビルド → dist/
npm run preview  # ビルド成果物をローカルでプレビュー
```

### 変更の進め方

1. `feature/<topic>` ブランチを切る
2. 変更・確認 → `npm run build` でエラーがないことを確認
3. PR を作成して `main` へマージ

### フォームエンドポイントの差し替え

`src/components/CtaSection.astro` 4行目の `REPLACE_WITH_GAS_ENDPOINT` を Google Apps Script の公開URLに変更する。

---

## Level 5 — 設計ルール・制約

### デザインシステム

CSS変数（`src/styles/global.css`）を必ず使う。コンポーネント内にハードコードしない。

| 変数 | 用途 |
|------|------|
| `--brand-*` | ブルー系プライマリカラー（50〜950） |
| `--accent-*` | ティールアクセント（400/500/600） |
| `--text` | メインテキスト（`#0f1f35`） |
| `--muted` | サブテキスト（`#496580`、WCAG AA準拠） |
| `--muted-strong` | やや強調サブテキスト（`#334e68`） |
| `--border` | 枠線（`rgba(7,43,74,0.1)`） |
| `--radius-lg/md/sm` | 角丸スケール |
| `--container` | コンテナ最大幅（`min(1120px, 100%-2rem)`） |
| `--shadow-panel/soft` | シャドウスケール |

グローバルユーティリティクラス:

- `.container` — コンテナ幅
- `.section` / `.section-tight` — セクション縦パディング
- `.surface-card` — frosted glass カード
- `.eyebrow` — セクションバッジ
- `.section-heading` — 見出しブロック
- `.anchor-offset` — スクロールオフセット付きアンカー
- `.sr-only` — スクリーンリーダー専用

### アクセシビリティ（必須）

- コントラスト比 4.5:1 以上（`--muted` は AA準拠済み）
- インタラクティブ要素に `focus-visible` スタイルが当たること
- フォーム入力には `autocomplete` と `<label for>` を必ず付ける
- 非同期処理の状態変化は `aria-live="polite"` で通知する
- 画像・装飾アイコンには `aria-hidden="true"` を付ける
- `prefers-reduced-motion` を尊重する（グローバルで対応済み）

### レスポンシブ

モバイルファーストで実装する。主要ブレークポイント:

| 変数名 | 幅 | 用途 |
|--------|----|------|
| （デフォルト） | 320px+ | モバイル |
| `720px` | タブレット | グリッド2列化など |
| `900px`〜`980px` | ラージタブレット | Features, HowItWorks など |
| `960px` | ナビ切替 | ハンバーガー → デスクトップナビ |
| `1080px` | デスクトップ | Hero 2カラム化 |

### インラインスクリプト

Astroコンポーネント内の `<script is:inline>` は最小限にとどめる（Header・FAQ・CtaSectionのみ）。ロジックが複雑になる場合は `src/scripts/` に切り出すことを検討する。

### 画像・アセット

現状はCSSのみでUIモックアップを構築している（画像ファイルなし）。実画像を追加する場合は `public/` に配置し、`loading="lazy"` と `width`/`height` を明示する。

---

## Level 6 — やってはいけないこと

- `node_modules/` や `dist/` をコミットしない（`.gitignore` で除外済み）
- CSS変数を無視してコンポーネントに直接 hex コードを書かない
- `transition: all` を使わない（特定プロパティのみ指定する）
- `outline: none` を `focus-visible` の代替なしに使わない
- `user-scalable=no` を viewport に追加しない
- フォームのペーストをブロックしない
