// import React, {Fragment} from 'react';
import React from 'react';

import ReactDOM from 'react-dom/client';
import './index.css';
import './index.css'


// import images from './assets/images.json';
import users from './assets/users.json';
import { UserCard } from './components/UserCard/UserCard';


// element
// const img = src => {
//   return React.createElement('img', {
//   src,
//   width: '150px',
// });
// };

//  const ImgComponent = props => {
//    return (
//     <div>
//          <img width = "150px" src={props.src} alt=""/>
//          <div/>
//     </div>
//     )
//   };
//const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(imgComponent(images[1]));
//root.render(<ImgComponent src = {images[0]}/>);



// console.log(imgComponent);
console.log('Hello');

const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(imgComponent(images[1]));
root.render(
  //<UserCard images ={images}/>
  <React.StrictMode>
    <UserCard myKey={1} users ={users}/>
    <a href="">Test</a>
  </React.StrictMode>
  

);


