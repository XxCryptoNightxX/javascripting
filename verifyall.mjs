import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = dirname(fileURLToPath(import.meta.url));
const completed = [
  ['introduction.js', 'hello'],
  ['variables.js', 'some string'],
  ['strings.js', 'this is a string'],
  ['string-length.js', '14'],
  ['revising-strings.js', 'pizza is wonderful'],
  ['numbers.js', '123456789'],
  ['rounding-numbers.js', '2'],
  ['number-to-string.js', '128'],
  ['if-statement.js', 'The fruit name has more than five characters.'],
  ['arrays.js', "[ 'tomato sauce', 'cheese', 'pepperoni' ]"],
  ['accessing-array-values.js', 'pizza'],
  ['array-filtering.js', '[ 2, 4, 6, 8, 10 ]'],
  ['for-loop.js', '45'],
  ['looping-through-arrays.js', "[ 'cats', 'dogs', 'rats' ]"],
];
const pending = ['functions.js', 'function-arguments.js', 'objects.js', 'object-properties.js', 'object-keys.js', 'scope.js'];
const arguments_ = process.argv.slice(2);
if (arguments_.some(value => !['--strict', '--help'].includes(value))) {
  console.error('Usage: node verifyall.mjs [--strict] [--help]');
  process.exitCode = 1;
} else if (arguments_.includes('--help')) {
  console.log('Verify completed exercises against expected output. --strict also fails for unfinished exercises.');
} else {
  let passed = 0;
  let failed = 0;
  for (const [file, expected] of completed) {
    try {
      const actual = execFileSync(process.execPath, [join(directory, file)], {
        cwd: directory, encoding: 'utf8', timeout: 2000, maxBuffer: 64 * 1024,
        stdio: ['ignore', 'pipe', 'pipe'],
      }).replace(/\r\n/g, '\n').trimEnd();
      if (actual !== expected) throw new Error(`Expected ${JSON.stringify(expected)}; received ${JSON.stringify(actual)}.`);
      console.log(`PASS ${file}`);
      passed += 1;
    } catch (error) {
      console.error(`FAIL ${file}: ${error.message}`);
      failed += 1;
    }
  }
  for (const file of pending) {
    try {
      const status = readFileSync(join(directory, file), 'utf8').trim() ? 'needs an expected-output check' : 'unfinished';
      console.log(`SKIP ${file}: ${status}`);
    } catch (error) {
      console.error(`FAIL ${file}: ${error.message}`);
      failed += 1;
    }
  }
  console.log(`${passed} passed, ${failed} failed, ${pending.length} pending.`);
  process.exitCode = failed || (arguments_.includes('--strict') && pending.length) ? 1 : 0;
}
