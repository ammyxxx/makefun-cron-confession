const fs = require('fs');
const path = require('path');
const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'entry.txt'), "My cron job confessed it has run at 3 a.m. for two years, deleting nothing, emailing nobody, and listing me as its unpaid intern." + '\n', 'utf8');
