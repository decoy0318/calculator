# Calculator - React Native(Expo)電卓アプリ

スタイリッシュなデザインと四則演算機能を備えたReact Native電卓アプリです。

## 特徴

- 🎨 **モダンなデザイン**: ダークモードベースのグラデーション背景
- ✨ **ガラスモーフィズム**: 半透明なボタンとネオンアクセントカラー
- 📱 **レスポンシブ**: スムーズなタッチフィードバックとアニメーション
- 🧮 **四則演算**: 加算、減算、乗算、除算をサポート
- 🎯 **追加機能**: パーセント計算、正負反転、クリア機能
- 🌐 **マルチプラットフォーム**: iOS、Android、Web対応

## 実行方法（超簡単！）

```bash
npm start
```

実行後、以下のオプションから選択:
- **i** キーを押す → iOSシミュレータで開く
- **a** キーを押す → Androidエミュレータで開く  
- **w** キーを押す → Webブラウザで開く
- **QRコード**をスキャン → 実機で開く（Expo Goアプリ必要）

または直接実行:

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## デザインコンセプト

- **グラデーション背景**: 深みのあるパープル系のグラデーション (`#0f0c29` → `#302b63` → `#24243e`)
- **ガラスモーフィズムボタン**: 半透明で光沢のあるボタンデザイン
- **ネオンアクセント**: 演算子ボタンには赤、イコールボタンには緑のアクセント
- **プレスアニメーション**: ボタンを押すと縮小効果（scale: 0.95）

## プロジェクト構造

```
calculator/
├── App.tsx                          # メインアプリコンポーネント
├── src/
│   ├── components/
│   │   ├── Calculator.tsx           # 電卓UIコンポーネント
│   │   └── Calculator.styles.ts    # スタイル定義（StyleSheet分離）
│   └── hooks/
│       └── useCalculator.ts         # 電卓のビジネスロジック
├── package.json
└── tsconfig.json
```

## 使用方法

1. **数字入力**: 0-9のボタンをタップして数値を入力
2. **演算子選択**: +、-、×、÷ボタンで演算を選択
3. **計算実行**: =ボタンで計算結果を表示
4. **クリア**: ACボタンで全てクリア
5. **その他の機能**:
   - **±**: 正負を反転
   - **%**: パーセント計算
   - **.**: 小数点入力

## 技術スタック

- **Expo SDK** 54.0.0
- **React Native** 0.81.5
- **TypeScript** 5.3
- **expo-linear-gradient** - グラデーション背景
- **React Hooks** - 状態管理とビジネスロジック

## スタイリングについて

このプロジェクトはReact NativeのStyleSheetを使用していますが、**スタイルを完全に別ファイルに分離**しています。

`src/components/Calculator.styles.ts` にすべてのスタイルを定義し、TypeScriptコンポーネント（`Calculator.tsx`）とは分離して管理しています。これによりCSS/SCSSと同様の開発体験を実現しています。

## カスタマイズ

### 配色の変更

`src/components/Calculator.tsx`のグラデーション設定:

```typescript
colors={['#0f0c29', '#302b63', '#24243e']}
```

`src/components/Calculator.styles.ts`のボタンの色:

```typescript
numberButton: {
  backgroundColor: 'rgba(80, 80, 120, 0.5)',
}
operatorButton: {
  backgroundColor: 'rgba(255, 100, 100, 0.5)',
}
```

## ライセンス

MIT
