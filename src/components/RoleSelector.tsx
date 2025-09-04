import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { User, UserCheck, Pill, Heart } from "lucide-react";

interface Role {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

interface RoleSelectorProps {
  onRoleSelect: (roleId: string) => void;
}

export const RoleSelector = ({ onRoleSelect }: RoleSelectorProps) => {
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

  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Welcome to TeleCare
        </h2>
        <p className="text-accessible text-muted-foreground max-w-2xl mx-auto">
          Choose your role to access personalized healthcare services designed for rural communities
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {roles.map((role) => (
          <Card 
            key={role.id}
            className="medical-card p-6 text-center group cursor-pointer"
            onClick={() => onRoleSelect(role.id)}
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
              Continue as {role.title}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};