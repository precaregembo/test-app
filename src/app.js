'use strict';

const http = require('node:http');

const routes = {
  '/': 'Hello from test-app!',
  '/health': 'ok',
};

function createApp() {
  return http.createServer((req, res) => {
    const path = req.url.split('?')[0];
    const found = Object.hasOwn(routes, path);
    res.writeHead(found ? 200 : 404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(found ? routes[path] : 'Not found');
  });
}

module.exports = { createApp };
