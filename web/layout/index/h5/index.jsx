import React, { useState } from 'react';
import { inject, observer } from 'mobx-react';
import Link from 'next/link';
import { Button, Upload, Tabs, Popup } from '@discuzq/design';
import ThreadContent from '@components/thread';
import HomeHeader from '@components/thread/home-header';
import FilterModalPopup from './components/filter-modal-popup';
import styles from './index.module.scss';
import Header from '@components/header';

@inject('site')
@inject('user')
@inject('index')
@observer
class IndexH5Page extends React.Component {
  render() {
    const tabList = [
      ['luohu', '罗湖区', null, { name: 'location' }],
      ['futian', '福田区', null, { name: 'location' }],
      ['nanshan', '南山区', { info: '99+' }, { name: 'location' }],
      ['baoan', '宝安区', { info: 'New' }, { name: 'location' }],
      ['longgang', '龙岗区', null, { name: 'location' }],
      ['longhua', '龙华区', null, { name: 'location' }],
      ['pingshan', '坪山区', null, { name: 'location' }],
      ['yantian', '盐田区', null, { name: 'location' }],
      ['guangming', '光明区', null, { name: 'location' }],
      ['dapeng', '大鹏新区', null, { name: 'location' }],
    ];
    const visible = false;
    // const [visible, setVisible] = useState(false);
    const searchClick = () => {
    //   setVisible(true);
    }
    const onClose = () => {
    //   setVisible(false);
    }
    const filterData = [
      {
          "title": "版块",
          "data": [
              {
                  "label": "所有",
                  "value": -1,
                  "selected": true
              },
              {
                  "label": "官方动态11",
                  "value": 1,
                  "selected": false,
                  "searchIds": 1
              },
              {
                  "label": "牛奶",
                  "value": [
                      30,
                      31,
                      48
                  ],
                  "selected": false,
                  "searchIds": null
              },
              {
                  "label": "lala",
                  "value": [
                      32,
                      33
                  ],
                  "selected": false,
                  "searchIds": null
              },
              {
                  "label": "测试接口",
                  "value": 53,
                  "selected": false,
                  "searchIds": 53
              },
              {
                  "label": "地球",
                  "value": [
                      14,
                      20,
                      19
                  ],
                  "selected": false,
                  "searchIds": null
              },
              {
                  "label": "火星",
                  "value": [
                      15,
                      21
                  ],
                  "selected": false,
                  "searchIds": null
              },
              {
                  "label": "太阳",
                  "value": [
                      16,
                      22,
                      24,
                      25
                  ],
                  "selected": false,
                  "searchIds": null
              },
              {
                  "label": "木星",
                  "value": [
                      17,
                      26
                  ],
                  "selected": false,
                  "searchIds": null
              },
              {
                  "label": "土星",
                  "value": [
                      18,
                      27,
                      28,
                      29,
                      34,
                      35,
                      36,
                      37,
                      38,
                      39,
                      40,
                      41,
                      42,
                      43,
                      44
                  ],
                  "selected": false,
                  "searchIds": null
              },
              {
                  "label": "文字贴",
                  "value": 45,
                  "selected": false,
                  "searchIds": 45
              },
              {
                  "label": "长文红包帖",
                  "value": 46,
                  "selected": false,
                  "searchIds": 46
              },
              {
                  "label": "草稿箱",
                  "value": 47,
                  "selected": false,
                  "searchIds": 47
              },
              {
                  "label": "sun",
                  "value": [
                      49,
                      50
                  ],
                  "selected": false,
                  "searchIds": null
              }
          ]
      },
      {
          "title": "类型",
          "data": [
              {
                  "label": "所有",
                  "value": "",
                  "selected": true
              },
              {
                  "label": "文本",
                  "value": "0",
                  "selected": false
              },
              {
                  "label": "帖子",
                  "value": "1",
                  "selected": false
              },
              {
                  "label": "视频",
                  "value": "2",
                  "selected": false
              },
              {
                  "label": "图片",
                  "value": "3",
                  "selected": false
              },
              {
                  "label": "语音",
                  "value": "4",
                  "selected": false
              },
              {
                  "label": "问答",
                  "value": "5",
                  "selected": false
              },
              {
                  "label": "商品",
                  "value": "6",
                  "selected": false
              }
          ]
      },
      {
          "title": "筛选",
          "data": [
              {
                  "label": "所有",
                  "value": "",
                  "selected": true
              },
              {
                  "label": "精华",
                  "value": "1",
                  "selected": false
              },
              {
                  "label": "已关注",
                  "value": "2",
                  "selected": false
              }
          ]
      }];
    return (
      <div>
        {/* { user.userInfo && <h1>{user.userInfo.username}</h1> }

    const { index, user } = this.props;
    return (
      <div>
        <Header/>
        { user.userInfo && <h1>{user.userInfo.username}</h1> }
        {
          index.categories ? index.categories.map((item, index) => <h1 key={index}>{item.name}</h1>) : null
        }
        <p className={styles.text}>test</p>
        <Link href='/my/profile'>我的资料</Link>
        <Link href='/detail'>detauil</Link>
        <Link href='/user'>user</Link>
        <Button>Fuck</Button> */}
        {/* 帖子头部 */}
        <HomeHeader/>
        {/* 头部导航 */}
        <Tabs
          scrollable={true}
          type={'primary'}
          tabBarExtraContent={
            <div
              style={{
                width: 70,
                height: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {/* 筛选按钮 */}
              <Button onClick={searchClick}
              >更多</Button>
            </div>
          }
        >
          {tabList.map(([id, label]) => (
            <Tabs.TabPanel key={id} id={id} label={label}>
              {/* 主题内容 */}
              <ThreadContent />
            </Tabs.TabPanel>
          ))}
        </Tabs>
        {/* 筛选组件 */}
        <FilterModalPopup visible={visible} onClose={onClose} filterData={filterData}></FilterModalPopup>
      </div>
    );
  }
}
export default IndexH5Page;
