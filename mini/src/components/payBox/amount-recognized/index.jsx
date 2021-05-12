import React, { Component } from 'react';
import { inject, observer } from 'mobx-react';
import { Icon, Toast, Button, Di, Divider } from '@discuzq/design';
import styles from './index.module.scss';
import { View, Text, Checkbox } from '@tarojs/components';
import { ORDER_TRADE_TYPE } from '../../../../../common/constants/payBoxStoreConstants';

@inject('payBox')
@observer
export default class AmountRecognized extends Component {

  constructor(props) {
    super(props)
    this.state = {
      combine_payment: [
        {
          type: ORDER_TRADE_TYPE.RED_PACKET, // 表示红包
        },
        {
          type: ORDER_TRADE_TYPE.POST_REWARD, // 表示悬赏
        }
      ]
    }
  }

  onClose = () => {
    // FIXME: 延时回调的修复
    this.props.payBox.visible = false
    setTimeout(() => {
      this.props.payBox.clear();
    }, 1000)
  }

  // 转换金额小数
  transMoneyToFixed = (num) => {
    if (!num) return ''
    return Number(num).toFixed(2);
  };

  /**
   * 渲染不同交易类型
   * @param {String} type
   * @returns 返回对应交易类型名称
   */
   renderDiffTradeType = (type) => {
    let value = '';
    switch (type) {
      case ORDER_TRADE_TYPE.THEME: // 表示付费贴
        value = '付费帖';
        break;
      case ORDER_TRADE_TYPE.POST_REWARD: // 表示悬赏
        value = '悬赏';
        break;
      case ORDER_TRADE_TYPE.REGEISTER_SITE:
        value = '表示付费加入';
        break;
      case ORDER_TRADE_TYPE.PUT_PROBLEM: // 付费提问
        value = '付费提问'
        break
      case ORDER_TRADE_TYPE.COMBIE_PAYMENT:
        value = '红包+悬赏'
        break
      case ORDER_TRADE_TYPE.RED_PACKET://表示红包
        value = '红包'
        break;
      case ORDER_TRADE_TYPE.AUTHORITY_GROUP:// 表示购买权限组
        value = '购买权限组'
        break
      case ORDER_TRADE_TYPE.ATTACHMEMENT: // 表示附件
        value = '附件'
        break
      case ORDER_TRADE_TYPE.REWARD: // 表示打赏
        value = '打赏'
        break
      default:
        break;
    }
    return value;
  };

  // 点击支付去到 选择支付方式页面
  goToThePayConfirmPage = async () => {
    try {
      await this.props.payBox.createOrder();
    } catch (error) {
      Toast.error({
        content: error.Message,
        hasMask: false,
        duration: 1000,
      });
    }
  };

  handleChangeIsAnonymous = (checked) => {
    this.props.payBox.isAnonymous = checked
  }

  renderContent = () => {
    const { combine_payment = [] } = this.state
    const { options = {} } = this.props?.payBox;
    const { type, amount, isAnonymous, title, redAmount, rewardAmount } = options;
    return (
      <>
        {/* 标题 */}
        <View className={styles.amountTitle}>确认金额</View>
        {/* 主要内容区域 */}
        <View className={styles.amountContent}>
          {
            type === ORDER_TRADE_TYPE.COMBIE_PAYMENT ? (
              <>
                {
                  combine_payment.map((item, index) => {
                    let numberValue = item.type === ORDER_TRADE_TYPE.RED_PACKET ? redAmount : rewardAmount
                    return (
                      <>
                        <View className={styles.acExplain}>
                          <Text className={styles.acExplainLabel}>交易类型</Text>{' '}
                          <Text className={styles.acExplainValue}>{this.renderDiffTradeType(item.type)}</Text>
                        </View>
                        <Divider className={styles.acExplainDivider} />
                        <View className={styles.acExplain}>
                          <Text className={styles.acExplainLabel}>商品名称</Text>{' '}
                          <Text className={styles.acExplainValue}>{title}</Text>
                        </View>
                        <Divider className={styles.acExplainDivider} />
                        <View className={styles.acExplain}>
                          <Text className={styles.acExplainLabel}>支付金额</Text>
                          <Text className={styles.acExplainNum}>￥{this.transMoneyToFixed(numberValue)}</Text>
                        </View>
                        {
                          type === ORDER_TRADE_TYPE.REGEISTER_SITE &&
                          (
                            <View className={styles.acExplain}>
                              <Checkbox checked={this.props.payBox.isAnonymous} onChange={this.handleChangeIsAnonymous} /> 隐藏我的付费信息
                            </View>
                          )}
                        <Divider className={styles.acExplainDivider} />
                        {index === 0 && <View className={styles.combineAmount}></View>}
                      </>
                    )
                  })
                }
              </>
            ) : (
              <>
                <View className={styles.acExplain}>
                  <Text className={styles.acExplainLabel}>交易类型</Text>{' '}
                  <Text className={styles.acExplainValue}>{this.renderDiffTradeType(type)}</Text>
                </View>
                <Divider className={styles.acExplainDivider} />
                <View className={styles.acExplain}>
                  <Text className={styles.acExplainLabel}>商品名称</Text>{' '}
                  <Text className={styles.acExplainValue}>{title}</Text>
                </View>
                <Divider className={styles.acExplainDivider} />
                <View className={styles.acExplain}>
                  <Text className={styles.acExplainLabel}>支付金额</Text>
                  <Text className={styles.acExplainNum}>￥{this.transMoneyToFixed(amount)}</Text>
                </View>
                {
                  type === ORDER_TRADE_TYPE.REGEISTER_SITE &&
                  (
                    <View className={styles.acExplain}>
                      <Checkbox checked={this.props.payBox.isAnonymous} onChange={this.handleChangeIsAnonymous} /> 隐藏我的付费信息
                    </View>
                  )}
                <Divider className={styles.acExplainDivider} />
              </>
            )
          }
        </View>
      </>
    );
  };

  render() {
    const { options = {} } = this.props.payBox;
    const { amount } = options;
    return (
      <View className={styles.amountWrapper}>
        {this.renderContent()}
        {/* 按钮区域-提交内容 */}
        <View className={styles.amountSubmit}>
          <Button onClick={this.goToThePayConfirmPage} type="primary" className={styles.asBtn} full>
            支付 ￥{amount}
          </Button>
        </View>
        {/* 关闭按钮 */}
        <View onClick={this.onClose} className={styles.payBoxCloseIcon}>
          <Icon name="CloseOutlined" size={16} />
        </View>
      </View>
    );
  }
}
