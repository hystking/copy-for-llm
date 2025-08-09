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
  // ignoreTags に含まれるタグを削除
  if (
    node.nodeType === Node.ELEMENT_NODE &&
    node.nodeName &&
    ignoreTags.includes(node.nodeName.toLowerCase())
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
      const attrName = elem.attributes[i].name;
      if (!keepAttributes.includes(attrName)) {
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
  ``;
}
