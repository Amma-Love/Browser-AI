const output = document.getElementById("output");
const input = document.getElementById("input");
const fastBtn = document.getElementById("fastBtn");

// Load knowledge base from JSON file
let knowledge = {};

// Fetch knowledge.json on page load
fetch('knowledge.json')
  .then(response => response.json())
  .then(data => {
    knowledge = data;
    console.log('Knowledge base loaded successfully');
  })
  .catch(error => {
    console.error('Error loading knowledge base:', error);
    output.textContent = 'Error loading knowledge base.';
  });

// Fast AI button click
fastBtn.onclick = () => {
  const question = input.value.toLowerCase().trim();
  if (!question) return;

  output.textContent = "Searching answer…";

  // Check knowledge base
  if (knowledge[question]) {
    output.textContent = knowledge[question];
  } else {
    output.textContent = "Sorry, I don't know this answer yet. Try Advanced AI.";
  }
};