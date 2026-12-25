# JavaScript practice exercises

![JavaScript](https://img.shields.io/badge/JavaScript-725900?style=flat-square&logo=javascript&logoColor=white)

Small JavaScript fundamentals exercises. Use Node.js 22 or later; no packages or installation step are needed.

Run a single exercise from this folder:

```sh
node for-loop.js
```

Expected output: `45`.

Verify all completed exercises:

```sh
node verifyall.mjs
```

On Windows, `verifyall.bat` runs the same checker from any working directory. Each listed exercise runs in its own Node process with a two-second limit. The checker compares its output with the expected result and exits with a nonzero code if a completed exercise fails. It does not run arbitrary JavaScript files found in the folder.

| Exercise | Expected output |
| --- | --- |
| `introduction.js` | `hello` |
| `variables.js` | `some string` |
| `strings.js` | `this is a string` |
| `string-length.js` | `14` |
| `revising-strings.js` | `pizza is wonderful` |
| `numbers.js` | `123456789` |
| `rounding-numbers.js` | `2` |
| `number-to-string.js` | `128` |
| `if-statement.js` | `The fruit name has more than five characters.` |
| `arrays.js` | `[ 'tomato sauce', 'cheese', 'pepperoni' ]` |
| `accessing-array-values.js` | `pizza` |
| `array-filtering.js` | `[ 2, 4, 6, 8, 10 ]` |
| `for-loop.js` | `45` |
| `looping-through-arrays.js` | `[ 'cats', 'dogs', 'rats' ]` |

`functions.js`, `function-arguments.js`, `objects.js`, `object-properties.js`, `object-keys.js`, and `scope.js` are unfinished placeholders. They are explicitly reported as pending, never as passing. After completing one, add its expected output to the `completed` list in `verifyall.mjs` and remove it from `pending`.

Use `node verifyall.mjs --strict` when every exercise must be complete; it currently exits with a failure because six exercises remain pending. `node verifyall.mjs --help` explains the options.

