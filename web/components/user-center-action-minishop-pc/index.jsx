import React from 'react';
import { observer, inject } from 'mobx-react';
import { Icon, Dialog } from '@discuzq/design';
import styles from './index.module.scss';
import DZQPluginCenterInjectionPolyfill from '../../utils/DZQPluginCenterInjectionPolyfill';

// 插件插槽埋入
/**DZQ->plugin->register<plugin_system@add_page_hook>**/

@inject('site')
@observer

export default class CustomIfram extends React.Component {
	constructor(props) {
		super(props);
		this.state = {
			visible: false
		};
	}

	componentDidMount() {
		this.setState({ visible: true })
	}

	handleDialogClose() {
		this.setState({ visible: false }, () => {
			this.props.handleHideMiniShop()
		})
	}

	render() {
		const { visible } = this.state
		return (
			<>
				<Dialog
					visible={visible}
					width={409}
				>
					<div className={styles['qrcode-title']}>
						<Icon
							onClick={() => {
								this.handleDialogClose()
							}}
							name="CloseOutlined"
							size={12}
							className={styles['qrcode-close']}
						/>
					</div>
					<DZQPluginCenterInjectionPolyfill
						target='plugin_system'
						hookName='add_page_hook'
						pluginProps={{
							siteData: this.props.site
						}}
					/>
				</Dialog>
			</>
		);
	}
}
