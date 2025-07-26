import { useState } from 'react';
import styles from './TopicDetail.module.css';


let id = 0;

const TopicDetail = ({ topic, topicArr }) => {
    const [isNextVisible, setNextVisible] = useState(false);
    const [index, setIndex] = useState(0);
    topic = "My Topic"
    return (
        <div className={styles.container}>
            <div>
                <h1>{topic}</h1>
                <button>X</button>
            </div>
            <p>{topicArr[index].description}</p>
            <p>{topicArr[index].question}</p>
            <div className={styles.options}>
                {topicArr[index].options.map((option) => (
                    <label key={id++}>
                        <input type="radio" name={index} onChange={() => {
                            setNextVisible(true);
                            id -= 8;
                        }}/>{option}
                    </label>
                ))}
            </div>
            {
                isNextVisible && 
                <button 
                    onClick={() => {
                        setIndex(index + 1);
                        setNextVisible(false);
                    }}
                >Next</button>
            }
        </div>
    )
}

export default TopicDetail;