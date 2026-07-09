import fs from 'fs'
import path from 'path'
import { fileURLToPath} from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const packageJsonPath = path.join(__dirname, '..', '..', 'package.json')



/**
 * Reads the package.json file and returns its contents as a JavaScript object.
 * 
 * @returns {Object}
 */
function getPackageInfo() {
    const packageJsonRaw = fs.readFileSync(packageJsonPath, 'utf8')

    return JSON.parse(packageJsonRaw)
}

export {
    getPackageInfo
}