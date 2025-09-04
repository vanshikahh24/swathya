import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff, 
  Camera, 
  MessageSquare,
  Share,
  Settings,
  Users,
  Clock,
  User,
  Monitor
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

interface ChatMessage {
  id: string;
  sender: 'doctor' | 'patient';
  message: string;
  timestamp: Date;
}

interface VideoConsultationProps {
  appointmentId?: string;
  doctorName: string;
  patientName: string;
  onEndCall?: () => void;
  language: string;
}

export const VideoConsultation = ({ 
  appointmentId, 
  doctorName, 
  patientName, 
  onEndCall, 
  language 
}: VideoConsultationProps) => {
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isCallActive, setIsCallActive] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [callDuration, setCallDuration] = useState(0);
  const [connectionQuality, setConnectionQuality] = useState<'excellent' | 'good' | 'poor'>('good');
  
  const { toast } = useToast();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isCallActive) {
      timer = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isCallActive]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startCall = () => {
    setIsCallActive(true);
    toast({
      title: "Call Started",
      description: "Video consultation is now active",
    });
  };

  const endCall = () => {
    setIsCallActive(false);
    setCallDuration(0);
    onEndCall?.();
    toast({
      title: "Call Ended",
      description: "Video consultation has been terminated",
    });
  };

  const toggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
    toast({
      title: isVideoEnabled ? "Camera Off" : "Camera On",
      description: `Camera has been ${isVideoEnabled ? 'disabled' : 'enabled'}`,
    });
  };

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
    toast({
      title: isAudioEnabled ? "Microphone Off" : "Microphone On", 
      description: `Microphone has been ${isAudioEnabled ? 'muted' : 'unmuted'}`,
    });
  };

  const sendChatMessage = () => {
    if (!chatMessage.trim()) return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'patient', // This would be dynamic based on user role
      message: chatMessage,
      timestamp: new Date()
    };
    
    setChatHistory(prev => [...prev, newMessage]);
    setChatMessage("");
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'bg-success/10 text-success border-success/20';
      case 'good': return 'bg-warning/10 text-warning border-warning/20';
      case 'poor': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted/10 text-muted-foreground border-border';
    }
  };

  const text = {
    en: {
      waitingRoom: "Waiting Room",
      joiningCall: "Joining video consultation...",
      doctorWillJoin: "Your doctor will join shortly",
      startCall: "Start Consultation",
      endCall: "End Call",
      toggleCamera: "Toggle Camera",
      toggleMic: "Toggle Microphone",
      shareScreen: "Share Screen",
      chat: "Chat",
      settings: "Settings",
      connectionQuality: "Connection Quality",
      excellent: "Excellent",
      good: "Good", 
      poor: "Poor",
      typeMessage: "Type a message...",
      send: "Send",
      callDuration: "Call Duration",
      participants: "Participants"
    },
    hi: {
      waitingRoom: "प्रतीक्षा कक्ष",
      joiningCall: "वीडियो परामर्श में शामिल हो रहे हैं...",
      doctorWillJoin: "आपका डॉक्टर जल्दी शामिल होगा",
      startCall: "परामर्श शुरू करें",
      endCall: "कॉल समाप्त करें",
      toggleCamera: "कैमरा टॉगल करें",
      toggleMic: "माइक्रोफोन टॉगल करें",
      shareScreen: "स्क्रीन साझा करें",
      chat: "चैट",
      settings: "सेटिंग्स",
      connectionQuality: "कनेक्शन गुणवत्ता",
      excellent: "उत्कृष्ट",
      good: "अच्छा",
      poor: "खराब",
      typeMessage: "एक संदेश टाइप करें...",
      send: "भेजें",
      callDuration: "कॉल अवधि",
      participants: "प्रतिभागी"
    }
  };

  const t = text[language as keyof typeof text] || text.en;

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-primary-light rounded-full flex items-center justify-center">
                <Video className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground">
                  {isCallActive ? `${doctorName} • ${patientName}` : t.waitingRoom}
                </h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  {isCallActive ? (
                    <>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {t.callDuration}: {formatDuration(callDuration)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        2 {t.participants}
                      </div>
                    </>
                  ) : (
                    <span>{t.joiningCall}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className={getQualityColor(connectionQuality)}>
              {connectionQuality === 'excellent' ? t.excellent :
               connectionQuality === 'good' ? t.good : t.poor}
            </Badge>
            <Button variant="outline" size="sm" onClick={() => setShowChat(!showChat)}>
              <MessageSquare className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Video Area */}
      <div className="flex-1 flex">
        {/* Video Section */}
        <div className="flex-1 relative bg-muted/20">
          {/* Doctor Video (Main) */}
          <div className="w-full h-full bg-gradient-to-br from-muted via-muted/50 to-background flex items-center justify-center">
            {isCallActive ? (
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-r from-secondary to-secondary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-16 h-16 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-2">{doctorName}</h3>
                <p className="text-muted-foreground">Video consultation active</p>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                  <Clock className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{t.waitingRoom}</h3>
                <p className="text-muted-foreground">{t.doctorWillJoin}</p>
              </div>
            )}
          </div>

          {/* Patient Video (Picture-in-Picture) */}
          {isCallActive && (
            <div className="absolute bottom-4 right-4 w-48 h-36 bg-card border border-border rounded-lg overflow-hidden shadow-lg">
              <div className="w-full h-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center relative">
                {isVideoEnabled ? (
                  <div className="text-center">
                    <User className="w-12 h-12 text-white mb-2" />
                    <p className="text-white text-sm font-medium">{patientName}</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <VideoOff className="w-12 h-12 text-white mb-2" />
                    <p className="text-white text-xs">Camera Off</p>
                  </div>
                )}
                {!isAudioEnabled && (
                  <div className="absolute top-2 left-2 bg-destructive rounded-full p-1">
                    <MicOff className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Chat Sidebar */}
        {showChat && (
          <div className="w-80 bg-card border-l border-border flex flex-col">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold text-foreground">{t.chat}</h3>
            </div>
            
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-3">
                {chatHistory.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'patient' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-lg ${
                      msg.sender === 'patient' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-foreground'
                    }`}>
                      <p className="text-sm">{msg.message}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <Input
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                  placeholder={t.typeMessage}
                  className="flex-1"
                />
                <Button variant="medical" size="sm" onClick={sendChatMessage}>
                  {t.send}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="bg-card border-t border-border p-6">
        <div className="flex items-center justify-center gap-4">
          <Button
            variant={isAudioEnabled ? "outline" : "destructive"}
            size="lg"
            onClick={toggleAudio}
            className="rounded-full w-14 h-14"
          >
            {isAudioEnabled ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </Button>
          
          <Button
            variant={isVideoEnabled ? "outline" : "destructive"}
            size="lg"
            onClick={toggleVideo}
            className="rounded-full w-14 h-14"
          >
            {isVideoEnabled ? <Camera className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </Button>
          
          {isCallActive ? (
            <Button
              variant="emergency"
              size="lg"
              onClick={endCall}
              className="rounded-full w-14 h-14"
            >
              <PhoneOff className="w-6 h-6" />
            </Button>
          ) : (
            <Button
              variant="success"
              size="lg"
              onClick={startCall}
              className="rounded-full w-14 h-14"
            >
              <Phone className="w-6 h-6" />
            </Button>
          )}
          
          <Button
            variant="outline"
            size="lg"
            className="rounded-full w-14 h-14"
          >
            <Share className="w-6 h-6" />
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            className="rounded-full w-14 h-14"
          >
            <Monitor className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
};