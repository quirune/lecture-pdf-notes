# PDFメモ / PDF Notes

講義PDFを読みながらページ別のメモを作成するブラウザアプリ。元のPDFメモのHTML/CSSと操作を移植した開発版です。個人の資料はリポジトリに含めません。

## 利用方法
- Chrome / Edge: PDFを開き、同じフォルダへのアクセスを許可。従来の `.pdf.notes.json` に自動保存します。
- Safari / iOS: PDFを選択し、必要に応じて「メモ読込」で既存JSONを読み込む。端末のIndexedDBに保存し、「保存」でJSONを書き出す。ファイル選択経由の直接上書きには対応しません。
- オフライン: 初回オンライン起動とキャッシュ完了後に利用する想定。端末ストレージの消去に備え、JSONを適宜書き出してください。

## Build / deploy
`npm install --ignore-scripts`、`npm test`、`npm run build`。`dist/` をHTTPサーバーで配信します。GitHub Pagesでは Settings → Pages → Source → GitHub Actions を選び、mainにpushします。ワークフローが依存ライブラリ・フォントを含む配信用ファイルを生成します。

## Privacy
PDFやメモをアプリ独自のサーバーへ送信しません。認証・クラウドAPIは使用しません。端末保存データはブラウザのサイトデータ削除で消去されます。Google Driveなどの同期フォルダはOSのファイル選択機能経由で利用できます。

## Status
開発初版。元コードをベースにした移植で、Macのブラウザで基本動作の利用報告あり。今回の変更後の実機動作、iOS、オフライン再起動は未検証。依存ライブラリのライセンス表示・配布条件も確認してください。