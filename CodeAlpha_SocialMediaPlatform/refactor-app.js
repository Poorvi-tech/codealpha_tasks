const fs = require('fs');
let content = fs.readFileSync('assets/js/app.js', 'utf8');

// Make submit handlers async
content = content.replace(/addEventListener\('submit',\s*\(e\)\s*=>/g, "addEventListener('submit', async (e) =>");
content = content.replace(/addEventListener\('click',\s*\(e\)\s*=>/g, "addEventListener('click', async (e) =>");
content = content.replace(/document\.addEventListener\('click',\s*\(e\)\s*=>/g, "document.addEventListener('click', async (e) =>");
content = content.replace(/onclick="([^"]+)"/g, (match, code) => {
  if (code.includes('window.DB')) {
     return `onclick="(async () => { ${code} })()"`;
  }
  return match;
});

// Await DB calls
content = content.replace(/const success = window\.DB\.login/g, "const success = await window.DB.login");
content = content.replace(/window\.DB\.logout\(\)/g, "await window.DB.logout()");
content = content.replace(/const success = window\.DB\.register/g, "const success = await window.DB.register");
content = content.replace(/window\.DB\.updateProfile/g, "await window.DB.updateProfile");
content = content.replace(/const post = window\.DB\.toggleLike/g, "const post = await window.DB.toggleLike");
content = content.replace(/const newComment = window\.DB\.addComment/g, "const newComment = await window.DB.addComment");
content = content.replace(/const updatedUser = window\.DB\.toggleFollow/g, "const updatedUser = await window.DB.toggleFollow");

fs.writeFileSync('assets/js/app.js', content);
console.log('Done refactoring app.js');
