import test from 'node:test'
import assert from 'node:assert'

import parseArguments from '../src/cli/parser.js'
import { BUILTIN_FLAGS, BUILTIN_COMMANDS } from '../src/constants.js'


console.log('\nTEST PARSEARGUMENTS\n')

test('1. parseArguments returns {command: null, args: {}} when no argument is passed.', ()=> {
    const parsedArgObj = parseArguments()

    assert.deepStrictEqual(parsedArgObj, {command: null, args: {}})
})

test('2. parseArguments returns {command: null, args: {}} when an empty array \'[]\' is passed.', () => {
    const parsedArgObj = parseArguments([])

    assert.deepStrictEqual(parsedArgObj, {command: null, args: {}})
})

test('3. parseArguments returns the corresponding object when a builtin command is passed', ()=> {

    const flagObj = parseArguments(Array.from(BUILTIN_FLAGS))

    const commandObj = parseArguments(Array.from(BUILTIN_COMMANDS))

    assert.deepStrictEqual(flagObj, {command: 'help', args: {}})
    assert.deepStrictEqual(commandObj, {command: 'version', args: {}})
})

test('4. parseArguments returns a {command: \'search\', args{ pattern: <string>}} when a non builtin argument is passed.', ()=> {
    const patternObj = parseArguments(['hello'])

    assert.deepStrictEqual(patternObj, {command: 'search', args: {pattern: 'hello'}})
})