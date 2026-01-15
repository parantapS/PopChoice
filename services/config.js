import OpenAI from "openai";
import { createClient} from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

// OpenAI configs
if( !process.env.OPENAI_API_KEY) throw new Error("OpenAI API key is missing or invalid.");
// export the configs
export const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

// Supabase configs
const supabaseKey = process.env.SUPABASE_API_KEY;
if( !supabaseKey ) throw new Error("Supabase Key is missing or invalid.");
const supabaseUrl = process.env.SUPABASE_URL;
if( !supabaseUrl ) throw new Error("Supabase Url is missing or invalid.");
// export the configs
export const supabase = createClient( supabaseUrl, supabaseKey);

