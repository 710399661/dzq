export const getConfig = ({
  contentHeight,
  marglength,
  avatarUrl,
  codeUrl,
  username,
  group,
  displayTag = {},
  threadUser,
  imgUrl,
  heightdefill,
}) => {
  if (imgUrl) {
    contentHeight = heightdefill
  } else {
    contentHeight = -contentHeight
  }
  const totalWidth = 700;
  const configObj = {
    width: totalWidth,
    height: 1082 + contentHeight,
    backgroundColor: '#fff',
    debug: false,
    blocks: [
      // 分组
      {
        x: 40,
        y: 757 + contentHeight,
        width: marglength + 10,
        height: 54,
        backgroundColor: '#F7F7F7',
        borderRadius: 6
      },
      // 二维码和文字部分
      {
        backgroundColor: '#F9FAFC',
        width: 700,
        height: 200,
        y: 882 + contentHeight,
        x: 0
      }
    ],
    images: [
      // 头像
      {
        url: avatarUrl,
        x: 40,
        y: 40,
        width: 80,
        height: 80,
        borderRadius: 80,
        borderColor: '#000',
        zIndex: 10,
      },
      // 二维码登录
      {
        url: codeUrl,
        x: 40,
        y: 912 + contentHeight,
        height: 140,
        width: 140,
        borderRadius: 20,
        zIndex: 10
      }
    ],
    texts: [
      // 介绍
      {
        text: `${username}  推荐`,
        color: '#000000',
        x: 140,
        y: 41,
        width: 500,
        height: 27,
        lineHeight: 31,
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'left',
        zIndex: 10,
        baseLine: 'top'
      },
      {
        text: `${threadUser}在${group}中发表的内容`,
        color: '#333',
        x: 140,
        y: 88,
        width: 500,
        height: 27,
        fontSize: 24,
        lineNum: 1,
        textAlign: 'left',
        zIndex: 10,
        baseLine: 'top'
      },
      // 分组内容
      {
        text: `${group}`,
        color: '#777',
        x: 50,
        y: 767 + contentHeight,
        fontSize: 24,
        zIndex: 20,
        lineNum: 1,
        textAlign: 'left',
        baseLine: 'top',
      },
      // 二维码描述
      {
        text: '长按识别小程序码查看详情',
        color: '#333',
        width: 560,
        height: 31,
        y: 942 + contentHeight,
        x: 210,
        lineHeight: 31,
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'left',
        zIndex: 10,
      },
      // 站点名称
      {
        text: '来自Discuz！Q',
        color: '#AAAAAA',
        width: 450,
        height: 27,
        y: 989 + contentHeight,
        x: 210,
        fontSize: 24,
        lineNum: 1,
        lineHeight: 26.64,
        textAlign: 'left',
        baseLine: 'top',
        zIndex: 10,
      }
    ],
  }

  if(typeof displayTag !== 'object' || !Object.values(displayTag).length) {
    return configObj;
  }

  // 增加标签
  let tagsSize = 0;
  let tagKeys = [];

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

  let pos = [310, 400, 490, 580]; // 从左到右标签的起始位置
  if(tagsSize > 2) {
    pos = [470, 520, 570, 620];
  }

  for(let i = 0; i < tagsSize; i++) {
    const blkWidth = tagsSize > 2 ? 40 : 80;
    const tagBlock = { // 帖子标签的边框
      x: 580,
      y: 32,
      width: blkWidth,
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

    tagBlock.x = pos[i + (4 - tagsSize)]; // 默认总共四个标签
    configObj.blocks.push(tagBlock);
  }

  return configObj;
}