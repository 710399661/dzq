import React from 'react';
import styles from './index.module.scss';
import { Icon, Button } from '@discuzq/design';
import FilterModalSection from '@common/components/thread/filter-modal-section';

/**
 * 筛选分类组件
 * @prop {object} filterData 选项数据
 * @prop {object} categoriesData 分类数据
 * @prop {boolean} ifShowConfirm 是否显示确认按钮
 * @prop {boolean} ifShowSearch 是否显示搜索
 * @prop {boolean} ifShowCancel 是否显示取消按钮
 * @prop {string} confirmText 确认按钮文本
 * @prop {string} cancelText 取消按钮文本
 * @prop {object} firstLevelClick 一级分类点击事件
 * @prop {object} secondLevelClick 二级分类点击事件
 * @prop {number} isSecondLevelActive 二级分类选中index
 */



const FilterModal = ({
  filterData = [],
  categoriesData = [],
  ifShowConfirm = true,
  ifShowSearch = true,
  ifShowCancel = true,
  confirmText,
  cancelText,
  firstLevelClick = () => {},
  secondLevelClick = () => {},
  isSecondLevelActive = 0
}) => {
  return (
    <div className={styles.container}>
      {
        ifShowSearch ?
          <div className={styles.search}>
            <Icon name="SearchOutlined" color="#8490A8" size={20} />
          </div>
        : ''
      }
      <div className={styles.content}>
        {
            filterData.map((item, index) => {
                return <FilterModalSection key={index} title={item.title} optionData={item.data} firstLevelClick={firstLevelClick} secondLevelClick={secondLevelClick} isSecondLevelActive={isSecondLevelActive}></FilterModalSection>
            })
        }
      </div>
      {
        ifShowConfirm || ifShowCancel ?
          (<div className={styles.footer}>
            {
              ifShowConfirm ?
                <Button className={styles.confirmBtn} type="primary">{confirmText || '筛选'}</Button>
                : ''
            }
            {
              ifShowCancel ?
                <div className={styles.cancelBtn}>
                  {cancelText || '取消'}
                </div>
              : ''
            }
          </div>)
          : ''
      }
      
    </div>
  )
}

export default React.memo(FilterModal) 