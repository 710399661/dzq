import React from 'react';
import { View } from '@tarojs/components';
import { Icon, Toast } from '@discuzq/design';
import Badge from '@discuzq/design/dist/components/badge/index';
import styles from '../index.module.scss';
import { toTCaptcha } from '@common/utils/to-tcaptcha';
export default class UserCenterEntry extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
			miniShopConfig: {},
			visible: false
		};
  }

  componentDidMount() {
		this.getMiniShopPluginConfig()
	}

  async getPluginConfig() {
		const { dzqRequest, siteData } = this.props;
		try {
			const options = {
				url: '/api/v3/plugin/list',
				method: 'GET'
			};
			const { code, data, msg } = await dzqRequest.dispatcher(options);

			if (code !== 0) {
				Toast.error({
					content: msg,
				});
			}
			siteData.setPluginConfig(data)
			return { code, data, msg }
		} catch (error) {
			return this.props.dzqRequestHandleError(error);
		}
	}

	async getMiniShopPluginConfig() {
		const { _pluginInfo, siteData } = this.props;
		let pluginConfig = siteData?.pluginConfig || []
		if(!pluginConfig.length) {
			const result = await this.getPluginConfig()
			result.code === 0 && (pluginConfig = [].concat(result.data))
		}
		const miniShopConfig = pluginConfig.find(config => config.app_id === _pluginInfo.options.tomId)

		// 后台没有配置并且开启了微信商店，才显示商城
		if (miniShopConfig?.setting?.isOpen) {
			this.setState({
				visible: true,
				miniShopConfig
			})
		}
	}

  handleMiniShopOpen = () => {
		const miniShopAppid = this.state.miniShopConfig?.setting?.wxAppId
		miniShopAppid && toTCaptcha(miniShopAppid);
  }

  render() {
    const { visible } = this.state;
    return (
      <>
        {
          visible &&
          <View
            onClick={this.handleMiniShopOpen}
            className={styles.userCenterActionItem}
          >
            <View className={styles.userCenterActionItemIcon}>
              <Badge>
                <Icon name="ShopOutlined" color="#4F5A70" size={20} />
              </Badge>
            </View>
            <View className={styles.userCenterActionItemDesc}>商城</View>
          </View>
        }
      </>
    );
  }
}
