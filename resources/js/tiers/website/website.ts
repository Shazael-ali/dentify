/**
 * website.ts Common Script File
 *
 * @project yii2
 * @company Codendot <https://codendot.com>
 * @author Jawdat Sobh <jawdat@codendot.com>
 * @since Monday, July 10, 2023 at 11:49 AM GMT+3
 *
 */

import "@scss/tiers/website/website.scss";
import "@/native";
import AOS from "aos";
import "aos/dist/aos.css";
import Swiper from "swiper";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/swiper-bundle.css";

(() => {
  const toggleMenu = () => {
    const menuIcon = document.querySelector(".menu-icon") as HTMLElement;
    const mobileMenu = document.querySelector(".mobile-menu") as HTMLElement;
    const closeBtn = document.querySelector(".btn-close") as HTMLElement;
    const body = document.body;

    menuIcon.addEventListener("click", (e) => {
      mobileMenu.classList.add("active");
      body.style.overflow = "hidden";
    });

    closeBtn.addEventListener("click", (e) => {
      mobileMenu.classList.remove("active");
      body.style.overflow = "";
    });

    const menuItems = document.querySelectorAll(".mobile-menu .menu-item > a");

    menuItems.forEach((item) => {
      item.addEventListener("click", function (e) {
        e.preventDefault();
        const parent = this.parentElement;
        const submenu = parent.querySelector(".submenu");

        document.querySelectorAll(".mobile-menu .submenu").forEach((sub) => {
          if (sub !== submenu) {
            sub.style.display = "none";
          }
        });

        submenu.style.display =
          submenu.style.display === "flex" ? "none" : "flex";
      });
    });
  };

  const toggleDetails = () => {
    const collapseIcon = document.querySelector(".header .icon");
    const vertical = document.querySelector(".shape .vertical") as HTMLElement;
    const content = document.querySelector(
      ".description .content"
    ) as HTMLElement;

    collapseIcon?.addEventListener("click", (e: any) => {
      if (content.style.height === "0px") {
        content.style.height = content.scrollHeight + "px";
        vertical.style.rotate = "0deg";
      } else {
        content.style.height = "0px";
        vertical.style.rotate = "-90deg";
      }
    });
  };

  function main() {
    AOS.init({
      offset: 250,
      delay: 0,
      duration: 800,
      easing: "ease-in-out",
      once: true,
      mirror: true,
      anchorPlacement: "top-bottom",
    });

    new Swiper(".swiper", {
      loop: true,
      effect: "fade",
      modules: [Pagination, Autoplay, EffectFade],
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      slidesPerView: 1,
      speed: 1000,
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
    });

    toggleMenu();
    toggleDetails();

    const btn = document.querySelectorAll("button.download");
    btn.forEach((elt) =>
      elt.addEventListener("click", (e) => {
        console.log("test");
      })
    );

    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "instant" });
      }
    }
  }

  document.addEventListener("readystatechange", async (event: any) => {
    if (event.target.readyState === "complete") {
      // (await import("@/modules/theme"))?.initTheme?.()
      main();
    }
  });
})();
