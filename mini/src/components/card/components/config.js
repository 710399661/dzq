import htmlparser2 from 'htmlparser2'
import { getByteLen } from '../utils'
import Taro from '@tarojs/taro'
import eyeImg from '../../../public/dzq-img/eye.png'
import position from '../../../public/dzq-img/position.png'

const getConfig = async ({
    thread,
    miniCode
}) => {
    if (!miniCode) {
        return
    }
    let imgHeight = 0
    const images = []
    const { content = '', contentHeight = 0 } = handleContent(thread)
    let titleHeight = 0
    const title = thread.title || ''
    let imgInfo = []
    if (thread.content?.indexes[101]) {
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
            imgHeight += item.height + 32
            images.push(image)
        })
    }
    if (title) {
        titleHeight = 76
    }
    const {descImages, descTexts} = handledesc(thread)
    // 处理分组内容宽度
    const attachmentsType = thread.categoryName
    let attachlength = getByteLen(attachmentsType) * 12;
    if (attachlength > 650) {
        attachlength = 650
    }
    return {
        width: 710,
        height: 140 + titleHeight + contentHeight + imgHeight + 32 + 138 + 196,
        backgroundColor: '#fff',
        debug: false,
        blocks: [
            // 分组
            {
                x: 16,
                y: 140 + titleHeight + contentHeight + imgHeight + 32 + 48,
                width: attachlength + 16,
                height: 50,
                backgroundColor: '#F0F1F3',
                borderRadius: 10,
            },
        ],
        images: [
            // 头像
            {
                url: thread.user.avatar,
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
            // 二维码登录
            {
                url: miniCode,
                x: 260,
                y: 140 + titleHeight + contentHeight + imgHeight + 32 + 138,
                height: 192,
                width: 192,
                zIndex: 10
            }
        ],
        texts: [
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
            descTexts,
            // 标题
            {
                text: title,
                x: 16,
                y: 140,
                color: '#0b0b37',
                width: 678,
                fontSize: 32,
                lineHeight: 34,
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
                width: 678,
                fontSize: 32,
                lineHeight: 52,
                lineNum: 12,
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
                y: 140 + titleHeight + contentHeight + imgHeight + 32 + 48 + 8,
                width: 650,
                fontSize: 24,
                zIndex: 20,
                lineNum: 1,
                textAlign: 'left',
                baseLine: 'top',
            },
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
    parse.parseComplete(thread.content.text)
    content = content.join('')
    // 统计有几个换行
    const n = content.length - content.replace(/[\r\n]/g, '').length;
    // 计算文本高度,计算有多少文字乘以文字宽度最后除以一行的宽度,再乘以一行的高度42
    const contentHeight = (Math.ceil((getByteLen(content) * 14) / 678) + n) * 52

    return { content, contentHeight }
}


// 处理图片，返回一组图片url和高度的集合
const handleImage = (thread) => {
    const imgArray = thread.content?.indexes[101]?.body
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

// 处理头像旁边的描述
const handledesc = (thread) => {
    // 处理位置宽度
    let positionLength = getByteLen(thread.position?.address) * 12
    if (positionLength > 200) {
        positionLength = 200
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
            width: 120,
            lineHeight: 34,
            fontSize: 24,
            textAlign: 'left',
            zIndex: 10,
            baseLine: 'top'
        },
        // viewCount
        {
            text: thread.viewCount,
            color: '#8590A6',
            x: 108 + diffTimeLength + 52 + positionLength,
            y: 76,
            width: 120,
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
            x: 108 + diffTimeLength + positionLength + 20,
            y: 78.3,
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
                x: 108 + diffTimeLength + 26,
                y: 76,
                width: 120,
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
                y: 74,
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
export default getConfig
