const http = require('http');
const fs = require('fs');
const url = require('url');

const PORT = 3000;

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // ADD NOTE
    if (pathname === '/add' && req.method === 'GET') {

        const note = parsedUrl.query.note;

        if (!note) {
            res.writeHead(400, { 'Content-Type': 'text/plain' });
            res.end('400 Bad Request - Note parameter missing');
            return;
        }

        fs.appendFile('notes.txt', note + '\n', (err) => {
            if (err) {
                res.writeHead(500);
                res.end('Server Error');
                return;
            }

            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end('Note Added Successfully');
        });
    }

    // SHOW NOTES
    else if (pathname === '/notes' && req.method === 'GET') {

        fs.readFile('notes.txt', 'utf8', (err, data) => {

            if (err || data.trim() === '') {
                res.writeHead(200, { 'Content-Type': 'text/plain' });
                res.end('No Notes Found');
                return;
            }

            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end(data);
        });
    }

    // CLEAR NOTES
    else if (pathname === '/clear' && req.method === 'GET') {

        fs.writeFile('notes.txt', '', (err) => {
            if (err) {
                res.writeHead(500);
                res.end('Server Error');
                return;
            }

            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end('All Notes Deleted');
        });
    }

    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Route Not Found');
    }

});

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
