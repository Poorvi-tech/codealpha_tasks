const fs = require('fs');
let content = fs.readFileSync('assets/js/views.js', 'utf8');

// Make views async
content = content.replace(/"#([a-zA-Z0-9_-]+)":\s*function\s*\(/g, '"#$1": async function(');
content = content.replace(/"#([a-zA-Z0-9_-]+)":\s*\(/g, '"#$1": async (');

// Add awaits to DB calls
content = content.replace(/const state = window\.DB\.state\(\)/g, 'const state = await window.DB.state()');
content = content.replace(/const user = window\.DB\.getCurrentUser\(\)/g, 'const user = await window.DB.getCurrentUser()');
content = content.replace(/const post = window\.DB\.getPost\(params\.id\)/g, 'const post = await window.DB.getPost(params.id)');
content = content.replace(/const activeChat = activeUserId \? window\.DB\.getChat\(activeUserId\) : null/g, 'const activeChat = activeUserId ? await window.DB.getChat(activeUserId) : null');

fs.writeFileSync('assets/js/views.js', content);
console.log('Done refactoring views.js');
