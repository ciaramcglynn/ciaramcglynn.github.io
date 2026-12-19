// Topic filter for the Writing page.
// Without JavaScript, every post is shown and the filter stays hidden.
(function () {
  var filter = document.querySelector('[data-topic-filter]');
  if (!filter) return;
  var buttons = filter.querySelectorAll('button[data-topic]');
  var items = document.querySelectorAll('.post-item');
  var empty = document.querySelector('[data-filter-empty]');
  var status = document.querySelector('[data-filter-status]');

  // Only show the filter when there is more than one topic to choose from.
  if (buttons.length <= 2) return;
  filter.hidden = false;

  function show(topic, label) {
    var shown = 0;
    items.forEach(function (item) {
      var match = topic === 'all' || item.getAttribute('data-topic') === topic;
      item.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-topic') === topic ? 'true' : 'false');
    });
    if (empty) empty.hidden = shown > 0;
    if (status) status.textContent = (topic === 'all' ? 'Showing all posts' : 'Showing ' + shown + ' ' + (shown === 1 ? 'post' : 'posts') + ' on ' + label);
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { show(b.getAttribute('data-topic'), b.textContent); });
  });
})();
