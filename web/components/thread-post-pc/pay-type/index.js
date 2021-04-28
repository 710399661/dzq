/**
 * 切换付费表单
 *手风琴组件待优化
 */
import React, { memo } from 'react';
import { Dropdown, Icon } from '@discuzq/design';
import styles from './index.module.scss';

import PropTypes from 'prop-types';


const PayType = ({ confirm, children, menus }) => {
    const handleValue = (e) => {
        confirm(e);
    };
    const menu = () => <Dropdown.Menu>
        {menus.map(item => {
            return <Dropdown.Item id={item.id} >{item.txt}</Dropdown.Item>
        })}
    </Dropdown.Menu>;

    return (
        <div className={styles['pay-type-wrapper']}>
            <Dropdown menu={menu()} style={{ display: 'inline-block', marginLeft: '40px' }} onChange={key => handleValue(key)}>
                {children || <Icon className={styles['title-top-right']} name="LikeOutlined" size={20} color="#8490a8"></Icon>}
            </Dropdown>
        </div>
    );
};

// 设置props默认类型
PayType.propTypes = {
    confirm: PropTypes.func.isRequired,
};

// 设置props默认参数
PayType.defaultProps = {
    confirm: () => { },
    menus: [{ id: 1, txt: '帖子付费' }, { id: 2, txt: '附件付费' }],
};

export default memo(PayType);
