/**
 * styleタグとコメントノードを除去し、全要素の属性も削除
 * @param {Node} node
 * @param {string[]} ignoreTags - 削除するタグのリスト
 * @param {string[]} keepAttributes - 維持する属性のリスト
 */

function cleanNode(
  /** @type {Node} */ node,
  /** @type {string[]} */ ignoreTags,
  /** @type {string[]} */ keepAttributes
) {
  // コメントノードを削除
  if (node.nodeType === Node.COMMENT_NODE) {
    if (node.parentNode) {
      node.parentNode.removeChild(node);
    }
    return;
  }
  // ignoreTags に含まれるタグを削除（大文字小文字を区別しない）
  const ignoreSet = normalizeList(ignoreTags);
  const keepSet = normalizeList(keepAttributes);
  if (
    node.nodeType === Node.ELEMENT_NODE &&
    node.nodeName &&
    ignoreSet.includes(node.nodeName.toLowerCase())
  ) {
    if (node.parentNode) {
      node.parentNode.removeChild(node);
    }
    return;
  }
  // 属性削除
  if (node.nodeType === Node.ELEMENT_NODE) {
    const elem = /** @type {Element} */ (node);
    for (let i = elem.attributes.length - 1; i >= 0; i--) {
      const attrName = elem.attributes[i].name.toLowerCase();
      // "data-*" のような前方一致ワイルドカードにも対応
      const keep = keepSet.some((k) =>
        k.endsWith("*") ? attrName.startsWith(k.slice(0, -1)) : k === attrName
      );
      if (!keep) {
        elem.removeAttribute(attrName);
      }
    }
  }
  // 再帰
  if (node.hasChildNodes() && node.childNodes) {
    // 子ノードを配列でコピーしてからループ（removeChildでchildNodesが変化するため）
    const children = Array.from(node.childNodes);
    for (let i = 0; i < children.length; i++) {
      cleanNode(children[i], ignoreTags, keepAttributes);
    }
  }
}

/**
 * 空白や改行を取り除く
 * @param {Node} node
 */
function stripWhitespace(/** @type {Node} */ node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const textNode = /** @type {Text} */ (node);
    // テキストノードの内容を正規化（前後の空白を削除）
    const cleanedText = textNode.textContent?.trim() || '';
    if (cleanedText === '') {
      // 空のテキストノードは削除
      if (textNode.parentNode) {
        textNode.parentNode.removeChild(textNode);
      }
    } else {
      textNode.textContent = cleanedText;
    }
    return;
  }

  // 子ノードを再帰的に処理
  if (node.hasChildNodes() && node.childNodes) {
    const children = Array.from(node.childNodes);
    for (let i = 0; i < children.length; i++) {
      stripWhitespace(children[i]);
    }
  }
}
