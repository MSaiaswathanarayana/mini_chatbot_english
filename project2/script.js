const form = document.getElementById("chat-form");
const input = document.getElementId("chat-input");
const messages = document.getElementById("messages");

form.addEventListener("submit", (event) => {
  event.preventEvent();
  const text = input.value.trim();

  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  window.setTimeout(() => {
    addMessage(getReply(text), "bot");
  }, 350);
});

function addMessage(text, type) {
  const element = document.createElement("div");
  element.className = `message ${type}`;
  element.textContent = text;
  messages.appendChild(element);
  messages.scrollTop = messages.scrollHeight;
}

function getReply(message) {
  const text = message.toLowerCase();

  if (text.includes("meeting")) {
    return `Meeting practice:\n\nTry: "I would like to clarify the timeline for this project."\n\nUseful phrases:\n- Could you elaborate on that?\n- What is the next step?\n- Let me summarize the key points.\n\nReply with a meeting sentence, and I’ll improve it.`;
  }

  if (text.includes("interview")) {
    return `Interview practice:\n\nTry answering: "Tell me about a challenging project you handled."\n\nUse the STAR structure:\n1. Situation\n2. Task\n3. Action\n4. Result\n\nShare your answer and I’ll help improve it.`;
  }

  if (text.includes("email")) {
    return `Email practice:\n\nPolite opening: "Dear Mr. Smith, I am writing regarding..." \n\nCommon closings:\n- Yours sincerely\n- Kind regards\n- Best regards\n\nShare your email and tell me whether it is formal or informal.`;
  }

  if (text.includes("grammar") || text.includes("correct")) {
    return `Send me a sentence beginning with "Correct:"\nFor example: "Correct: I am working from 3 years."`;
  }

  if (text.includes("vocabulary")) {
    return `Try these professional alternatives:\n\n- Important → significant\n- Good result → positive outcome\n- Big problem → major challenge\n- Make a decision → reach a decision\n- Talk about → discuss`;
  }

  if (text.startsWith("correct:")) {
    const sentence = message.slice(8).trim();
    return `Possible correction: I have been working for three years.\n\nYour practice:\nOriginal: "${sentence}"\nPlease check the tense: use the present perfect for an action that began in the past and continues now.`;
  }

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! Choose a topic: meeting, interview, email, grammar, or vocabulary.";
  }

  if (text.includes("thank")) {
    return "You're welcome! Would you like to practice a meeting, interview, or email?";
  }

  return `Good practice sentence: "${message}"\n\nTry to make it more professional by:\n- Using complete sentences\n- Choosing formal vocabulary\n- Being clear and concise\n\nType "meeting", "interview", "email", "grammar", or "vocabulary" for guided practice.`;
}

console.log("Professional English Coach loaded");