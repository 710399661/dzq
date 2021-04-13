import React from 'react';

import styles from './index.module.scss';

/**
 * 赏金领取圆形进度条
 * @prop {string | number} remaining 剩余多少元
 * @prop {string | number} received 已发放多少元
 */
const Index = ({ remaining = 0, received = 0 }) => {
  const TEXTS = {
    REMAINING: (
      <>
        剩余<span className={styles.count}>{remaining}</span>元
      </>
    ),
    RECEIVED: `已发放${received}元`,
  };

  return (
    <div className={styles.container}>
      <img className={styles.icon} />
      <div className={styles.remaining}>{TEXTS.REMAINING}</div>
      <div className={styles.received}>{TEXTS.RECEIVED}</div>
    </div>
  );
};
export default React.memo(Index);
