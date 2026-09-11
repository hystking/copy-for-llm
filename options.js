// Load saved options and populate the form
document.addEventListener("DOMContentLoaded", () => {
  /** @type {HTMLTextAreaElement | null} */
  // @ts-ignore
  const ignoreTagsTextarea = document.getElementById("ignoreTags");
  /** @type {HTMLTextAreaElement | null} */
  // @ts-ignore
  const keepAttributesTextarea = document.getElementById("keepAttributes");
  /** @type {HTMLInputElement | null} */
  // @ts-ignore
  const stripWhitespaceCheckbox = document.getElementById("stripWhitespace");

  if (!ignoreTagsTextarea || !keepAttributesTextarea || !stripWhitespaceCheckbox) {
    throw new Error("Required elements not found in the DOM");
  }

  chrome.storage.sync.get(["ignoreTags", "keepAttributes", "stripWhitespace"]).then((result) => {
    ignoreTagsTextarea.value = (result.ignoreTags ?? DEFAULT_IGNORE_TAGS).join(
      "\n"
    );
    keepAttributesTextarea.value = (
      result.keepAttributes ?? DEFAULT_KEEP_ATTRIBUTES
    ).join("\n");
    stripWhitespaceCheckbox.checked =
      result.stripWhitespace ?? DEFAULT_STRIP_WHITESPACE;
  });
});

// Handle form submission
document.getElementById("optionsForm")?.addEventListener("submit", (event) => {
  event.preventDefault();

  /** @type {HTMLTextAreaElement | null} */
  // @ts-ignore
  const ignoreTagsTextarea = document.getElementById("ignoreTags");
  /** @type {HTMLTextAreaElement | null} */
  // @ts-ignore
  const keepAttributesTextarea = document.getElementById("keepAttributes");
  /** @type {HTMLInputElement | null} */
  // @ts-ignore
  const stripWhitespaceCheckbox = document.getElementById("stripWhitespace");

  if (!ignoreTagsTextarea || !keepAttributesTextarea || !stripWhitespaceCheckbox) {
    return;
  }

  // Parse textarea values into arrays (filter out empty lines)
  const ignoreTags = normalizeList(ignoreTagsTextarea.value);

  const keepAttributes = normalizeList(keepAttributesTextarea.value);

  chrome.storage.sync
    .set({
      ignoreTags,
      keepAttributes,
      stripWhitespace: stripWhitespaceCheckbox.checked,
    })
    .then(() => {
      alert("Options saved successfully!");
      window.location.reload();
    })
    .catch((error) => {
      console.error("Error saving options:", error);
      alert("Error saving options. Please try again.");
    });
});
