import '../styles/greeting.css'
import styles from '../styles/Greeting.module.css'

import Button from './Button'
const Greeting = (props) => {
    return(
        <div>
        <h1 className={styles.text}>Hi {props.firstName}, Welcome to React Js.</h1>
            <Button />
        </div>
    )
}
export default Greeting;