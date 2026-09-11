/**
 * Default configuration values for the Copy for LLM extension
 */

const DEFAULT_IGNORE_TAGS = ["style", "script", "link", "meta", "noscript"];
const DEFAULT_KEEP_ATTRIBUTES = ["href", "src", "alt", "title", "placeholder"];
const DEFAULT_STRIP_WHITESPACE = false;

/**
 * ユーザー入力（改行・カンマ・空白区切り、大文字小文字混在、<tag> 形式など）を
 * 小文字のトークン配列に正規化する
 * @param {string | string[] | undefined | null} value
 * @returns {string[]}
 */
function normalizeList(value) {
  const raw = Array.isArray(value) ? value.join("\n") : value ?? "";
  return raw
    .split(/[\s,]+/)
    .map((item) => item.trim().replace(/^<|>$/g, "").toLowerCase())
    .filter((item) => item.length > 0);
}
