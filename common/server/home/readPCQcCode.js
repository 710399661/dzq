import api from '../api';

/**
 * PC首页二维码图片链接读取
 */
export default async function readPCQcCode(opts = {}, ctx = null) {
  try {
    const { params = {}, data = {}, ...others } = opts;
    const options = {
      url: '/apiv3/users/pc/wechat/h5.genqrcode', // 请求地址
      method: 'GET',
      params,
      data,
      __context: ctx,
      ...others,
    };
    const result = await api.http(options);
    return result;
  } catch (error) {
    return error;
  }
}
