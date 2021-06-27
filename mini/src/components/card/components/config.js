import htmlparser2 from 'htmlparser2'
import { getByteLen } from '../utils'
import Taro from '@tarojs/taro'
import eyeImg from '../../../public/dzq-img/eye.png'
import position from '../../../public/dzq-img/position.png'
import defaultAvatar from '../../../public/dzq-img/default-avatar.png'
import anonymous from '../../../public/dzq-img/anonymous.png'
import priceShare from '../../../public/dzq-img/admin-logo-pc.png'
import lookMore from '../../../public/dzq-img/look-more.png'

const getConfig = async ({
    thread,
    miniCode
}) => {
    if (!miniCode) {
        return
    }
    let imgHeight = 0
    const images = []
    let { content = '', contentHeight = 0 } = handleContent(thread)
    const { title = '', titleHeight = 0} = handleTitle(thread)
    const { labelBlocks = [], labelTexts = []} = handleLabel(thread)
    let imgInfo = []
    let avatar = thread.user.avatar || defaultAvatar
    let overMaxHeight = false
     // 获取内容的最大行数
     const maxTextLineNum = handleTextLineNum(thread, titleHeight)
     if(contentHeight > maxTextLineNum * 52) {
         contentHeight = maxTextLineNum * 52
     }
    // 处理匿名情况
    if(thread.isAnonymous) {
        avatar = anonymous
    }
    // 处理图片，返回一组图片url集合
    if (thread.displayTag.isPrice || thread.content?.indexes[101]?.body) {
        imgInfo = await handleImage(thread)
    }
    if (imgInfo) {
        imgInfo.forEach((item) => {
            const image = {
                url: item.url,
                width: 678,
                height: item.height,
                y: 140 + titleHeight + contentHeight + imgHeight + 32,
                x: 16,
                borderRadius: 12
            }
            if(imgHeight + item.height <= 3300 - titleHeight - contentHeight) {
                imgHeight += item.height + 32
                images.push(image)
            } else {
                overMaxHeight = true
            }
        })
    }
    const {descImages, descTexts} = handledesc(thread)
    // 处理分组内容宽度
    const attachmentsType = thread.categoryName
    let attachlength = getByteLen(attachmentsType) * 12;
    if (attachlength > 650) {
        attachlength = 650
    }
    // 显示查看更多
    const { overHeightImage, overHeightText, overHeight } = handleOverHeight(overMaxHeight, titleHeight, contentHeight, imgHeight) 
    return {
        width: 710,
        height: 140 + titleHeight + contentHeight + imgHeight + 90 + 192 + 20 + 48 + 48 + 74,
        backgroundColor: '#fff',
        debug: false,
        blocks: [
            // 分组
            {
                x: 16,
                y: 140 + titleHeight + contentHeight + imgHeight + overHeight + 48,
                width: attachlength + 16 + 6,
                height: 50,
                backgroundColor: '#F0F1F3',
                borderRadius: 10,
            },
            ...labelBlocks
        ],
        images: [
            // 头像
            {
                url: avatar,
                x: 16,
                y: 32,
                width: 76,
                height: 76,
                borderRadius: 76,
                borderColor: '#000',
                zIndex: 10,
            },
            // 图片
            ...images,
            ...descImages,
            // 查看更多
            ...overHeightImage,
            // 二维码登录
            {
                url: miniCode,
                x: 260,
                y: 140 + titleHeight + contentHeight + imgHeight + overHeight + 48 + 90,
                height: 192,
                width: 192,
                zIndex: 10
            }
        ],
        texts: [
            ...labelTexts,
            // 介绍
            {
                text: thread.user.nickname,
                color: '#0B0B37',
                x: 108,
                y: 32,
                width: 600,
                lineHeight: 40,
                fontSize: 28,
                textAlign: 'left',
                zIndex: 10,
                baseLine: 'top'
            },
            ...descTexts,
            ...overHeightText,
            // 标题
            {
                text: title,
                x: 16,
                y: 140,
                color: '#0b0b37',
                width: 672,
                fontSize: 32,
                lineHeight: 44,
                fontWeight: 'bold',
                textAlign: 'left',
                zIndex: 10,
                baseLine: 'top'
            },
            // 内容 
            {
                text: content,
                x: 16,
                y: 140 + titleHeight,
                width: 672,
                fontSize: 32,
                lineHeight: 52,
                lineNum: maxTextLineNum,
                textAlign: 'left',
                zIndex: 10,
                baseLine: 'top',
                color: '#0B0B37',
            },
            // 分组内容
            {
                text: attachmentsType,
                color: '#4F5A70',
                x: 24,
                y: 140 + titleHeight + contentHeight + imgHeight + overHeight + 56,
                width: 650,
                fontSize: 24,
                lineHeight: 44,
                zIndex: 20,
                lineNum: 1,
                textAlign: 'left',
                baseLine: 'top',
            },
            // 二维码描述
            {
                text: '长按识别小程序码查看详情',
                color: '#0B0B37',
                x: 202,
                y: 140 + titleHeight + contentHeight + imgHeight + 48 + 90 + 192 + 20,
                fontSize: 28,
                lineHeight: 52,
                zIndex: 20,
                lineNum: 1,
                textAlign: 'left',
                baseLine: 'top',
            },
            // 站点描述
            {
                text: '来自Discuz！Q',
                color: '#8590A6',
                x: 278,
                y: 140 + titleHeight + contentHeight + imgHeight + 48 + 90 + 192 + 20 + 48,
                lineHeight: 52,
                fontSize: 24,
                zIndex: 20,
                lineNum: 1,
                textAlign: 'left',
                baseLine: 'top',
            }
        ],
    }
}


