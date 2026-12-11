# PDF Notes（PDFメモ）

**A local-first PDF reader with page-linked notes and LaTeX support.**

[Open app](https://quirune.github.io/lecture-pdf-notes/) · [日本語](#日本語)

## Overview

PDF Notes keeps lecture slides and editable notes side by side. Notes are stored separately from the original PDF, making it possible to use existing course folders without modifying the source material.

## Motivation

I wanted to read lecture PDFs and write notes, including mathematical formulas, without switching between a PDF viewer and a separate notebook. PDF Notes brings these tasks together while keeping the files under the user's control.

## Features

- Open a folder or an individual PDF; switch documents from a dropdown.
- Page navigation, direct page-number input and remembered reading positions.
- Page-specific notes with editable KaTeX-rendered formulas.
- Note list and text search in a collapsible sidebar.
- Gesture-based zoom and adjustable desktop/tablet split view; stacked mobile layout.
- Recent files, local recovery drafts and restoration of the previous session.
- Automatic saving to authorized folders, with external-change checks.
- Installable PWA and offline asset caching.

## Usage

1. Open the app and choose **開く** → folder or PDF.
2. Select a document and enter notes alongside the PDF. Use `$x^2$` for inline math and `$$ ... $$` for display math.
3. Use the page controls or Shift + Left/Right to navigate. Search notes from the sidebar.
4. Check the save indicator. The save icon writes to the authorized location when possible, or downloads the notes file for manual replacement.

With writable folder access, the app stores notes alongside the PDF:

```text
lecture.pdf
lecture.pdf.notes.json
```

The PDF itself is never modified. When opening an individual PDF without folder access, load an existing notes JSON through the menu if necessary.

## Implementation

HTML, CSS and JavaScript, with PDF.js for PDF rendering, KaTeX for mathematics, IndexedDB for recovery drafts and file handles, and the File System Access API for supported browsers. The service worker caches the application and bundled libraries. No sign-in or application backend is required.

## Development

```bash
git clone https://github.com/quirune/lecture-pdf-notes.git
cd lecture-pdf-notes
npm install --ignore-scripts
npm test
npm run build
```

Serve `dist/` over HTTP for local testing. GitHub Actions builds the static site, including PDF.js, KaTeX and fonts, and deploys it to GitHub Pages.

## Limitations

Direct file writing depends on browser support and granted permissions. Safari on iPhone/iPad may require downloading and manually replacing the notes file. Offline access requires prior loading and successful caching; uncached files may require network access. Browser storage can be cleared by the user or operating system. Keep the original files and notes backed up. External-change checks reduce overwrite risks but are not a multi-user synchronization system.

---

## 日本語

**講義PDFを見ながら、ページごとのメモや数式を書き込めるWebアプリ。**

[アプリを開く](https://quirune.github.io/lecture-pdf-notes/)

### 開発のきっかけ

講義資料を読みながら数式を含むメモを書きたいときに、PDFビューアとノートアプリを切り替える手間を減らしたいと考え、制作しました。既存の授業フォルダをそのまま利用できるファイル主体の設計です。

### 特徴・使い方

- フォルダ・個別PDFを開き、ドロップダウンから切り替え。
- ページ移動、ページ番号入力、閲覧位置の記憶。
- ページ別メモ、LaTeX数式の表示・再編集。
- 左側サイドバーでメモ一覧・検索。
- ジェスチャーによる拡大縮小、PC・タブレットでの分割比率調整、スマートフォンでの上下分割。
- 最近開いたファイル、端末内保存、前回の復元。
- 対応ブラウザでの自動保存・上書き保存、PWA・オフライン対応。

メモは元のPDFと同じ名前に `.notes.json` を付けたファイルに保存します。PDF本体は変更しません。直接書き込めない端末では保存アイコンからファイルを書き出し、必要に応じて元のメモを置き換えます。

### 技術・設計

HTML・CSS・JavaScript、PDF.js、KaTeX、IndexedDB、File System Access API、Service Workerを使用。ログインや独自のクラウド保存は不要です。GitHub Actionsで依存ライブラリを同梱して公開します。

### 制限

直接書き込みやフォルダの復元はブラウザの対応状況・権限に依存します。オフライン利用には事前の読み込みが必要です。端末内データは永続的なバックアップではないため、元ファイルを保管してください。今回の実機利用報告はありますが、全端末・全機能の検証結果は未掲載です。

## License & Attribution

No open-source license has been selected for the application. Third-party libraries, including PDF.js and KaTeX, retain their respective licenses. Users are responsible for the rights to their own documents.
