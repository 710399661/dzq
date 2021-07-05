import { getHeaderConfig } from './header';
import { getFooterConfig } from './footer';
import { getContentConfig } from './content';

const posterFrameWidth = 8;
const posterWidth = 710 - posterFrameWidth * 2;

const getConfig = ({ thread, miniCode, siteName }) => {
  if (!miniCode) {
    return;
  }

  const { height: headerHeight, config: headerConfig } = getHeaderConfig({ thread });
  const { height: contentHeight, config: contentConfig } = getContentConfig({ baseHeight: headerHeight, thread });
  const { height: footerHeight, config: footerConfig } = getFooterConfig({
    baseHeight: headerHeight + contentHeight,
    thread,
    miniCode,
    siteName,
  });

  const baseConfig = {
    width: posterWidth,
    height: headerHeight + contentHeight + footerHeight + 20,
    backgroundColor: '#fff',
    debug: false,
    blocks: [],
    images: [],
    texts: [],
  };

  const config = mergeObj([baseConfig, headerConfig, contentConfig, footerConfig]);

  return config;
};

const mergeObj = (arr) => {
  const numArgs = arr.length;
  if (!numArgs) {
    return {};
  }

  const base = arr[0];
  arr.forEach((item, index) => {
    if (index !== 0) {
      const keys = Object.keys(item);
      keys.forEach((key) => {
        base[key] = [...base[key], ...item[key]];
      });
    }
  });

  return base;
};

export default getConfig;
