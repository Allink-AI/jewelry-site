/* 入口文件 / Entry point — initialize router */

document.addEventListener('DOMContentLoaded', () => {
  /* 注册路由 / Register routes */
  Router.on('/',            () => renderHome());
  Router.on('/collection',  () => renderCollection());
  Router.on('/about',       () => renderAbout());
  Router.on('/contact',     () => renderContact());
  Router.on('/item/:id',    ({ id }) => renderItemDetail({ id }));

  /* 启动路由 / Start router */
  Router.init();
});
