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
        // Insert the fetched HTML
        placeholder.innerHTML = html;

        // Execute any scripts included in the fetched HTML. When inserting
        // via innerHTML, browsers do not execute external script tags, so
        // we recreate them to force execution (preserving src or inline code).
        try {
          var scripts = placeholder.querySelectorAll('script');
          scripts = Array.prototype.slice.call(scripts);
          scripts.forEach(function(oldScript) {
            var newScript = document.createElement('script');
            // Copy attributes
            for (var i = 0; i < oldScript.attributes.length; i++) {
              var attr = oldScript.attributes[i];
              newScript.setAttribute(attr.name, attr.value);
            }

            if (oldScript.src) {
              // External script - set src to load and execute
              newScript.src = oldScript.src;
              // Ensure same loading order by disabling async
              newScript.async = false;
            } else {
              // Inline script - copy the content
              newScript.textContent = oldScript.textContent;
            }

            // Replace the old script node so the new one runs
            oldScript.parentNode.replaceChild(newScript, oldScript);
          });
        } catch (err) {
          console.error('Error executing injected footer scripts:', err);
        }
    })
    .catch(function (err) {
      // Fail loudly in console for debugging
      console.error('Failed to load footer:', err);
    });
});
