import React, { useMemo, useState, useEffect } from 'react';
import styles from './index.module.scss';
import Tip from '../tip';
import Icon from '@discuzq/design/dist/components/icon/index';
import { View, Text } from '@tarojs/components'
import ShareButton from '../share-button'
import Popup from '@discuzq/design/dist/components/popup/index';
import goToLoginPage from '@common/utils/go-to-login-page';
import Taro from '@tarojs/taro'
import classNames from 'classnames';
import Toast from '@discuzq/design/dist/components/toast';

/**
 * 帖子底部内容
 * @prop {array}    userImgs 点赞分享用户信息
 * @prop {number}    wholeNum 全部人数
 * @prop {number}    comment 评论人数
 * @prop {number}    sharing 分享人数
 * @prop {number}    onShare 分享事件
 * @prop {number}    onComment 评论事件
 * @prop {number}    onPraise 点赞事件
 */
const Index = ({
  userImgs = [],
  wholeNum = 0,
  comment = 0,
  sharing = 0,
  isLiked = false,
  isSendingLike = false,
  tipData,
  data,
  platform,
  index,
  shareThreadid,
  shareNickname,
  shareAvatar,
  getShareData,
  getShareContent,
  shareContent,
  user,
  unifyOnClick = null,
  relativeToViewport = true,
  onShare = () => {},
  onComment = () => {},
  onPraise = () => {},
}) => {
  const postList = useMemo(() => {
    const praise =  {
      icon: 'LikeOutlined',
      name: '赞',
      event: onPraise,
      type: 'like'
    };

    return [praise, {
      icon: 'MessageOutlined',
      name: '评论',
      event: onComment,
      type: 'commonet'
    },
    {
      icon: 'ShareAltOutlined',
      name: '分享',
      event: onShare,
      type: 'share'
    }];
  }, [isLiked]);
  const [ show, setShow ] = useState(false)
  const handleClickShare = () => {
    // 对没有登录的先登录
    if (!user.isLogin()) {
      Toast.info({ content: '请先登录!' });
      goToLoginPage({ url: '/subPages/user/wx-auth/index' });
      return;
    }
    setShow(true)
  }

  useEffect(() => {
    index.setHiddenTabBar(show)
  }, [show])

  const onClose = () => {
    setShow(false)
  }
  const needHeight = useMemo(() => userImgs.length !== 0 || comment > 0 || sharing > 0, [userImgs, comment, sharing])
  const thread = index
  return (
    <View className={styles.container}>
      <View className={classNames(needHeight ? styles.user : styles.users, relativeToViewport ? "" : styles.containerTip)}>
        {userImgs.length !== 0 ?
          relativeToViewport &&
          <>
            <View className={styles.userImg}>
              <View className={styles.portrait}>
                <Tip tipData={tipData} imgs={userImgs} wholeNum={wholeNum} showCount={5} unifyOnClick={unifyOnClick}></Tip>
              </View>
              {
                wholeNum !== 0 && (
                  <Text className={styles.numText}>
                    {wholeNum}
                  </Text>
                )
              }
            </View>
          </>
        : <View></View>}
        <View className={classNames(styles.commentSharing, relativeToViewport ? "" : styles.containerSharing)}>
          {
            relativeToViewport &&
            <>
              {comment > 0 && <Text className={styles.commentNum}>{`${comment}条评论`}</Text>}
              {comment > 0 && sharing > 0 && <Text className={styles.division}>·</Text>}
              {sharing > 0 && <Text className={styles.commentNum}>{`${sharing}次分享`}</Text>}
            </>
          }
        </View>
      </View>

      <View className={classNames(needHeight ? styles.operation : styles.operations, relativeToViewport ? "" : styles.grayBg)}>
        {
          relativeToViewport &&
          <>
            {
              postList.map((item, index) => (
                  item.name === '分享'?(
                    <View key={index} className={styles.fabulous} onClick={unifyOnClick || handleClickShare}>
                    <View className={styles.fabulousIcon}>
                        <Icon
                        className={`${styles.icon} ${item.type}`}
                        name={item.icon}
                        size={16}>
                      </Icon>
                    </View>
                    <Text className={styles.fabulousPost}>
                      {item.name}
                    </Text>
                  </View>
                  ):
                  (<View key={index} className={styles.fabulous} onClick={unifyOnClick || item.event}>
                    <View className={styles.fabulousIcon}>
                        <Icon
                        className={`${styles.icon} ${item.type} ${isLiked && item.name === '赞' ? styles.likedColor : styles.dislikedColor}`}
                        name={item.icon}
                        size={16}>
                      </Icon>
                    </View>
                    <Text className={isLiked && item.name ===  '赞' ? styles.fabulousCancel: styles.fabulousPost}>
                      {item.name}
                    </Text>
                  </View>)
              ))
            }
          </>
        }
      </View>

      {show && <Popup
        position="bottom"
        visible={show}
        onClose={onClose}
      >
        <ShareButton data={data} setShow={setShow} tipData={tipData} index={thread} shareContent={shareContent} getShareContent={getShareContent} shareThreadid={shareThreadid} shareAvatar={shareAvatar} shareNickname={shareNickname} getShareData={getShareData}></ShareButton>
      </Popup>}
    </View>
  );
};
export default  React.memo(Index);
