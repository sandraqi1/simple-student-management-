const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const fileManager = require('./modules/fileManager');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathName = parsedUrl.pathname;

  // Serve HTML file for root
  if (pathName === '/') {
    const filePath = path.join(__dirname, 'public', 'index.html');
    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(500);
        res.end('Error loading page');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content);
      }
    });
  }

  // GET all students
  else if (pathName === '/students') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    const students = fileManager.getStudents();
    res.end(JSON.stringify(students));
  }

  // ADD student
  else if (pathName === '/add') {
    const { name, age } = parsedUrl.query;
    if (!name || !age) {
      res.end(JSON.stringify({ error: 'Name and age required' }));
      return;
    }
    fileManager.addStudent(name, age);
    res.end(JSON.stringify({ message: 'Student added successfully' }));
  }

  // DELETE student
  else if (pathName === '/delete') {
    const id = parseInt(parsedUrl.query.id);
    fileManager.deleteStudent(id);
    res.end(JSON.stringify({ message: 'Student deleted' }));
  }

  else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 - Not Found');
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
