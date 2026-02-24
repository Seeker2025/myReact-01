import images from '../../assets/images.json';
import PropTypes from 'prop-types'
console.log(images);


export const UserAvatar = ({ src, alt='test'}) => {
   return (
    <div>

     { /* 
          If the image doesn't arrive, we don't render anything.
          {src && <img width = "150px" src={src} alt={alt}/>
       */}
     {/* 
         If the image doesn't arrive. We render the text 'No image'.
         {src ? <img width = "150px" src={src} alt={alt}/>:<p>No image</p>}
     */} 
     {/*
         If the image doesn't arrive, we render another image.
     */} 
      {<img width = "150px" src={src || images[2]} alt={alt}/>}    
    </div>
    )
  };

  UserAvatar.propTypes = {
    src: PropTypes.string.isRequired,
    alt: PropTypes.string,
  }