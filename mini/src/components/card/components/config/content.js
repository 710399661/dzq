import htmlparser2 from 'htmlparser2';
import { getByteLen } from '../../utils';
import Taro from '@tarojs/taro';
import replaceStringInRegex from '@common/utils/replace-string-in-regex';
import defaultAvatar from '../../../../public/dzq-img/default-avatar.png';
import anonymous from '../../../../public/dzq-img/anonymous.png';
import priceShare from '../../../../public/dzq-img/admin-logo-pc.png';
import lookMore from '../../../../public/dzq-img/look-more.png';

const posterFrameWidth = 8;
const posterWidth = 710 - posterFrameWidth * 2;
const posterPadding = 16;
const contentWidth = posterWidth - posterPadding * 2 - posterFrameWidth * 2;
const baseLineHeight = 52;
const maxContentHeight = 1900;
const imagesGap = 32;

export const getContentConfig = async ({ thread, baseHeight }) => {
  const userInfoHeight = baseHeight;
  let renderedImgHeight = 0;
  const images = [];
  let { content = '', contentHeight = 0 } = handleContent(thread);
  let contentTextHeight = { originalTextHeight: contentHeight };

  const { title = '', titleHeight = 0 } = handleTitle(thread);
  let imgInfo = [];
  let avatar = thread.user.avatar || defaultAvatar;

  // 获取文字内容的最大行数
  const maxTextLineNum = handleTextLineNum(thread, titleHeight);
  if (contentHeight > maxTextLineNum * baseLineHeight) {
    contentHeight = maxTextLineNum * baseLineHeight;
  }
  if (contentHeight <= baseLineHeight * 2) contentHeight -= baseLineHeight; // TODO: 计算精度有待提高
  contentHeight = contentHeight >= 0 ? contentHeight : 0;

  // 匿名情况
  if (thread.isAnonymous) {
    avatar = anonymous;
  }

  // 图片区域，返回一组图片url集合
  if (thread.displayTag.isPrice || thread.content?.indexes[101]?.body) {
    imgInfo = await handleImage(thread, contentHeight, titleHeight, userInfoHeight);
  }
  let originalImageHeight = 0;
  if (imgInfo) {
    for (let i = 0; i < imgInfo.length; i++) {
      const item = imgInfo[i];
      originalImageHeight += item.height;
      if (!item.url || item.url.match(/.gif|.webp/gi)) continue;
      const image = {
        url: item.url,
        width: contentWidth,
        height: item.height,
        y: (thread.displayTag.isPrice ? 80 : userInfoHeight) + titleHeight + contentHeight + renderedImgHeight + imagesGap,
        x: posterPadding,
        borderRadius: 12,
      };
      renderedImgHeight += item.height + imagesGap;
      images.push(image);
    }
  }

  // 显示查看更多
  const imagesHeight = { originalImageHeight, renderedImgHeight };
  contentTextHeight.renderedTextHeight = contentHeight;
  const { overHeightImage, overHeight } = handleOverHeight(
    userInfoHeight,
    imagesHeight,
    contentTextHeight,
    titleHeight,
  );

  // 分组内容
  const categoryType = thread.categoryName;
  let categoryLength = getByteLen(categoryType) * 12;
  if (categoryLength > 650) {
    categoryLength = 650;
  }

  const totalContentHeight = userInfoHeight + titleHeight + contentHeight + renderedImgHeight + overHeight;

  return {
    height: totalContentHeight,
    config: {
      blocks: [
        // 分组
        {
          x: posterPadding,
          y: userInfoHeight + titleHeight + contentHeight + renderedImgHeight + overHeight + baseLineHeight,
          width: categoryLength + 16 + 6,
          height: 50,
          backgroundColor: '#F0F1F3',
          borderRadius: 10,
        },
      ],
      images: [
        // 图片
        ...images,
        // 查看更多
        ...overHeightImage,
      ],
      texts: [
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
          baseLine: 'top',
        },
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
          baseLine: 'top',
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
          text: categoryType,
          color: '#4F5A70',
          x: 25,
          y: userInfoHeight + titleHeight + contentHeight + renderedImgHeight + overHeight + 59,
          width: 650,
          fontSize: 24,
          lineHeight: 44,
          zIndex: 20,
          lineNum: 1,
          textAlign: 'left',
          baseLine: 'top',
        },
      ],
    },
  };
};

