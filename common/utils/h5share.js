import initJSSdk from './initJSSdk';

const handleWeiXinShare = async ({ title = '', desc = '', imgUrl = '', link = '' }) => {
  let { href } = window.location;
  href = href.split('/');
  href = [href[0], href[1], href[2]];
  href = href.join('/');
  const shareTitle = title || 'Discuz! Q';
  const shareDesc = desc || 'Discuz！Q';
  const shareImgUrl = imgUrl || '../../web/public/dzq-img/default-favicon.png';
  const shareLink = link || href;
  await initJSSdk(['updateAppMessageShareData', 'updateTimelineShareData']);
  // 需在用户可能点击分享按钮前就先调用
  wx.ready(() => {
    // 分享到朋友圈
    wx.updateAppMessageShareData({
      title: shareTitle, // 分享标题
      desc: shareDesc, // 分享描述
      link: shareLink, // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
      imgUrl: shareImgUrl,
    });
    // 分享给好友
    wx.updateTimelineShareData({
      title: shareTitle, // 分享标题
      link: shareLink, // 分享链接，该链接域名或路径必须与当前页面对应的公众号JS安全域名一致
      imgUrl: shareImgUrl, // 分享图标
    });
  });
};

export default handleWeiXinShare;
