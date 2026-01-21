/** @odoo-module **/

import publicWidget from "@web/legacy/js/public/public_widget";

/**
 * Website Custom Templates - Sticky Header & Custom Menu
 * Odoo 18 Compatible
 */

// Debug logger utility
const log = {
    debug: (...args) => { /* disabled */ },
    warn: (...args) => { /* disabled */ },
    error: (...args) => { console.error('[WCT-Header]', ...args); },
    info: (...args) => { /* disabled */ }
};

/**
 * Odoo'nun standart menü widget'larını custom header için devre dışı bırak.
 * Bu, menu.js'deki _moveMegaMenu, _onMegaMenuClick ve _updateActiveMenuLinks hatalarını önler.
 */

// Güvenli widget override helper
const safeExtendWidget = (widgetName, newSelector, methodOverrides = {}) => {
  try {
    if (publicWidget.registry[widgetName]) {
      const OriginalWidget = publicWidget.registry[widgetName];
      publicWidget.registry[widgetName] = OriginalWidget.extend({
        selector: newSelector,
        ...methodOverrides,
      });
      log.debug(`Override success: ${widgetName}`);
    }
  } catch (e) {
    log.warn(`Could not override ${widgetName}:`, e);
  }
};

// NavBar widget'ını custom header için devre dışı bırak
safeExtendWidget(
  "NavBar",
  ".o_main_navbar:not(.o_header_polis .o_main_navbar)"
);

// WebsiteNavbar widget'ını custom header için devre dışı bırak
safeExtendWidget(
  "WebsiteNavbar",
  "#oe_main_menu_navbar:not(.o_header_polis #oe_main_menu_navbar)"
);

// MenuWebsiteMegaMenu widget'ını custom header için devre dışı bırak
safeExtendWidget(
  "MenuWebsiteMegaMenu",
  "#top_menu:not(.o_header_polis #top_menu)"
);

// StandardWebsiteNavbar widget'ını custom header için devre dışı bırak
safeExtendWidget("StandardWebsiteNavbar", "header:not(.o_header_polis)", {
  _updateActiveMenuLinks: function () {
    try {
      const menuLinks = this.el?.querySelectorAll?.(
        ".nav-link, .dropdown-item"
      );
      if (!menuLinks) return;

      menuLinks.forEach((link) => {
        if (link && link.classList) {
          link.classList.remove("active");
          if (
            link.href &&
            window.location.href.includes(link.getAttribute("href"))
          ) {
            link.classList.add("active");
          }
        }
      });
    } catch (e) {
      log.warn('_updateActiveMenuLinks error prevented:', e);
    }
  },
});

/**
 * Polis Header - Basit ve Çalışan Çözüm
 * - Mega Menu: Basit hover ile açılır/kapanır
 * - Profile Dropdown: Bootstrap native click ile çalışır
 * - Website Editor: Menüler açık kalır
 */
