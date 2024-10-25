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
import Swiper from "swiper";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import "swiper/swiper-bundle.css";

(() => {
  function main() {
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
  }

  document.addEventListener("readystatechange", async (event: any) => {
    if (event.target.readyState === "complete") {
      // (await import("@/modules/theme"))?.initTheme?.()
      main();
    }
  });
})();
