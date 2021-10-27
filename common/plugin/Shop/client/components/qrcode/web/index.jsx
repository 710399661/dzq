import React from 'react';
import { Icon } from '@discuzq/design';
import styles from '../index.module.scss';

export default class Qrcode extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      miniShopConfig: {},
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
				miniShopConfig
			})
		}
    console.log('>>> miniShopConfig', JSON.stringify(miniShopConfig))
	}

  render() {
    const { miniShopConfig } = this.state
    const { siteData } = this.props
    return (
      <div className={styles['dzq-qrcode-box']}>
        <img
          className={styles['dzq-qrcode-img']}
          src={miniShopConfig?.setting?.wxQrcode}
          style={{ width: '198px' }}
        />
        {
          siteData.platform === 'pc' ?
          <span className={`${styles['dzq-qrcode-msg']} ${styles.pc}`}>
            <Icon
              name="ScanOutlined"
              size={16}
              className={styles['dzq-qrcode-scan-icon']}
            />
            扫码访问商城
          </span>
          :
          <span className={`${styles['dzq-qrcode-msg']} ${styles.h5}`}>
            <span>长按保存二维码</span>
            <span>使用微信扫码访问</span>
          </span>
        }
      </div>
    );
  }
}
