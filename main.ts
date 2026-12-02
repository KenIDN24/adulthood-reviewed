import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = "Five stars for finally owning matching Tupperware, minus two because I've become genuinely emotionally attached to a specific spatula.";
mkdirSync(O, { recursive: true });
writeFileSync(O + '/entry.txt', entry);
const back = readFileSync(O + '/entry.txt', 'utf8');
const words = back.trim().split(/\s+/).length;
if (back.length < 1 || back.length > 160 || back.includes('\n')) throw new Error('gate failed: ' + back.length + ' chars');
if (words > 25) throw new Error('gate failed: ' + words + ' words');
