import dotenv from "dotenv";
dotenv.config();

async function pipeline(data, query) {

    const systemPrompt = 'You are an AI agent who will get a data json object as part of the input along with a userQuery. Your task is to manipulate the json data object as per the user query and return the response as a json object in exactly the same formet but with the user requestes changes to the values. Strictly just return the modified json object as part of the response. Do not return any context, simply return the new but entire json in the response.'

    const inferenceUrl = process.env.INFERENCE_URL;

    const model = process.env.MODEL;

    const json_data = JSON.stringify(data);

    const userMessage = `${json_data}\n\n${query}`;

    const finalPrompt = `###System: ${systemPrompt} ###User : ${userMessage}`;

    const llmResp = await fetch(inferenceUrl, {
        
        method: 'POST',
        
        headers: { 'Content-Type': 'application/json' },
        
        body: JSON.stringify({
          
            model: model,
          
            prompt: finalPrompt,
          
            stream: false
        
        })
    
    });

    const json = await llmResp.json();

    const llmOutput = json.response.trim();

    return llmOutput;
}


const data = {
    "detail": { 
        "companies": [
            "A", "B"
        ]
    }, 
"name": "Anuran", 
"surname": "Roy"
};

const userQuery = 'Change the name to cosmos and surname to infinity';

const modified_data = await pipeline(data, userQuery);

console.log(modified_data);