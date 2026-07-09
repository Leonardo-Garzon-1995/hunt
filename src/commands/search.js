import walk from "../core/walker.js"
import { OPTION_FLAGS } from "../constants.js"

/**
 * Search for a pattern in the file system.
 * 
 * @param {Object} commandObj
 */
export default function search(commandObj) {
    const path = commandObj.args.path || process.cwd()
    const files = walk(path)
    const {pattern } = commandObj.args

    let matches

    if(commandObj.args['case-sensitive']) {
        matches = files.filter(f => f.includes(pattern))
    } else {
        const lowerPattern = pattern.toLowerCase()
        
        matches = files.filter(f => f.toLowerCase().includes(lowerPattern))
    }

    if (matches.length === 0) {
        console.info('No matches found')
        return
    }

    for (const match of matches) {
        console.log(match)
    }
}