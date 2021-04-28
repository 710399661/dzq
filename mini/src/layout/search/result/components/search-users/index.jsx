import React from 'react';

import UserItem from '@components/thread/user-item';

import styles from './index.module.scss';
import { View, Text } from '@tarojs/components';
import Page from '@components/page';

/**
 * 用户搜索结果
 * @prop {object[]} data 用户数据
 * @prop {function} onItemClick 用户点击事件
 */
const SearchUsers = ({ data = [], onItemClick }) => (
  <Page>
    <View className={styles.list}>
      {data.map((item, index) => (
        <UserItem key={index} imgSrc={item.avatar} title={item.username} label={item.groupName} onClick={onItemClick} />
      ))}
    </View>
  </Page>
);

export default React.memo(SearchUsers);
