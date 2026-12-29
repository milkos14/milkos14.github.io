// Add your javascript here
// Don't forget to add it into respective layouts where this js file is needed

$(document).ready(function() {
  AOS.init( {
    // uncomment below for on-scroll animations to played only once
    // once: true  
  }); // initialize animate on scroll library

  function GetMyAge (){//Get my Age dynamically depending on Todays date onLoad
    const d = new Date();
    let year = d.getFullYear();
    let birthYear = 1996;
    document.getElementById("An_MyAge").innerHTML = year - birthYear;

  }

  GetMyAge();

  // Dark / Light mode toggle (shared with mini-projects via fm_theme)
  function isDarkTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function syncThemeUI() {
    var dark = isDarkTheme();
    var $btn = $('#themeToggle');
    if (!$btn.length) return;
    $btn.find('i').attr('class', dark ? 'fa fa-sun-o' : 'fa fa-moon-o');
    $btn.find('.cc-theme-label').text(dark ? 'Light' : 'Dark');
    $btn.attr('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    $btn.attr('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  syncThemeUI();

  $('#themeToggle').on('click', function() {
    var next = isDarkTheme() ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('fm_theme', next); } catch (e) {}
    syncThemeUI();

    // Sync live preview iframe if open
    var frame = document.getElementById('projectPreviewFrame');
    if (frame && frame.contentDocument && frame.contentDocument.documentElement) {
      try {
        frame.contentDocument.documentElement.setAttribute('data-theme', next);
      } catch (e) {}
    }
  });

  // Interactive project preview modal
  $('#projectPreviewModal').on('show.bs.modal', function(event) {
    var trigger = $(event.relatedTarget);
    var title = trigger.data('project-title') || 'Project Preview';
    var src = trigger.data('project-src');
    var size = trigger.data('modal-size');
    var modal = $(this);
    modal.find('#projectPreviewModalLabel').text(title);
    modal.find('.modal-dialog').toggleClass('cc-modal-wide', size === 'wide');
    if (src) {
      modal.find('#projectPreviewFrame').attr('src', src);
      modal.find('#projectPreviewExternal').attr('href', src);
    }
  }).on('hidden.bs.modal', function() {
    $(this).find('#projectPreviewFrame').attr('src', 'about:blank');
  });
});

// Smooth scroll for links with hashes
$('a.smooth-scroll')
.click(function(event) {
  // On-page links
  if (
    location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') 
    && 
    location.hostname == this.hostname
  ) {
    // Figure out element to scroll to
    var target = $(this.hash);
    target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
    // Does a scroll target exist?
    if (target.length) {
      // Only prevent default if animation is actually gonna happen
      event.preventDefault();
      $('html, body').animate({
        scrollTop: target.offset().top
      }, 1000, function() {
        // Callback after animation
        // Must change focus!
        var $target = $(target);
        $target.focus();
        if ($target.is(":focus")) { // Checking if the target was focused
          return false;
        } else {
          $target.attr('tabindex','-1'); // Adding tabindex for elements not focusable
          $target.focus(); // Set focus again
        };
      });
    }
  }
});
