const COMMANDS = {
    SEARCH: 'search',
    HELP: 'help',
    VERSION: 'version'
}

const FLAGS = {
    HELP: "--help",
    VERSION: "--version",
    HIDDEN: "--hidden"
}

const BUILTIN_COMMANDS = new Set([
    'version',
    'help'
])

const BUILTIN_FLAGS = new Set([
    '--help',
    '--version'
])

export {
    COMMANDS,
    FLAGS,
    BUILTIN_COMMANDS,
    BUILTIN_FLAGS
}