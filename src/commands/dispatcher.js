import help from './help.js'
import search from './search.js'
import version from './version.js'

const commands = {
    help,
    search,
    version
}

export default function dispatcher(parsed) {
    if (!parsed || !parsed.command) return

    const handler = commands[parsed.command]
    if (!handler) return

    return handler(parsed)

}