const pool = require("./dbconn");
// const {GoogleGenAI} = require("@google/genai");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const axios = require('axios');
const readline = require('readline');

const GEMINI_API_KEY = "AIzaSyB3WPBBmIjZuoPnU8inHcIkjfExVAZ6U2Y";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const ai = new GoogleGenerativeAI(GEMINI_API_KEY);

const options = [
'Genral Prompt',
'NL to SQL',
'Exit'
];
  

// async function main(user_prompt, type = 'general') {
//     let finalPrompt = user_prompt;
  
//     if (type === 'sql') {
//       finalPrompt = `Convert the following natural language to SQL and return **only** the SQL query, I have column name (id, name, creator, first_release_year, paradigm, typing_discipline) and the table name is programming_languages so try to generate query related to this table. No explanation or description:\n"${user_prompt}"`;
//     }
  
//     try {
//         const response = await ai.models.generateContent({
//             model: "gemini-2.5-flash",
//             contents: [
//             {
//                 parts: [{ text: finalPrompt }]
//             }
//             ]
//         });
    
//         const rawText = response.candidates?.[0]?.content?.parts?.[0]?.text || '';
//         const cleanedSQL = rawText.trim().replace(/\s+/g, ' ');
    
//         if (cleanedSQL) {
//             return cleanedSQL;
//         } else {
//             throw new Error("Empty response from Gemini.");
//         }
//     } catch (err) {
//       throw new Error('Gemini API error: ' + err.message);
//     }
// }
  
// function cleanSQL(responseText) {
//     return responseText
//     .replace(/```sql|```/gi, '')
//     .trim();                    
// }

// async function generateSql(query) {
//     const cleanedSQL = cleanSQL(query);
//     console.log("\ngenrated query: \n");
    
//     console.log(cleanedSQL);
//     try {
//         const [rows] = await pool.query(cleanedSQL);

//         if (rows.length === 0) {
//             throw new Error('No data returned from SQL query');
//         }
//         return rows;
//     } catch (error) {
//         console.error('Error executing SQL query:', error.message);
//         throw error;
//     }
// }
  
async function main() {
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
  
    const chat = await model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: "Hello" }],
        },
        {
          role: "model",
          parts: [{ text: "Hi there! How can I assist you today?" }],
        },
      ],
    });
  
    console.log("🤖 Gemini: Hi there! How can I assist you today?");
    console.log("type 'exit' to end this chat");
  
    // Function to prompt and handle response
    const promptUser = () => {
      
      rl.question("👤 You: ", async (userInput) => {
        if (userInput.toLowerCase() === "exit") {
          console.log("👋 Chat ended.");
          rl.close();
          return;
        }
  
        try {
          const result = await chat.sendMessage(userInput);
          const reply = result.response.text();
          console.log(`🤖 Gemini: ${reply}`);
        } catch (err) {
          console.error("❌ Error:", err.message);
        }
  
        promptUser(); // ask again
      });
    };
  
    promptUser(); // Start the loop
}
  
main();

// function showMenu() {
//     console.log('\nChoose an option:');
//     options.forEach((option, index) => {
//         console.log(`${index + 1}. ${option}`);
//     });

//     rl.question('Choose any option: ', (input) => {
//         const choice = parseInt(input);

//         switch (choice) {
//         case 1:
//             rl.question("\nAsk any general question:\n ",  (input) =>{
//                 const nl_prompt = input;
//                 main(nl_prompt, "general")
//                 .then(function(response){
//                     console.log(response);
//                     showMenu();
//                 }).catch((e)=>{
//                     console.log(e);
//                 })
//             });
//             break;
//         case 2:
//             console.log('SQL this:');
//             rl.question("\nEnter a natural language query:\n ",  (input) =>{
//                 const nl_prompt = input;
//                 main(nl_prompt, "sql")
//                 .then((response)=>{
//                     generateSql(response)
//                     .then((res)=>{
//                         console.log("\n",res);
//                         showMenu();
//                     }).catch((e)=>{
//                         console.log(e);
//                     })
//                 }).catch((e)=>{
//                     console.log(e);
//                 });
//             });
          
//             break;
//         case 3:
//             console.log('Goodbye!');
//             rl.close(); 
//             process.exit(0);
//             break;
//         default:
//             console.log('Invalid option. Please try again.');
//             showMenu(); 
//         }
//     });
// }
// showMenu();