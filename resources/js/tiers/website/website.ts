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
    const menu = document.querySelector(".menu") as HTMLElement;
    const menuButton = document.querySelector(".menu-icon") as HTMLElement;
    const closeButton = document.querySelector(".close-icon") as HTMLElement;

    menuButton?.addEventListener("click", (e) => {
      menu.style.display = "flex";
      document.body.style.overflowY = "hidden";
    });

    closeButton.addEventListener("click", () => {
      menu.style.display = "none";
      document.body.style.overflowY = "visible";
    });
  };

  const toggleDetails = () => {
    const collapseIcon = document.querySelector(".header .icon");
    const iconElt = document.querySelector(
      ".header .icon img"
    ) as HTMLImageElement;
    console.log(iconElt);
    const content = document.querySelector(
      ".description .content"
    ) as HTMLElement;

    collapseIcon?.addEventListener("click", (e: any) => {
      if (content.style.display === "none") {
        content.style.display = "block";
        iconElt.src = "images/hide.svg";
      } else {
        content.style.display = "none";
        iconElt.src = "images/show.svg";
      }
    });
  };

  function main() {
    AOS.init({
      disable: false,
      debounceDelay: 50,
      throttleDelay: 99,
      offset: 150,
      delay: 250,
      duration: 800,
      easing: "ease",
      once: true,
      mirror: false,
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
  }

  document.addEventListener("readystatechange", async (event: any) => {
    if (event.target.readyState === "complete") {
      // (await import("@/modules/theme"))?.initTheme?.()
      main();
    }
  });
})();
