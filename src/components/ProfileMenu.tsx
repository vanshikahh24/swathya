import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, Settings, LogOut } from "lucide-react";

interface ProfileMenuProps {
  role: string;
  onLogout: () => void;
  language: string;
}

export const ProfileMenu = ({ role, onLogout, language }: ProfileMenuProps) => {
  const [open, setOpen] = useState(false);
  
  const text = {
    en: {
      profile: "Profile",
      settings: "Settings",
      logout: "Logout",
      patient: "Patient",
      doctor: "Doctor",
      pharmacist: "Pharmacist",
      healthWorker: "Health Worker"
    },
    hi: {
      profile: "प्रोफाइल",
      settings: "सेटिंग्स",
      logout: "लॉगआउट",
      patient: "मरीज़",
      doctor: "डॉक्टर",
      pharmacist: "फार्मासिस्ट",
      healthWorker: "स्वास्थ्य कार्यकर्ता"
    }
  };

  const t = text[language as keyof typeof text] || text.en;
  
  // Get role display name
  const getRoleDisplay = () => {
    switch(role) {
      case 'patient': return t.patient;
      case 'doctor': return t.doctor;
      case 'pharmacist': return t.pharmacist;
      case 'health-worker': return t.healthWorker;
      default: return role;
    }
  };
  
  // Get initials for avatar
  const getInitials = () => {
    const roleDisplay = getRoleDisplay();
    return roleDisplay.substring(0, 2);
  };
  
  // Get avatar color based on role
  const getAvatarColor = () => {
    switch(role) {
      case 'patient': return 'bg-primary text-primary-foreground';
      case 'doctor': return 'bg-secondary text-secondary-foreground';
      case 'pharmacist': return 'bg-success text-success-foreground';
      case 'health-worker': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src="" alt={getRoleDisplay()} />
            <AvatarFallback className={getAvatarColor()}>{getInitials()}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{getRoleDisplay()}</p>
            <p className="text-xs leading-none text-muted-foreground">user@example.com</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <User className="mr-2 h-4 w-4" />
          <span>{t.profile}</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings className="mr-2 h-4 w-4" />
          <span>{t.settings}</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>{t.logout}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};