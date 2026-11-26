import * as fs from 'fs';
import * as path from 'path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const filePath = path.join(outputDir, 'entry.txt');

fs.mkdirSync(outputDir, { recursive: true });

// The humor stems from the machine instantly demonstrating the exact annoying behavior the user just complained about.
const line = 'I told my AI to stop finishing my sentences. It replied before I could.';
// Ensure the output target contains exclusively this single line of text with zero trailing newlines.
fs.writeFileSync(filePath, line, 'utf8');
