const http = require('http');
function post(path, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const req = http.request({
      hostname: '127.0.0.1',
      port: 8080,
      path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data),
      },
    }, (res) => {
      let out = '';
      res.on('data', (chunk) => out += chunk);
      res.on('end', () => resolve({status: res.statusCode, headers: res.headers, body: out}));
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}
(async () => {
  try {
    const username = 'testuser_' + Date.now();
    console.log('USERNAME', username);
    console.log('REGISTER');
    console.log(await post('/users/register', { username, password: 'test123' }));
    console.log('LOGIN');
    console.log(await post('/users/login', { username, password: 'test123' }));
  } catch (e) {
    console.error(e);
  }
})();
