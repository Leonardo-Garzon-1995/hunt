import { COMMANDS } from '../constants.js'

export default function validate(commandObj) {
    if (commandObj.command === COMMANDS.VERSION || commandObj.command === COMMANDS.HELP) {
        return { valid: true}
    } else if (
        commandObj.command === COMMANDS.SEARCH 
        && typeof commandObj.args.pattern  === 'string' 
        && commandObj.args.pattern.trim() !== ''
    ) {
        return { valid: true }
    } else {
        return {
            valid: false,
            error: {
                code: 'MISSING_PATTERN',
                message: 'Missing search pattern'
            }
        }
    }
}