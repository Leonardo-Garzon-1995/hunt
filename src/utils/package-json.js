import fs from 'fs'
import path from 'path'
import { fileURLToPath} from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const packageJsonPath = path.join(__dirname, '..', '..', 'package.json')




function getPackageInfo() {
    const packageJsonRaw = fs.readFileSync(packageJsonPath, 'utf8')

    return JSON.parse(packageJsonRaw)
}

export {
    getPackageInfo
}