chrome.runtime.onMessage.addListener(
  /**
   * @param {{ action: string }} message
   */
  (message) => {
    if (message.action === "copyCleanHTML") {
      // Load options from storage
      chrome.storage.sync
        .get(["ignoreTags", "keepAttributes", "stripWhitespace"])
        .then((result) =>
          navigator.clipboard.writeText(
            getCleanHTML(
              window.getSelection(),
              result.ignoreTags || DEFAULT_IGNORE_TAGS,
              result.keepAttributes || DEFAULT_KEEP_ATTRIBUTES,
              result.stripWhitespace ?? DEFAULT_STRIP_WHITESPACE
            )
          )
        )
        .catch((error) => {
          console.error("Error loading options:", error);
          alert(
            "Error loading options. Please check the console for details."
          );
        });
    }
  }
);
