/* 
  Mad Lib Starter (Beginner JS)

  GOAL:
  - Ask the user for several words using prompt()
  - Save each answer in a variable (use let or const)
  - Build a story string using a template literal (backticks) with ${variableName}
  - Put the finished story into the page by setting innerHTML on the element with id "madlib-output"

  IMPORTANT:
  - Do NOT use if/else or any other advanced JS yet.
  - Only variables, prompt(), strings, and innerHTML.
  - Write your own prompts and story!
*/


let schoolWeather = prompt("Adjective describing weather");
let city = prompt("Name a city");
let state = prompt("Name a state");
let birdAction = prompt("Verb ending with ing");
let person = prompt("Name a person");
let personAction = prompt("Name a verb ending with ing");
let everyAction = prompt("Verb");
let villainName = prompt("Name a person");
let sillyVerb1 = prompt("Verb in past tense");
let object = prompt("Name an object");
let sillyVerb2 = prompt("Verb in past tense");
let verb = prompt("Verb");



 let story = `It was a ${schoolWeather} day in ${city}, ${state}. The birds were ${birdAction} and ${person} was ${personAction}. 
Everyone was ${everyAction} until ${villainName} came along. ${villainName} was the clumsiest kid in town. 
First, ${villainName} ${sillyVerb1} on a ${object}, then, ${sillyVerb2} down the stairs. 
After that. the whole school ${verb} at him for the rest of the day`; 



 document.getElementById("madlib-output").innerHTML =story ;

/* 4) OPTIONAL POLISH
   - Add a title or intro line at the top of your story (still using the same innerHTML).
   - Use <br> tags inside your story string to control line breaks if you want multiple lines.
   - Keep your variable names, prompts, and story grammar consistent.
*/

/* 5) RUBRIC REMINDER (quick checklist)
   - Prompts: You ask for all required words with clear messages.
   - Variables: You use let/const with meaningful names.
   - Template Literals: You use backticks and ${} correctly.
   - Display: The story shows up clearly in #madlib-output.
   - Bootstrap: Don’t remove the .row/.col structure in index.html.
   - Comments: Explain each step in your code.
   - GitHub: Commit often with clear messages; publish on GitHub Pages.
*/
