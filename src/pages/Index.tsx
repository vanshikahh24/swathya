import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TelemedicineHeader } from "@/components/TelemedicineHeader";
import { LoginForm } from "@/components/LoginForm";
import { AIChatbot } from "@/components/AIChatbot";
import { AppointmentBooking } from "@/components/AppointmentBooking";
import { EmergencySOS } from "@/components/EmergencySOS";
import { HealthRecords } from "@/components/HealthRecords";
import { PharmacyIntegration } from "@/components/PharmacyIntegration";
import { AdminDashboard } from "@/components/AdminDashboard";
import { VideoConsultation } from "@/components/VideoConsultation";
import { ProfileMenu } from "@/components/ProfileMenu";
import { 
  AlertTriangle, 
  Bot, 
  Calendar, 
  FileText, 
  Heart, 
  Shield, 
  Pill, 
  BarChart3,
  Video,
  Users,
  Activity,
  MapPin,
  Phone,
  Stethoscope,
  Clock
} from "lucide-react";

const Index = () => {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [showEmergency, setShowEmergency] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showVideoCall, setShowVideoCall] = useState(false);

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
    setActiveTab('dashboard');
  };

  const handleLanguageChange = (lang: string) => {
    setCurrentLanguage(lang);
  };

  const startVideoCall = () => {
    setShowVideoCall(true);
  };

  const endVideoCall = () => {
    setShowVideoCall(false);
  };

  const renderMainContent = () => {
    if (!selectedRole) {
      return (
        <div className="py-16">
          <LoginForm onLogin={handleRoleSelect} language={currentLanguage} />
        </div>
      );
    }

    if (showVideoCall) {
      return (
        <VideoConsultation
          appointmentId="123"
          doctorName="Dr. Priya Sharma"
          patientName="Patient Name"
          onEndCall={endVideoCall}
          language={currentLanguage}
        />
      );
    }

    switch (activeTab) {
      case 'chatbot':
        return (
          <div className="py-8">
            <AIChatbot language={currentLanguage} />
          </div>
        );
      case 'appointments':
        return (
          <div className="py-8">
            <AppointmentBooking language={currentLanguage} />
          </div>
        );
      case 'records':
        return (
          <HealthRecords language={currentLanguage} userRole={selectedRole} />
        );
      case 'pharmacy':
        return (
          <PharmacyIntegration language={currentLanguage} userRole={selectedRole} />
        );
      case 'analytics':
        return (
          <AdminDashboard language={currentLanguage} />
        );
      default:
        return (
          <div className="py-12">
            {/* Hero Section */}
            <div className="text-center mb-16 px-4">
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8">
                Welcome to TeleCare
              </h1>
              <p className="text-2xl md:text-3xl text-muted-foreground max-w-5xl mx-auto leading-relaxed">
                Comprehensive healthcare services for rural communities. Access quality medical care from anywhere, anytime.
              </p>
            </div>

            {/* Quick Actions - Bigger Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16 px-4">
              <div 
                className="medical-card p-10 text-center group cursor-pointer" 
                onClick={() => setActiveTab('chatbot')}
              >
                <div className="w-24 h-24 bg-gradient-to-r from-secondary to-secondary-light rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Bot className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">AI Health Assistant</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Get instant health advice and comprehensive symptom checking powered by AI
                </p>
              </div>

              <div 
                className="medical-card p-10 text-center group cursor-pointer" 
                onClick={() => setActiveTab('appointments')}
              >
                <div className="w-24 h-24 bg-gradient-to-r from-primary to-primary-light rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Calendar className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Book Appointment</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Schedule video consultations with qualified doctors instantly
                </p>
              </div>

              <div 
                className="medical-card p-10 text-center group cursor-pointer" 
                onClick={startVideoCall}
              >
                <div className="w-24 h-24 bg-gradient-to-r from-success to-[hsl(140_70%_55%)] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Video className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Video Consultation</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Join secure video calls with healthcare professionals
                </p>
              </div>

              <div 
                className="medical-card p-10 text-center group cursor-pointer" 
                onClick={() => setActiveTab('records')}
              >
                <div className="w-24 h-24 bg-gradient-to-r from-primary-dark to-primary rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <FileText className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Health Records</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Access your complete medical history and prescriptions offline
                </p>
              </div>

              <div 
                className="medical-card p-10 text-center group cursor-pointer" 
                onClick={() => setActiveTab('pharmacy')}
              >
                <div className="w-24 h-24 bg-gradient-to-r from-warning to-[hsl(45_90%_60%)] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Pill className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Pharmacy Network</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Find medicines, check availability, and reserve prescriptions
                </p>
              </div>

              <div 
                className="medical-card p-10 text-center group cursor-pointer" 
                onClick={() => setShowEmergency(true)}
              >
                <div className="w-24 h-24 bg-gradient-to-r from-emergency to-[hsl(0_85%_65%)] rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform animate-pulse">
                  <AlertTriangle className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Emergency SOS</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Instant access to emergency services and ambulance dispatch
                </p>
              </div>
            </div>

            {/* Admin/Analytics Access */}
            {(selectedRole === 'health-worker' || selectedRole === 'doctor') && (
              <div className="max-w-4xl mx-auto mb-16 px-4">
                <div 
                  className="medical-card p-10 text-center group cursor-pointer bg-gradient-to-r from-muted via-background to-muted" 
                  onClick={() => setActiveTab('analytics')}
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-secondary-light to-secondary rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <BarChart3 className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">Health Analytics Dashboard</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Government & NGO health data monitoring and outbreak alerts
                  </p>
                </div>
              </div>
            )}

            {/* Features Grid - Bigger Sections */}
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Why Choose TeleCare?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="text-center">
                  <div className="w-28 h-28 bg-gradient-to-r from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-8">
                    <Shield className="w-14 h-14 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-6">Secure & Private</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    End-to-end encryption ensures your health data stays private and secure. 
                    Your medical information is protected with bank-level security.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-28 h-28 bg-gradient-to-r from-secondary to-secondary-light rounded-full flex items-center justify-center mx-auto mb-8">
                    <Heart className="w-14 h-14 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-6">Accessible Healthcare</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Quality healthcare services available 24/7, even in remote areas. 
                    Breaking down barriers to medical care for rural communities.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-28 h-28 bg-gradient-to-r from-success to-[hsl(140_70%_55%)] rounded-full flex items-center justify-center mx-auto mb-8">
                    <Bot className="w-14 h-14 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-6">AI-Powered</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Smart symptom checking and health recommendations powered by advanced AI. 
                    Get preliminary diagnosis before consulting with doctors.
                  </p>
                </div>
              </div>
            </div>

            {/* Statistics Section */}
            <div className="bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 py-16 mt-20">
              <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-12">Our Impact</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  <div className="space-y-4">
                    <div className="text-4xl md:text-5xl font-bold text-primary">50K+</div>
                    <div className="text-lg text-muted-foreground">Patients Served</div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-4xl md:text-5xl font-bold text-secondary">500+</div>
                    <div className="text-lg text-muted-foreground">Doctors Available</div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-4xl md:text-5xl font-bold text-success">1000+</div>
                    <div className="text-lg text-muted-foreground">Pharmacies Connected</div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-4xl md:text-5xl font-bold text-warning">24/7</div>
                    <div className="text-lg text-muted-foreground">Emergency Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  // Don't show header in video call mode
  if (showVideoCall) {
    return renderMainContent();
  }

  return (
    <div className="min-h-screen bg-gradient-trust">
      <TelemedicineHeader 
        onLanguageChange={handleLanguageChange}
        currentLanguage={currentLanguage}
      />
      
      {/* Emergency SOS Button - Fixed Position */}
      {selectedRole && (
        <div className="fixed bottom-8 right-8 z-40">
          <Button 
            variant="emergency" 
            size="lg"
            className="rounded-full w-20 h-20 shadow-2xl"
            onClick={() => setShowEmergency(true)}
          >
            <AlertTriangle className="w-10 h-10" />
          </Button>
        </div>
      )}

      {/* Navigation Tabs */}
      {selectedRole && (
        <div className="bg-white/90 backdrop-blur-sm border-b border-border sticky top-[73px] z-30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between py-3">
              <div className="flex space-x-2 overflow-x-auto">
                <Button 
                  variant={activeTab === 'dashboard' ? 'medical' : 'ghost'} 
                  onClick={() => setActiveTab('dashboard')}
                  size="sm"
                >
                  Dashboard
                </Button>
                <Button 
                  variant={activeTab === 'chatbot' ? 'medical' : 'ghost'} 
                  onClick={() => setActiveTab('chatbot')}
                  size="sm"
                >
                  AI Assistant
                </Button>
                <Button 
                  variant={activeTab === 'appointments' ? 'medical' : 'ghost'} 
                  onClick={() => setActiveTab('appointments')}
                  size="sm"
                >
                  Appointments
                </Button>
                <Button 
                  variant={activeTab === 'records' ? 'medical' : 'ghost'} 
                  onClick={() => setActiveTab('records')}
                  size="sm"
                >
                  Health Records
                </Button>
                <Button 
                  variant={activeTab === 'pharmacy' ? 'medical' : 'ghost'} 
                  onClick={() => setActiveTab('pharmacy')}
                  size="sm"
                >
                  Pharmacy
                </Button>
                {(selectedRole === 'health-worker' || selectedRole === 'doctor') && (
                  <Button 
                    variant={activeTab === 'analytics' ? 'medical' : 'ghost'} 
                    onClick={() => setActiveTab('analytics')}
                    size="sm"
                  >
                    Analytics
                  </Button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button variant="healing" size="sm" onClick={startVideoCall}>
                  <Video className="w-4 h-4 mr-1" />
                  Video Call
                </Button>
                <ProfileMenu 
                  role={selectedRole} 
                  onLogout={() => setSelectedRole(null)} 
                  language={currentLanguage} 
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="container mx-auto">
        {renderMainContent()}
      </main>

      {/* Emergency SOS Dialog */}
      <EmergencySOS 
        isOpen={showEmergency} 
        onClose={() => setShowEmergency(false)} 
      />
    </div>
  );
};

export default Index;
