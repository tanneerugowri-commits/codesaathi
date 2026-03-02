const express = require('express');
const router = express.Router();

function buildFallbackResponse(message) {
    const lowerMsg = message.toLowerCase();

    if (lowerMsg.includes('loop')) {
        return "Loops help you repeat code! A `for` loop is great when you know how many times to repeat something, and a `while` loop is better when you want to keep going until a condition changes.";
    }
    if (lowerMsg.includes('pointer')) {
        return "Think of a pointer as a treasure map \uD83D\uDDFA\uFE0F. Instead of holding the treasure (value) itself, it holds the address of where the treasure is buried in memory.";
    }
    if (lowerMsg.includes('variable')) {
        return "A variable is like a labeled box where you can store information. When you want to use that info later, you just ask for it by the box's label.";
    }
    if (lowerMsg.includes('error') || lowerMsg.includes('syntax')) {
        return "Errors are just your computer's way of saying it's confused! Take a deep breath, read what the error says carefully, and check for missing semicolons, brackets, or typos.";
    }
    if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        return "Hello there! I'm Saathi, your Mini Code Mentor. What concept or bug can I help you understand today?";
    }

    return "That's an interesting question! I'm Saathi, your code mentor. I specialize in explaining basics like loops, variables, pointers, and fixing errors. Could you ask me about one of those?";
}

router.post('/chat', (req, res) => {
    const { message } = req.body;
    if (!message) {
        return res.status(400).json({ reply: "Please send a message." });
    }

    // Artificial AI delay
    setTimeout(() => {
        const reply = buildFallbackResponse(message);
        res.json({ reply });
    }, 1000);
});

module.exports = router;
