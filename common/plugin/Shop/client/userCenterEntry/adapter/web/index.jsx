import React from 'react';
import { Icon, Dialog } from '@discuzq/design';
import styles from '../index.module.scss';
import Qrcode from '../../../components/qrcode';
export default class UserCenterEntry extends React.Component {
	constructor(props) {
		super(props);
		this.state = {
		};
		
	}

	componentDidMount() {
	}

	handleOpenDialog() {
		this.setState({ visible: false })
	}

	handleDialogClose() {
		this.setState({ visible: false })
	}

	render() {
		const { dzqRequest, _pluginInfo, siteData, visible, dialogClose } = this.props;
		return (
			<>
				<Dialog
					visible={visible}
					width={409}
				>
					<div className={styles['qrcode-title']}>
						<Icon
							onClick={() => {
								dialogClose(false)
							}}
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
