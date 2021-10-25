import React, { useState } from 'react';
import { Icon, Dialog, Button, Input } from '@discuzq/design';
import styles from '../index.module.scss';
export default class CustomIfram extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      visible: false
    };
  }

  componentDidMount() {
    this.getPluginConfig()
  }

  async getPluginConfig() {
    const { dzqRequest, _pluginInfo, miniShopConfig } = this.props;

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
      const miniShopConfig = data.find(config => config.app_id === _pluginInfo.options.tomId)

      this.setState({
        miniShopConfig
      })
    } catch (error) {
      return this.props.dzqRequestHandleError(error);
    }
  }

  render() {
    const { miniShopConfig, visible } = this.state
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
