import React, { Component } from 'react';
import { inject, observer } from 'mobx-react';
import styles from './index.module.scss';
import CommonPayoffPwd from '../../components/common-paypwd-content';
import { STEP_MAP } from '../../../../../common/constants/payBoxStoreConstants';
import { Toast, Icon } from '@discuzq/design';
import HOCFetchSiteData from '@common/middleware/HOCFetchSiteData';
import HOCWithLogin from '@common/middleware/HOCWithLogin';

@inject('site')
@inject('user')
@inject('payBox')
@observer
class index extends Component {
  constructor(props) {
    super(props);
    this.state = {
      list: [],
    };
  }

  initState = () => {
    this.setState({
      list: [],
    })
  }

  componentWillUnmount() {
    this.setState({
      list: []
    })
  }

  updatePwd = (set_num, type) => {
    const { list = [] } = this.state;
    if (type == 'add') {
      let list_ = [...list];
      if (list.length >= 6) {
        list_ = list_.join('').substring(0, 5).split('');
      }
      this.setState(
        {
          list: [].concat(list_, [set_num]),
        },
        () => {
          this.props.payBox.password = [].concat(list_, [set_num]).join('')
          if (this.state.list.length === 6) {
            // this.submitPwa();
          }
        },
      );
    } else if (type == 'delete') {
      this.setState({
        list: list.slice(0, this.state.list.length - 1),
      },() => {
        this.props.payBox.password = list.join('')
      });
    }
  };

  submitPwa = async()=> {
    let { list = [] } = this.state;
    let pwd = this.props.payBox.password
    if (list.length !== 0) {
      pwd = list.join('');
    }
    this.props.payBox.password = pwd;
    if (this.props.payBox.step === STEP_MAP.WALLET_PASSWORD) {
      // 表示钱包支付密码
      try {
        await this.props.payBox.walletPayOrder();
        Toast.success({
          content: '支付成功',
          hasMask: false,
          duration: 1000,
        });
        // FIXME: 延时回调的修复
        this.props.payBox.visible = false
        setTimeout(() => {
          this.props.payBox.clear();
        },1000)
      } catch (error) {
        Toast.error({
          content: '支付失败，请重新输入',
          hasMask: false,
          duration: 1000,
        });
        this.setState({
          list: [],
        });
        this.props.payBox.password = null
      }
    } else if (this.props.payBox.step === STEP_MAP.SET_PASSWORD) {
      //表示设置支付密码
      try {
        let id = this.props.user.id;
        if (!id) return;
        await this.props.payBox.setPayPassword(id);
        await this.props.user.updateUserInfo(id);
        this.props.payBox.step = STEP_MAP.PAYWAY;
        this.props.payBox.visible = true;
        this.props.payBox.password = null
      } catch (error) {
        Toast.error({
          content: '设置密码失败',
          hasMask: false,
          duration: 1000,
        })
        this.setState({
          list: [],
        });
        this.props.payBox.password = null
      }
    }
  }

  // 点击取消或者关闭---回到上个页面
  handleCancel = () => {
    this.props.payBox.step = STEP_MAP.PAYWAY
    this.initState()
  }

  render() {
    const { list = [] } = this.state;
    return (
      <div className={styles.payPwdWrapper}>
        <CommonPayoffPwd submitPwa={this.submitPwa} whetherIsShowPwdBox={true} list={list} updatePwd={this.updatePwd} />
        {/* 关闭按钮 */}
        <div className={styles.payBoxCloseIcon} onClick={this.handleCancel}>
          <Icon name="CloseOutlined" size={14} />
        </div>
      </div>
    );
  }
}

export default index