# AI Chatbot Website

A modern, responsive website featuring an AI chatbot interface with sign-in and sign-up functionality.

## Features

- **Modern UI/UX**: Beautiful gradient design with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Interactive Chat Interface**: Real-time chat with AI responses
- **Authentication System**: Sign-in and sign-up modals with form validation
- **Notification System**: Success and error notifications
- **Smooth Animations**: CSS animations and transitions throughout

## Files Structure

```
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## How to Use

1. **Open the Website**: Simply open `index.html` in your web browser
2. **Sign Up/Sign In**: Click the "Sign Up" or "Sign In" buttons in the header
3. **Start Chatting**: Click the "Start Chatting" button to open the chat interface
4. **Send Messages**: Type your message and press Enter or click the send button
5. **Explore Features**: Scroll down to see the features section

## Features Explained

### Authentication
- **Sign Up**: Create a new account with name, email, and password
- **Sign In**: Log in with existing credentials
- **Form Validation**: Password confirmation and minimum length requirements
- **Success Notifications**: Visual feedback for successful actions

### Chat Interface
- **Real-time Messaging**: Send messages and receive AI responses
- **Message History**: View all conversation history
- **Auto-scroll**: Automatically scrolls to the latest message
- **Responsive Design**: Works on all screen sizes

### AI Responses
The chatbot provides intelligent responses based on:
- Greetings (hello, hi)
- Questions about well-being
- Thank you messages
- Goodbye messages
- Help requests
- Time and date queries
- Random contextual responses

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Interactive functionality and DOM manipulation
- **Font Awesome**: Icons for better visual experience

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

### Responsive Breakpoints
- Desktop: 1200px and above
- Tablet: 768px - 1199px
- Mobile: 480px - 767px
- Small Mobile: Below 480px

## Customization

### Colors
The main color scheme uses a purple gradient. You can modify the colors in `styles.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### AI Responses
To customize AI responses, edit the `generateAIResponse()` function in `script.js`.

### Styling
All styles are in `styles.css` and can be easily modified to match your brand colors and preferences.

## Future Enhancements

Potential improvements for this website:
- Backend integration for real authentication
- Database storage for chat history
- Real AI integration (OpenAI, etc.)
- User profiles and settings
- File upload capabilities
- Voice chat functionality
- Multi-language support

## License

This project is open source and available under the MIT License.

## Support

If you have any questions or need help with customization, feel free to ask!
