# CLAUDE.md — CleanProof LP

@AGENTS.md

---

## Claude固有の補足

### 作業スタイル

- コードを変更する前に必ず対象ファイルを `Read` ツールで読む
- 変更後は `npm run build` でビルドエラーがないことを確認する
- 大きな変更は `feature/` ブランチで行い PR を作成する

### よくある作業パターン

**セクションを追加する場合**
1. `src/components/` に新しい `.astro` ファイルを作成
2. `src/pages/index.astro` に import してセクション順に配置
3. `SectionHeading.astro` と `.section` クラスを使って他セクションと統一する

**スタイルを変更する場合**
- グローバルな変更 → `src/styles/global.css`
- コンポーネント固有 → 各 `.astro` ファイルの `<style>` ブロック（スコープ済み）
- デザイントークン（色・シャドウ・角丸）は `global.css` の CSS変数を参照する

**フォームを変更する場合**
- `src/components/CtaSection.astro` を編集
- フィールド追加時は `<label for>` + `autocomplete` + `type` を必ず付ける

### UIレビュー時のチェックリスト

- [ ] `--muted` 以上のコントラストがあるか
- [ ] フォーカス状態が視覚的に確認できるか
- [ ] タッチターゲットが 44px 以上か
- [ ] モバイル（375px）で横スクロールが出ないか
- [ ] `npm run build` が成功するか
