const fs = require('fs');
const path = require('path');
const semver = require('semver');
const root = path.resolve('node_modules');
const bad = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.isFile() && entry.name === 'package.json') {
      try {
        const json = JSON.parse(fs.readFileSync(full, 'utf8'));
        const version = json.version;
        if (typeof version !== 'string' || !version.trim() || (!semver.valid(version) && !semver.validRange(version))) {
          bad.push({ file: full, version });
        }
      } catch (error) {
        bad.push({ file: full, version: 'UNREADABLE', error: error.message });
      }
    }
  }
}
walk(root);
console.log(JSON.stringify(bad, null, 2));
