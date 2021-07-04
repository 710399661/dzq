import React, { useRef, useEffect, useState } from 'react'
import { getElementRect, getWindowHeight, randomStr, handleAttachmentData } from './utils'
import Taro from '@tarojs/taro';

const useIntersectionObserver = (id, data) => {
    const windowHeight = useRef(0)

    const [relativeToViewport, setRelativeToViewport] = useState(true)

    useEffect(() => {
        getWindowHeight().then((res) => {
            windowHeight.current = res
        })
    }, [])

    useEffect(() => {
        const { videoData, imageData } = handleAttachmentData(data.content);
        if (videoData || imageData?.length > 2) {
            setTimeout(() => {
                observePage()
            }, 10);
        }
    }, [data])
    
    const observePage = () => {
        const h = windowHeight.current
        if (!h) {
          return
        }

        const observerObj = Taro.createIntersectionObserver().relativeToViewport({ top: 2 * h, bottom: 2 * h });
        observerObj.observe(`#${id}`, (res) => {
            const isHidden = res.intersectionRatio <= 0

            setRelativeToViewport(!isHidden)
        });
    }

    return [relativeToViewport]
}

export default useIntersectionObserver