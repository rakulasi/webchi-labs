import test from 'node:test'
import assert from 'node:assert/strict'
import {countCrepePrefixes} from '../modules/prefixes.js'

for (const [words, str, expected] of [
    [['a', 'b', 'c', 'ab', 'bc', 'abc'], 'abc', 3],
    [['cre', 'crepe', 'sugar', 'crepesugar'], 'crepesugar', 3],
    [['cre', 'cre', 'cream'], 'crepe', 2],
    [['sugar', 'rep', 'crepesugar'], 'crepe', 0],
    [[], 'crepe', 0],
    [['c'], '', 0]
]) {
    test(JSON.stringify({words, str}), () => {
        assert.equal(countCrepePrefixes(Object.freeze(words), str), expected)
    })
}
