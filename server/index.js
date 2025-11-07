const express = require('express');
const app = express();
require('dotenv').config();
const GoogleGenAI = require("@google/genai").GoogleGenAI;
const ai = new GoogleGenAI({apiKey: process.env.API});
const cors = require("cors")


app.use(cors());
app.get("/topic/:topic", (req, res) => {
    async function main() {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Create a JSON for the given topic and devide that topic from 
                    basic to interview level in deep multiple subtopics and the 
                    language will be easy words english and avoid using words like "it, this, that" 
                    etc use exact word about which you are talking about everywhere, first 
                    subtopic will explain why we need it and where it used and how it plays its 
                    role and later subtopics will explain the topic in detail 
                    from beginner to advance step by step in each next subtopic. 
                    And after each and every subtopic give a question and four 
                    options, a correctOption(index wise) and an explaination for the right option. The focus of this question will 
                    be to address the area where people face difficulty to 
                    understand or believe and so you have to make them understand 
                    more clearly the subtopic through this question for which the 
                    current question is created. The topic is : ${req.params.topic}
                    
                    and your json format will be like:
                    [
                        {
                            "description": "subtopic1 description",
                            "question": "question addressing some common confusion related to subtopic1",
                            "options": ["a", "b", "c", "d"],
                            "correctOption": 0,
                            "explaination": "explaining why the option is correct"
                        },
                        {
                            "description": "subtopic2 description",
                            "question": "question addressing some common confusion related to subtopic2",
                            "options": ["a", "b", "c", "d"],
                            "correctOption": 2,
                            "explaination": "explaining why the option is correct"
                        }, {...}, {...}, ...
                    ]
                    `,
      });
      const text = response.text;
      console.log(text)
      const json = text.slice(text.indexOf("["), text.lastIndexOf("]") + 1);
      res.json(JSON.parse(json));
    }
    main();
})


app.listen(3001);