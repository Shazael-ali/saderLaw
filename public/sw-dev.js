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
define(['./workbox-50944883'], (function (workbox) { 'use strict';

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
    "url": "images/Arrow.svg",
    "revision": "a0812987885d3108eac37cbdc9e0f59b"
  }, {
    "url": "images/award-3.png",
    "revision": "3be843573e1b6cb7bcf01d0619ee2c1d"
  }, {
    "url": "images/award-4.png",
    "revision": "3c6fb3f87a0ba39b29f12e24d5630938"
  }, {
    "url": "images/award-5.png",
    "revision": "1bde2b78af321bca15feace9c822d541"
  }, {
    "url": "images/awards-2.png",
    "revision": "ca39bab6daedf7087900d0d31367fba6"
  }, {
    "url": "images/back-image.png",
    "revision": "f72f7c6a61660f0b8ce8ea58b8748195"
  }, {
    "url": "images/background.png",
    "revision": "20527e605adb16420b1cfa4bb7424800"
  }, {
    "url": "images/calender.svg",
    "revision": "5128113e22090ae7e0fc4680e2b7563b"
  }, {
    "url": "images/circle.png",
    "revision": "d7bdffd2d5248f9aac975581d1b32313"
  }, {
    "url": "images/client-2.svg",
    "revision": "f79dc1d425bacdcb41dd4fbcf7d844b7"
  }, {
    "url": "images/client-3.svg",
    "revision": "cd0f0ffdd2e90e60c050921eb2a40f77"
  }, {
    "url": "images/client-4.svg",
    "revision": "e4649cdb21aa066634088c2ba08f1ec3"
  }, {
    "url": "images/copy.png",
    "revision": "41764d327b491bba97b091a913516809"
  }, {
    "url": "images/defaultabout-image-1.svg",
    "revision": "42c9304232dc27eb1632ee418f30cf2a"
  }, {
    "url": "images/defaultabout-image-2.png",
    "revision": "754b12a66797b5a477a0e7e8417cbad0"
  }, {
    "url": "images/defaultabout-image-2.svg",
    "revision": "754b12a66797b5a477a0e7e8417cbad0"
  }, {
    "url": "images/home-background.png",
    "revision": "20527e605adb16420b1cfa4bb7424800"
  }, {
    "url": "images/how-we-are-background.png",
    "revision": "722484233ca6dfa49f742661052edd78"
  }, {
    "url": "images/image-grid.svg",
    "revision": "a826d6fd2bcad70ac8cb5b983f766a6a"
  }, {
    "url": "images/industrial.png",
    "revision": "356608da58ac29dcf8b0d974b3268110"
  }, {
    "url": "images/innovation.png",
    "revision": "ec3ad7c6653495ed042849d8a7685a4a"
  }, {
    "url": "images/insights.svg",
    "revision": "9057ee8193c2f1464f21b2d331d48839"
  }, {
    "url": "images/legacy.png",
    "revision": "0bcfecf8f1fcf36794ea5b808287a0a4"
  }, {
    "url": "images/light.png",
    "revision": "5a26546d71685a89c93050766b266da9"
  }, {
    "url": "images/location.png",
    "revision": "db7664e931ad8d334c4edb5d280b3dc5"
  }, {
    "url": "images/logo-h.svg",
    "revision": "966d9cc7b1bae6746af6c414ad0731f9"
  }, {
    "url": "images/logo.png",
    "revision": "ac2f6b55dded594370e1bd64201f2500"
  }, {
    "url": "images/logo.svg",
    "revision": "20a197340f130f03f2d91ed3f47b72a7"
  }, {
    "url": "images/map.svg",
    "revision": "bd8ac3a93bbbca0da8cb909d1f0cacf2"
  }, {
    "url": "images/news.svg",
    "revision": "27e0c893748912adcc8a0c21b5134e22"
  }, {
    "url": "images/nisrine.png",
    "revision": "bfc26358c41ec895cda663264ced84d8"
  }, {
    "url": "images/ourpeople.jpg",
    "revision": "9ef1c83a0ade51298f89d621105509f2"
  }, {
    "url": "images/patricia.png",
    "revision": "d19cb31af0d793b88191dcf3dacb1eb6"
  }, {
    "url": "images/pdf.svg",
    "revision": "28b4682553c6be4ad5e464797a5761ac"
  }, {
    "url": "images/pen.svg",
    "revision": "2a2e3755dae4b75a1892ee7ad80aab73"
  }, {
    "url": "images/pin-location.svg",
    "revision": "ec5e32b02717332a87284943ba580ed8"
  }, {
    "url": "images/play.png",
    "revision": "f3e894859e33e2f3b8b496cd868cc9d2"
  }, {
    "url": "images/publication-arrow-white.svg",
    "revision": "0f3f18f19642c78a7abb671cd1133850"
  }, {
    "url": "images/publication-arrow.svg",
    "revision": "ffeba7394a3236237812cb238fd483c8"
  }, {
    "url": "images/quots.png",
    "revision": "a6a057a3d8fd6cb3d01e607da3adb3d7"
  }, {
    "url": "images/rany.png",
    "revision": "78e8026b4c67cc1a9d807b7add7b905f"
  }, {
    "url": "images/SA-Logo-Grey.svg",
    "revision": "20a197340f130f03f2d91ed3f47b72a7"
  }, {
    "url": "images/sader-loader.svg",
    "revision": "12f637a0db282438a102d02d94dc3cb1"
  }, {
    "url": "images/search-icon.png",
    "revision": "3113ecdb13c2826da49913bee75eb267"
  }, {
    "url": "images/search-icon.svg",
    "revision": "f250c17b889f805918e18e0d5c518a88"
  }, {
    "url": "images/slider-left.svg",
    "revision": "b3053c6003de30013f33cf2d64e77545"
  }, {
    "url": "images/slider-right.svg",
    "revision": "0ef0e03234ee78c8a5fcbb2a7206bcd4"
  }, {
    "url": "images/social-Icons.svg",
    "revision": "d989ee4ac4bac0410e3137ecbcfc49fa"
  }, {
    "url": "images/Subtract.jpg",
    "revision": "4a5026edfe330189497d8fa56030d2c9"
  }, {
    "url": "images/Subtract.svg",
    "revision": "e623b5651f26c2e98ab266f4551943d8"
  }, {
    "url": "images/trademark.jpg",
    "revision": "4a8cddd211cfe9157ed1f365ef305840"
  }, {
    "url": "images/user-image.svg",
    "revision": "ff0809c43d1c09d53e45ffcec99d0bd0"
  }, {
    "url": "images/vector-white.png",
    "revision": "5c9d9c61a333e6e3b5ecaca1d15a04ff"
  }, {
    "url": "images/vector.png",
    "revision": "3535f959809d01c0c30542d58fbb6260"
  }, {
    "url": "images/video.jpg",
    "revision": "d29769e8bdede242ea2c2097a957b038"
  }, {
    "url": "images/world-map.svg",
    "revision": "bd8ac3a93bbbca0da8cb909d1f0cacf2"
  }, {
    "url": "manifest.json",
    "revision": "9e00d3d643c8e73256f7fe3919d84c13"
  }], {});
  workbox.cleanupOutdatedCaches();

}));
//# sourceMappingURL=sw-dev.js.map
