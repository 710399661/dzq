import htmlparser2 from 'htmlparser2';
import { getByteLen } from '../../utils';
import Taro from '@tarojs/taro';
import replaceStringInRegex from '@common/utils/replace-string-in-regex';
import defaultAvatar from '../../../../public/dzq-img/default-avatar.png';
import anonymous from '../../../../public/dzq-img/anonymous.png';
import priceShare from '../../../../public/dzq-img/admin-logo-pc.png';
import lookMore from '../../../../public/dzq-img/look-more.png';

import { posterFrameWidth, posterWidth, baseLineHeight, maxContentHeight, imagesGap, posterPadding, contentWidth, baseX, minGap, padding32 } from './constants';

export const getContentConfig = ({ thread, baseHeight }) => {
  const userInfoHeight = baseHeight;
  let renderedImgHeight = 0;
  const images = [];
  let { content = '', contentHeight = 0 } = handleContent(thread);

  let contentTextHeight = { originalTextHeight: contentHeight };

  const { title = '', titleHeight = 0 } = handleTitle(thread);
  let imgInfo = {};

  // 获取文字内容的最大行数
  const maxTextLineNum = handleTextLineNum(thread, titleHeight);
  if (contentHeight > maxTextLineNum * baseLineHeight) {
    contentHeight = maxTextLineNum * baseLineHeight;
  }

  // 图片区域，返回一组图片url集合
  if (thread.displayTag.isPrice || thread.content?.indexes[101]?.body) {
    imgInfo = handleImage(thread, contentHeight, titleHeight, userInfoHeight);
  }
  if (imgInfo?.imagesArray) {
    const imagesArray = imgInfo.imagesArray;
    for (let i = 0; i < imagesArray.length; i++) {
      const item = imagesArray[i];
      if (!item.url || item.url.match(/.gif|.webp/gi)) continue;
      const imageY = (thread.displayTag.isPrice ? 80 : userInfoHeight) + titleHeight + contentHeight + renderedImgHeight + (i !== 0 ? imagesGap : 0);
      const image = {
        url: item.url,
        width: contentWidth,
        height: item.height,
        y: imageY,
        x: baseX,
        borderRadius: 12,
      };
      renderedImgHeight += item.height + imagesGap;
      images.push(image);
    }
  }

  // 显示查看更多
  const imagesHeight = { originalImageHeight: imgInfo.sumOfFilesHeight || 0, renderedImgHeight };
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
          x: baseX,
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
        // 标题
        {
          text: title,
          x: baseX,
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
          x: baseX,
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
          x: baseX + minGap * 4,
          y: userInfoHeight + titleHeight + contentHeight + renderedImgHeight + overHeight + 60,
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
  const imagesArray = [];
  const availableImageSpace = maxContentHeight - contentHeight - titleHeight - userInfoHeight;

  let sumOfFilesHeight = 0; // 根据帖子中的图片高度计算渲染多少个图，用于减少访问数量
  for (let i = 0; i < imgArray.length; i++) {
    const item = imgArray[i];
    if (item.url.match(/.gif|.webp/gi)) continue; // 暂不支持gif和webp

    const fileHeight = (item?.fileHeight || 0) *
                        (((posterWidth - posterPadding * 2 - posterFrameWidth)) / (item?.fileWidth || 1));
    sumOfFilesHeight += fileHeight + imagesGap;
    if (sumOfFilesHeight > availableImageSpace) continue; // 超过最大长度的图片不需要处理

    imagesArray.push({
        height: fileHeight,
        url: item.thumbUrl || item.url,
    });
  }

  return {
    sumOfFilesHeight,
    imagesArray
  };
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
    // if (thread.content?.indexes[101]) {
    //     return 10;
    // }
    return parseInt((maxContentHeight - titleHeight - 506) / 59);
  } catch {
    return parseInt((maxContentHeight - titleHeight - 506) / 59);
  }
};

const handleOverHeight = (userInfoHeight = 0, imagesHeight, contentTextHeight, titleHeight = 0) => {
  const { originalTextHeight = 0, renderedTextHeight = 0 } = contentTextHeight;
  const { originalImageHeight = 0, renderedImgHeight = 0 } = imagesHeight;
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
