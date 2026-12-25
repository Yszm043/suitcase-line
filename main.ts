// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');

const line = "You haven't opened me since Tuesday. I'm not mad. I'm just holding everything you forgot you bought.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf8');
