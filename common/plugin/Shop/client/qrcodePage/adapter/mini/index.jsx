import React from 'react';
import { Icon, Dialog, Button, Input } from '@discuzq/design';
import { toTCaptcha } from '@common/utils/to-tcaptcha';

export default class CustomIfram extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      visible: false,
    };
  }

  componentDidMount() {
    this.getPluginConfig()
  }

  async getPluginConfig() {
    const { dzqRequest, _pluginInfo } = this.props;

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
      // TODO 是否开启
      const miniShopwxAppId = miniShopConfig?.setting?.wxAppId;
      toTCaptcha(miniShopwxAppId);
    } catch (error) {
      return this.props.dzqRequestHandleError(error);
    }
  }

  render() {
    return (
      <>
        plugin 2
      </>
    );
  }
}
