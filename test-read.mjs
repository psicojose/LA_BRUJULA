import fs from 'fs';
const c = fs.readFileSync('scripts/build-content.mjs', 'utf8');
console.log(c.substring(0, 300));