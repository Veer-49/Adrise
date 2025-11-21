// Loads the centralized footer into pages that contain a <div id="site-footer"></div>
document.addEventListener('DOMContentLoaded', function () {
  var placeholder = document.getElementById('site-footer');
  if (!placeholder) return;

  // Use relative path so it works when the site is served from project root
  fetch('footer.html')
    .then(function (res) {
      if (!res.ok) throw new Error('Network response was not ok');
      return res.text();
    })
    .then(function (html) {
      placeholder.innerHTML = html;
    })
    .catch(function (err) {
      // Fail loudly in console for debugging
      console.error('Failed to load footer:', err);
    });
});
