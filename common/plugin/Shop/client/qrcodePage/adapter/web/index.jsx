import React from 'react';
import Header from '@components/header';
import styles from '../index.module.scss';
import Qrcode from '../../../components/qrcode';
export default class QrcodePage extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      visible: false,
      miniShopConfig: {}
    };
  }

  componentDidMount() {
  }

  render() {
    const { dzqRequest, _pluginInfo, siteData } = this.props;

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
