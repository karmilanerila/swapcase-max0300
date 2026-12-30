import fs from 'fs';
const file = fs.readdirSync('/input')[0];
fs.writeFileSync('/output/' + file.slice(0, -2) + 'out', fs.readFileSync('/input/' + file).map(b => b ^ 32 * ((b | 32) - 97 >>> 0 < 26)));
