import dispatcher from './commands/dispatcher.js'
import parseArguments from './cli/parser.js'

const args = process.argv.slice(2)

export default function run() {
    const parsedArgs = parseArguments(args)
    dispatcher(parsedArgs)
}

