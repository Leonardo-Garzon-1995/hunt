import { getPackageInfo } from '../utils/package-json.js'

export default function version() {
    const pkg = getPackageInfo()
    console.log(`Hunt v${pkg.version}`)
}