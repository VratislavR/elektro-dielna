// Načíta skripty hry do jedného priestoru, rovnako ako prehliadač.
const fs = require('fs'), path = require('path'), vm = require('vm');
module.exports = (subory, mena) => vm.runInThisContext(`(()=>{${subory.map(f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8')).join('\n')}\nreturn {${mena}}})()`);
