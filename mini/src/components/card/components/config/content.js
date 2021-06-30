import htmlparser2 from 'htmlparser2'
import { getByteLen } from '../utils'
import Taro from '@tarojs/taro'
import replaceStringInRegex from '@common/utils/replace-string-in-regex';
import eyeImg from '../../../public/dzq-img/eye.png'
import position from '../../../public/dzq-img/position.png'
import defaultAvatar from '../../../public/dzq-img/default-avatar.png'
import anonymous from '../../../public/dzq-img/anonymous.png'
import priceShare from '../../../public/dzq-img/admin-logo-pc.png'
import lookMore from '../../../public/dzq-img/look-more.png'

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
    const tags = handleTags(thread);
    let imgInfo = []
    let avatar = thread.user.avatar || defaultAvatar
     // 获取内容的最大行数
     const maxTextLineNum = handleTextLineNum(thread, titleHeight);
     if(contentHeight > maxTextLineNum * baseLineHeight) {
         contentHeight = maxTextLineNum * baseLineHeight;
     }
     if(contentHeight <= baseLineHeight * 2) contentHeight -= baseLineHeight; // TODO: 计算精度有待提高
     contentHeight = contentHeight >= 0 ? contentHeight : 0;
    // 处理匿名情况
    if(thread.isAnonymous) {
        avatar = anonymous
    }
    // 处理图片，返回一组图片url集合
    if (thread.displayTag.isPrice || thread.content?.indexes[101]?.body) {
        imgInfo = await handleImage(thread)
    }
    if (imgInfo) {
        for(let i = 0; i < imgInfo.length; i++) {
            const item = imgInfo[i];
            if(!item.url || item.url.match(/.gif|.webp/ig)) continue;
            const image = {
                url: item.url,
                width: contentWidth,
                height: item.height,
                y: (thread.displayTag.isPrice ? 80 : userInfoHeight) + titleHeight + contentHeight + imgHeight + 32,
                x: posterPadding,
                borderRadius: 12
            }
            // if(imgHeight + item.height <= 3300 - titleHeight - contentHeight) {
                imgHeight += item.height + 32
                images.push(image)
            // }
        }
    }
    const {descImages, descTexts} = handledesc(thread)
    // 处理分组内容宽度
    const attachmentsType = thread.categoryName
    let attachlength = getByteLen(attachmentsType) * 12;
    if (attachlength > 650) {
        attachlength = 650
    }
    // 显示查看更多
    const { overHeightImage, overHeightText, overHeight } = handleOverHeight(userInfoHeight, imgHeight, contentHeight, titleHeight) 
    return {
        width: posterWidth,
        height: userInfoHeight + titleHeight + contentHeight + imgHeight + 50 + 192 + 52 + 48 + 48 + 74,
        backgroundColor: '#fff',
        debug: false,
        blocks: [
            // 分组
            {
                x: posterPadding,
                y: userInfoHeight + titleHeight + contentHeight + imgHeight + overHeight + 48,
                width: attachlength + 16 + 6,
                height: 50,
                backgroundColor: '#F0F1F3',
                borderRadius: 10,
            },
            // 标签
            ...tags
        ],
        images: [
            // 图片
            ...images,
            ...descImages,
            // 查看更多
            ...overHeightImage,
        ],
        texts: [
            // ...labelTexts,
            // 介绍
            {
                text: thread.user.nickname,
                color: '#0B0B37',
                x: 112,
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
                x: posterPadding,
                y: userInfoHeight,
                color: '#0b0b37',
                width: contentWidth,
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
                x: posterPadding,
                y: userInfoHeight + titleHeight,
                width: contentWidth,
                fontSize: 32,
                lineHeight: baseLineHeight,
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
                x: 25,
                y: userInfoHeight + titleHeight + contentHeight + imgHeight + overHeight + 59,
                width: 650,
                fontSize: 24,
                lineHeight: 44,
                zIndex: 20,
                lineNum: 1,
                textAlign: 'left',
                baseLine: 'top',
            },
            // 站点描述
            {
                text: '来自Discuz！Q',
                color: '#8590A6',
                x: 276,
                y: userInfoHeight + titleHeight + contentHeight + imgHeight + 48 + 50 + 192 + 40 + 48 + baseLineHeight,
                lineHeight: baseLineHeight,
                fontSize: 24,
                zIndex: 20,
                lineNum: 1,
                textAlign: 'left',
                baseLine: 'top',
            }
        ],
    }
}

// 处理帖子title的高度 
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

const handleTextLineNum = (thread, titleHeight) =>  {
    try {
        if(thread.content?.indexes[101]) {
            return 10
        }
        return parseInt((maxContentHeight - titleHeight - 506) / 59)
    }
    catch {
        return parseInt((maxContentHeight - titleHeight - 506) / 59)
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
    let contentText = replaceStringInRegex(thread.content.text, "code", '');
    parse.parseComplete(contentText)
    content = content.join('')
    // 统计有几个换行
    const n = content.length - content.replace(/[\r\n]/g, '').length;
    // 计算文本高度,计算有多少文字乘以文字宽度最后除以一行的宽度,再乘以一行的高度52
    const contentHeight = (Math.ceil((getByteLen(content) * 14) / contentWidth) + n) * baseLineHeight;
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
    const promiseArray = [];
    let sumOfImagesHeight = 0;
    for(let i = 0; i < imgArray.length; i++) {
        const item = imgArray[i];
        if(item.url.match(/.gif|.webp/ig)) continue;
        const promise = new Promise((res) => {
            Taro.getImageInfo({
                src: item.url,
                success(img) {
                    const num = img.height * ((posterWidth - posterPadding * 2 - posterFrameWidth) / img.width);
                    sumOfImagesHeight += num;
                    if(sumOfImagesHeight < maxContentHeight) { // 超过最大长度的图片不需要处理
                      res({ height: num, url: item.url });
                    } else {
                      res({ height: 0, url: null });
                    }
                },
                fail(error) {
                  console.error(`error`, error)
                }
            });
        })
        promiseArray.push(promise)
    }
    return Promise.all(promiseArray)
}

const handleTextLineNum = (thread, titleHeight) =>  {
    try {
        if(thread.content?.indexes[101]) {
            return 10
        }
        return parseInt((maxContentHeight - titleHeight - 506) / 59)
    }
    catch {
        return parseInt((maxContentHeight - titleHeight - 506) / 59)
    }
}

const handleOverHeight = (userInfoHeight, imgHeight, contentHeight, titleHeight) => {
    if(userInfoHeight + imgHeight + contentHeight + titleHeight > maxContentHeight) {
        return {
            overHeightText: [
                {
                    text: '扫码查看全部内容',
                    color: '#2469F6',
                    x: 226,
                    y: userInfoHeight + titleHeight + imgHeight + contentHeight + 48,
                    fontSize: 28,
                    lineHeight: 46,
                    textAlign: 'left',
                    zIndex: 10,
                    baseLine: 'top'
                }
            ],
            overHeightImage: [
                // {
                //     url: lookMore,
                //     height: 12,
                //     width: 20,
                //     x: 466,
                //     y: userInfoHeight + titleHeight + maxContentHeight + imgHeight + 62,
                //     zIndex: 10,
                // }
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
