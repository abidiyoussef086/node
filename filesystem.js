const fs = require('fs');

// Create welcome.txt with "Hello Node"
fs.writeFileSync('welcome.txt', 'Hello Node');
console.log('welcome.txt has been created!');

// Read and console.log data from hello.txt
// Note: Make sure hello.txt exists before running this part
try {
  const data = fs.readFileSync('hello.txt', 'utf8');
  console.log('Content of hello.txt:');
  console.log(data);
} catch (err) {
  console.error('Error reading hello.txt:', err.message);
  console.log('Creating hello.txt with sample content...');
  fs.writeFileSync('hello.txt', 'Hello from hello.txt!');
  const data = fs.readFileSync('hello.txt', 'utf8');
  console.log('Content of hello.txt:');
  console.log(data);
}
