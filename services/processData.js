import { supabase, openai } from "./config.js";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { readFile } from 'fs/promises';

// use the text splitter to chuck the movies.text
async function splitDocument(document) {
    try {
        const text = await readFile(document, 'utf8');
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 250,
            chunkOverlap: 35,
        });
        const output = await splitter.createDocuments([text]);
        return output;
    } catch (error) {
        console.error('Error in Splitting documents');
        throw error;
    }
}

// create embeddings from the documents and save it to the db
export async function createAndStoreEmbeddings() {
    try {

        const chunkData = await splitDocument('./utils/movies.txt');
        // const chunkData = await splitDocument('./utils/content.js');
        // console.log('chunkData: ', chunkData);
        const data = await Promise.all(
            chunkData.map(async (chunk) => {
                const embeddingResponse = await openai.embeddings.create({
                    model: "text-embedding-ada-002",
                    input: chunk.pageContent
                });
                return {
                    content: chunk.pageContent,
                    embedding: embeddingResponse.data[0].embedding
                }
            })
        );
        // insert embeddings.Make sure the table exists to store the embeddings.
        const { error } = await supabase.from('movies').insert(data);
        if (error) {
            throw new Error('Issue inserting data into the database.');
        }
        console.log('Records stored successfully in the dB!');
        
    } catch (error) {
        console.error('ERROR: ' + e.message);
    }
    return 'SUCCESS STORED';
    
}

// helper function to extract movies from text
export function extractMoviesFromText(text) {

    console.log('IN EXTRACT MOVIES');
    const jsonMatches = text.match(/\{[\s\S]*?\}/g);

    if (!jsonMatches) return [];

    return jsonMatches.map(block => {
        try {
            return JSON.parse(block);
        } catch (e) {
            console.error('Error parsing the text from openAI')
            return null;
        }
    }).filter(Boolean);
}


// create single embedding for an input
async function createEmbedding(input) {

    // create a vector embedding representing the input
    const embeddingResponse = await openai.embeddings.create({
        model: 'text-embedding-ada-002',
        input
    });

    // return the vector generated for the input
    return embeddingResponse.data[0].embedding;;
}

function buildContextFromFragments(rows) {
  const movies = [];
  let currentMovie = null;

  for (const row of rows) {
    const text = row.content;

    // Detect movie title (simple heuristic)
    const titleMatch = text.match(/'([^']+)'|^([A-Z][A-Za-z0-9\s:]+)/);
    

    if (titleMatch) {
      const title = titleMatch[1] || titleMatch[2];

        currentMovie = {
            title: title.trim(),
            description: text,
            cast: "",
            era: "unknown",
            tone: "unknown"
        };

        movies.push(currentMovie);
        continue;
        }

        // Detect cast list
        if (text.includes(",")) {
        if (currentMovie) {
            currentMovie.cast += (currentMovie.cast ? " " : "") + text;
        }
        continue;
        }

        // Append miscellaneous info
        if (currentMovie) {
        currentMovie.description += " " + text;
        }
    }

    // Convert to labeled context
    return movies.map((m, i) => `
        Movie: ${i + 1}
        Title: ${m.title}
        Description: ${m.description}
        Cast: ${m.cast || "unknown"}
        Era: ${m.era}
        Tone: ${m.tone}
        `).join("\n");
    }


// get movies based on the queries from UI
export async function getMovies(query) {

    try {

        // overwriting query only for dev work
        // query = "How about a horror or murder mystery '?";

        const embedding = await createEmbedding(query);

        // console.log('This is the embedding created from the query', embedding);

        // query supabase for nearest vector match
        const { data } = await supabase.rpc('match_movies', {
            query_embedding: embedding,
            match_threshold: 0.50,
            match_count: 4
        });
        console.log('queried data: ', data);

        // // manage multiple returned matches
        // const match = data.map(obj => obj.content).join('\n');

        // console.log('matched data: ', match);

        const match = buildContextFromFragments(data);
        
        return await getChatCompletion(match, query);
        
    } catch (error) {
        console.error('Error getting movies:', error);
        throw error;
    }
    
}

// use chat completion to make the response conversational since match does not always gets the best coversational response.

async function getChatCompletion(text, query) {

    console.log('Query: ', query);
    console.log('text: ', text);

    const systemPrompt = `You are an enthusiastic movie expert who loves recommending movies.

    You will receive:
    1) A list of movies retrieved from a database (context)
    2) A user question

    Your job:
    - Recommend movies ONLY from the provided context
    - Choose movies that MOST CLOSELY match the user's request
    - If the movies only partially match, explain briefly why they are the closest fit
    - Return the result as an array of JavaScript objects with:
    - title
    - description

    You may ignore movies in the context that are clearly unrelated to the user's request but if you do find one, send it in the response format. If NONE of the movies reasonably match the request, respond exactly with:
    "Sorry, I don't know the answer."

    Do NOT invent movies or facts.

    `

    // add the system role to messages as it stays constant to set the context for gpt
    const chatMessages = [{
        role: 'system',
        content: systemPrompt
    }];

    try {
        // add the use role where the content will the the queroes we add.
        chatMessages.push({
            role: 'user',
            content: `Context: ${text} Question: ${query}`
        });

        // call chat completion endpoint
        const response = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: chatMessages,
            temperature: 0.5,
            frequency_penalty: 0.5
        });

        console.log('This is the completion path', response.choices[0].message.content);

        return response.choices[0].message.content
        
    } catch (error) {
        console.error('Error using chat completion: ', error);
        throw error;
    }

}




