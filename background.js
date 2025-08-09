chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "copyForLLM",
    title: "Copy for LLM",
    contexts: ["selection"],
  });
});

chrome.contextMenus.onClicked.addListener(
  /**
   * @param {chrome.contextMenus.OnClickData} info
   * @param {chrome.tabs.Tab | undefined} tab
   */
  (info, tab) => {
    if (info.menuItemId === "copyForLLM" && tab?.id) {
      chrome.tabs.sendMessage(tab.id, { action: "copyCleanHTML" });
    }
  }
);
