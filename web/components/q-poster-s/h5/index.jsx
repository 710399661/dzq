import React, { useEffect }  from 'react';
import styles from './index.module.scss';
import Router from '@discuzq/sdk/dist/router';
import { Flex, Spin, Divider, Toast, Icon, Button, ImagePreviewer } from '@discuzq/design';
import { readThreadList } from '@server';
//import { Carousel } from 'antd';
import { Carousel } from '@arco-design/web-react';
// 引入antdesgin
//import 'antd/dist/antd.css';
//import 'antd/lib/carousel/style/index.css';
//import { Carousel } from '@arco-design/web-react';
// 引入
import '@arco-design/web-react/dist/css/arco.css';
/**

 */
class Index extends React.Component {
    constructor(props) {
		super(props);
		this.state = {
			lists:[],
			loading:true
		}
	}
  componentWillMount() {
  	
  	readThreadList({
  		params: {
  			perPage: 20,
  			page: 1,
  			filter: { essence: 1, attention: 0 },
  			// filter: { toUserId: 0, complex: 5,categoryids:[1] },
  			scope: 0,
  		},
  	}).then((res) => {
  		console.log(res)
  		this.setState({
  			loading:false,
  			list:res.data.pageData
  		})
  	});
  	console.log('readThreadList')
  	console.log(this.state.list)
  }
  gothead = (tid) => {
  	Router.push({url: `/thread/${tid}`});
  }
  render() {
	  return (
		<div className={styles.list}>
		  <Carousel>
			{
				this.state.list && this.state.list.map((item, index) => (
					(item.displayTag?.isEssence && item.content?.indexes[101]?.body[0].url) &&
						(index < 4) &&
							<div className={styles.bodyimg}  key={index} onClick={()=>this.gothead(item.threadId)}>
								<img src={item.content?.indexes[101]?.body[0].url} />
							</div>
					
				))
			}
		  </Carousel>
		</div>
	  );
  }
};

export default Index;
