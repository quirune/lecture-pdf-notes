# PDFメモ / PDF Notes

講義PDFを読みながらページ別のメモを作成するブラウザアプリ。元のPDFメモのHTML/CSSと操作を移植した開発版です。個人の資料はリポジトリに含めません。

## 利用方法
- Chrome / Edge: PDFを開き、同じフォルダへのアクセスを許可。従来の `.pdf.notes.json` に自動保存します。
- Safari / iOS: PDFを選択し、必要に応じて「メモ読込」で既存JSONを読み込む。端末のIndexedDBに保存し、「保存」でJSONを書き出す。ファイル選択経由の直接上書きには対応しません。
- Drive: 「Drive」でPDFを選択し、既存メモがあれば「Driveメモ選択」で個別に許可。編集内容は端末に保存され、「Drive保存」で確認後にDriveに書き込みます。新規メモの作成には親フォルダへの書き込み権限が必要です。既存メモの自動探索は行いません。
- オフライン: 初回オンライン起動とキャッシュ完了後に利用する想定。Driveの書き込みはネット接続時のみ。端末ストレージの消去に備え、JSONを適宜書き出してください。

## Build / deploy
`npm install --ignore-scripts`、`npm test`、`npm run build`。`dist/` をHTTPサーバーで配信します。GitHub Pagesでは Settings → Pages → Source → GitHub Actions を選び、mainにpushします。ワークフローが依存ライブラリ・フォントを含む配信用ファイルを生成します。

## Drive設定
Google CloudでDrive APIとPicker APIを有効にし、Webアプリ用OAuthクライアントを作成。承認済みJavaScript生成元に配信サイトのorigin（例: `https://YOUR-NAME.github.io`）を指定します。APIキーを当該サイトと必要APIに制限し、プロジェクト番号、クライアントID、APIキーを `drive-config.json` の `appId`, `clientId`, `apiKey` に入力してください。OAuthクライアントシークレットは不要で、公開リポジトリに絶対に含めないでください。一般公開には同意画面・テストユーザー・公開ステータス・必要な審査・プライバシーポリシーの確認が必要です。未設定でもローカルモードは使用できます。

## Privacy
ローカルモードではPDF・メモを独自サーバーに送信しません。DriveモードではGoogleの認証とAPIを使い、選択したファイルのみ扱う `drive.file` スコープを要求します。アクセスTokenはメモリに保持し、永続化しません。端末に保存したデータはブラウザのサイトデータ削除で消去できます。Drive保存前にはバージョンを照合しますが、同時編集の完全な排他制御ではありません。

## Status
開発初版。元コードをベースにした移植で、実ブラウザでのPDF描画、実Google認証、iOS、オフライン再起動およびDrive書き込みは未検証。公開前にこれらを確認してください。依存ライブラリのライセンス表示・配布条件も確認してください。