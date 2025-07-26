import TopicDetail from "./components/TopicDetail/TopicDetail";
import TopicLearn from "./components/TopicLearn/TopicLearn";
import Loading from "./components/Loading/Loading";
import { useEffect, useState } from "react";


const App = () => {
  const [topicArr, setTopicArr] = useState(null);
  const [topic, setTopic] = useState("");
  const [isTopicLearnVisible, setTopicLearnVisible] = useState(true);
  const [isLoading, setLoading] = useState(false);

  if (isLoading) return <Loading />

  return (
    <div id="container">
      {isTopicLearnVisible ? (
        <TopicLearn 
          setTopicArr={setTopicArr} 
          setTopicLearnVisible={setTopicLearnVisible} 
          setLoading={setLoading}
          topic={topic}
          setTopic={setTopic}
        />
      ) : (
        <TopicDetail topicArr={topicArr} />
      )}
    </div>
  )
}

export default App;