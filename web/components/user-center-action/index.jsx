/* eslint-disable spaced-comment */
import React from 'react';
import { Icon } from '@discuzq/design';
import styles from './index.module.scss';
import Router from '@discuzq/sdk/dist/router';
import browser from '@common/utils/browser';
import { observer, inject } from 'mobx-react';
import UnreadRedDot from '@components/unread-red-dot';
import DZQPluginCenterInjectionPolyfill from '../../utils/DZQPluginCenterInjectionPolyfill';

// 插件引入
/**DZQ->plugin->register<plugin_user@user_extension_action_hook>**/
@inject('user')
@inject('message')
@inject('site')
@observer
class UserCenterAction extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      actions: [
        {
          cid: 'message',
          name: '我的消息',
          url: '/message',
          iconName: 'MailOutlined',
          visible: true,
        },
        {
          cid: 'wallet',
          name: '我的钱包',
          url: '/wallet',
          iconName: 'PayOutlined',
          visible: true,
        },
        {
          cid: 'collect',
          name: '我的收藏',
          url: '/my/collect',
          iconName: 'CollectOutlinedBig',
          visible: true,
        },
        {
          cid: 'like',
          name: '我的点赞',
          url: '/my/like',
          iconName: 'LikeOutlined',
          visible: this.props.site.platform === 'pc',
        },
        {
          cid: 'block',
          name: '我的屏蔽',
          url: '/my/block',
          iconName: 'ShieldOutlined',
          visible: true,
        },
        {
          cid: 'buy',
          name: '我的购买',
          url: '/my/buy',
          iconName: 'ShoppingCartOutlined',
          visible: true,
        },
        {
          cid: 'draft',
          name: '我的草稿箱',
          url: '/my/draft',
          iconName: 'RetrieveOutlined',
          visible: true,
        },
        {
          cid: 'forum',
          name: '站点信息',
          url: '/forum',
          iconName: 'NotepadOutlined',
          visible: true,
        },
        {
          cid: 'invite',
          name: '推广邀请',
          url: '/invite',
          iconName: 'NotbookOutlined',
          visible: !this.props.user.isAdmini,
        },
        {
          cid: 'shopOutlined',
          name: '商城',
          iconName: 'ShopOutlined',
          visible: true,
          onClick: () => {
            this.renderMiniShopPlugin()
          }
        },
      ],
      showPcMiniShop: false,
      rowActionCount: this.props.site.platform === 'pc' ? 9 : 4,
      miniShopConfig: {
        "name_cn": "商店商品",
        "name_en": "shop",
        "description": "帖子类型里添加商店商品的插件",
        "type": 1,
        "app_id": "61540fef8f4de8",
        "version": "v1.0.1",
        "status": 1,
        "icon": "https://discuz.chat/dzq-img/active.png",
        "filter_enable": false,
        "author": {
            "name": "腾讯科技（深圳）有限公司",
            "email": "simongguo@tencent.com"
        },
        "authority": {
            "title": "插入商店商品",
            "permission": "canInsert",
            "canUsePlugin": true
        },
        "plugin_files": [
            "http://txdev.wentguo.com/plugin/shop/6154200b82d804.css",
            "http://txdev.wentguo.com/plugin/shop/6154201fb377d1.js"
        ],
        "setting": {
            "wxAppId": "wx4fa036c724187cd1",
            "wxQrcode": "http://txdev.wentguo.com/storage/plugin/d6bed5f5aa0f40568535f7c9207b51d41634904165.jpg",
            "isOpen": 1
        }
      }
    };
  }

  handleActionItem = (item) => {
    if (item.onClick && typeof item.onClick === 'function') {
      item.onClick(item);
      return;
    }

    item.url && Router.push({ url: item.url });
  };

  componentDidMount() {
    this.props.message.readUnreadCount();
    this.getMiniShopPluginConfig()
  }

  async getMiniShopPluginConfig() {
    const { site } = this.props
    const pluginConfig = site?.pluginConfig || []
    if (!pluginConfig.length) {
      pluginConfig = await site.getPluginConfig();
      if (pluginConfig.code === 0) site.setPluginConfig(pluginConfig.data);
    }
    const miniShopConfig = pluginConfig.find(config => config.app_id === '61540fef8f4de8') || this.miniShopConfig

    // 如果后台没有配置微信商店 或者 关闭了微信商店，隐藏 商城
    if (!miniShopConfig || !(miniShopConfig?.setting?.isOpen)) {
      const { actions } = this.state
      const minshopAction = actions.find(item => item.cid === 'shopOutlined')
      if (minshopAction) {
        minshopAction.visible = false
        this.setState({
          actions
        })
      }
    }
    return miniShopConfig
  }

  async renderMiniShopPlugin () {
    if (this.props.site.platform === 'pc') {
      this.setState({
        showPcMiniShop: true
      })
    } else {
      if (browser.env('weixin')) {
        // 拉起商城小程序

      } else {
        Router.push({ url: '/plugin/minishop/qrcode' });
      }
    }
  }
  hideMiniShop() {
    this.setState({
      showPcMiniShop: false
    })
  }

  renderActionItem = (item, totalUnread) => {
    if (item.render) {
      return item.render();
    }
    return (
      <div
        onClick={() => {
          this.handleActionItem(item);
        }}
        className={styles.userCenterActionItem}
      >
        <div className={styles.userCenterActionItemIcon}>
          {item.cid === 'message' ? (
            <UnreadRedDot unreadCount={totalUnread}>
              <Icon name={item.iconName} size={20} />
            </UnreadRedDot>
          ) : (
            <Icon name={item.iconName} size={20} />
          )}
        </div>
        <div className={styles.userCenterActionItemDesc}>{item.name}</div>
      </div>
    );
  };

  renderActionItems = () => {
    const { totalUnread } = this.props.message;
    const { actions } = this.state;
    const itemEles = [];

    actions.map((item) => {
      item.visible && itemEles.push(this.renderActionItem(item, totalUnread));
    });

    return itemEles;
  };

  render() {
    const { actions, rowActionCount, showPcMiniShop } = this.state;

    return (
      <div
        className={`${styles.userCenterAction} ${this.props.site.platform === 'pc' ? styles.pc : styles.h5} ${
          actions.length < rowActionCount && styles.userCenterColumnStyle
        }`}
      >
        {this.renderActionItems()}

        
        {
          showPcMiniShop &&
          <DZQPluginCenterInjectionPolyfill
            target="plugin_user"
            hookName="user_extension_action_hook"
            pluginProps={{
              showPcMiniShop: showPcMiniShop,
              hideMiniShop: ()=>{
                this.setState({showPcMiniShop: false})
              }
            }}
          />
        }
        
      </div>
    );
  }
}

export default UserCenterAction;
