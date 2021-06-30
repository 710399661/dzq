
import { getHeaderConfig } from './header'
import { getFooterConfig } from './footer'
import { getContentConfig } from './content'

const posterFrameWidth = 8;
const posterWidth = 710 - posterFrameWidth * 2;

const getConfig = async ({
    thread,
    miniCode
}) => {
    if (!miniCode) {
        return
    }

    const { height: headerHeight, config: headerConfig } = getHeaderConfig({ thread })
    const { height: contentHeight, config: contentConfig } = await getContentConfig({ baseHeight: headerHeight, thread })
    const { height: footerHeight, config: footerConfig } = getFooterConfig({ baseHeight: contentHeight, thread })

    const baseConfig = {
        width: posterWidth,
        height: headerHeight + contentHeight + footerHeight,
        backgroundColor: '#fff',
        debug: false,
        blocks: [],
        images: [],
        texts: [],
    }
debugger
    const config = mergeObj(baseConfig, headerConfig, contentConfig, footerConfig)

    return config
}

const mergeObj = () => {
    var numArgs = arguments.length; 
    if (!numArgs) {
        return {}
    }
    debugger
    const base = arguments[0]
    arguments.forEach((item, index) => {
        if (index !== 0) {
            const values = Object.values(item)
            values.forEach(value => {
                base[value] = [...base[value], ...item[value]]
            })
        }
    })

    return base
}

export default getConfig