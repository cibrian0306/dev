(function () {
  function byId(id) {
    return document.getElementById(id);
  }

  function getValue(id) {
    var el = byId(id);
    if (!el) return "";
    return String(el.value || "").trim();
  }

  function enc(text) {
    return encodeURIComponent(String(text || ""));
  }

  function setYear() {
    var yearEl = byId("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function buildMessage() {
    var nombre = getValue("nombre");
    var telefono = getValue("telefono");
    var servicio = getValue("servicio");
    var ubicacion = getValue("ubicacion");
    var mensaje = getValue("mensaje");

    var lines = [];
    lines.push("Hola, me gustaría solicitar un presupuesto.");
    if (nombre) lines.push("Nombre: " + nombre);
    if (telefono) lines.push("Teléfono: " + telefono);
    if (servicio) lines.push("Servicio: " + servicio);
    if (ubicacion) lines.push("Ubicación: " + ubicacion);
    if (mensaje) lines.push("Mensaje: " + mensaje);

    return lines.join("\n");
  }

  function setupMobileMenu() {
    var menuButton = byId("menuButton");
    var mobilePanel = byId("mobilePanel");
    var menuBackdrop = byId("menuBackdrop");

    if (!menuButton || !mobilePanel) return;

    function setOpen(isOpen) {
      if (isOpen) {
        mobilePanel.removeAttribute("hidden");
        if (menuBackdrop) menuBackdrop.removeAttribute("hidden");
        menuButton.setAttribute("aria-expanded", "true");
        document.body.classList.add("menuOpen");
        document.body.style.overflow = "hidden";
      } else {
        mobilePanel.setAttribute("hidden", "");
        if (menuBackdrop) menuBackdrop.setAttribute("hidden", "");
        menuButton.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menuOpen");
        document.body.style.overflow = "";
      }
    }

    menuButton.addEventListener("click", function () {
      var isOpen = !mobilePanel.hasAttribute("hidden");
      setOpen(!isOpen);
    });

    mobilePanel.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.tagName === "A") setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });

    if (menuBackdrop) {
      menuBackdrop.addEventListener("click", function () {
        setOpen(false);
      });
    }

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 981px)").matches) setOpen(false);
    });
  }

  function setupWhatsApp() {
    var btn = byId("sendWhatsapp");
    if (!btn) return;

    btn.addEventListener("click", function (event) {
      // Si es un <a>, evitamos que navegue a un href fijo.
      event.preventDefault();
      var text = buildMessage();
      var url = "https://wa.me/523414133073?text=" + enc(text);
      window.open(url, "_blank", "noopener");
    });
  }

  function setupMailto() {
    var link = byId("sendMail");
    if (!link) return;

    function updateMailto() {
      var body = buildMessage();
      link.href =
        "mailto:contacto@industrialgarmisa.com" +
        "?subject=" + enc("Solicitud de presupuesto") +
        "&body=" + enc(body);
    }

    link.addEventListener("mouseenter", updateMailto);
    link.addEventListener("focus", updateMailto);
    link.addEventListener("click", updateMailto);
  }



  function setupScrollSpy() {
    var linksWrap = document.querySelector('.navLinks');
    if (!linksWrap) return;

    var links = linksWrap.querySelectorAll('a.navA[href^="#"]');
    if (!links || !links.length) return;

    var ids = ['inicio', 'quienes', 'servicios', 'portafolio', 'contacto'];
    var sections = ids.map(function (id) { return byId(id); }).filter(Boolean);
    if (!sections.length) return;

    function setActive(id) {
      for (var i = 0; i < links.length; i++) {
        var a = links[i];
        var href = a.getAttribute('href') || '';
        var isActive = href === ('#' + id);
        if (isActive) {
          a.classList.add('isActive');
          a.setAttribute('aria-current', 'page');
        } else {
          a.classList.remove('isActive');
          a.removeAttribute('aria-current');
        }
      }
    }

    if (!('IntersectionObserver' in window)) {
      // Fallback simple
      setActive('inicio');
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    }, {
      root: null,
      rootMargin: '-45% 0px -50% 0px',
      threshold: 0.01
    });

    sections.forEach(function (s) { obs.observe(s); });
  }

  function setupServiceQuickSelect() {
    var select = byId('servicio');
    var contact = byId('contacto');
    if (!select || !contact) return;

    var cards = document.querySelectorAll('.serviceCard[data-service]');
    if (!cards || !cards.length) return;

    function pick(service) {
      select.value = service;
      contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(function () {
        select.focus({ preventScroll: true });
      }, 450);
    }

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        var service = card.getAttribute('data-service') || '';
        if (service) pick(service);
      });

      card.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          var service = card.getAttribute('data-service') || '';
          if (service) pick(service);
        }
      });
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    setYear();
    setupMobileMenu();
    setupWhatsApp();
    setupMailto();
    setupScrollSpy();
    setupServiceQuickSelect();
  });
})();
