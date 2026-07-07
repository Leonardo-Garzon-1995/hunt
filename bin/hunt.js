#!/usr/bin/env node
import run from '../src/index.js'

function startProgram() {
    try {
        run()
    } catch (error) {
        console.error(error)
        process.exitCode = 1;
    }
}

startProgram()