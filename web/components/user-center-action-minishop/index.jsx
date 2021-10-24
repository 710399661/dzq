/* eslint-disable spaced-comment */
import React from 'react';
import { observer, inject } from 'mobx-react';
import Header from '@components/header';
import styles from './index.module.scss';
import DZQPluginCenterInjectionPolyfill from '../../utils/DZQPluginCenterInjectionPolyfill';

// 插件插槽埋入
/**DZQ->plugin->register<plugin_system@add_page_hook>**/

@inject('site')
@observer

class UserCenterActionMinishop extends React.Component {
	constructor(props) {
		super(props)
		this.state = {}
	}

	render() {
		return (
			<div id={styles.miniShopQrCodeContent}>
				<Header />
				<div className={styles.qrCodeContent}>
					<DZQPluginCenterInjectionPolyfill
						target='plugin_system'
						hookName='add_page_hook'
						pluginProps={{
							platform: this.props.site.platform
						}}
					/>
				</div>
			</div>
		)
	}
}

export default UserCenterActionMinishop