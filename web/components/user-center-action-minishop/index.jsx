/* eslint-disable spaced-comment */
import React from 'react';
import { observer, inject } from 'mobx-react';
import Header from '@components/header';
import styles from './index.module.scss';
import DZQPluginCenterInjectionPolyfill from '../../utils/DZQPluginCenterInjectionPolyfill';

@inject('site')
@observer

class UserCenterActionMinishop extends React.Component {
	constructor(props) {
		super(props)
		this.state = {}
	}

	render() {
		return <></>
	}
}

export default UserCenterActionMinishop