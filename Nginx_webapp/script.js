// Load resume data
let resumeData = {};
fetch('resume.json')
    .then(response => response.json())
    .then(data => resumeData = data);

// Chatbot elements
const chatbot = document.getElementById('chatbot');
const toggleChat = document.getElementById('toggle-chat');
const closeChat = document.getElementById('close-chat');
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Toggle chatbot
toggleChat.addEventListener('click', () => chatbot.style.display = 'flex');
closeChat.addEventListener('click', () => chatbot.style.display = 'none');

// Send message
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

function sendMessage() {
    const message = userInput.value.trim();
    if (!message) return;
    
    // Add user message
    addMessage(message, 'user');
    userInput.value = '';
    
    // Bot response
    const response = getBotResponse(message.toLowerCase());
    setTimeout(() => addMessage(response, 'bot'), 500);
}

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('message', sender);
    div.textContent = `${sender === 'user' ? 'You: ' : 'Bot: '}${text}`;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(query) {
    if (!resumeData) return "Resume data loading...";
    
    // Simple keyword matching
    if (query.includes('summary') || query.includes('about')) {
        return resumeData.summary;
    } else if (query.includes('experience') || query.includes('work')) {
        return 'Experience: ' + resumeData.experience.join('; ');
    } else if (query.includes('education') || query.includes('degree')) {
        return 'Education: ' + resumeData.education;
    } else if (query.includes('skills') || query.includes('tech')) {
        return 'Skills: ' + resumeData.skills.join(', ');
    } else {
        return "I can answer about summary, experience, education, or skills. Ask something like 'What is your experience?'";
    }
}
