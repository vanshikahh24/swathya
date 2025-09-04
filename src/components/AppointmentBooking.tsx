import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Clock, User, Stethoscope, MapPin, Video, CheckCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  availability: string[];
  location: string;
}

interface AppointmentBookingProps {
  language: string;
}

export const AppointmentBooking = ({ language }: AppointmentBookingProps) => {
  const [selectedDoctor, setSelectedDoctor] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [consultationType, setConsultationType] = useState<string>("video");
  const [symptoms, setSymptoms] = useState<string>("");
  const [isBooked, setIsBooked] = useState<boolean>(false);

  const doctors: Doctor[] = [
    {
      id: "1",
      name: "Dr. Priya Sharma",
      specialty: "General Medicine",
      experience: "8 years",
      rating: 4.8,
      availability: ["09:00", "10:00", "14:00", "15:00"],
      location: "Karimnagar District Hospital"
    },
    {
      id: "2", 
      name: "Dr. Rajesh Kumar",
      specialty: "Pediatrics",
      experience: "12 years",
      rating: 4.9,
      availability: ["11:00", "12:00", "16:00", "17:00"],
      location: "Rural Health Center"
    },
    {
      id: "3",
      name: "Dr. Anita Reddy",
      specialty: "Gynecology",
      experience: "15 years", 
      rating: 4.7,
      availability: ["09:30", "13:00", "14:30", "16:30"],
      location: "Community Health Center"
    }
  ];

  const getAvailableTimes = () => {
    const doctor = doctors.find(d => d.id === selectedDoctor);
    return doctor ? doctor.availability : [];
  };

  const handleBooking = () => {
    // Simulate booking process
    setTimeout(() => {
      setIsBooked(true);
    }, 1000);
  };

  const text = {
    en: {
      title: "Book Appointment",
      selectDoctor: "Select Doctor",
      selectDate: "Select Date", 
      selectTime: "Select Time",
      consultationType: "Consultation Type",
      symptoms: "Describe Symptoms",
      symptomsPlaceholder: "Please describe your symptoms or health concerns...",
      videoConsult: "Video Consultation",
      inPerson: "In-Person Visit",
      bookAppointment: "Book Appointment",
      appointmentBooked: "Appointment Booked Successfully!",
      appointmentDetails: "Your appointment has been confirmed",
      joinCall: "Join Video Call"
    },
    hi: {
      title: "अपॉइंटमेंट बुक करें",
      selectDoctor: "डॉक्टर चुनें",
      selectDate: "तारीख चुनें",
      selectTime: "समय चुनें", 
      consultationType: "परामर्श प्रकार",
      symptoms: "लक्षण बताएं",
      symptomsPlaceholder: "कृपया अपने लक्षण या स्वास्थ्य संबंधी चिंताएं बताएं...",
      videoConsult: "वीडियो परामर्श",
      inPerson: "व्यक्तिगत मुलाकात",
      bookAppointment: "अपॉइंटमेंट बुक करें",
      appointmentBooked: "अपॉइंटमेंट सफलतापूर्वक बुक हो गया!",
      appointmentDetails: "आपका अपॉइंटमेंट कन्फर्म हो गया है",
      joinCall: "वीडियो कॉल जॉइन करें"
    }
  };

  const t = text[language as keyof typeof text] || text.en;

  if (isBooked) {
    const selectedDoctorData = doctors.find(d => d.id === selectedDoctor);
    
    return (
      <Card className="medical-card p-8 text-center max-w-2xl mx-auto">
        <div className="space-y-6">
          <div className="w-20 h-20 bg-gradient-to-r from-success to-[hsl(140_70%_55%)] rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">{t.appointmentBooked}</h2>
            <p className="text-muted-foreground">{t.appointmentDetails}</p>
          </div>

          <div className="bg-muted rounded-lg p-6 space-y-4 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Doctor</p>
                  <p className="font-medium">{selectedDoctorData?.name}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Date & Time</p>
                  <p className="font-medium">{selectedDate} at {selectedTime}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Video className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p className="font-medium">{consultationType === 'video' ? t.videoConsult : t.inPerson}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{selectedDoctorData?.location}</p>
                </div>
              </div>
            </div>
          </div>

          {consultationType === 'video' && (
            <Button variant="medical" size="lg" className="w-full">
              <Video className="w-5 h-5" />
              {t.joinCall}
            </Button>
          )}
        </div>
      </Card>
    );
  }

  return (
    <Card className="medical-card p-6 max-w-4xl mx-auto">
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">{t.title}</h2>
          <p className="text-muted-foreground">Connect with qualified doctors from the comfort of your home</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Doctor Selection */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold">{t.selectDoctor}</Label>
            <div className="space-y-3">
              {doctors.map((doctor) => (
                <Card 
                  key={doctor.id}
                  className={`p-4 cursor-pointer border-2 transition-all duration-300 ${
                    selectedDoctor === doctor.id 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedDoctor(doctor.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-secondary to-secondary-light rounded-full flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{doctor.name}</h3>
                      <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xs text-muted-foreground">{doctor.experience}</span>
                        <span className="text-xs text-success">★ {doctor.rating}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Appointment Details */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="date">{t.selectDate}</Label>
              <Input
                id="date"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="medical-input"
              />
            </div>

            <div className="space-y-2">
              <Label>{t.selectTime}</Label>
              <Select value={selectedTime} onValueChange={setSelectedTime}>
                <SelectTrigger className="medical-input">
                  <SelectValue placeholder="Choose available time" />
                </SelectTrigger>
                <SelectContent>
                  {getAvailableTimes().map((time) => (
                    <SelectItem key={time} value={time}>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {time}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>{t.consultationType}</Label>
              <Select value={consultationType} onValueChange={setConsultationType}>
                <SelectTrigger className="medical-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="video">
                    <div className="flex items-center gap-2">
                      <Video className="w-4 h-4" />
                      {t.videoConsult}
                    </div>
                  </SelectItem>
                  <SelectItem value="in-person">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {t.inPerson}
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="symptoms">{t.symptoms}</Label>
              <Textarea
                id="symptoms"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder={t.symptomsPlaceholder}
                className="medical-input min-h-[100px]"
              />
            </div>

            <Button 
              variant="medical" 
              size="lg" 
              className="w-full mt-6"
              onClick={handleBooking}
              disabled={!selectedDoctor || !selectedDate || !selectedTime}
            >
              <Calendar className="w-5 h-5" />
              {t.bookAppointment}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};