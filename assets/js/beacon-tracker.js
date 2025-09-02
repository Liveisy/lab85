/**
 * Beacon Tracking Script
 * Tracks clicks on elements with class 'clicksterTag' and data-track-url attribute
 * Sends tracking data using navigator.sendBeacon for reliable tracking during page navigation
 */
document.addEventListener('DOMContentLoaded', function() {
  var clicksterLinks = document.querySelectorAll('a.clicksterTag[data-track-url]');
  
  clicksterLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      var trackUrl = this.getAttribute('data-track-url');
      var elementId = this.getAttribute('id') || 'unknown';
      var elementHref = encodeURIComponent(this.getAttribute('href') || '');
      
      // Append element info to the beacon URL
      var fullBeaconUrl = trackUrl + "&element_id=" + elementId + "&element_href=" + elementHref;
      
      // Use navigator.sendBeacon to send tracking data in the background
      // This ensures the tracking request completes even during page navigation
      if (navigator.sendBeacon) {
        navigator.sendBeacon(fullBeaconUrl);
      } else {
        // Fallback for browsers that don't support sendBeacon
        var xhr = new XMLHttpRequest();
        xhr.open('POST', fullBeaconUrl, true);
        xhr.send();
      }
      
      // Let the default link behavior continue
      return true;
    });
  });
});
