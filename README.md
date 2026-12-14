# IgxGrid - 指定したセルを、コードから編集モードにする

IgxGrid で、指定したセルをコードから編集モードにするサンプルです。
セルの `editMode` を `true` にするだけでは、アクティブなセルが元の場所に残り、編集中のセルとは別のセルに枠が表示されます。
このサンプルでは、`navigation.setActiveNode` でアクティブなセルを編集対象のセルに移してから、そのセルを編集モードにしています。

詳しい解説は、KB 記事「[IgxGrid - 指定したセルを、コードから編集モードにする](https://kb.jp.infragistics.com/?p=19053)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): ボタンのクリックで、4 行目の Name 列のセルを `getCellByColumn` で取得します。`navigation.setActiveNode` でそのセルをアクティブにしてから、`editMode` を `true` にしています。
- [src/app/home/home.html](src/app/home/home.html): 編集を始めるボタンと、すべての列を `[editable]="true"` にした IgxGrid を配置しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
