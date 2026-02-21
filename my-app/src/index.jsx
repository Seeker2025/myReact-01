import React from 'react';

import ReactDOM from 'react-dom/client';
import './index.css';
import images from './assets/images.json';

// element
// const img = src => {
//   return React.createElement('img', {
//   src,
//   width: '150px',
// });
// };

 const imgComponent = src => {

   return (
    <div>
         <img width = "150px" src={src} alt=""/>
    </div>
    )
 
 };

console.log(imgComponent);
console.log('Hello');

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(imgComponent(images[1]));


