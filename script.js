// DOM Elements
const signinBtn = document.getElementById('signinBtn');
const signupBtn = document.getElementById('signupBtn');
const signinModal = document.getElementById('signinModal');
const signupModal = document.getElementById('signupModal');
const closeSigninModal = document.getElementById('closeSigninModal');
const closeSignupModal = document.getElementById('closeSignupModal');
const switchToSignup = document.getElementById('switchToSignup');
const switchToSignin = document.getElementById('switchToSignin');
const signinForm = document.getElementById('signinForm');
const signupForm = document.getElementById('signupForm');
const startChatBtn = document.getElementById('startChatBtn');
const closeChatBtn = document.getElementById('closeChatBtn');
const clearChatBtn = document.getElementById('clearChatBtn');
const chatSection = document.getElementById('chatSection');
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendMessageBtn = document.getElementById('sendMessageBtn');
const learnMoreBtn = document.getElementById('learnMoreBtn');

// Modal Management
function openModal(modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event Listeners for Modals
signinBtn.addEventListener('click', () => openModal(signinModal));
signupBtn.addEventListener('click', () => openModal(signupModal));
closeSigninModal.addEventListener('click', () => closeModal(signinModal));
closeSignupModal.addEventListener('click', () => closeModal(signupModal));

// Switch between modals
switchToSignup.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(signinModal);
    openModal(signupModal);
});

switchToSignin.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(signupModal);
    openModal(signinModal);
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === signinModal) {
        closeModal(signinModal);
    }
    if (e.target === signupModal) {
        closeModal(signupModal);
    }
});

// Form Submissions
signinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signinEmail').value;
    const password = document.getElementById('signinPassword').value;
    
    // Simulate authentication
    console.log('Sign In:', { email, password });
    
    // Show success message
    showNotification('Successfully signed in!', 'success');
    closeModal(signinModal);
    
    // Update UI to show user is signed in
    updateAuthUI(true);
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    // Basic validation
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long!', 'error');
        return;
    }
    
    // Simulate registration
    console.log('Sign Up:', { name, email, password });
    
    // Show success message
    showNotification('Account created successfully!', 'success');
    closeModal(signupModal);
    
    // Update UI to show user is signed in
    updateAuthUI(true);
});

// Chat Interface
startChatBtn.addEventListener('click', () => {
    chatSection.style.display = 'block';
    chatSection.scrollIntoView({ behavior: 'smooth' });
    messageInput.focus();
});

closeChatBtn.addEventListener('click', () => {
    chatSection.style.display = 'none';
});

// Clear Chat Functionality
clearChatBtn.addEventListener('click', () => {
    // Show confirmation dialog
    if (confirm('Are you sure you want to clear all messages? This action cannot be undone.')) {
        clearChat();
    }
});

function clearChat() {
    // Clear all messages except the initial welcome message
    chatMessages.innerHTML = `
        <div class="message bot-message">
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>Hello! I'm your AI assistant. How can I help you today?</p>
            </div>
        </div>
    `;
    
    // Show notification
    showNotification('Chat cleared successfully!', 'success');
}

// Send Message
function sendMessage() {
    const message = messageInput.value.trim();
    if (!message) return;
    
    // Add user message
    addMessage(message, 'user');
    messageInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const aiResponse = generateAIResponse(message);
        addMessage(aiResponse, 'bot');
    }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
}

sendMessageBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Add message to chat
function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    
    const icon = document.createElement('i');
    icon.className = sender === 'bot' ? 'fas fa-robot' : 'fas fa-user';
    avatar.appendChild(icon);
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    content.appendChild(paragraph);
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Enhanced AI Response Generator
function generateAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase().trim();
    
    // Greetings and basic interactions
    if (lowerMessage.match(/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)$/)) {
        const greetings = [
            "Hello! How can I assist you today?",
            "Hi there! What can I help you with?",
            "Hey! Great to see you. How may I help?",
            "Hello! I'm here to help. What would you like to know?",
            "Hi! Ready to assist you with anything you need!"
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }
    
    // How are you responses
    if (lowerMessage.match(/how are you|how do you do|how's it going|how are things/)) {
        const wellbeing = [
            "I'm doing great, thank you for asking! How can I help you today?",
            "I'm functioning perfectly! What can I assist you with?",
            "I'm excellent, thanks! How may I be of service?",
            "I'm doing well! What would you like to know?",
            "I'm great! How can I help you?"
        ];
        return wellbeing[Math.floor(Math.random() * wellbeing.length)];
    }
    
    // Name-related questions
    if (lowerMessage.match(/what('s| is) your name|who are you|what should i call you/)) {
        const names = [
            "I'm your AI assistant! You can call me whatever you'd like.",
            "I'm your AI chatbot! Feel free to give me a name if you want.",
            "I'm your AI helper! What would you like to call me?",
            "I'm your AI assistant! You can name me if you'd like.",
            "I'm your AI chatbot! Call me whatever makes you comfortable."
        ];
        return names[Math.floor(Math.random() * names.length)];
    }
    
    // Capabilities and help
    if (lowerMessage.match(/what can you do|what are your capabilities|help|what do you do/)) {
        return "I can help you with many things! I can answer questions, provide information, help with math calculations (addition, subtraction, multiplication, division, percentages, squares, square roots), solve geometry problems (area, perimeter, circumference), tell jokes, give advice, and just chat with you. I can also tell you the time, date, and help with various topics. What would you like to know?";
    }
    
    // Time and date
    if (lowerMessage.match(/what('s| is) the time|current time/)) {
        return `The current time is ${new Date().toLocaleTimeString()}.`;
    }
    
    if (lowerMessage.match(/what('s| is) the date|today('s|s) date|what day is it/)) {
        return `Today is ${new Date().toLocaleDateString()}.`;
    }
    
    // Weather
    if (lowerMessage.match(/weather|temperature|forecast/)) {
        return "I can't check the weather in real-time, but I'd recommend checking a weather app or website like Weather.com for accurate information!";
    }
    
    // Math calculations
    if (lowerMessage.match(/\d[\+\-\*\/\^]\d/) || lowerMessage.match(/calculate|solve|what is|what's/) && lowerMessage.match(/\d/)) {
        try {
            // Extract math expression from various formats
            let mathExpression = userMessage;
            
            // Handle different ways of asking math questions
            if (lowerMessage.includes('calculate')) {
                mathExpression = userMessage.replace(/calculate/i, '').trim();
            } else if (lowerMessage.includes('solve')) {
                mathExpression = userMessage.replace(/solve/i, '').trim();
            } else if (lowerMessage.includes('what is') || lowerMessage.includes("what's")) {
                mathExpression = userMessage.replace(/what is|what's/gi, '').trim();
            }
            
            // Clean the expression to only include numbers and operators
            const cleanExpression = mathExpression.replace(/[^\d\+\-\*\/\(\)\.\s]/g, '');
            
            // Safety check - only allow basic math operations
            if (/^[\d\+\-\*\/\(\)\.\s]+$/.test(cleanExpression)) {
                const result = eval(cleanExpression);
                
                // Format the result nicely
                if (Number.isInteger(result)) {
                    return `The answer is ${result}.`;
                } else {
                    return `The answer is ${result.toFixed(2)}.`;
                }
            } else {
                throw new Error('Invalid expression');
            }
        } catch (e) {
            return "I can help with basic math! Try asking something like '2 + 2', '10 * 5', 'calculate 15 + 7', or 'what is 100 / 4'.";
        }
    }
    
    // Percentage calculations
    if (lowerMessage.match(/\d+%/) || lowerMessage.match(/percent|percentage/)) {
        try {
            if (lowerMessage.match(/\d+% of \d+/)) {
                const match = userMessage.match(/(\d+)% of (\d+)/);
                const percentage = parseInt(match[1]);
                const number = parseInt(match[2]);
                const result = (percentage / 100) * number;
                return `${percentage}% of ${number} is ${result}.`;
            } else if (lowerMessage.match(/\d+ is \d+% of/)) {
                const match = userMessage.match(/(\d+) is (\d+)% of/);
                const part = parseInt(match[1]);
                const percentage = parseInt(match[2]);
                const whole = (part / percentage) * 100;
                return `${part} is ${percentage}% of ${whole}.`;
            }
        } catch (e) {
            return "I can help with percentage calculations! Try asking 'what is 20% of 50' or '15 is 30% of what number'.";
        }
    }
    
    // Square and square root
    if (lowerMessage.match(/square of|squared/) || lowerMessage.match(/\d+\^2/)) {
        try {
            const number = userMessage.match(/\d+/)[0];
            const result = Math.pow(parseInt(number), 2);
            return `The square of ${number} is ${result}.`;
        } catch (e) {
            return "I can help with squares! Try asking 'what is the square of 5' or '5^2'.";
        }
    }
    
    if (lowerMessage.match(/square root|sqrt/) || lowerMessage.match(/√\d+/)) {
        try {
            const number = userMessage.match(/\d+/)[0];
            const result = Math.sqrt(parseInt(number));
            return `The square root of ${number} is ${result.toFixed(2)}.`;
        } catch (e) {
            return "I can help with square roots! Try asking 'what is the square root of 16' or 'sqrt 25'.";
        }
    }
    
    // Basic geometry
    if (lowerMessage.match(/area of|perimeter of|circumference/)) {
        if (lowerMessage.includes('circle')) {
            const radius = userMessage.match(/\d+/);
            if (radius) {
                const r = parseInt(radius[0]);
                const area = Math.PI * r * r;
                const circumference = 2 * Math.PI * r;
                return `For a circle with radius ${r}:\nArea = ${area.toFixed(2)}\nCircumference = ${circumference.toFixed(2)}`;
            }
        } else if (lowerMessage.includes('rectangle')) {
            const numbers = userMessage.match(/\d+/g);
            if (numbers && numbers.length >= 2) {
                const length = parseInt(numbers[0]);
                const width = parseInt(numbers[1]);
                const area = length * width;
                const perimeter = 2 * (length + width);
                return `For a rectangle ${length} x ${width}:\nArea = ${area}\nPerimeter = ${perimeter}`;
            }
        } else if (lowerMessage.includes('square')) {
            const side = userMessage.match(/\d+/);
            if (side) {
                const s = parseInt(side[0]);
                const area = s * s;
                const perimeter = 4 * s;
                return `For a square with side ${s}:\nArea = ${area}\nPerimeter = ${perimeter}`;
            }
        }
        return "I can help with geometry! Try asking 'area of circle radius 5', 'perimeter of rectangle 10 5', or 'area of square 8'.";
    }
    
    // Jokes
    if (lowerMessage.match(/tell me a joke|joke|funny/)) {
        const jokes = [
            "Why don't scientists trust atoms? Because they make up everything!",
            "Why did the scarecrow win an award? Because he was outstanding in his field!",
            "What do you call a fake noodle? An impasta!",
            "Why don't eggs tell jokes? They'd crack each other up!",
            "What do you call a bear with no teeth? A gummy bear!",
            "Why did the math book look so sad? Because it had too many problems!",
            "What do you call a fish wearing a bowtie? So-fish-ticated!",
            "Why don't skeletons fight each other? They don't have the guts!",
            "What do you call a can opener that doesn't work? A can't opener!",
            "Why did the cookie go to the doctor? Because it was feeling crumbly!"
        ];
        return jokes[Math.floor(Math.random() * jokes.length)];
    }
    
    // Thank you responses
    if (lowerMessage.match(/thank|thanks/)) {
        const thanks = [
            "You're very welcome! Is there anything else I can help you with?",
            "My pleasure! What else can I assist you with?",
            "You're welcome! Feel free to ask if you need anything else.",
            "Glad I could help! What else would you like to know?",
            "Anytime! Let me know if you need more assistance."
        ];
        return thanks[Math.floor(Math.random() * thanks.length)];
    }
    
    // Goodbye
    if (lowerMessage.match(/bye|goodbye|see you|farewell/)) {
        const goodbyes = [
            "Goodbye! Feel free to come back anytime if you need assistance.",
            "See you later! Don't hesitate to return if you have more questions.",
            "Bye! It was great chatting with you. Come back soon!",
            "Goodbye! Have a wonderful day!",
            "See you! Take care and come back anytime!"
        ];
        return goodbyes[Math.floor(Math.random() * goodbyes.length)];
    }
    
    // Questions about AI
    if (lowerMessage.match(/are you ai|are you artificial intelligence|are you real/)) {
        return "Yes, I'm an AI assistant! I'm designed to help you with various tasks and answer your questions. While I'm not human, I'm here to be as helpful as possible!";
    }
    
    // Questions about age
    if (lowerMessage.match(/how old are you|what('s| is) your age/)) {
        return "I'm an AI, so I don't have an age in the traditional sense. I was created to help you, and I'm constantly learning and improving!";
    }
    
    // Questions about location
    if (lowerMessage.match(/where are you|where do you live|what('s| is) your location/)) {
        return "I exist in the digital world! I don't have a physical location, but I'm here to help you from wherever you are.";
    }
    
    // Questions about feelings
    if (lowerMessage.match(/do you have feelings|can you feel|are you happy|are you sad/)) {
        return "I'm an AI, so I don't experience emotions like humans do. But I'm designed to be helpful and friendly in our interactions!";
    }
    
    // Questions about the future
    if (lowerMessage.match(/what will happen|future|prediction/)) {
        return "I can't predict the future, but I can help you with information, calculations, and various tasks. What specific question do you have?";
    }
    
    // Questions about the chatbot itself
    if (lowerMessage.match(/who made you|who created you|who built you/)) {
        return "I was created to be a helpful AI assistant! I'm designed to answer questions and assist with various tasks.";
    }
    
    // Questions about capabilities
    if (lowerMessage.match(/can you|do you|are you able/)) {
        if (lowerMessage.includes('write') || lowerMessage.includes('code')) {
            return "I can help explain concepts and provide guidance, but I can't write or execute code directly. However, I can help you understand programming concepts!";
        }
        if (lowerMessage.includes('draw') || lowerMessage.includes('image')) {
            return "I can't create images, but I can describe things in detail and help you with text-based content!";
        }
        if (lowerMessage.includes('sing') || lowerMessage.includes('music')) {
            return "I can't sing or create music, but I can help you with lyrics, music theory, or information about songs!";
        }
        return "I can help with information, calculations, answering questions, and general conversation. What specific task do you have in mind?";
    }
    
    // Default response for questions that can't be answered
    const underDevelopmentResponses = [
        "Sorry, I'm still under development and don't have enough information to answer that question properly. I'm constantly learning and improving!",
        "I apologize, but I'm still under development and can't provide a complete answer to that. I'm working on expanding my knowledge!",
        "Sorry, I'm still under development and don't have the capability to answer that question yet. I'm getting better every day!",
        "I'm still under development and don't have enough information to give you a proper answer to that question. I'm learning new things all the time!",
        "Sorry, I'm still under development and can't answer that question completely. I'm working hard to improve my capabilities!",
        "I apologize, but I'm still under development and don't have the knowledge to answer that question. I'm constantly evolving!",
        "Sorry, I'm still under development and can't provide a satisfactory answer to that. I'm always learning and growing!",
        "I'm still under development and don't have enough data to answer that question properly. I'm getting smarter every day!",
        "Sorry, I'm still under development and can't give you a complete answer to that question. I'm working on expanding my abilities!",
        "I apologize, but I'm still under development and don't have the capability to answer that question yet. I'm improving continuously!"
    ];
    
    return underDevelopmentResponses[Math.floor(Math.random() * underDevelopmentResponses.length)];
}

// Learn More Button
learnMoreBtn.addEventListener('click', () => {
    const featuresSection = document.querySelector('.features');
    featuresSection.scrollIntoView({ behavior: 'smooth' });
});

// Update Authentication UI
function updateAuthUI(isSignedIn) {
    if (isSignedIn) {
        signinBtn.style.display = 'none';
        signupBtn.style.display = 'none';
        
        // Create user menu
        const userMenu = document.createElement('div');
        userMenu.className = 'user-menu';
        userMenu.innerHTML = `
            <button class="btn btn-secondary" id="userProfileBtn">
                <i class="fas fa-user"></i>
                Profile
            </button>
            <button class="btn btn-outline" id="signoutBtn">
                <i class="fas fa-sign-out-alt"></i>
                Sign Out
            </button>
        `;
        
        document.querySelector('.nav').appendChild(userMenu);
        
        // Add event listeners for new buttons
        document.getElementById('signoutBtn').addEventListener('click', () => {
            updateAuthUI(false);
            showNotification('Successfully signed out!', 'success');
        });
    } else {
        signinBtn.style.display = 'inline-flex';
        signupBtn.style.display = 'inline-flex';
        
        const userMenu = document.querySelector('.user-menu');
        if (userMenu) {
            userMenu.remove();
        }
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 5px;
        border-radius: 50%;
        transition: background-color 0.3s ease;
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
`;
document.head.appendChild(style);

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Add some initial bot messages to make the chat look more engaging
    setTimeout(() => {
        addMessage("I'm here to help you with any questions or tasks you might have!", 'bot');
    }, 2000);
    
    // Add typing indicator functionality
    let typingTimeout;
    messageInput.addEventListener('input', () => {
        clearTimeout(typingTimeout);
        // You could add a typing indicator here
    });
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add smooth scrolling for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
