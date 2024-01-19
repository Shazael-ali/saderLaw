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
    "url": "images/arrowleft.svg",
    "revision": "b3053c6003de30013f33cf2d64e77545"
  }, {
    "url": "images/arrowright.svg",
    "revision": "0ef0e03234ee78c8a5fcbb2a7206bcd4"
  }, {
    "url": "images/canvasicon.svg",
    "revision": "e70cad5373cae2ebba7bc919a5041d05"
  }, {
    "url": "images/disk.svg",
    "revision": "e623b5651f26c2e98ab266f4551943d8"
  }, {
    "url": "images/facebook.svg",
    "revision": "a18ef22b5fb6c4ed4b991001f696eaf2"
  }, {
    "url": "images/globalmap.jpg",
    "revision": "8667796268695619fb6e544e148622c3"
  }, {
    "url": "images/instagram.svg",
    "revision": "86f80ca6dc458cd7408ac11b9663d043"
  }, {
    "url": "images/linkedin.svg",
    "revision": "cae815b1b3412665fdba0976e6b0d239"
  }, {
    "url": "images/location.svg",
    "revision": "212e43fe9bd56040dde7c1726b2aa3b3"
  }, {
    "url": "images/logo-h.svg",
    "revision": "3257cee301a477714dbfefe5b421b282"
  }, {
    "url": "images/logo.png",
    "revision": "ac2f6b55dded594370e1bd64201f2500"
  }, {
    "url": "images/logo.svg",
    "revision": "20a197340f130f03f2d91ed3f47b72a7"
  }, {
    "url": "images/play.svg",
    "revision": "c3458490ea77936299c09b9be0cb76d4"
  }, {
    "url": "images/searchloop.svg",
    "revision": "f250c17b889f805918e18e0d5c518a88"
  }, {
    "url": "images/twitter.svg",
    "revision": "d989ee4ac4bac0410e3137ecbcfc49fa"
  }, {
    "url": "images/youtube.svg",
    "revision": "1c85d8e10d94d418009680f0010afc97"
  }, {
    "url": "manifest.json",
    "revision": "9e00d3d643c8e73256f7fe3919d84c13"
  }], {});
  workbox.cleanupOutdatedCaches();

}));
//# sourceMappingURL=sw-dev.js.map
