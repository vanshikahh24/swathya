import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Download, Upload, Calendar, User, Pill, Activity, Plus, Eye, Trash2, Cloud, CloudOff } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface HealthRecord {
  id: string;
  type: 'prescription' | 'report' | 'consultation' | 'vaccination';
  title: string;
  doctor: string;
  date: Date;
  description: string;
  attachments?: string[];
  isOffline?: boolean;
}

interface HealthRecordsProps {
  language: string;
  userRole: string;
}

export const HealthRecords = ({ language, userRole }: HealthRecordsProps) => {
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [newRecord, setNewRecord] = useState({
    type: 'consultation' as const,
    title: '',
    doctor: '',
    description: ''
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Load records from localStorage (offline storage)
    const savedRecords = localStorage.getItem('healthRecords');
    if (savedRecords) {
      const parsed = JSON.parse(savedRecords);
      const recordsWithDates = parsed.map((record: any) => ({
        ...record,
        date: new Date(record.date)
      }));
      setRecords(recordsWithDates);
    } else {
      // Demo records
      setRecords([
        {
          id: '1',
          type: 'prescription',
          title: 'Fever Treatment',
          doctor: 'Dr. Priya Sharma',
          date: new Date('2024-01-15'),
          description: 'Paracetamol 500mg - Take twice daily for 3 days',
          isOffline: false
        },
        {
          id: '2',
          type: 'consultation',
          title: 'General Checkup',
          doctor: 'Dr. Rajesh Kumar',
          date: new Date('2024-01-10'),
          description: 'Blood pressure: 120/80, Weight: 65kg, Overall health good',
          isOffline: true
        },
        {
          id: '3',
          type: 'report',
          title: 'Blood Test Report',
          doctor: 'Dr. Anita Reddy',
          date: new Date('2024-01-05'),
          description: 'Hemoglobin: 13.5 g/dL, Blood sugar: 95 mg/dL - Normal',
          isOffline: false
        }
      ]);
    }

    // Listen for online/offline events
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const saveRecordsToStorage = (updatedRecords: HealthRecord[]) => {
    localStorage.setItem('healthRecords', JSON.stringify(updatedRecords));
    // Simulate sync when online
    if (isOnline) {
      setTimeout(() => {
        const syncedRecords = updatedRecords.map(record => ({
          ...record,
          isOffline: false
        }));
        setRecords(syncedRecords);
        localStorage.setItem('healthRecords', JSON.stringify(syncedRecords));
      }, 2000);
    }
  };

  const addNewRecord = () => {
    if (!newRecord.title || !newRecord.doctor) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const record: HealthRecord = {
      id: Date.now().toString(),
      type: newRecord.type,
      title: newRecord.title,
      doctor: newRecord.doctor,
      date: new Date(),
      description: newRecord.description,
      isOffline: !isOnline
    };

    const updatedRecords = [record, ...records];
    setRecords(updatedRecords);
    saveRecordsToStorage(updatedRecords);
    
    setNewRecord({ type: 'consultation', title: '', doctor: '', description: '' });
    setIsDialogOpen(false);
    
    toast({
      title: "Success",
      description: "Health record added successfully",
    });
  };

  const deleteRecord = (id: string) => {
    const updatedRecords = records.filter(record => record.id !== id);
    setRecords(updatedRecords);
    saveRecordsToStorage(updatedRecords);
    
    toast({
      title: "Record Deleted",
      description: "Health record has been removed",
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'prescription': return <Pill className="w-5 h-5" />;
      case 'report': return <FileText className="w-5 h-5" />;
      case 'consultation': return <User className="w-5 h-5" />;
      case 'vaccination': return <Activity className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'prescription': return 'bg-primary/10 text-primary';
      case 'report': return 'bg-success/10 text-success';
      case 'consultation': return 'bg-secondary/10 text-secondary';
      case 'vaccination': return 'bg-warning/10 text-warning';
      default: return 'bg-muted/10 text-muted-foreground';
    }
  };

  const text = {
    en: {
      title: "Digital Health Records",
      subtitle: "Your complete medical history, accessible anytime",
      addRecord: "Add New Record",
      syncStatus: "Sync Status",
      online: "Online - Auto Sync",
      offline: "Offline - Will sync when online",
      recordType: "Record Type",
      recordTitle: "Title",
      doctorName: "Doctor Name", 
      description: "Description",
      consultation: "Consultation",
      prescription: "Prescription",
      report: "Medical Report",
      vaccination: "Vaccination",
      save: "Save Record",
      cancel: "Cancel",
      delete: "Delete",
      view: "View Details",
      download: "Download",
      noRecords: "No health records found",
      addFirst: "Add your first health record to get started"
    },
    hi: {
      title: "डिजिटल स्वास्थ्य रिकॉर्ड",
      subtitle: "आपका पूरा चिकित्सा इतिहास, कभी भी उपलब्ध",
      addRecord: "नया रिकॉर्ड जोड़ें",
      syncStatus: "सिंक स्थिति",
      online: "ऑनलाइन - ऑटो सिंक",
      offline: "ऑफलाइन - ऑनलाइन होने पर सिंक होगा",
      recordType: "रिकॉर्ड प्रकार",
      recordTitle: "शीर्षक",
      doctorName: "डॉक्टर का नाम",
      description: "विवरण",
      consultation: "परामर्श",
      prescription: "नुस्खा",
      report: "चिकित्सा रिपोर्ट",
      vaccination: "टीकाकरण",
      save: "रिकॉर्ड सेव करें",
      cancel: "रद्द करें",
      delete: "डिलीट करें",
      view: "विवरण देखें",
      download: "डाउनलोड करें",
      noRecords: "कोई स्वास्थ्य रिकॉर्ड नहीं मिला",
      addFirst: "शुरुआत करने के लिए अपना पहला स्वास्थ्य रिकॉर्ड जोड़ें"
    }
  };

  const t = text[language as keyof typeof text] || text.en;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">{t.title}</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t.subtitle}</p>
        
        {/* Sync Status */}
        <div className="flex items-center justify-center gap-3">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
            isOnline ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
          }`}>
            {isOnline ? <Cloud className="w-4 h-4" /> : <CloudOff className="w-4 h-4" />}
            {isOnline ? t.online : t.offline}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="flex gap-3">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="medical" size="lg" className="gap-2">
                <Plus className="w-5 h-5" />
                {t.addRecord}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-xl">{t.addRecord}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>{t.recordType}</Label>
                  <select
                    value={newRecord.type}
                    onChange={(e) => setNewRecord(prev => ({ ...prev, type: e.target.value as any }))}
                    className="w-full medical-input"
                  >
                    <option value="consultation">{t.consultation}</option>
                    <option value="prescription">{t.prescription}</option>
                    <option value="report">{t.report}</option>
                    <option value="vaccination">{t.vaccination}</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <Label>{t.recordTitle} *</Label>
                  <Input
                    value={newRecord.title}
                    onChange={(e) => setNewRecord(prev => ({ ...prev, title: e.target.value }))}
                    className="medical-input"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>{t.doctorName} *</Label>
                  <Input
                    value={newRecord.doctor}
                    onChange={(e) => setNewRecord(prev => ({ ...prev, doctor: e.target.value }))}
                    className="medical-input"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>{t.description}</Label>
                  <Textarea
                    value={newRecord.description}
                    onChange={(e) => setNewRecord(prev => ({ ...prev, description: e.target.value }))}
                    className="medical-input"
                    rows={3}
                  />
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button variant="medical" onClick={addNewRecord} className="flex-1">
                    {t.save}
                  </Button>
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="flex-1">
                    {t.cancel}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          {userRole === 'doctor' && (
            <Button variant="healing" size="lg" className="gap-2">
              <Upload className="w-5 h-5" />
              Upload Report
            </Button>
          )}
        </div>
      </div>

      {/* Records List */}
      <div className="space-y-6">
        {records.length === 0 ? (
          <Card className="medical-card p-12 text-center">
            <FileText className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
            <h3 className="text-2xl font-semibold mb-3">{t.noRecords}</h3>
            <p className="text-muted-foreground text-lg">{t.addFirst}</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {records.map((record) => (
              <Card key={record.id} className="medical-card p-6">
                <div className="space-y-4">
                  {/* Record Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-full ${getTypeColor(record.type)}`}>
                        {getTypeIcon(record.type)}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{record.title}</h3>
                        <p className="text-muted-foreground">Dr. {record.doctor}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {record.isOffline && (
                        <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">
                          <CloudOff className="w-3 h-3 mr-1" />
                          Offline
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Record Content */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {record.date.toLocaleDateString()}
                    </div>
                    
                    <p className="text-foreground leading-relaxed">{record.description}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-border">
                    <Button variant="outline" size="sm" className="flex-1 gap-2">
                      <Eye className="w-4 h-4" />
                      {t.view}
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 gap-2">
                      <Download className="w-4 h-4" />
                      {t.download}
                    </Button>
                    {userRole === 'patient' && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => deleteRecord(record.id)}
                        className="px-3 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};