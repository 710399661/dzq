import React from 'react';
import styles from './index.module.scss';
import Header from '@components/header';
import { Toast, Input, Button } from '@discuzq/design';
import HOCFetchSiteData from '@common/middleware/HOCFetchSiteData';
import { inject, observer } from 'mobx-react';
import { STEP_MAP } from '../../../../common/constants/payBoxStoreConstants'
import Router from '@discuzq/sdk/dist/router';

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

  initState = () => {
    this.setState({
      list: [],
    })
  }

  componentDidMount() { }

  keyboardClickHander(e) {
    const key = e.target.getAttribute('data-key');
    if (key == null) {
      return null;
    }
    const { list = [] } = this.state;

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
        Router.back()
        this.props.payBox.password = null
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
  //     <div className={`${styles.payListItem} ${styles.activation}`} key={key}>
  //       {'*'}
  //     </div>
  //   ));
  //   if (nodeList.length < 6) {
  //     let curr = false;
  //     for (let i = nodeList.length; i < 6; i++) {
  //       if (!curr) {
  //         curr = true;
  //         nodeList.push(<div className={`${styles.payListItem} ${styles.curr}`} key={i}></div>);
  //       } else {
  //         nodeList.push(<div className={styles.payListItem} key={i}></div>);
  //       }
  //     }
  //   }

  //   return nodeList;
  // }

  handleChange = (e) => {
    this.props.payBox.password = e.target.value
  }

  renderPwdItem() {
    // const { list = [] } = this.state
    // let value = list.join("")
    return (
      <div className={styles.pwdInput}>
        <Input maxLength={6} mode="password" value={this.props.payBox.password} placeholder="请输入你的支付密码" onChange={this.handleChange} />
      </div>
    )
  }

  handleSubmit = () => {
    if (this.timer) return
    this.timer = setTimeout(() => {
      this.submitPwa()
      this.timer = null
    },1000)
  }

  render() {
    // const { list = [] } = this.state
    // let disabled = list.length === 0
    return (
      <div>
        <Header />
        <p className={styles.title}>设置支付密码</p>
        <div className={styles.payList}>{this.renderPwdItem()}</div>
        <div className={styles.pwdSubmit}><Button disabled={!this.props.payBox.password} type="primary" onClick={this.handleSubmit}>提交</Button></div>
        {/* <div className={styles.keyboard} onClick={this.keyboardClickHander}>
          <div className={styles.line}>
            <div data-key="1" className={styles.column}>
              1
            </div>
            <div data-key="2" className={styles.column}>
              2
            </div>
            <div data-key="3" className={styles.column}>
              3
            </div>
          </div>
          <div className={styles.line}>
            <div data-key="4" className={styles.column}>
              4
            </div>
            <div data-key="5" className={styles.column}>
              5
            </div>
            <div data-key="6" className={styles.column}>
              6
            </div>
          </div>
          <div className={styles.line}>
            <div data-key="7" className={styles.column}>
              7
            </div>
            <div data-key="8" className={styles.column}>
              8
            </div>
            <div data-key="9" className={styles.column}>
              9
            </div>
          </div>
          <div className={styles.line}>
            <div className={`${styles.column} ${styles.special}`}></div>
            <div data-key="0" className={styles.column}>
              0
            </div>
            <div data-key="-1" className={`${styles.column} ${styles.special}`}>
              {list.length === 0 ? '取消' : '删除'}
            </div>
          </div>
        </div> */}
      </div>
    );
  }
}

// eslint-disable-next-line new-cap
export default HOCFetchSiteData(PayPassword);
