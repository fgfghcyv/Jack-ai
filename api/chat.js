// ระบบจัดการแชท JACK AI
const chatSystem = {
    messages: [],
    
    addMessage: function(sender, text) {
        this.messages.push({
            sender: sender,
            text: text,
            time: new Date().toLocaleTimeString()
        });
        return this.messages[this.messages.length - 1];
    },
    
    getResponse: function(userMessage) {
        const responses = [
            "ฉันเข้าใจแล้วครับ! มีอะไรอยากคุยอีกไหมครับ?",
            "น่าสนใจมากครับ เล่าต่อได้เลยนะครับ",
            "ขอบคุณที่แชร์ให้ผมฟังนะครับ 😊",
            "ผมกำลังฟังคุณอยู่ครับ มีอะไรจะบอกไหมครับ?",
            "งั้นเรามาสนุกกับการคุยกันต่อเถอะครับ!"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }
};

console.log("✅ ระบบ JACK AI พร้อมใช้งานแล้ว!");
