const fs = require('fs');
const path = require('path');

const talksData = fs.readFileSync(path.join(__dirname, 'data', 'talks.json'), 'utf8');
const templateHtml = fs.readFileSync(path.join(__dirname, 'src', 'template.html'), 'utf8');
const styleCss = fs.readFileSync(path.join(__dirname, 'src', 'style.css'), 'utf8');
const scriptJs = fs.readFileSync(path.join(__dirname, 'src', 'script.js'), 'utf8');

const finalScript = scriptJs.replace('{{TALKS_DATA}}', talksData);
let finalHtml = templateHtml.replace('{{CSS}}', styleCss);
finalHtml = finalHtml.replace('{{JS}}', finalScript);

fs.writeFileSync(path.join(__dirname, 'index.html'), finalHtml);

console.log('Successfully generated index.html');
