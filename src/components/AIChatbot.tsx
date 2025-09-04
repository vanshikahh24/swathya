import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Bot, Send, Mic, MicOff, User } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

interface AIChatbotProps {
  language: string;
}

export const AIChatbot = ({ language }: AIChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: language === 'hi' 
        ? 'नमस्ते! मैं आपका स्वास्थ्य सहायक हूं। मैं आपके लक्षणों की जांच में मदद कर सकता हूं। आप कैसा महसूस कर रहे हैं?'
        : 'Hello! I\'m your health assistant. I can help check your symptoms. How are you feeling today?',
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isListening, setIsListening] = useState(false);

  const aiResponses = {
    en: {
      fever: "I understand you have a fever. This could indicate an infection. Please measure your temperature and consider consulting a doctor if it's above 100.4°F (38°C).",
      headache: "Headaches can have various causes. Try resting in a dark room, staying hydrated, and consider over-the-counter pain relievers. If severe or persistent, please consult a doctor.",
      cough: "A cough could be due to various reasons including cold, flu, or allergies. If it persists for more than a week or comes with blood, please see a healthcare provider immediately.",
      default: "I understand your concern. For accurate diagnosis, I recommend consulting with one of our doctors through video call. Would you like me to help you book an appointment?"
    },
    hi: {
      fever: "मैं समझता हूं कि आपको बुखार है। यह संक्रमण का संकेत हो सकता है। कृपया अपना तापमान मापें और यदि यह 100.4°F (38°C) से अधिक है तो डॉक्टर से सलाह लें।",
      headache: "सिरदर्द के कई कारण हो सकते हैं। अंधेरे कमरे में आराम करें, पानी पिएं, और दर्द निवारक दवा ले सकते हैं। यदि गंभीर है तो डॉक्टर से मिलें।",
      cough: "खांसी के कई कारण हो सकते हैं जैसे सर्दी, फ्लू या एलर्जी। यदि एक सप्ताह से अधिक समय तक रहे या खून आए तो तुरंत डॉक्टर से मिलें।",
      default: "मैं आपकी चिंता समझता हूं। सटीक निदान के लिए, मैं वीडियो कॉल के माध्यम से हमारे डॉक्टरों से सलाह लेने की सलाह देता हूं। क्या आप अपॉइंटमेंट बुक करना चाहेंगे?"
    }
  };

  const getAIResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase();
    const responses = aiResponses[language as keyof typeof aiResponses] || aiResponses.en;
    
    if (lowerMessage.includes('fever') || lowerMessage.includes('बुखार')) {
      return responses.fever;
    } else if (lowerMessage.includes('headache') || lowerMessage.includes('सिरदर्द')) {
      return responses.headache;
    } else if (lowerMessage.includes('cough') || lowerMessage.includes('खांसी')) {
      return responses.cough;
    }
    
    return responses.default;
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    
    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputMessage),
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);

    setInputMessage('');
  };

  const toggleVoice = () => {
    setIsListening(!isListening);
    // Here you would implement actual speech recognition
    console.log(isListening ? 'Stopping voice input' : 'Starting voice input');
  };

  return (
    <Card className="medical-card h-[600px] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-border">
        <div className="w-10 h-10 bg-gradient-to-r from-secondary to-secondary-light rounded-full flex items-center justify-center">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">AI Health Assistant</h3>
          <p className="text-sm text-muted-foreground">
            {language === 'hi' ? 'लक्षण जांचकर्ता' : 'Symptom Checker'}
          </p>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${message.isBot ? '' : 'flex-row-reverse'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.isBot 
                  ? 'bg-gradient-to-r from-secondary to-secondary-light' 
                  : 'bg-gradient-to-r from-primary to-primary-light'
              }`}>
                {message.isBot ? (
                  <Bot className="w-4 h-4 text-white" />
                ) : (
                  <User className="w-4 h-4 text-white" />
                )}
              </div>
              
              <div className={`max-w-[80%] p-3 rounded-lg ${
                message.isBot 
                  ? 'bg-muted text-foreground' 
                  : 'bg-gradient-to-r from-primary to-primary-light text-primary-foreground'
              }`}>
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2">
          <Button
            variant={isListening ? "emergency" : "outline"}
            size="icon"
            onClick={toggleVoice}
            className="flex-shrink-0"
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </Button>
          
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder={
              language === 'hi' 
                ? 'अपने लक्षण बताएं...' 
                : 'Describe your symptoms...'
            }
            className="flex-1"
          />
          
          <Button variant="medical" size="icon" onClick={sendMessage}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};