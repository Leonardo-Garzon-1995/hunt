#!/usr/bin/env node
import run from '../src/index.js'

function startProgram() {
    try {
        run()
    } catch (error) {
        console.error(error.message)
        process.exitCode = 1;
    }
}

startProgram()