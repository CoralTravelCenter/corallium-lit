// Run before Coral initializes fetch and XHR clients.
(function routeBrandEndpoints(brandOrigin) {
  function localEndpoint(input) {
    let url;
    try {
      url = new URL(input, document.baseURI);
    } catch {
      return;
    }
    if (url.origin === brandOrigin && url.pathname.startsWith("/endpoints/")) {
      return location.origin + url.pathname + url.search;
    }
  }

  const fetch = window.fetch;
  window.fetch = function (input, init) {
    const isRequest = input instanceof Request;
    const local = localEndpoint(isRequest ? input.url : input);
    if (!local) return fetch.call(this, input, init);
    return fetch.call(this, isRequest ? new Request(local, input) : local, init);
  };

  const open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url, ...options) {
    return open.call(this, method, localEndpoint(url) ?? url, ...options);
  };
})("https://www.coral.ru");
