import walk from "../core/walker.js"

/**
 * Search for a pattern in the file system.
 * 
 * @param {Object} commandObj
 */
export default function search(commandObj) {
    try {
        const path = commandObj.args.path || process.cwd()
        const pattern = commandObj.args.pattern

        const caseSensitive = commandObj.args['case-sensitive'] || false
        const exclude = commandObj.args.exclude || null

        const matches = findMatches(path, pattern, { caseSensitive, exclude })

        if (matches.length === 0) {
            console.log(`No matches found for pattern "${pattern}" in path "${path}"`)
        }

        matches.forEach(match => {
            console.log(match)
        })

        
    } catch (error) {
        throw new Error(error)
    }
}

function findMatches(path=process.cwd(), pattern, {caseSensitive=false, exclude}={}) {
    const files = walk(path)

    let matches
    
    if(caseSensitive) {
        matches = files.filter(f => f.includes(pattern))
    } else {
        const lowerPattern = pattern.toLowerCase()
        matches = files.filter(f => f.toLowerCase().includes(lowerPattern))
    }

    if (exclude) {
        matches = matches.filter(m => !m.includes(exclude))
    }

    return matches
}