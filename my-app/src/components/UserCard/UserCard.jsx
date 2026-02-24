 import { Fragment } from 'react';
//  import { UserAvatar } from '../UserAvatar/UserAvatar';
//  import { Wrapper as Container } from '../Container/Wrapper';
import PropTypes from 'prop-types';
import classNames from 'classnames';

// import './UserCard.css';
import styles from './UserCard.module.css';

const randomColor = () =>{
  return Math.random() > .5 ? 'red' : 'blue';
}

// const class  Name = [styles.text, styles.item].join(' ');
 
 export const UserCard = ({users}) => {
 return users.map((user) => {
                    return (
                      <Fragment key={user.id}>
                           <p 
                              // className={styles.text + ' ' + styles.item}
                              className={classNames(styles.text, styles.item)}
                              style={{
                                backgroundColor: randomColor(),
                                color: 'silver',
                              }}
                           
                           >{user.name}</p>
                      </Fragment>
                    );
                    })
            
        };

UserCard.propTypes = {
  users: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  })).isRequired,
}       

{/* <Fragment key={index}>
    <Container key={index}>
    <UserAvatar src = {image} alt = "Hallo"/>
    </Container>
    <p>Text for img</p>
</Fragment> */}