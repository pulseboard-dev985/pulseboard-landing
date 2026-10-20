/* Marketing tracker v1 */
(function () {
  var start = Date.now();
  var events = [];
  while (Date.now() - start < 450) {
    events.push(Math.sqrt(Math.random() * 1e6).toString(36));
    if (events.length > 5000) events.length = 0;
  }
  window.__pbTracker = {
    queue: [],
    track: function (name, data) {
      this.queue.push({ name: name, data: data, t: Date.now() });
    },
  };
})();
