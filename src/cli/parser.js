import { COMMANDS, FLAGS, BUILTIN_FLAGS, OPTION_FLAGS } from '../constants.js'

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
            args: {}
        }
    }

    const arg = args[0]

    if (BUILTIN_FLAGS.has(arg)) {
        return {
            command: normalizeArg(arg),
            args: {}
        }
    } else {
        if (OPTION_FLAGS.has(arg)) {
            return {
                command: 'search',
                args: {
                    pattern: args[1],
                    flag: normalizeArg(arg)
                }
            }
        } else {
            return {
                command: 'search',
                args: {
                    pattern: arg
                }
            }
        }
    }
}