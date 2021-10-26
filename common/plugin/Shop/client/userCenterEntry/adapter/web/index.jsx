import React from 'react';
import { Icon, Dialog, Toast } from '@discuzq/design';
import styles from '../index.module.scss';
import Qrcode from '../../../components/qrcode';
import browser from '@common/utils/browser';
import Router from '@discuzq/sdk/dist/router';
export default class UserCenterEntry extends React.PureComponent {
	constructor(props) {
		super(props);
		this.state = {
			showPcMiniShop: false,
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
		console.log('>>> miniShopConfig', miniShopConfig)

		// 后台没有配置并且开启了微信商店，才显示商城
		if (miniShopConfig?.setting?.isOpen) {
			this.setState({
				visible: true,
				miniShopConfig
			})
		}
	}

	handleMiniShopOpen = () => {
		if (this.props.siteData.platform === 'pc') {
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

	handleOpenDialog = () => {
		this.setState({ showPcMiniShop: false })
	}

	handleDialogClose = () => {
		this.setState({ showPcMiniShop: false })
	}

	render() {
		const { dzqRequest, _pluginInfo, siteData } = this.props;
		const { visible, showPcMiniShop } = this.state;
		return (
			<>
				{
					visible &&
					<div
						// onClick={this.handleMiniShopOpen}
						className={styles.userCenterActionItem}
					>
						{/* <div className={styles.userCenterActionItemIcon}>
							<Icon name="ShopOutlined" size={20} />
						</div>
						<div className={styles.userCenterActionItemDesc}>商城</div> */}
						<wx-open-launch-weapp
							id="wx4fa036c724187cd1"
							username="wx4fa036c724187cd1"
							path="/pages/index/index.html"
						>点击进入小程序</wx-open-launch-weapp>
					</div>
				}
				<Dialog
					visible={showPcMiniShop}
					width={409}
				>
					<div className={styles['qrcode-title']}>
						<Icon
							onClick={this.handleDialogClose}
							name="CloseOutlined"
							size={12}
							className={styles['dzq-qrcode-close']}
						/>
					</div>
					<Qrcode
						dzqRequest={dzqRequest}
						_pluginInfo={_pluginInfo}
						siteData={siteData}
					/>
				</Dialog>
			</>
		);
	}
}
