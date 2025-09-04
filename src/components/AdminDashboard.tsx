import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Activity, 
  TrendingUp, 
  AlertTriangle, 
  MapPin, 
  Calendar,
  FileText,
  Pill,
  Shield,
  Download,
  Filter,
  BarChart3
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface HealthMetric {
  id: string;
  region: string;
  totalPatients: number;
  consultations: number;
  emergencies: number;
  commonDiseases: { name: string; cases: number; }[];
  medicineShortage: string[];
  lastUpdated: Date;
}

interface OutbreakAlert {
  id: string;
  disease: string;
  region: string;
  severity: 'low' | 'medium' | 'high';
  cases: number;
  trend: 'increasing' | 'stable' | 'decreasing';
  reportedDate: Date;
}

interface AdminDashboardProps {
  language: string;
}

export const AdminDashboard = ({ language }: AdminDashboardProps) => {
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedTimeframe, setSelectedTimeframe] = useState("30");
  const [healthMetrics, setHealthMetrics] = useState<HealthMetric[]>([]);
  const [outbreakAlerts, setOutbreakAlerts] = useState<OutbreakAlert[]>([]);

  useEffect(() => {
    // Simulated health data
    setHealthMetrics([
      {
        id: '1',
        region: 'Karimnagar District',
        totalPatients: 12450,
        consultations: 1820,
        emergencies: 45,
        commonDiseases: [
          { name: 'Fever', cases: 280 },
          { name: 'Hypertension', cases: 150 },
          { name: 'Diabetes', cases: 120 },
          { name: 'Respiratory Issues', cases: 90 }
        ],
        medicineShortage: ['Insulin', 'Paracetamol'],
        lastUpdated: new Date()
      },
      {
        id: '2',
        region: 'Warangal District',
        totalPatients: 8930,
        consultations: 1240,
        emergencies: 28,
        commonDiseases: [
          { name: 'Malaria', cases: 180 },
          { name: 'Fever', cases: 160 },
          { name: 'Gastrointestinal', cases: 95 }
        ],
        medicineShortage: ['Antimalarial drugs', 'ORS packets'],
        lastUpdated: new Date()
      }
    ]);

    setOutbreakAlerts([
      {
        id: '1',
        disease: 'Dengue Fever',
        region: 'Karimnagar District',
        severity: 'high',
        cases: 45,
        trend: 'increasing',
        reportedDate: new Date('2024-01-14')
      },
      {
        id: '2',
        disease: 'Seasonal Flu',
        region: 'Warangal District', 
        severity: 'medium',
        cases: 23,
        trend: 'stable',
        reportedDate: new Date('2024-01-12')
      }
    ]);
  }, []);

  const getTotalStats = () => {
    const totals = healthMetrics.reduce((acc, metric) => ({
      patients: acc.patients + metric.totalPatients,
      consultations: acc.consultations + metric.consultations,
      emergencies: acc.emergencies + metric.emergencies
    }), { patients: 0, consultations: 0, emergencies: 0 });

    return totals;
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium': return 'bg-warning/10 text-warning border-warning/20';
      case 'low': return 'bg-success/10 text-success border-success/20';
      default: return 'bg-muted/10 text-muted-foreground border-border';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="w-4 h-4 text-destructive" />;
      case 'decreasing': return <TrendingUp className="w-4 h-4 text-success rotate-180" />;
      default: return <Activity className="w-4 h-4 text-warning" />;
    }
  };

  const stats = getTotalStats();

  const text = {
    en: {
      title: "Health Analytics Dashboard",
      subtitle: "Government & NGO health data monitoring for rural regions",
      overview: "Regional Overview",
      outbreakAlerts: "Disease Outbreak Alerts",
      medicineShortage: "Medicine Shortage Reports",
      healthTrends: "Health Trends",
      totalPatients: "Total Patients",
      consultations: "Consultations",
      emergencies: "Emergencies",
      commonDiseases: "Common Diseases",
      allRegions: "All Regions",
      last30Days: "Last 30 Days",
      last7Days: "Last 7 Days",
      last90Days: "Last 90 Days",
      exportData: "Export Data",
      generateReport: "Generate Report",
      high: "High",
      medium: "Medium", 
      low: "Low",
      cases: "cases",
      increasing: "Increasing",
      stable: "Stable",
      decreasing: "Decreasing",
      shortage: "Shortage",
      lastUpdated: "Last Updated"
    },
    hi: {
      title: "स्वास्थ्य विश्लेषण डैशबोर्ड",
      subtitle: "ग्रामीण क्षेत्रों के लिए सरकारी और एनजीओ स्वास्थ्य डेटा निगरानी",
      overview: "क्षेत्रीय अवलोकन",
      outbreakAlerts: "रोग प्रकोप अलर्ट",
      medicineShortage: "दवा की कमी रिपोर्ट",
      healthTrends: "स्वास्थ्य रुझान",
      totalPatients: "कुल मरीज़",
      consultations: "परामर्श",
      emergencies: "आपातकाल",
      commonDiseases: "आम बीमारियां",
      allRegions: "सभी क्षेत्र",
      last30Days: "पिछले 30 दिन",
      last7Days: "पिछले 7 दिन",
      last90Days: "पिछले 90 दिन",
      exportData: "डेटा निर्यात करें",
      generateReport: "रिपोर्ट बनाएं",
      high: "उच्च",
      medium: "मध्यम",
      low: "कम",
      cases: "मामले",
      increasing: "बढ़ रहा",
      stable: "स्थिर",
      decreasing: "घट रहा",
      shortage: "कमी",
      lastUpdated: "अंतिम अपडेट"
    }
  };

  const t = text[language as keyof typeof text] || text.en;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">{t.title}</h1>
        <p className="text-xl text-muted-foreground max-w-4xl mx-auto">{t.subtitle}</p>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start">
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-48 medical-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.allRegions}</SelectItem>
                <SelectItem value="karimnagar">Karimnagar District</SelectItem>
                <SelectItem value="warangal">Warangal District</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger className="w-40 medical-input">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">{t.last7Days}</SelectItem>
                <SelectItem value="30">{t.last30Days}</SelectItem>
                <SelectItem value="90">{t.last90Days}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            {t.exportData}
          </Button>
          <Button variant="medical" className="gap-2">
            <FileText className="w-4 h-4" />
            {t.generateReport}
          </Button>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="medical-card p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t.totalPatients}</p>
              <p className="text-3xl font-bold text-foreground">{stats.patients.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-primary/10 rounded-full">
              <Users className="w-8 h-8 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="medical-card p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t.consultations}</p>
              <p className="text-3xl font-bold text-foreground">{stats.consultations.toLocaleString()}</p>
            </div>
            <div className="p-4 bg-secondary/10 rounded-full">
              <Activity className="w-8 h-8 text-secondary" />
            </div>
          </div>
        </Card>

        <Card className="medical-card p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t.emergencies}</p>
              <p className="text-3xl font-bold text-foreground">{stats.emergencies}</p>
            </div>
            <div className="p-4 bg-emergency/10 rounded-full">
              <AlertTriangle className="w-8 h-8 text-emergency" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Outbreak Alerts */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <Shield className="w-6 h-6 text-emergency" />
            {t.outbreakAlerts}
          </h2>
          
          <div className="space-y-4">
            {outbreakAlerts.map((alert) => (
              <Card key={alert.id} className="medical-card p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{alert.disease}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        {alert.region}
                      </div>
                    </div>
                    <Badge variant="outline" className={getSeverityColor(alert.severity)}>
                      {alert.severity === 'high' ? t.high : 
                       alert.severity === 'medium' ? t.medium : t.low}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-foreground">{alert.cases}</span>
                      <span className="text-muted-foreground">{t.cases}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {getTrendIcon(alert.trend)}
                      <span className="text-sm text-muted-foreground">
                        {alert.trend === 'increasing' ? t.increasing :
                         alert.trend === 'stable' ? t.stable : t.decreasing}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    {t.lastUpdated}: {alert.reportedDate.toLocaleDateString()}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Regional Health Overview */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <BarChart3 className="w-6 h-6 text-primary" />
            {t.overview}
          </h2>
          
          <div className="space-y-6">
            {healthMetrics.map((metric) => (
              <Card key={metric.id} className="medical-card p-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">{metric.region}</h3>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{metric.totalPatients.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{t.totalPatients}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-secondary">{metric.consultations}</p>
                      <p className="text-xs text-muted-foreground">{t.consultations}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-emergency">{metric.emergencies}</p>
                      <p className="text-xs text-muted-foreground">{t.emergencies}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-foreground mb-2">{t.commonDiseases}</h4>
                    <div className="space-y-1">
                      {metric.commonDiseases.map((disease, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{disease.name}</span>
                          <span className="font-medium">{disease.cases} {t.cases}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {metric.medicineShortage.length > 0 && (
                    <div>
                      <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                        <Pill className="w-4 h-4 text-warning" />
                        {t.medicineShortage}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {metric.medicineShortage.map((medicine, index) => (
                          <Badge key={index} variant="outline" className="bg-warning/10 text-warning border-warning/20">
                            {medicine}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-muted-foreground">
                    {t.lastUpdated}: {metric.lastUpdated.toLocaleDateString()}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};