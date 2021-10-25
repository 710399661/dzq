import React,{ useState }  from 'react';
import { Icon, Dialog } from '@discuzq/design';
import styles from '../index.module.scss';
import Qrcode from '../../../components/qrcode';
// const [visible, setVisible] = useState(false);
export default class UserCenterEntry extends React.PureComponent {
	constructor(props) {
		super(props);
		this.state = {
			miniShopConfig: {},
			visible: false
		};
		
	}

	componentDidMount() {
		console.log(6666)
		this.setState({ visible: true })
		this.handleDialogClose()
	}

	handleDialogClose() {
		this.setState({ visible: false })
	}

	render() {
		const { dzqRequest, _pluginInfo, showPcMiniShop, hideMiniShop, siteData } = this.props;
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
