import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AlertTriangle, Phone, MapPin, Clock, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface EmergencySOSProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencySOS = ({ isOpen, onClose }: EmergencySOSProps) => {
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [countdown, setCountdown] = useState(5);

  const activateEmergency = () => {
    setIsEmergencyActive(true);
    let count = 5;
    const timer = setInterval(() => {
      count--;
      setCountdown(count);
      if (count === 0) {
        clearInterval(timer);
        // Here would be the actual emergency call
        console.log("Emergency services contacted!");
        setIsEmergencyActive(false);
        setCountdown(5);
      }
    }, 1000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-emergency flex items-center justify-center gap-2">
            <AlertTriangle className="w-8 h-8" />
            Emergency SOS
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {!isEmergencyActive ? (
            <>
              <div className="text-center space-y-4">
                <p className="text-accessible text-foreground">
                  Press the emergency button to contact nearest hospital and ambulance services immediately.
                </p>
                
                <div className="bg-muted rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>Current Location: Karimnagar, Telangana</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    <span>Nearest Hospital: 2.3 km away</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button 
                  variant="emergency" 
                  size="lg"
                  className="w-full py-6 text-xl"
                  onClick={activateEmergency}
                >
                  <AlertTriangle className="w-8 h-8" />
                  EMERGENCY SOS
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={onClose}
                >
                  Cancel
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center space-y-6">
              <div className="space-y-4">
                <div className="w-32 h-32 bg-emergency/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <div className="w-24 h-24 bg-emergency rounded-full flex items-center justify-center">
                    <span className="text-white text-4xl font-bold">{countdown}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <p className="text-xl font-semibold text-emergency">Contacting Emergency Services</p>
                  <p className="text-muted-foreground">Call will be placed in {countdown} seconds</p>
                </div>
              </div>

              <Button 
                variant="destructive" 
                size="lg"
                className="w-full"
                onClick={() => {
                  setIsEmergencyActive(false);
                  setCountdown(5);
                }}
              >
                <X className="w-5 h-5" />
                Cancel Emergency Call
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};