import fs, { stat } from 'fs'
import path from 'path'

export default function walk(dirPath= process.cwd()) {
    
    return walkRecursive(dirPath, dirPath)
}

// UTILITIES

function walkRecursive(rootDir, currentDir, results=[]) {
    if (!fs.existsSync(currentDir)) {
        throw new Error(`Path not found: ${currentDir}`)
    }

    const entries = fs.readdirSync(currentDir, { withFileTypes: true })

    for (const entry of entries) {
        if (entry.name === '.git') continue

        const fullPath = path.join(currentDir, entry.name)

        const relativePath = path.relative(rootDir, fullPath).split(path.sep).join('/');

        if (entry.isFile()) {
            results.push(relativePath)
        } else if (entry.isDirectory()) {
            walkRecursive(rootDir, fullPath, results)
        }
    }

    return results
}