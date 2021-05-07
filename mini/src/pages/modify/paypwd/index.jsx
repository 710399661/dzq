import React from 'react';
import styles from './index.module.scss';
import Header from '@components/header';
import { Input, Toast, Video, Button } from '@discuzq/design';
import HOCFetchSiteData from '@common/middleware/HOCFetchSiteData';
import { inject, observer } from 'mobx-react';
import { View, Text } from '@tarojs/components';
import Router from '@discuzq/sdk/dist/router';
import { STEP_MAP } from '../../../../../common/constants/payBoxStoreConstants';

@inject('site')
@inject('user')
@inject('payBox')
@observer
class PayPassword extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      list: [],
    };
    this.keyboardClickHander = this.keyboardClickHander.bind(this);
    this.renderPwdItem = this.renderPwdItem.bind(this);
    this.timer = null
  }

  componentDidMount() { }

  keyboardClickHander(e) {
    const key = e.target?.dataset?.key;
    if (key == null) {
      return null;
    }
    const { list } = this.state;

    if (key === '-1') {
      if (list.length === 0) {
        this.handleCancel()
      } else {
        this.setState({
          list: list.slice(0, list.length - 1),
        });
      }
    } else if (list.length < 6) {
      this.setState(
        {
          list: [].concat(list, [key]),
        },
        () => {
          if (this.state.list.length === 6) {
            // this.submitPwa();
          }
        },
      );
    }
  }

  // 点击取消或者关闭---回到上个页面
  handleCancel = () => {
    this.props.payBox.step = STEP_MAP.PAYWAY
    Router.back()
    this.initState()
  }

  async submitPwa() {
    // let { list = [] } = this.state;
    // let pwd = list.join('');
    // this.props.payBox.password = pwd;
    if (this.props.payBox.step === STEP_MAP.WALLET_PASSWORD) {
      // 表示钱包支付密码
      try {
        await this.props.payBox.walletPayOrder();
        Toast.success({
          content: '支付成功',
          hasMask: false,
          duration: 1000,
        });
        await this.props.payBox.clear();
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
        Router.back()
      } catch (error) {
        Toast.error({
          content: '设置密码失败，请重新输入',
          hasMask: false,
          duration: 1000,
        });
        this.setState({
          list: [],
        });
        this.props.payBox.password = null
      }
    }
  }

  // renderPwdItem() {
  //   const { list } = this.state;
  //   const nodeList = list.map((item, key) => (
  //     <View className={`${styles.payListItem} ${styles.activation}`} key={key}>
  //       {'*'}
  //     </View>
  //   ));
  //   if (nodeList.length < 6) {
  //     let curr = false;
  //     for (let i = nodeList.length; i < 6; i++) {
  //       if (!curr) {
  //         curr = true;
  //         nodeList.push(<View className={`${styles.payListItem} ${styles.curr}`} key={i}></View>);
  //       } else {
  //         nodeList.push(<View className={styles.payListItem} key={i}></View>);
  //       }
  //     }
  //   }

  //   return nodeList;
  // }

  handleChange = (e) => {
    this.props.payBox.password = e.target.value
  }

  handleSubmit = () => {
    if (this.timer) return
    this.timer = setTimeout(() => {
      this.submitPwa()
      this.timer = null
    }, 1000)
  }

  renderPwdItem() {
    // const { list = [] } = this.state
    // let value = list.join("")
    return (
      <View className={styles.pwdInput}>
        <Input maxLength={6} value={this.props.payBox.password} placeholder="请输入支付密码" mode="password" onChange={this.handleChange} />
      </View>
    )
  }

  render() {
    // const { list = [] } = this.state
    // let disabled = list.length === 0
    return (
      <View className={styles.payPwdWrapper}>
        {/* <Header /> */}
        <Text className={styles.title}>设置支付密码</Text>
        <View className={styles.payList}>{this.renderPwdItem()}</View>
        <View className={styles.pwdSubmit}>
          <Button disabled={!this.props.payBox.password} type="primary" onClick={this.handleSubmit}>提交</Button>
        </View>
        {/* <View className={styles.keyboard} onClick={this.keyboardClickHander}>
          <View className={styles.line}>
            <View data-key="1" className={styles.column}>
              1
            </View>
            <View data-key="2" className={styles.column}>
              2
            </View>
            <View data-key="3" className={styles.column}>
              3
            </View>
          </View>
          <View className={styles.line}>
            <View data-key="4" className={styles.column}>
              4
            </View>
            <View data-key="5" className={styles.column}>
              5
            </View>
            <View data-key="6" className={styles.column}>
              6
            </View>
          </View>
          <View className={styles.line}>
            <View data-key="7" className={styles.column}>
              7
            </View>
            <View data-key="8" className={styles.column}>
              8
            </View>
            <View data-key="9" className={styles.column}>
              9
            </View>
          </View>
          <View className={styles.line}>
            <View className={`${styles.column} ${styles.special}`}></View>
            <View data-key="0" className={styles.column}>
              0
            </View>
            <View data-key="-1" className={`${styles.column} ${styles.special}`}>
              {list.length === 0 ? '取消' : '删除'}
            </View>
          </View>
        </View> */}
      </View>
    );
  }
}

// eslint-disable-next-line new-cap
export default HOCFetchSiteData(PayPassword);
