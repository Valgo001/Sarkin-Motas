 
 // ── CUSTOM CURSOR (desktop mouse only) ──
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const cursor = document.getElementById('cursor');
      const ring   = document.getElementById('cursorRing');
      let mx = 0, my = 0, rx = 0, ry = 0;

      document.addEventListener('mousemove', function(e) {
        mx = e.clientX;
        my = e.clientY;
        cursor.style.transform = 'translate(' + (mx - 6) + 'px, ' + (my - 6) + 'px)';
      });

      (function animRing() {
        rx += (mx - rx) * 0.12;
        ry += (my - ry) * 0.12;
        ring.style.transform = 'translate(' + (rx - 18) + 'px, ' + (ry - 18) + 'px)';
        requestAnimationFrame(animRing);
      })();

      document.querySelectorAll('a, button, .car-card, .feature-item').forEach(function(el) {
        el.addEventListener('mouseenter', function() { cursor.style.scale = '2'; });
        el.addEventListener('mouseleave', function() { cursor.style.scale = '1'; });
      });
    }

    // ── STICKY NAV ON SCROLL ──
    var navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function() {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // ── HERO PARALLAX (desktop only for performance) ──
    var hero   = document.getElementById('hero');
    var heroBg = hero.querySelector('.hero-bg');
    hero.classList.add('loaded');

    if (window.innerWidth > 768) {
      window.addEventListener('scroll', function() {
        if (window.scrollY < window.innerHeight) {
          heroBg.style.transform = 'scale(1) translateY(' + (window.scrollY * 0.28) + 'px)';
        }
      }, { passive: true });
    }

    // ── SCROLL REVEAL ──
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry, i) {
        if (entry.isIntersecting) {
          setTimeout(function() {
            entry.target.classList.add('visible');
          }, i * 70);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.reveal').forEach(function(el) {
      observer.observe(el);
    });

    // ── CAR FILTER ──
    document.querySelectorAll('.filter-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(function(b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');

        var filter = btn.dataset.filter;
        document.querySelectorAll('.car-card').forEach(function(card) {
          var match = filter === 'all' || card.dataset.cat === filter;
          card.style.opacity       = match ? '1' : '0.15';
          card.style.transform     = match ? '' : 'scale(0.97)';
          card.style.transition    = 'opacity 0.4s, transform 0.4s';
          card.style.pointerEvents = match ? 'auto' : 'none';
        });
      });
    });

    // ── MOBILE NAV ──
    function openMobileNav() {
      document.getElementById('mobileNav').classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileNav() {
      document.getElementById('mobileNav').classList.remove('open');
      document.body.style.overflow = '';
    }

    // ── CONTACT FORM → opens WhatsApp with pre-filled message ──
    document.getElementById('submitBtn').addEventListener('click', function() {
      var name  = document.getElementById('fname').value.trim();
      var phone = document.getElementById('fphone').value.trim();
      var car   = document.getElementById('fcar').value.trim();
      var msg   = document.getElementById('fmsg').value.trim();

      if (!name) {
        alert('Please enter your name.');
        return;
      }

      var text = 'Hi Sarkin Mota! 👋\nMy name is ' + name +
        (phone ? ', ' + phone : '') + '.\n' +
        (car   ? 'Interested in: ' + car + '.\n' : '') +
        (msg   || 'Please contact me about your cars.');

      window.open('https://wa.me/2348000000000?text=' + encodeURIComponent(text), '_blank');

      this.textContent = '✅ Opening WhatsApp...';
      var btn = this;
      setTimeout(function() { btn.textContent = '📩 Send My Enquiry'; }, 3000);
    });