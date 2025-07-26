import { useState } from 'react';
import styles from './TopicLearn.module.css';

const TopicLearn = ({ setTopicLearnVisible, setLoading, topic, setTopic }) => {
    const [value, setValue] = useState("");

    const handlechange = (e) => {
       setValue(e.target.value);
    }

    const handleClick = () => {
        setTopicLearnVisible(false);
        setLoading(true);
        setTopic(value);
        setValue("");
    }
    return (
        <div className={styles.div}>
            <div>
                <input type="text" value={value} onChange={handlechange} placeholder='Enter a topic' />
                <button onClick={handleClick}>Learn</button>
            </div>
        </div>
    )
}

export default TopicLearn;