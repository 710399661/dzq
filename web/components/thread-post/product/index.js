import React, { memo } from 'react';
import { useRouter } from 'next/router';
import { Icon } from '@discuzq/design';
import styles from './index.module.scss';
import classNames from 'classnames';
import PropTypes from 'prop-types';

function ShowGood({ good , onDelete, pc }) {
  const classpc = pc ? 'delete-icon-pc' : 'delete-icon';
  return (
    <>
      <div className={classNames(styles.content, styles.pc)}>
        <div className={styles['content-left']}>
          <img className={styles.image} src={good.imagePath} alt={good.title} />
        </div>
        <div className={styles['content-right']}>
          <p className={styles['content-title']}>{good.title}</p>
          <span className={styles['content-price']}>￥{good.price}</span>
          <div className={styles[classpc]} onClick={onDelete}>
            <Icon name="LikeOutlined" size={20} color="#8490a8" />
          </div>
        </div>
      </div>
    </>
  );
}

function AddGood({ addGood }) {
  return (
    <div className={styles['good-add-box']} onClick={addGood}>
      <Icon name="PlusOutlined" size={20} color="#8490a8" />
      <span className={styles['good-add-text']}>添加商品</span>
    </div>
  );
}

const Product = (props) => {
  // state
  // const router = useRouter();
  const { good={} } = props;
  const { additionGood = () => { console.log('添加商品') } } = props;

  // 组件内处理函数：添加商品，router.push('去往添加商品页');
  const addGood = () => {
    additionGood()
    // router.push('thread/100');
  };

  return (
    <div className={styles['post-good-box']}>
      {/* 判断当前商品是否存在 */}
      {good.title ? <ShowGood {...props} /> : <AddGood addGood={() => addGood()} />}
    </div>
  );
};

Product.PropTypes = {
  good: PropTypes.object.isRequired,
  onDelete: PropTypes.func, // 清除商品
  additionGood: PropTypes.func, // 添加商品
  pc: PropTypes.string,
};

export default memo(Product);
