import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, UserCheck, Pill, Heart, Lock, Mail } from "lucide-react";

interface Role {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

interface LoginFormProps {
  onLogin: (roleId: string) => void;
  language: string;
}

export const LoginForm = ({ onLogin, language }: LoginFormProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [step, setStep] = useState(1); // 1: credentials, 2: role selection

  const roles: Role[] = [
    {
      id: 'patient',
      title: 'Patient',
      description: 'Book appointments, consult doctors, manage health records',
      icon: <User className="icon-accessible" />,
      color: 'from-primary to-primary-light'
    },
    {
      id: 'doctor',
      title: 'Doctor',
      description: 'Conduct consultations, manage appointments, prescribe medicines',
      icon: <UserCheck className="icon-accessible" />,
      color: 'from-secondary to-secondary-light'
    },
    {
      id: 'pharmacist',
      title: 'Pharmacist',
      description: 'Manage medicine inventory, fulfill prescriptions, update stock',
      icon: <Pill className="icon-accessible" />,
      color: 'from-success to-[hsl(140_60%_55%)]'
    },
    {
      id: 'health-worker',
      title: 'Health Worker',
      description: 'Community health support, emergency response, health education',
      icon: <Heart className="icon-accessible" />,
      color: 'from-warning to-[hsl(45_90%_60%)]'
    }
  ];

  const text = {
    en: {
      title: "Login to TeleCare",
      emailLabel: "Email",
      emailPlaceholder: "Enter your email",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter your password",
      loginButton: "Login",
      roleSelectionTitle: "Choose your role",
      roleSelectionSubtitle: "Select your role to access personalized healthcare services",
      continueAs: "Continue as"
    },
    hi: {
      title: "टेलीकेयर में लॉगिन करें",
      emailLabel: "ईमेल",
      emailPlaceholder: "अपना ईमेल दर्ज करें",
      passwordLabel: "पासवर्ड",
      passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
      loginButton: "लॉगिन करें",
      roleSelectionTitle: "अपनी भूमिका चुनें",
      roleSelectionSubtitle: "व्यक्तिगत स्वास्थ्य सेवाओं तक पहुंचने के लिए अपनी भूमिका का चयन करें",
      continueAs: "जारी रखें"
    }
  };

  const t = text[language as keyof typeof text] || text.en;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would validate credentials here
    // For demo purposes, we'll just move to role selection
    setStep(2);
  };

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
    // In a real app, you might want to store the selected role in a context or state management
    onLogin(roleId);
  };

  return (
    <div className="py-12">
      {step === 1 ? (
        <Card className="medical-card max-w-md mx-auto p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              {t.title}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">{t.emailLabel}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder={t.emailPlaceholder}
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t.passwordLabel}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder={t.passwordPlaceholder}
                  className="pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full" variant="medical">
              {t.loginButton}
            </Button>
          </form>
        </Card>
      ) : (
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t.roleSelectionTitle}
            </h2>
            <p className="text-accessible text-muted-foreground max-w-2xl mx-auto">
              {t.roleSelectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {roles.map((role) => (
              <Card 
                key={role.id}
                className="medical-card p-6 text-center group cursor-pointer"
                onClick={() => handleRoleSelect(role.id)}
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${role.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {role.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {role.title}
                </h3>
                
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {role.description}
                </p>
                
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                >
                  {t.continueAs} {role.title}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};