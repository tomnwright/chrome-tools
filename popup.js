async function updateUrlList() {
  let tabs = await chrome.tabs.query({ currentWindow: true });
  let urls = tabs.map(tab => `[${tab.title}](${tab.url})`).join('\n\n');
  
  document.getElementById('urlList').value = urls;
}

document.getElementById('refreshBtn').addEventListener('click', updateUrlList);

window.onload = updateUrlList;
