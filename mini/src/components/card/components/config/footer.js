const posterFrameWidth = 8;
const posterWidth = 710 - posterFrameWidth * 2;
const posterPadding = 16;
const contentWidth = posterWidth - posterPadding * 2 - posterFrameWidth * 2;
const descriptionY = 76;
const positionIconWidth = 20;
const eyeIconWidth = 28;
const nameAndTagsY = 32;
const avatarWidth = 76;
const userInfoHeight = 140;
const baseLineHeight = 52;
const maxContentHeight = 1900;

const miniCodeWidth = 192
const miniCodeRight = 40

export const getFooterConfig = ({ baseHeight, thread, miniCode }) => {
    const image = handleMiniCode(miniCode, baseHeight)
    const desc = handleDesc(baseHeight)
    const siteDesc = handleSiteDes(baseHeight)

    return {
        height: baseLineHeight + 48 + 50 + miniCodeWidth + miniCodeRight + 48,
        config: {
            texts: [desc, siteDesc],
            images: [image],
        }
    }
}

// 小程序二维码
const handleMiniCode = (miniCode, baseHeight) => {
    return {
        url: miniCode,
        x: 260,
        y: baseHeight + 48 + 50 + baseLineHeight,
        height: 192,
        width: 192,
        zIndex: 10
    }
}

const handleDesc = (baseHeight) => {
    return {
        text: '长按识别小程序码查看详情',
        color: '#0B0B37',
        x: 188,
        y: baseHeight + 48 + 50 + miniCodeWidth + miniCodeRight + baseLineHeight,
        fontSize: 28,
        lineHeight: baseLineHeight,
        zIndex: 20,
        lineNum: 1,
        textAlign: 'left',
        baseLine: 'top',
    }
}

// 站点描述
const handleSiteDes = (baseHeight) => {
    return {
        text: '来自Discuz！Q',
        color: '#8590A6',
        x: 276,
        y: baseHeight + baseLineHeight + 48 + 50 + miniCodeWidth + miniCodeRight + 48,
        lineHeight: baseLineHeight,
        fontSize: 24,
        zIndex: 20,
        lineNum: 1,
        textAlign: 'left',
        baseLine: 'top',
    }
}