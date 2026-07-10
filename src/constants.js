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

const BUILTIN_FLAGS = new Set([
    '--help',
    '--version',
])

const BOOLEAN_FLAGS = new Set([
    '--case-sensitive'
])

const VALUE_FLAGS = new Set([
    '--exclude'
])

export {
    COMMANDS,
    FLAGS,
    BUILTIN_FLAGS,
    BOOLEAN_FLAGS,
    VALUE_FLAGS
}