/**
 * 選択されたテキスト範囲からLLMに適したクリーンなHTMLを生成する
 *
 * この関数は以下の処理を行います：
 * 1. 選択範囲のDOMをクローン作成
 * 2. 指定されたignoreTagsに基づいて不要なタグを削除
 * 3. 指定されたkeepAttributesに基づいて指定された属性以外の属性を削除
 * 4. コメントノードを削除
 * 5. クリーンアップされたHTMLを文字列として返却
 *
 * @param {Selection} selection - ブラウザのSelection オブジェクト
 * @param {string[]} ignoreTags - 削除するタグのリスト
 * @param {string[]} keepAttributes - 維持する属性のリスト
 * @param {boolean} stripWhitespaceEnabled - 空白削除を有効にするかどうか
 * @returns {string} クリーンアップされたHTML文字列、選択がない場合は空文字列
 */
function getCleanHTML(
  /** @type {Selection | undefined | null} */ selection,
  /** @type {string[]} */ ignoreTags,
  /** @type {string[]} */ keepAttributes,
  /** @type {boolean} */ stripWhitespaceEnabled
) {
  if (selection == null) {
    return "";
  }
  if (selection.rangeCount <= 0) {
    return "";
  }

  const fakeContainer = document.createElement("div");
  fakeContainer.appendChild(selection.getRangeAt(0).cloneContents());

  cleanNode(fakeContainer, ignoreTags, keepAttributes);
  if (stripWhitespaceEnabled) {
    stripWhitespace(fakeContainer);
  }

  return fakeContainer.innerHTML.trim();
}
