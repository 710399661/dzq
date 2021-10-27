import React from 'react';
import Header from '@components/header';
import styles from '../index.module.scss';
import Qrcode from '../../../components/qrcode';
export default class QrcodePage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      visible: false,
      miniShopConfig: {}
    };
  }

  componentDidMount() {
    // 尝试拉起小程序
    this.handleMiniShopOpen()
  }

  handleMiniShopOpen() {
    // 在h5 浏览器中 且小程序设置打开 通过小程序schema跳转
    // const resp = await genMiniScheme();
    // if (resp.code === 0) {
    //   window.location.href = `${get(resp, 'data.openLink', '')}${inviteCode}`;
    //   return;
    // }
    // Toast.error({
    //   content: '当前小程序不可使用，请联系管理人员切换成公众号模式',
    //   hasMask: false,
    //   duration: 3000,
    // });
    // return;

  }

  async genMiniScheme () {
    // TODO 获取小程序 scheme 链接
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

  render() {
    const { dzqRequest, _pluginInfo, siteData} = this.props;

    return (
      <div>
				<Header />
				<div className={styles['qrcode-content']}>
          <Qrcode
						dzqRequest={dzqRequest}
						_pluginInfo={_pluginInfo}
            siteData={siteData}
					/>
				</div>
			</div>
    );
  }
}
