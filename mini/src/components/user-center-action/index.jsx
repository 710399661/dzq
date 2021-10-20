import React from 'react';
import { observer, inject } from 'mobx-react';
import { View } from '@tarojs/components';
import Icon from '@discuzq/design/dist/components/icon/index';
import Badge from '@discuzq/design/dist/components/badge/index';
import styles from './index.module.scss';
import Router from '@discuzq/sdk/dist/router';
import UnreadRedDot from '@components/unread-red-dot';

@inject('user')
@inject('site')
@inject('message')
@observer
class UserCenterAction extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      actions: [
        {
          cid: 'message',
          name: '我的消息',
          url: '/subPages/message/index',
          iconName: 'MailOutlined',
          totalUnread: 9,
          visible: true
        },
        {
          cid: 'wallet',
          name: '我的钱包',
          url: '/subPages/wallet/index',
          iconName: 'PayOutlined',
          visible: true

        },
        {
          cid: 'collect',
          name: '我的收藏',
          url: '/userPages/my/collect/index',
          iconName: 'CollectOutlinedBig',
          visible: true
        },
        {
          cid: 'block',
          name: '我的屏蔽',
          url: '/userPages/my/block/index',
          iconName: 'ShieldOutlined',
          visible: true
        },
        {
          cid: 'buy',
          name: '我的购买',
          url: '/userPages/my/buy/index',
          iconName: 'ShoppingCartOutlined',
          visible: true
        },
        {
          cid: 'draft',
          name: '我的草稿箱',
          url: '/userPages/my/draft/index',
          iconName: 'RetrieveOutlined',
          visible: true
        },
        {
          cid: 'forum',
          name: '站点信息',
          url: '/subPages/forum/index',
          iconName: 'NotepadOutlined',
          visible: true
        },
        {
          cid: 'invite',
          name: '推广邀请',
          url: '/subPages/invite/index',
          iconName: 'NotbookOutlined',
          visible: !this.props.user.isAdmini
        },
        {
          cid: 'shopOutlined',
          name: '商城',
          url: '',
          iconName: 'ShopOutlined',
          visible: true
        }
      ],
      rowActionCount: this.props.site.platform === 'pc' ? 9 : 4
    }
  }

  handleActionItem = (item) => {
    if (item.url) {
      Router.push({ url: item.url });
    }
  }

  componentDidMount() {
    this.props.message.readUnreadCount();
  }

  renderActionItem = (item, totalUnread) => {
    return (
      <View onClick={() => {this.handleActionItem(item)}} className={styles.userCenterActionItem}>
        <View className={styles.userCenterActionItemIcon}>
        {
          item.cid === 'message' ?
            <UnreadRedDot unreadCount={totalUnread}>
              <Icon name={item.iconName} color={'#4F5A70'} size={20} />
            </UnreadRedDot>
            :
            <Badge>
              <Icon name={item.iconName} color={'#4F5A70'} size={20} />
            </Badge>
        }
        </View>
        <View className={styles.userCenterActionItemDesc}>{item.name}</View>
      </View>
    )
  }

  // 补齐元素
  renderExtraActionItem = () => {
    return (
      <View className={styles.userCenterActionItem}></View>
    )
  }

  renderActionRow = (itemEles) => {
    return (
      <view className={styles.userCenterActionItemContainer}>
        { itemEles }
      </view>
    )
  }

  renderActionRows = () => {
    const { totalUnread } = this.props.message
    const { actions, rowActionCount } = this.state
    const itemEles = []
    const rowEles = []
    
    actions.map(item => {
      item.visible && itemEles.push(this.renderActionItem(item, totalUnread))
    })

    // 如果不止一行，最后一个数组补齐元素
    if(itemEles.length > rowActionCount && itemEles.length % rowActionCount) {
      const extraCount = rowActionCount - itemEles.length % rowActionCount
      for (let i = 0; i < extraCount; i++) {
        itemEles.push(this.renderExtraActionItem())
      }
    }

    // 按行拼装
    for (let i = 0; i < itemEles.length; i += rowActionCount) {
      const end = (i + rowActionCount) <= itemEles.length ? i + rowActionCount : itemEles.length
      rowEles.push(this.renderActionRow(itemEles.slice(i, end)))
    }
    return rowEles
  }

  render() {
    const { totalUnread } = this.props.message;
    const { actionsView } = this.state
    return (
      <View className={styles.userCenterAction}>
        { this.renderActionRows() }
      </View>
    );
  }
}

export default UserCenterAction;
