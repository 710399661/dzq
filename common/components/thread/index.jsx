import React from 'react';
import { inject, observer } from 'mobx-react';
import { ThreadCommonContext } from './utils';
import Tip from './tip';
import RewardReceivedCircularProgressBar from './reward-received-circular-progress-bar';

import HOCFetchSiteData from '@common/middleware/HOCFetchSiteData';

@inject('site')
@inject('index')
@observer
class Index extends React.Component {
    dispatch = (type, data) => {
      console.log(type);
    }

    render() {
      return (
            <ThreadCommonContext.Provider value={{ dispatch: this.dispatch }}>
                <Tip />
                <RewardReceivedCircularProgressBar remaining={2} received={4} />
            </ThreadCommonContext.Provider>
      );
    }
}

// eslint-disable-next-line new-cap
export default HOCFetchSiteData(Index);
