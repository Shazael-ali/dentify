/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-17d7f0a1'], (function (workbox) { 'use strict';

  self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
      self.skipWaiting();
    }
  });

  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "images/arrow-down.svg",
    "revision": "fbbc336c52152c570b5b07301828180d"
  }, {
    "url": "images/arrow-right.svg",
    "revision": "838df825feda4706972e60f1535e3fb1"
  }, {
    "url": "images/arrow-up.svg",
    "revision": "bf4aa356774b2437b1efdf32c37449f3"
  }, {
    "url": "images/arrow.svg",
    "revision": "e20824dd525cf7e79967e94b4549fab0"
  }, {
    "url": "images/call.svg",
    "revision": "af2368f5731324628894628981dbdb99"
  }, {
    "url": "images/file-download.svg",
    "revision": "9c78abd71b92d2252ad9e435ed5d19e1"
  }, {
    "url": "images/hide.svg",
    "revision": "6383e40d8c117b3f30a4f9863ded9b4e"
  }, {
    "url": "images/like.svg",
    "revision": "a1d1679e46d27b19a6cf045fa28223aa"
  }, {
    "url": "images/location.svg",
    "revision": "c80b82ba290a09eae1fcf7cdc7716cb4"
  }, {
    "url": "images/logo-footer.svg",
    "revision": "f6af2b46d728345f9317f80472205eee"
  }, {
    "url": "images/logo-h.svg",
    "revision": "425f25194460ad1fe05ed919852eba8c"
  }, {
    "url": "images/logo.svg",
    "revision": "425f25194460ad1fe05ed919852eba8c"
  }, {
    "url": "images/map.svg",
    "revision": "2b219ac2c3c44598bee51722c1bfb392"
  }, {
    "url": "images/menu.svg",
    "revision": "f07e9e8663b7a0e1d6cd53cc350d053f"
  }, {
    "url": "images/navbar-bg.png",
    "revision": "6a9f40c5fab7a7b1a55f679f0027b73d"
  }, {
    "url": "images/phone.svg",
    "revision": "0eb8ebbfe69f6bd6a4f5f8490aae6b7e"
  }, {
    "url": "images/show.svg",
    "revision": "9e98036eba156e0c79da188d892d9bdf"
  }, {
    "url": "images/sms.svg",
    "revision": "782bba57019e0f7adacfd09c375d536b"
  }, {
    "url": "images/tick-circle.svg",
    "revision": "11e4c73f1359749f193e6100675cee4f"
  }, {
    "url": "manifest.json",
    "revision": "9e00d3d643c8e73256f7fe3919d84c13"
  }], {});
  workbox.cleanupOutdatedCaches();

}));
//# sourceMappingURL=sw-dev.js.map
