import { useState } from 'react';
import styles from './TopicLearn.module.css';

const TopicLearn = ({ setTopicLearnVisible, setLoading, setTopic, setTopicArr}) => {
    const [value, setValue] = useState("");

    const handlechange = (e) => {
       setValue(e.target.value);
    }

    const handleClick = () => {
        if(value.trim()!== ""){
            setLoading(true);
            (
                async()=>{
                    const response = await fetch(`http://localhost:3001/topic/${value}`)
                    const data = await response.json();
                    console.log(data)
                    setTopicArr(data)
                    setTopicLearnVisible(false);
                    setTopic(value);
                    setValue("");
                    setLoading(false)
                }
            )()
        }
        
       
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