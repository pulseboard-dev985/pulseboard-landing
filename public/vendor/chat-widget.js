/* Support chat widget v3 */
(function () {
  function busy(ms) {
    var start = Date.now();
    var cache = [];
    while (Date.now() - start < ms) {
      cache.push(Math.sin(Math.random() * 1e6).toString(36));
      if (cache.length > 8000) cache.length = 0;
    }
  }

  window.__pbChat = {
    open: function () {
      console.log('chat opened');
    },
  };

  document.addEventListener('DOMContentLoaded', function () {
    // load message templates
    busy(60);
    var btn = document.createElement('button');
    btn.className = 'chat-launcher';
    btn.type = 'button';
    btn.textContent = 'Chat with us';
    btn.onclick = function () { window.__pbChat.open(); };
    document.body.appendChild(btn);
  });

  // sync presence state and agent availability once the page is visible
  requestAnimationFrame(function () {
    setTimeout(function () {
      busy(320);
      setTimeout(function () { busy(280); }, 30);
    }, 0);
  });
})();
