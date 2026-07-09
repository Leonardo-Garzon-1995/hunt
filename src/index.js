import dispatcher from './commands/dispatcher.js'
import parseArguments from './cli/parser.js'
import validate from './validation/validator.js'

const args = process.argv.slice(2)

export default function run() {
    const parsedArgs = parseArguments(args)
    
    const validation = validate(parsedArgs)

    if (!validation.valid) {
        console.error(validation.error.message);
        process.exitCode = 1;
        return;
    }
    dispatcher(parsedArgs)
}

