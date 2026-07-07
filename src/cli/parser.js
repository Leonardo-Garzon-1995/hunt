import { COMMANDS, FLAGS, BUILTIN_COMMANDS, BUILTIN_FLAGS } from '../constants.js'

function normalizeArg(arg) {
    return arg.replace(/^-+/, '')
}

export default function parseArguments(args) {
    if (!args || args.length === 0) {
        return {
            command: null,
            args: {}
        }
    }

    const arg = args[0]

    if (BUILTIN_COMMANDS.has(arg) || BUILTIN_FLAGS.has(arg)) {
        return {
            command: normalizeArg(arg),
            args: {}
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