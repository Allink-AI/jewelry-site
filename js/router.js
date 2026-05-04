/* Hash 路由 / Hash-based SPA router */

const Router = (() => {
  /* 路由表 / Route table */
  const routes = {};

  /* 注册路由 / Register a route */
  function on(pattern, handler) {
    routes[pattern] = handler;
  }

  /* 解析当前 hash / Parse current hash */
  function getCurrentPath() {
    return window.location.hash.slice(1) || '/';
  }

  /* 导航到指定路径 / Navigate to path */
  function navigate(path) {
    window.location.hash = '#' + path;
  }

  /* 处理路由变化 / Handle route change */
  function handleRoute() {
    const path = getCurrentPath();

    /* 精确匹配 / Exact match */
    if (routes[path]) {
      routes[path]({});
      return;
    }

    /* 动态路由匹配 /item/:id / Dynamic route matching */
    const itemMatch = path.match(/^\/item\/(.+)$/);
    if (itemMatch && routes['/item/:id']) {
      routes['/item/:id']({ id: itemMatch[1] });
      return;
    }

    /* 404 回退到首页 / Fallback to home */
    if (routes['/']) {
      routes['/']({});
    }
  }

  /* 初始化 / Initialize */
  function init() {
    window.addEventListener('hashchange', () => {
      handleRoute();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    handleRoute();
  }

  return { on, navigate, init, getCurrentPath, handleRoute };
})();
