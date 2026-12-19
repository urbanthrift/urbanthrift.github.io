/* Retired: Urban Thrift now lives in /urban-thrift/ with its own service worker. This file removes the old one. */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.delete("ut-v1").then(function(){return self.registration.unregister()}))});
