const fs = require('fs');
const path = require('path');

const requiredFiles = ['index.html', 'src/app.js', 'src/styles.css'];
const missing = requiredFiles.filter((file) => !fs.existsSync(path.join(process.cwd(), file)));

if (missing.length) {
  console.error(`Missing required files: ${missing.join(', ')}`);
  process.exit(1);
}

const html = fs.readFileSync('index.html', 'utf8');
const app = fs.readFileSync('src/app.js', 'utf8');

const requiredSnippets = ['id="root"', 'src/app.js', 'photogram_demo_users', 'Demo app • Not Instagram'];
const absentSnippets = requiredSnippets.filter((snippet) => !html.includes(snippet) && !app.includes(snippet));

if (absentSnippets.length) {
  console.error(`Missing required snippets: ${absentSnippets.join(', ')}`);
  process.exit(1);
}

console.log('Static PhotoGram demo files are present and wired correctly.');
