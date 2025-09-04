import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MapPin, Search, Phone, Clock, CheckCircle, Package, AlertCircle, Navigation } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface Medicine {
  id: string;
  name: string;
  generic: string;
  dosage: string;
  price: number;
  inStock: boolean;
  quantity: number;
  expiryDate: Date;
}

interface Pharmacy {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: number;
  isOpen: boolean;
  medicines: Medicine[];
  rating: number;
}

interface Prescription {
  id: string;
  doctor: string;
  date: Date;
  medicines: { name: string; dosage: string; quantity: number; }[];
  status: 'pending' | 'ready' | 'completed';
}

interface PharmacyIntegrationProps {
  language: string;
  userRole: string;
}

export const PharmacyIntegration = ({ language, userRole }: PharmacyIntegrationProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [pharmacies] = useState<Pharmacy[]>([
    {
      id: '1',
      name: 'Carewell Pharmacy',
      address: 'Main Road, Karimnagar, Telangana',
      phone: '+91 98765 43210',
      distance: 1.2,
      isOpen: true,
      rating: 4.8,
      medicines: [
        {
          id: '1',
          name: 'Paracetamol',
          generic: 'Acetaminophen',
          dosage: '500mg',
          price: 25,
          inStock: true,
          quantity: 150,
          expiryDate: new Date('2025-06-15')
        },
        {
          id: '2',
          name: 'Amoxicillin',
          generic: 'Amoxicillin',
          dosage: '250mg',
          price: 45,
          inStock: true,
          quantity: 80,
          expiryDate: new Date('2025-03-20')
        }
      ]
    },
    {
      id: '2',
      name: 'Healing Touch Pharmacy',
      address: 'Gandhi Nagar, Karimnagar, Telangana',
      phone: '+91 87654 32109',
      distance: 2.1,
      isOpen: false,
      rating: 4.5,
      medicines: [
        {
          id: '3',
          name: 'Ibuprofen',
          generic: 'Ibuprofen',
          dosage: '400mg',
          price: 35,
          inStock: false,
          quantity: 0,
          expiryDate: new Date('2024-12-31')
        }
      ]
    },
    {
      id: '3',
      name: 'MedPlus Pharmacy',
      address: 'Hospital Road, Karimnagar, Telangana',
      phone: '+91 76543 21098',
      distance: 3.5,
      isOpen: true,
      rating: 4.6,
      medicines: [
        {
          id: '4',
          name: 'Metformin',
          generic: 'Metformin HCl',
          dosage: '500mg',
          price: 12,
          inStock: true,
          quantity: 200,
          expiryDate: new Date('2025-08-10')
        }
      ]
    }
  ]);

  const { toast } = useToast();

  useEffect(() => {
    // Demo prescriptions
    setPrescriptions([
      {
        id: '1',
        doctor: 'Dr. Priya Sharma',
        date: new Date('2024-01-15'),
        medicines: [
          { name: 'Paracetamol', dosage: '500mg', quantity: 10 },
          { name: 'Amoxicillin', dosage: '250mg', quantity: 6 }
        ],
        status: 'ready'
      },
      {
        id: '2',
        doctor: 'Dr. Rajesh Kumar',
        date: new Date('2024-01-10'),
        medicines: [
          { name: 'Ibuprofen', dosage: '400mg', quantity: 8 }
        ],
        status: 'pending'
      }
    ]);
  }, []);

  const filteredPharmacies = pharmacies.filter(pharmacy =>
    pharmacy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pharmacy.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const reserveMedicine = (pharmacyId: string, medicineId: string) => {
    toast({
      title: "Medicine Reserved",
      description: "Your medicine has been reserved. Please collect within 2 hours.",
    });
  };

  const checkPrescriptionAvailability = (prescriptionId: string) => {
    const prescription = prescriptions.find(p => p.id === prescriptionId);
    if (!prescription) return;

    // Simulate checking availability across pharmacies
    toast({
      title: "Checking Availability",
      description: "Searching for medicines across nearby pharmacies...",
    });

    setTimeout(() => {
      toast({
        title: "Medicines Found",
        description: "All medicines are available at Carewell Pharmacy",
      });
    }, 2000);
  };

  const text = {
    en: {
      title: "Pharmacy Integration",
      subtitle: "Find medicines, check availability, and reserve prescriptions",
      searchPlaceholder: "Search for pharmacies or medicines...",
      nearbyPharmacies: "Nearby Pharmacies",
      myPrescriptions: "My Prescriptions",
      openNow: "Open Now",
      closed: "Closed",
      inStock: "In Stock",
      outOfStock: "Out of Stock",
      reserve: "Reserve",
      call: "Call",
      directions: "Get Directions",
      distance: "km away",
      rating: "Rating",
      checkAvailability: "Check Availability",
      ready: "Ready for Pickup",
      pending: "Processing",
      completed: "Completed",
      prescribedBy: "Prescribed by"
    },
    hi: {
      title: "फार्मेसी एकीकरण",
      subtitle: "दवाएं ढूंढें, उपलब्धता जांचें, और नुस्खे बुक करें",
      searchPlaceholder: "फार्मेसी या दवाएं खोजें...",
      nearbyPharmacies: "नजदीकी फार्मेसियां",
      myPrescriptions: "मेरे नुस्खे",
      openNow: "अभी खुला",
      closed: "बंद",
      inStock: "स्टॉक में",
      outOfStock: "स्टॉक में नहीं",
      reserve: "बुक करें",
      call: "कॉल करें",
      directions: "दिशा पाएं",
      distance: "किमी दूर",
      rating: "रेटिंग",
      checkAvailability: "उपलब्धता जांचें",
      ready: "लेने के लिए तैयार",
      pending: "प्रक्रिया में",
      completed: "पूर्ण",
      prescribedBy: "द्वारा निर्धारित"
    }
  };

  const t = text[language as keyof typeof text] || text.en;

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">{t.title}</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t.subtitle}</p>
      </div>

      {/* Search */}
      <div className="max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="medical-input pl-12 py-4 text-lg"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* My Prescriptions */}
        <div className="lg:col-span-1 space-y-6">
          <h2 className="text-2xl font-bold text-foreground">{t.myPrescriptions}</h2>
          
          <div className="space-y-4">
            {prescriptions.map((prescription) => (
              <Card key={prescription.id} className="medical-card p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{t.prescribedBy}</p>
                      <p className="text-sm text-muted-foreground">{prescription.doctor}</p>
                    </div>
                    <Badge
                      variant={
                        prescription.status === 'ready' ? 'default' :
                        prescription.status === 'pending' ? 'secondary' : 'outline'
                      }
                      className={
                        prescription.status === 'ready' ? 'bg-success text-success-foreground' :
                        prescription.status === 'pending' ? 'bg-warning text-warning-foreground' :
                        'bg-muted text-muted-foreground'
                      }
                    >
                      {prescription.status === 'ready' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {prescription.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                      {prescription.status === 'ready' ? t.ready :
                       prescription.status === 'pending' ? t.pending : t.completed}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    {prescription.medicines.map((med, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span>{med.name} {med.dosage}</span>
                        <span className="text-muted-foreground">Qty: {med.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    variant="medical" 
                    size="sm" 
                    className="w-full"
                    onClick={() => checkPrescriptionAvailability(prescription.id)}
                  >
                    <Package className="w-4 h-4 mr-2" />
                    {t.checkAvailability}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Nearby Pharmacies */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-foreground">{t.nearbyPharmacies}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPharmacies.map((pharmacy) => (
              <Card key={pharmacy.id} className="medical-card p-6">
                <div className="space-y-4">
                  {/* Pharmacy Header */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{pharmacy.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {pharmacy.distance} {t.distance}
                        </div>
                      </div>
                      
                      <Badge
                        variant={pharmacy.isOpen ? 'default' : 'secondary'}
                        className={pharmacy.isOpen 
                          ? 'bg-success text-success-foreground' 
                          : 'bg-muted text-muted-foreground'
                        }
                      >
                        {pharmacy.isOpen ? t.openNow : t.closed}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground">{pharmacy.address}</p>
                    
                    <div className="flex items-center gap-1 text-sm">
                      <span className="text-warning">★</span>
                      <span className="font-medium">{pharmacy.rating}</span>
                      <span className="text-muted-foreground">({t.rating})</span>
                    </div>
                  </div>

                  {/* Available Medicines Sample */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-foreground">Available Medicines</h4>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {pharmacy.medicines.slice(0, 3).map((medicine) => (
                        <div key={medicine.id} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                          <div>
                            <p className="text-sm font-medium">{medicine.name}</p>
                            <p className="text-xs text-muted-foreground">{medicine.dosage}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">₹{medicine.price}</span>
                            {medicine.inStock ? (
                              <Badge variant="outline" className="bg-success/10 text-success border-success/20 text-xs">
                                {t.inStock}
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 text-xs">
                                {t.outOfStock}
                              </Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-border">
                    <Button variant="outline" size="sm" className="flex-1 gap-2">
                      <Phone className="w-4 h-4" />
                      {t.call}
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 gap-2">
                      <Navigation className="w-4 h-4" />
                      {t.directions}
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="medical" size="sm" className="flex-1">
                          View Medicines
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>{pharmacy.name} - Medicine Inventory</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 max-h-96 overflow-y-auto">
                          {pharmacy.medicines.map((medicine) => (
                            <div key={medicine.id} className="flex items-center justify-between p-4 border rounded-lg">
                              <div className="space-y-1">
                                <p className="font-medium">{medicine.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {medicine.generic} • {medicine.dosage}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Expires: {medicine.expiryDate.toLocaleDateString()}
                                </p>
                              </div>
                              <div className="text-right space-y-2">
                                <p className="font-bold text-lg">₹{medicine.price}</p>
                                {medicine.inStock ? (
                                  <Button 
                                    variant="success" 
                                    size="sm"
                                    onClick={() => reserveMedicine(pharmacy.id, medicine.id)}
                                  >
                                    {t.reserve}
                                  </Button>
                                ) : (
                                  <Button variant="outline" size="sm" disabled>
                                    {t.outOfStock}
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};