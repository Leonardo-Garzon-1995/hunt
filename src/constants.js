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

const OPTION_FLAGS = new Set([
    '--case-sensitive'
])

export {
    COMMANDS,
    FLAGS,
    BUILTIN_FLAGS,
    OPTION_FLAGS
}