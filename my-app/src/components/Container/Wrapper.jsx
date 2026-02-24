
import PropTypes from 'prop-types';
  
  
  export const Wrapper = ({children})=>{
    console.log(children);
    
    return <div>{children}</div>
  };

  Wrapper.propTypes = {
    children: PropTypes.node.isRequired,
  }
