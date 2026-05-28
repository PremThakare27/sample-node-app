const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    app: 'sample-node-app',
    status: 'running',
    platform: 'centralized-jenkins'
  }));
});

server.listen(port, () => {
  console.log(`sample-node-app listening on port ${port}`);
});