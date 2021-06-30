import React, { useState, useEffect } from 'react'
import { View, Button } from '@tarojs/components'
import styles from './index.module.scss'
import Card from './components/card';
import { saveToAlbum } from './utils'
import getConfig from './components/config/index';

const Index = ({
  thread,
  miniCode
}) => {
  useEffect(() => {
    getConfig({thread,miniCode}).then(values => {
      setConfig(values)})
  }, [miniCode])

  const [config, setConfig] = useState('')
  const [shareImage, setShareImage] = useState('')

  return (
    <View className={styles.container}>
      <Card config={config} setShareImage={setShareImage} miniCode={miniCode}></Card>
      <View className={`${styles.shareBtn}`}>
        <Button className={styles.btn} onClick={saveToAlbum(shareImage)}>保存到相册</Button>
      </View>
    </View>)
}
export default React.memo(Index)