// 处理文字
const handleContent = (thread) => {
    // 处理文字
    let content = []
    const { Parser } = htmlparser2
    const parse = new Parser({
        ontext(text) {
            content.push(text)
        },
        onclosetag(tagname) {
            // 处理换行
            if (tagname === 'br') {
                content.push('\n')
            }
        }
    })
    // 处理匿名时的文本
    if(thread.displayTag.isPrice) {
        thread.content.text = ''
    }
    parse.parseComplete(thread.content.text)
    content = content.join('')
    // 统计有几个换行
    const n = content.length - content.replace(/[\r\n]/g, '').length;
    // 计算文本高度,计算有多少文字乘以文字宽度最后除以一行的宽度,再乘以一行的高度42
    const contentHeight = (Math.ceil((getByteLen(content) * 14) / 672) + n) * 52
    return { content, contentHeight }
}

// 处理图片，返回一组图片url和高度的集合
const handleImage = (thread) => {
    let imgArray = []
    // 处理匿名时的图片
    if(thread.displayTag.isPrice) {
        imgArray = [{url: priceShare}]
    } else {
        imgArray = thread.content?.indexes[101]?.body
    }
    const promiseArray = []
    imgArray.forEach(item => {
        const promise = new Promise((res) => {
            Taro.getImageInfo({
                src: item.url,
                success(img) {
                    const num = img.height * (678 / img.width);
                    res({ height: num, url: item.url })
                },
            });
        })
        promiseArray.push(promise)
    });
    return Promise.all(promiseArray)
}
// 处理头像的高度 
const handleTitle = (thread) => {
    if(thread.displayTag.isPrice) {
        return {
            title: '',
            titleHeight: 76
        }
    }
    if(thread.title) {
        return {
            title: thread.title,
            titleHeight: 76
        }
    }
    return {
        title: '',
        titleHeight: 0,
    }
}
// 处理头像旁边的描述
const handledesc = (thread) => {
    // 处理位置宽度
    let positionLength = getByteLen(thread.position?.address) * 12
    if (positionLength !== 0) {
        positionLength = positionLength + 60
    }
    if (positionLength > 200) {
        positionLength = 260
    }
    // 处理发布时间宽度
    let diffTimeLength = getByteLen(thread.diffTime) * 12
    if (diffTimeLength > 120) {
        diffTimeLength = 120
    }
    const descTexts = [
        // 几分钟前
        {
            text: thread.diffTime,
            color: '#8590A6',
            x: 108,
            y: 76,
            width: 100,
            lineHeight: 34,
            fontSize: 24,
            textAlign: 'left',
            zIndex: 20,
            baseLine: 'top'
        },
        // viewCount
        {
            text: `${thread.viewCount}`,
            color: '#8590A6',
            x: 108 + diffTimeLength + positionLength + 52,
            y: 76,
            width: 100,
            lineHeight: 34,
            fontSize: 24,
            textAlign: 'left',
            zIndex: 10,
            baseLine: 'top'
        },
    ]
    const descImages = [
        // eye
        {
            url: eyeImg,
            x: 108 + diffTimeLength + positionLength + 16,
            y: 82.3,
            height: 19.3,
            width: 28,
            zIndex: 10,
        },
    ]
    if (thread.position.address) {
        descTexts.push(
            // 位置
            {
                text: thread.position.address,
                color: '#8590A6',
                x: 108 + diffTimeLength + 52,
                y: 76,
                width: 160,
                lineHeight: 34,
                fontSize: 24,
                textAlign: 'left',
                zIndex: 10,
                baseLine: 'top'
            },
        )
        descImages.push(
            // position
            {
                url: position,
                x: 108 + diffTimeLength + 20,
                y: 78,
                height: 26,
                width: 20,
                zIndex: 10,
            },
        )
    }
    return {
        descTexts,
        descImages
    }
}
// 处理标签
const handleLabel = (thread) => {
    if(thread.displayTag.isEssence) {
        return {
            labelBlocks: [
                {
                    x: 614,
                    y: 16,
                    width: 80,
                    height: 42,
                    borderRadius: 10,
                    borderColor: '#F66524',
                    borderWidth: 2
                }
            ],
            labelTexts: [
                {   
                    text: '精华',
                    color: '#F66524',
                    lineHeight: 30,
                    fontSize: 24,
                    x: 630,
                    y: 26,
                    textAlign: 'left',
                    zIndex: 10,
                    baseLine: 'top'
                }
            ] 
        }
    }
    return {
        labelBlocks: [],
        labelTexts: []
    }
}
const handleTextLineNum = (thread, titleHeight) =>  {
    try {
        if(thread.content?.indexes[101]) {
            return 10
        }
        return parseInt((1900 - titleHeight - 506) / 59)
    }
    catch {
        return parseInt((1900 - titleHeight - 506) / 59)
    }
}

const handleOverHeight = (overMaxHeight, imgHeight, contentHeight, titleHeight) => {
    if(overMaxHeight) {
        return {
            overHeightText: [
                {
                    text: '扫码查看全部内容',
                    color: '#2469F6',
                    x: 226,
                    y: 140 + titleHeight + contentHeight + imgHeight + 48,
                    fontSize: 28,
                    lineHeight: 46,
                    textAlign: 'left',
                    zIndex: 10,
                    baseLine: 'top'
                }
            ],
            overHeightImage: [
                {
                    url: lookMore,
                    height: 12,
                    width: 20,
                    x: 466,
                    y: 140 + titleHeight + contentHeight + imgHeight + 62,
                    zIndex: 10,
                }
            ],
            overHeight: 88,
        }
    }
    return {
        overHeightText: '',
        overHeightImage: '',
        overHeight: 0,
    }
}
export default getConfig
