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

(() => {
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
      pagination: {
        el: ".swiper-pagination",
      },
      slidesPerView: 1,
      speed: 1000,
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
    });
  }

  document.addEventListener("readystatechange", async (event: any) => {
    if (event.target.readyState === "complete") {
      // (await import("@/modules/theme"))?.initTheme?.()
      main();
    }
  });
})();
