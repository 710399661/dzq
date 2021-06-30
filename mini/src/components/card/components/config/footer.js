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

const handleImage = () => {
    return {
        url: miniCode,
        x: 260,
        y: userInfoHeight + titleHeight + contentHeight + imgHeight + overHeight + 48 + 50 + baseLineHeight,
        height: 192,
        width: 192,
        zIndex: 10
    }
}

const handleDes = () => {
    return {
        text: '长按识别小程序码查看详情',
        color: '#0B0B37',
        x: 188,
        y: userInfoHeight + titleHeight + contentHeight + imgHeight + 48 + 50 + 192 + 40 + baseLineHeight,
        fontSize: 28,
        lineHeight: baseLineHeight,
        zIndex: 20,
        lineNum: 1,
        textAlign: 'left',
        baseLine: 'top',
    }
}

// 站点描述
const siteDes = () => {
    return {
        text: '来自Discuz！Q',
        color: '#8590A6',
        x: 276,
        y: userInfoHeight + titleHeight + contentHeight + imgHeight + baseLineHeight + overHeight + 48 + 50 + 192 + 40 + 48,
        lineHeight: baseLineHeight,
        fontSize: 24,
        zIndex: 20,
        lineNum: 1,
        textAlign: 'left',
        baseLine: 'top',
    }
}