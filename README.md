# 理学部恋愛系コースツリー（非公式パロディ）

京都大学理学部のコースツリーとシラバスの体裁を借りた、架空の「恋愛科学系」カリキュラムです。京都大学とは一切関係ありません。

- コースツリー：`/tree/renai-kagaku/`（A4 横1枚で印刷できます）
- シラバス：`/syllabus/<科目ID>/`

## 構成

```
courses/            科目（1科目1ファイル）。ここを編集する
trees/              コースツリーの型（枠・見出し・行と列の座標）
src/components/     ツリーの描画（SVG）
src/pages/          トップ・ツリー・シラバスのページ
.github/workflows/  main → GitHub Pages 公開、PR → プレビュー
```

## 公開の手順

1. このリポジトリを GitHub に push する
2. `src/site.ts` の `REPO` を自分のリポジトリ名に書き換える
3. Settings → Pages → Source を「Deploy from a branch」、ブランチを `gh-pages` / `(root)` にする（初回の Deploy が走ったあとに選べるようになります）
4. Settings → Branches で `main` を保護し、PR に1件以上のレビューを必須にする

編集のしかたは [CONTRIBUTING.md](CONTRIBUTING.md) を見てください。
