#!/bin/bash

# パッケージスクリプト：拡張に必要なファイルをtmp/にコピーし、zipファイルに圧縮してdist/に保存

# 必要なディレクトリを作成
mkdir -p tmp dist

# tmpディレクトリを初期化
rm -rf tmp/*

# 拡張に必要なファイルをtmp/にコピー
echo "Copying extension files to tmp/..."
cp manifest.json tmp/
cp background.js tmp/
cp defaults.js tmp/
cp clean-node.js tmp/
cp get-clean-html.js tmp/
cp content.js tmp/
cp options.html tmp/
cp options.js tmp/
cp icon.png tmp/

# package.jsonからバージョンを取得
VERSION=$(node -p "require('./package.json').version")
echo "Package version: $VERSION"

# zipファイル名を生成
ZIP_NAME="copy-for-llm-v$VERSION.zip"

echo "Creating zip package: $ZIP_NAME"

# zipファイルを作成（tmpディレクトリ内でファイルを圧縮）
cd tmp
zip -r "../dist/$ZIP_NAME" ./*
cd ..

echo "Package created successfully: dist/$ZIP_NAME"

# 一時ディレクトリを削除
rm -rf tmp

echo "Temporary files cleaned up"