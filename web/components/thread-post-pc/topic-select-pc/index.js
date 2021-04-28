/**
 * PC-话题选择组件
 * @prop {function} clickTopic 选中话题事件,传递当前选择的话题
 */
import React, { memo, useState, useEffect, useRef } from 'react';
import { Icon } from '@discuzq/design';
import TopicSelect from '@components/thread-post/topic-select'
import styles from './index.module.scss';

import PropTypes from 'prop-types';

function useOnClickOutside(ref, callback) {//监听是否点击的是除元素的其他位置
  useEffect(() => {
    function handler(event) {
      if (!ref.current?.contains(event.target)) {
        callback();
      }
    }
    window.addEventListener('click', handler);

    return () => window.removeEventListener('click', handler)
  }, [callback, ref]);
}

const TopicSelectPC = (props) => {
  const [isshow, setShow] = useState(false); // 弹框显示
  const modalRef = useRef();

  useOnClickOutside(modalRef, () => setShow(false));
  return (
    <div className={styles.bigbox} ref={modalRef}>
      <Icon name="LikeOutlined" size={20} color="#8490a8" onClick={() => { setShow(!isshow) }} />
      {isshow && <div className={styles['without-box']} ><TopicSelect {...props} ></TopicSelect></div>}
    </div>
  )
}

TopicSelectPC.propTypes = {
  clickTopic: PropTypes.func.isRequired,
};

export default memo(TopicSelectPC);