// 处理文字
const handleContent = (thread) => {
  // 处理文字
  let content = [];
  const { Parser } = htmlparser2;
  const parse = new Parser({
    ontext(text) {
      content.push(text);
    },
    onclosetag(tagname) {
      // 处理换行
      if (tagname === 'br') {
        content.push('\n');
      }
    },
  });

  // 处理匿名时的文本
  if (thread.displayTag.isPrice) {
    thread.content.text = '';
  }
  let contentText = replaceStringInRegex(thread.content.text, 'code', '');
  parse.parseComplete(contentText);
  content = content.join('');

  // 统计有几个换行
  const n = content.length - content.replace(/[\r\n]/g, '').length;
  // 计算文本高度,计算有多少文字乘以文字宽度最后除以一行的宽度,再乘以一行的高度52
  const contentHeight = (Math.ceil((getByteLen(content) * 14) / contentWidth) + n) * baseLineHeight;
  return { content, contentHeight };
};

// 处理图片，返回一组图片url和高度的集合
const handleImage = (thread, contentHeight, titleHeight, userInfoHeight) => {
  let imgArray = [];
  // 处理匿名时的图片
  if (thread.displayTag.isPrice) {
    imgArray = [{ url: priceShare }];
  } else {
    imgArray = thread.content?.indexes[101]?.body;
  }
  const promiseArray = [];
  const availableImageSpace = maxContentHeight - contentHeight - titleHeight - userInfoHeight;

  let sumOfFilesHeight = 0; // 根据帖子中的图片高度计算渲染多少个图，用于减少访问数量
  let sumOfImagesHeight = 0; // 根据原图高度和宽度的比例计算的新高度，用于判断是否显示图片
  for (let i = 0; i < imgArray.length; i++) {
    const item = imgArray[i];
    if (item.url.match(/.gif|.webp/gi)) continue;

    const fileHeight = (item?.fileHeight || 0) *
                        (((posterWidth - posterPadding * 2 - posterFrameWidth)) / (item?.fileWidth || 1));
    sumOfFilesHeight += fileHeight + imagesGap;
    if (sumOfFilesHeight > availableImageSpace) continue; // 超过最大长度的图片不需要处理

    const promise = new Promise((res) => {
      Taro.getImageInfo({
        src: item.url,
        success(img) {
          const num = img.height * ((posterWidth - posterPadding * 2 - posterFrameWidth) / img.width);
          sumOfImagesHeight += num;
          if (sumOfImagesHeight < availableImageSpace) {
            // 超过最大长度的图片不需要处理
            res({ height: num, url: item.url });
          } else {
            res({ height: num, url: null });
          }
        },
        fail(error) {
          console.error(error);
        },
      });
    });
    promiseArray.push(promise);
  }
  return Promise.all(promiseArray);
};

// 处理内容title的高度
const handleTitle = (thread) => {
  if (thread.displayTag.isPrice) {
    return {
      title: '',
      titleHeight: 76,
    };
  }
  if (thread.title) {
    return {
      title: thread.title,
      titleHeight: 76,
    };
  }
  return {
    title: '',
    titleHeight: 0,
  };
};

const handleTextLineNum = (thread, titleHeight) => {
  try {
    if (thread.content?.indexes[101]) {
      return 10;
    }
    return parseInt((maxContentHeight - titleHeight - 506) / 59);
  } catch {
    return parseInt((maxContentHeight - titleHeight - 506) / 59);
  }
};

const handleOverHeight = (userInfoHeight, imagesHeight, contentTextHeight, titleHeight) => {
  const { originalTextHeight, renderedTextHeight } = contentTextHeight;
  const { originalImageHeight, renderedImgHeight } = imagesHeight;
  if (userInfoHeight + originalImageHeight + originalTextHeight + titleHeight > maxContentHeight) {
    return {
      // 扫码查看全部内容
      overHeightImage: [
        {
            url: lookMore,
            height: baseLineHeight - 16,
            width: 260,
            x: 236,
            y: userInfoHeight + titleHeight + renderedImgHeight + renderedTextHeight + 48,
            zIndex: 10,
        }
      ],
      overHeight: 88,
    };
  }
  return {
    overHeightImage: '',
    overHeight: 0,
  };
};
