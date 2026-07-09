# Hunt

Hunt is a small Node.js command-line tool for finding files by name. It walks a directory tree, skips `.git`, and prints relative file paths that match a search pattern.

## Requirements

- Node.js 18 or newer
- npm

## Installation

Install dependencies:

```sh
npm install
```

To use the `hunt` command locally while developing, link the package:

```sh
npm link
```

You can also run the CLI directly without linking:

```sh
node bin/hunt.js <pattern>
```

## Usage

Search from the current directory:

```sh
hunt <pattern>
```

Search from a specific directory:

```sh
hunt <pattern> <path>
```

Run a case-sensitive search:

```sh
hunt --case-sensitive <pattern>
```

Show help:

```sh
hunt --help
```

Show the installed version:

```sh
hunt --version
```

## Examples

Find files whose relative path contains `test`:

```sh
hunt test
```

Find JavaScript files in the `src` directory:

```sh
hunt .js src
```

Find matches with exact casing:

```sh
hunt --case-sensitive README
```

## Development

Run the test suite:

```sh
npm test
```

## Project Structure

```text
bin/hunt.js                 CLI executable
src/index.js                CLI entry point
src/cli/parser.js           Argument parser
src/commands/               Command handlers
src/core/walker.js          Recursive file walker
src/validation/validator.js Parsed command validation
test/                       Node test files
```

## License

MIT
