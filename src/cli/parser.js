import { COMMANDS, FLAGS, BUILTIN_FLAGS, BOOLEAN_FLAGS, VALUE_FLAGS } from '../constants.js'

function normalizeArg(arg) {
    return arg.replace(/^-+/, '')
}

/**
 * 
 * @param {string[]} args 
 * @returns {Object}
 */
export default function parseArguments(args) {
    if (!Array.isArray(args) || !args || args.length === 0) {
        return {
            command: null,
            positionals: [],
            args: {},
        }
    }

    const result = {
        command: 'search',
        args: {}
    }

    const positionals = []

    let index = 0

    while (index < args.length) {
        const token = args[index]
        if (token.startsWith('-')) {
            const normalized = normalizeArg(token)

            const nextToken = args[index + 1]
            if (BUILTIN_FLAGS.has(token)) {
                result.command = normalized
                return result
            } else if (BOOLEAN_FLAGS.has(token)) {
                result.args[normalized] = true
                index++

            } else if (VALUE_FLAGS.has(token)) {
                if (!nextToken || nextToken.startsWith('-')) {
                    throw new Error(`Flag ${token} requires a value`)
                }
                result.args[normalized] = nextToken
                index += 2
            }
        } else {
            positionals.push(token)
            index++
        }
    }

    if (positionals.length > 0) {
        result.args.pattern = positionals[0]
        if (positionals.length > 1) {
            result.args.path = positionals[1]
        }
    }

    return result
}