const path = require("path");

module.exports = {
  mode: "development", // ← ビルドモード（警告回避）
  entry: "./src/index.ts", // ← エントリーポイント
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "public"),
  },
  resolve: {
    extensions: [".ts", ".js"], // ← import時の拡張子省略を許可
  },
  module: {
    rules: [
      {
        test: /\.ts$/, // ← TypeScriptを対象に
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
};