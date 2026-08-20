(function installKidsPianoCachePolicy(root) {
  const CACHE_NAMESPACE = "kpwa-scope";

  function normalizeScopePath(scopeUrl) {
    const path = new URL(scopeUrl).pathname.replace(/\/+$/, "");
    return `${path || ""}/`;
  }

  function cacheFamilyForScope(scopeUrl) {
    return `${CACHE_NAMESPACE}-${encodeURIComponent(normalizeScopePath(scopeUrl))}-`;
  }

  function currentCacheName(scopeUrl, revision) {
    if (!/^[a-z0-9][a-z0-9.-]*$/i.test(revision)) {
      throw new Error("Cache revision must be a simple version token");
    }
    return `${cacheFamilyForScope(scopeUrl)}${revision}`;
  }

  function staleCachesForScope(cacheNames, scopeUrl, currentName) {
    const family = cacheFamilyForScope(scopeUrl);
    return cacheNames.filter(
      (cacheName) => cacheName.startsWith(family) && cacheName !== currentName,
    );
  }

  root.KidsPianoCachePolicy = Object.freeze({
    normalizeScopePath,
    cacheFamilyForScope,
    currentCacheName,
    staleCachesForScope,
  });
})(typeof self === "undefined" ? globalThis : self);
