const pool = require("./dbconn");
// const {GoogleGenAI} = require("@google/genai");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const axios = require('axios');
const readline = require('readline');

const GEMINI_API_KEY = "";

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
