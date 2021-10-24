import React from 'react';

import HOCUserInfo from '@middleware/HOCUserInfo';
import HOCFetchSiteData from '@middleware/HOCFetchSiteData';
import ViewAdapter from '@components/view-adapter';
import { inject, observer } from 'mobx-react';
import Redirect from '@components/redirect';
import UserCenterActionMinishop from '@components/user-center-action-minishop';


@inject('site')
@observer
class EditPwdPage extends React.Component {
  render() {
    return (
      <ViewAdapter
        h5={
          <UserCenterActionMinishop/>
        }
        pc={
          <Redirect jumpUrl={'/my'} />
        }
        title={'访问商城'}
      />
    );
  }
}

export default HOCFetchSiteData(HOCUserInfo(EditPwdPage));