publicWidget.registry.PolisHeaderSticky = publicWidget.Widget.extend({
  selector: "header#top.o_header_polis",

  start: function () {
    log.debug('Widget başlatılıyor...');
    this._super.apply(this, arguments);

    this._destroyBootstrapDropdowns();
    this._cleanupOdooEvents();
    this._initStickyHeader();
    this._setupDesktopMenu();
    this._setupProfileDropdown();
    this._setupMobileMenu();
    
    log.debug('Widget başlatıldı');
  },

  /**
   * Bootstrap Dropdown instance'larını destroy et (SADECE mega menü için)
   * Profile dropdown'a DOKUNMA - Bootstrap native handle etsin
   */
  _destroyBootstrapDropdowns: function () {
    const megaMenuContainer = this.el.querySelector(".polis-mega-menu");
    if (!megaMenuContainer) return;

    // SADECE mega menu içindeki dropdown'ları hedefle
    // Profile dropdown'u EXCLUDE ET
    const dropdownToggles = megaMenuContainer.querySelectorAll(
      '[data-bs-toggle="dropdown"]:not(.profile-dropdown *), .dropdown-toggle:not(.profile-dropdown *)'
    );

    dropdownToggles.forEach((toggle) => {
      if (window.bootstrap && window.bootstrap.Dropdown) {
        const instance = window.bootstrap.Dropdown.getInstance(toggle);
        if (instance) {
          instance.dispose();
        }
      }

      toggle.removeAttribute("data-bs-toggle");
      toggle.removeAttribute("data-bs-auto-close");
      toggle.removeAttribute("aria-expanded");
      toggle.classList.remove("dropdown-toggle");

      if (window.$ && $(toggle).length) {
        $(toggle).off("click.bs.dropdown");
      }
    });
  },

  /**
   * Odoo'nun event listener'larını temizle
   */
  _cleanupOdooEvents: function () {
    const megaMenuToggles = this.el.querySelectorAll(
      ".o_mega_menu_toggle, .nav-link"
    );

    megaMenuToggles.forEach((el) => {
      if (window.$ && $(el).length) {
        $(el).off(
          "click.OdooWebsiteNavbar click.bs.dropdown mouseenter mouseleave"
        );
      }
    });
  },

  /**
   * Desktop Mega Menü - HOVER ile açılma (basit)
   */
  _setupDesktopMenu: function () {
    const desktopMenu = this.el.querySelector(".polis-mega-menu");
    if (!desktopMenu) return;

    const navItems = desktopMenu.querySelectorAll(".nav-item.dropdown");

    navItems.forEach((item) => {
      const link = item.querySelector(":scope > .nav-link");
      const menu = item.querySelector(
        ":scope > .dropdown-menu, :scope > .o_mega_menu"
      );

      if (link && menu) {
        // Link click - preventDefault
        link.addEventListener("click", (e) => {
          const href = link.getAttribute("href");
          if (!href || href === "#" || href === "javascript:void(0)") {
            e.preventDefault();
            e.stopPropagation();
          }
        });

        // Basit hover - açma
        item.addEventListener("mouseenter", () => {
          menu.classList.add("show");
        });

        // Basit hover - kapatma
        item.addEventListener("mouseleave", () => {
          menu.classList.remove("show");
        });
      }
    });
  },

  /**
   * Profile Dropdown - Vanilla JS click-based dropdown
   * Bootstrap'ın otomatik davranışını bypass et
   * Sadece click ile aç, dışarı tıklanınca kapat
   */
  _setupProfileDropdown: function () {
    const profileDropdown = this.el.querySelector(".js-profile-dropdown");
    if (!profileDropdown) {
      log.debug('Profile dropdown bulunamadı');
      return;
    }

    const dropdownToggle = profileDropdown.querySelector('.js-profile-dropdown-toggle');
    const dropdownMenu = profileDropdown.querySelector('.dropdown-menu');
    
    if (!dropdownToggle || !dropdownMenu) {
      log.debug('Dropdown toggle veya menu bulunamadı');
      return;
    }

    // Bootstrap data attribute'lerini kaldır (çakışmayı engelle)
    dropdownToggle.removeAttribute('data-bs-toggle');
    dropdownToggle.removeAttribute('data-bs-auto-close');
    dropdownToggle.classList.remove('dropdown-toggle');

    // CLICK: Toggle dropdown
    dropdownToggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = dropdownMenu.classList.contains('show');
      log.debug('Profile dropdown toggle clicked, isOpen:', isOpen);
      
      // Tüm açık dropdown'ları kapat
      document.querySelectorAll('.js-profile-dropdown .dropdown-menu.show').forEach(menu => {
        menu.classList.remove('show');
      });
      
      // Bu dropdown'ı toggle et
      if (!isOpen) {
        dropdownMenu.classList.add('show');
      }
    });

    // DOCUMENT CLICK: Dışarı tıklanınca kapat
    const closeHandler = function (e) {
      // Dropdown veya toggle'ın dışına tıklanmışsa
      if (!profileDropdown.contains(e.target)) {
        if (dropdownMenu.classList.contains('show')) {
          log.debug('Dışarı tıklandı, dropdown kapatılıyor');
          dropdownMenu.classList.remove('show');
        }
      }
    };
    
    // Sadece bir kez ekle (duplicate listener önlemek için)
    document.removeEventListener('click', closeHandler);
    document.addEventListener('click', closeHandler);

    // DROPDOWN ITEM CLICK: Item'a tıklanınca kapat
    const dropdownItems = dropdownMenu.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
      item.addEventListener('click', function (e) {
        log.debug('Dropdown item tıklandı, dropdown kapatılıyor');
        dropdownMenu.classList.remove('show');
      });
    });

    log.debug('Profile dropdown vanilla JS ile setup edildi');
  },

  /**
   * Sticky Header - Topbar ve Marquee gizleme ile
   */
  _initStickyHeader: function () {
    const self = this;
    const stickyWrapper = self.el.querySelector("#polis_sticky_header");
    if (!stickyWrapper) {
      log.warn('Sticky wrapper (#polis_sticky_header) bulunamadı');
      return;
    }

    const topbar = self.el.querySelector(".polis-topbar");
    const marquee = self.el.querySelector(".polis-marquee-banner");

    // Placeholder oluştur
    const placeholder = document.createElement("div");
    placeholder.className = "sticky-placeholder";
    placeholder.style.display = "none";
    stickyWrapper.parentNode.insertBefore(placeholder, stickyWrapper);

    // Scroll threshold hesapla
    const getScrollThreshold = () => {
      let threshold = 0;
      if (topbar) threshold += topbar.offsetHeight;
      if (marquee) threshold += marquee.offsetHeight;
      return threshold;
    };

    // Scroll handler
    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const threshold = getScrollThreshold();

      if (scrollTop > threshold) {
        if (!stickyWrapper.classList.contains("is-fixed")) {
          placeholder.style.height = stickyWrapper.offsetHeight + "px";
          placeholder.style.display = "block";
          stickyWrapper.classList.add("is-fixed");

          stickyWrapper.style.position = "fixed";
          stickyWrapper.style.top = "0";
          stickyWrapper.style.left = "0";
          stickyWrapper.style.right = "0";
          stickyWrapper.style.width = "100%";
          stickyWrapper.style.zIndex = "1030";
        }

        if (topbar && topbar.style.display !== "none") {
          topbar.style.display = "none";
        }

        if (marquee && marquee.style.display !== "none") {
          marquee.style.display = "none";
        }
      } else {
        if (stickyWrapper.classList.contains("is-fixed")) {
          stickyWrapper.classList.remove("is-fixed");
          placeholder.style.display = "none";

          stickyWrapper.style.position = "";
          stickyWrapper.style.top = "";
          stickyWrapper.style.left = "";
          stickyWrapper.style.right = "";
          stickyWrapper.style.width = "";
          stickyWrapper.style.zIndex = "";
        }

        if (topbar && topbar.style.display === "none") {
          topbar.style.display = "";
        }

        if (marquee && marquee.style.display === "none") {
          marquee.style.display = "";
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
  },

  /**
   * Mobil Menü Yönetimi
   */
  _setupMobileMenu: function () {
    const mobileContainer =
      this.el.querySelector("#top_menu_collapse_mobile") ||
      this.el.querySelector("#mobile_menu_polis");
    if (!mobileContainer) return;

    const allLinks = mobileContainer.querySelectorAll("a, .nav-link");
    allLinks.forEach((link) => {
      if (window.$ && $(link).length) {
        $(link).off();
      }
      link.removeAttribute("data-trigger");
      link.removeAttribute("data-bs-toggle");
      link.removeAttribute("data-bs-target");
      link.classList.remove("o_mega_menu_toggle");
      link.classList.remove("dropdown-toggle");
    });

    const navItems = mobileContainer.querySelectorAll(".nav-item");

    navItems.forEach((item) => {
      const link = item.querySelector(":scope > a.nav-link");
      const menu = item.querySelector(
        ":scope > .dropdown-menu, :scope > .o_mega_menu"
      );

      if (link && menu) {
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);

        newLink.addEventListener(
          "click",
          (e) => {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            const isOpen = menu.classList.contains("show");

            mobileContainer
              .querySelectorAll(".dropdown-menu.show, .o_mega_menu.show")
              .forEach((m) => {
                if (m !== menu) {
                  m.classList.remove("show");
                  const parentItem = m.closest(".nav-item");
                  if (parentItem) {
                    parentItem.classList.remove("show");
                  }
                }
              });

            menu.classList.toggle("show", !isOpen);
            item.classList.toggle("show", !isOpen);

            return false;
          },
          true
        );
      }
    });
  },
});

export default publicWidget.registry.PolisHeaderSticky;
