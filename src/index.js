import { getPackageInfo } from '../src/utils/package-json.js'

const pkg =getPackageInfo()


export default function run() {
    console.log(`Hunt v${pkg.version} \n\nA fast file hunting tool`)
}

