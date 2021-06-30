import { getByteLen } from '../../utils'
import eyeImg from '../../../../public/dzq-img/eye.png'
import position from '../../../../public/dzq-img/position.png'
import defaultAvatar from '../../../../public/dzq-img/default-avatar.png'
import anonymous from '../../../../public/dzq-img/anonymous.png'

const posterFrameWidth = 8;
const posterWidth = 710 - posterFrameWidth * 2;
const descriptionY = 76;
const positionIconWidth = 20;
const eyeIconWidth = 28;
const nameAndTagsY = 32;
// 容器边距
const posterPadding = 16;
// 头像宽度
const avatarWidth = 76;

const userInfoHeight = 140;


export const getHeaderConfig = ({ thread }) => {
    const blocks = handleTags(thread)
    const avatarImage = handleAvatarImage(thread)
    const {descTexts, descImages} = handleDesc(thread)

    return {
        height: userInfoHeight,
        config: {
            texts: descTexts,
            blocks,
            images: [avatarImage, ...descImages],
        }
    }
}

// 处理头像
const handleAvatarImage = (thread) => {
    let avatar = thread.user.avatar || defaultAvatar

    // 处理匿名情况
    if(thread.isAnonymous) {
        avatar = anonymous
    }

    return {
        url: avatar,
        x: posterPadding,
        y: nameAndTagsY,
        width: avatarWidth,
        height: 76,
        borderRadius: 76,
        borderColor: '#000',
        zIndex: 10,
    }
}

// 处理头像旁边的描述
const handleDesc = (thread) => {
    // 处理位置宽度
    let positionLength = getByteLen(thread.position?.location) * 12
    if (positionLength !== 0) {
        positionLength = positionLength + 46
    }
    if (positionLength > 200) {
        positionLength = 200
    }
    // 处理发布时间宽度
    let diffTimeLength = getByteLen(thread.diffTime) * 12
    if (diffTimeLength > 120) {
        diffTimeLength = 120;
    }
    const descTexts = [
        // 时间，比如：40分钟前
        {
            text: thread.diffTime.substr(0, 10),
            color: '#8590A6',
            x: 112,
            y: descriptionY,
            width: diffTimeLength,
            lineHeight: 34,
            fontSize: 24,
            textAlign: 'left',
            zIndex: 20,
            baseLine: 'top'
        },
        // 观看数量
        {
            text: `${thread.viewCount}`,
            color: '#8590A6',
            x: avatarWidth + diffTimeLength + positionLength + positionIconWidth + eyeIconWidth + 76,
            y: descriptionY,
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
            x: avatarWidth + diffTimeLength + positionLength + positionIconWidth + 70,
            y: descriptionY + 6,
            height: 20,
            width: eyeIconWidth,
            zIndex: 10,
        },
    ]
    if (thread.position.location) {
        descTexts.push(
            // 位置
            {
                text: thread.position.location,
                color: '#8590A6',
                x: avatarWidth + diffTimeLength + positionIconWidth + 52,
                y: descriptionY,
                width: positionLength,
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
                x: avatarWidth + diffTimeLength + 48,
                y: descriptionY,
                height: 26,
                width: positionIconWidth,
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
const handleTags = (threads) => {
  const displayTag = threads.displayTag;
  if(typeof displayTag !== 'object' || !Object.values(displayTag).length) {
    return configObj;
  }

  // 增加标签
  let tagsSize = 0;
  let tagKeys = [];

  // 以下顺序要跟帖子中的顺序保持一致
  if(displayTag['isEssence']) {
    tagKeys.push('isEssence');
    tagsSize += 1;
  }

  if(displayTag['isReward']) {
    tagKeys.push('isReward');
    tagsSize += 1;
  }

  if(displayTag['isRedPack']) {
    tagKeys.push('isRedPack');
    tagsSize += 1;
  }

  if(displayTag['isPrice']) {
    tagKeys.push('isPrice');
    tagsSize += 1;
  }

  const rightPadding = posterPadding;
  const endPosition = posterWidth - rightPadding - posterFrameWidth;
  const itemWidthLong = 78;
  const itemWidthShort = 39;
  const itemsGap = 12;

  let pos = [
    endPosition - 4 * (itemWidthLong + itemsGap),
    endPosition - 3 * (itemWidthLong + itemsGap),
    endPosition - 2 * (itemWidthLong + itemsGap),
    endPosition - 1 * (itemWidthLong + itemsGap)]; // 从左到右标签的起始位置
  if(tagsSize > 2) {
    pos = [
      endPosition - 4 * (itemWidthShort + itemsGap),
      endPosition - 3 * (itemWidthShort + itemsGap),
      endPosition - 2 * (itemWidthShort + itemsGap),
      endPosition - 1 * (itemWidthShort + itemsGap)]; // 只有一个字的情况
  }

  let tags = [];
  for(let i = 0; i < tagsSize; i++) {
    const blockWidth = tagsSize > 2 ? 40 : 80;
    const tagBlock = { // 帖子标签的边框
      x: 580,
      y: nameAndTagsY - 8,
      width: blockWidth,
      height: 40,
      backgroundColor: "",
      opacity: 0.6,
      borderRadius: 16,
      zIndex: 10,
      text: {
        text: '',
        color: '#ff0000',
        width: 100,
        height: 36,
        lineHeight: 24,
        fontSize: 20,
        lineNum: 1,
        baseLine: 'middle',
        textAlign: 'center',
        zIndex: 11,
      },
    };

    if(tagKeys[i] === "isEssence") {
      tagBlock.backgroundColor = 'rgba(246, 101, 36, 0.4)';
      tagBlock.borderColor = "#f66524";
      tagBlock.text.color = "#f66524";
      tagBlock.text.text = tagsSize > 2 ? '精' : '精华';
    }

    if(tagKeys[i] === "isReward") {
      tagBlock.backgroundColor = 'rgba(255, 195, 0, 0.4)';
      tagBlock.borderColor = "#ffc300";
      tagBlock.text.color = "#ffc300";
      tagBlock.text.text = tagsSize > 2 ? '悬' : '悬赏';
    }

    if(tagKeys[i] === "isRedPack") {
      tagBlock.backgroundColor = 'rgba(224, 36, 51, 0.4)';
      tagBlock.borderColor = "#e02433";
      tagBlock.text.color = "#e02433";
      tagBlock.text.text = tagsSize > 2 ? '红' : '红包';
    }

    if(tagKeys[i] === "isPrice") {
      tagBlock.backgroundColor = 'rgba(58, 193, 95, 0.4)';
      tagBlock.borderColor = "#3ac15f";
      tagBlock.text.color = "#3ac15f";
      tagBlock.text.text = tagsSize > 2 ? '付' : '付费';
    }

    const idx = i + (4 - tagsSize >= 0 ? 4 - tagsSize : 0)
    tagBlock.x = pos[idx < 4 ? idx : 3]; // 默认总共四个标签
    tags.push(tagBlock);
  }
  return tags;
}

