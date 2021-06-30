import htmlparser2 from 'htmlparser2'
import { getByteLen } from '../utils'
import Taro from '@tarojs/taro'

import getHeaderConfig from './header'
import getFooterConfig from './footer'

const getConfig = async ({
    thread,
    miniCode
}) => {
    if (!miniCode) {
        return
    }

    const { height: headerHeight, config: headerConfig } = getHeaderConfig(baseHeight, info)
    const { height: footerHeight, config: footerConfig } = getFooterConfig(baseHeight, info)


    return {
        width: posterWidth,
        height: headerHeight + footerHeight,
        backgroundColor: '#fff',
        debug: false,
        blocks: [
           
        ],
        images: [
            // 图片
            ...headerConfig.images
        ],
        texts: [
            
        ],
    }
}