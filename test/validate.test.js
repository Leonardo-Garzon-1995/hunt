import test from 'node:test'
import assert from 'node:assert'

import validate from '../src/validation/validator.js'
import parseArgs from '../src/core/argsParser.js'
import { COMMANDS} from '../src/constants.js'

console.log('\nTEST VALIDATE\n')

test('1. validate returns { valid: true } for valid commands.', () => {
})