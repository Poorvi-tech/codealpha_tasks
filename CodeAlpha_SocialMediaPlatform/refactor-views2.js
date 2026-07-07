const fs = require('fs');
let content = fs.readFileSync('assets/js/views.js', 'utf8');

// Fix the ES6 method shorthand to be async function
content = content.replace(/"#([a-zA-Z0-9_-]+)"\s*\(/g, '"#$1": async function(');

fs.writeFileSync('assets/js/views.js', content);
console.log('Done fixing views.js async signatures');
