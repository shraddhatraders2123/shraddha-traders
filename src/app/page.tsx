
"use client";

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Car, 
  Droplets, 
  Wrench, 
  Search, 
  Phone, 
  ArrowRight, 
  Gauge, 
  Star, 
  Zap,
  Bike,
  Target,
  Hammer,
  CreditCard,
  Banknote,
  MapPin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, query, where, getDocs, Timestamp } from 'firebase/firestore';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const SERVICES = [
  { id: 'wash', name: 'Premium Car Wash', icon: Droplets, description: 'Complete exterior and interior cleaning.' },
  { id: 'bike-wash', name: 'Elite Bike Wash', icon: Bike, description: 'Specialized deep clean for all motorcycles.' },
  { id: 'ppf', name: 'PPF Coating', icon: ShieldCheck, description: 'Self-healing paint protection film.' },
  { id: 'ceramic', name: 'Ceramic Coating', icon: Car, description: 'Ultra-durable hydrophobic layer.' },
  { id: 'alignment', name: 'Wheel Alignment', icon: Target, description: 'Precision 3D alignment for better handling.' },
  { id: 'puncture', name: 'Puncture Repair', icon: Hammer, description: 'Quick and reliable tire repair solutions.' },
  { id: 'oil', name: 'Oil Changing', icon: Droplets, description: 'Premium grade oil and filter replacement.' },
  { id: 'service', name: 'General Service', icon: Wrench, description: 'Comprehensive multi-point inspection.' },
];

export default function LandingPage() {
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [vehicleType, setVehicleType] = useState('');
  const [vehicleCategory, setVehicleCategory] = useState('car');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [loading, setLoading] = useState(false);
  const [statusResults, setStatusResults] = useState<any[]>([]);
  const { toast } = useToast();

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) {
      toast({ title: "Error", description: "Please enter a valid 10-digit mobile number.", variant: "destructive" });
      return;
    }
    if (!selectedService) {
      toast({ title: "Error", description: "Please select a service.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        customerPhone: phone,
        serviceName: SERVICES.find(s => s.id === selectedService)?.name,
        vehicleType,
        vehicleCategory,
        paymentMethod,
        status: 'pending',
        createdAt: Timestamp.now(),
      });
      toast({ title: "Success", description: "Service booked successfully! Our team will contact you shortly." });
      setPhone('');
      setSelectedService(null);
      setVehicleType('');
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to book service. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleCheckStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) {
      toast({ title: "Error", description: "Please enter a valid 10-digit mobile number.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const q = query(
        collection(db, 'bookings'),
        where('customerPhone', '==', phone)
      );
      const querySnapshot = await getDocs(q);
      const results = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      const sortedResults = [...results].sort((a: any, b: any) => {
        const timeA = a.createdAt?.seconds || 0;
        const timeB = b.createdAt?.seconds || 0;
        return timeB - timeA;
      });

      setStatusResults(sortedResults);
      if (results.length === 0) {
        toast({ title: "No Bookings", description: "No active service bookings found for this number." });
      }
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to fetch status. Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white overflow-x-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[10%] -right-[5%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] w-[30%] h-[30%] bg-accent rounded-full blur-[100px]" />
      </div>

      <nav className="sticky top-0 z-50 glass-card p-3 mx-4 mt-4 rounded-xl flex justify-between items-center shadow-xl transition-all hover:bg-white/10">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg shadow-lg shadow-primary/20">
            <Gauge className="text-white" size={20} />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tighter uppercase font-headline leading-none">Shraddha</h1>
            <span className="text-[9px] font-bold tracking-[0.2em] text-primary uppercase">Traders</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="hidden md:flex border-primary/50 text-primary animate-pulse font-bold text-[10px] px-2 py-0">
            <Star size={10} className="mr-1 fill-primary" /> ELITE PARTNER
          </Badge>
          <Button variant="ghost" size="sm" className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground hover:text-primary h-8" onClick={() => window.location.href='/admin'}>
            Admin Access
          </Button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-4 md:p-8 space-y-12 relative z-10">
        <section className="flex flex-col items-center text-center gap-8 pt-12 pb-8">
          <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 border border-white/5 backdrop-blur-sm">
              <Zap size={12} className="text-accent" />
              <span className="text-[10px] font-bold tracking-widest uppercase">Next-Gen Vehicle Care</span>
            </div>
            
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase font-headline leading-[0.95]">
              Elite Vehicle <br />
              <span className="text-primary italic">Performance</span>
            </h2>
            
            <p className="text-muted-foreground max-w-xl mx-auto text-base md:text-xl font-medium leading-relaxed">
              Experience industrial-grade protection and detailing mastery. We treat your vehicle as a masterpiece.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black px-8 h-14 text-lg rounded-xl shadow-xl shadow-primary/40 group w-full sm:w-auto" onClick={() => {
                document.getElementById('service-tabs')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                BOOK NOW <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </section>

        <section id="service-tabs" className="max-w-5xl mx-auto scroll-mt-24">
          <Tabs defaultValue="book" className="w-full">
            <TabsList className="grid w-full grid-cols-2 neumorphic-flat p-1 mb-8 h-14 rounded-xl">
              <TabsTrigger value="book" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg py-2 font-black text-[11px] tracking-widest uppercase transition-all duration-300">
                RESERVE A SLOT
              </TabsTrigger>
              <TabsTrigger value="status" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg py-2 font-black text-[11px] tracking-widest uppercase transition-all duration-300">
                TRACK PROGRESS
              </TabsTrigger>
            </TabsList>

            <TabsContent value="book" className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {SERVICES.map((svc) => (
                  <div
                    key={svc.id}
                    onClick={() => setSelectedService(svc.id)}
                    className={`p-5 rounded-2xl cursor-pointer transition-all duration-500 border-2 flex flex-col justify-between h-full ${
                      selectedService === svc.id 
                      ? 'border-primary bg-primary/10 scale-[1.01] shadow-xl shadow-primary/10' 
                      : 'border-white/5 bg-secondary/30 hover:bg-secondary/50 hover:border-white/10'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-500 ${selectedService === svc.id ? 'bg-primary text-white' : 'bg-secondary text-primary'}`}>
                        <svc.icon size={20} />
                      </div>
                      <div>
                        <h3 className="font-black text-base uppercase leading-tight mb-1">{svc.name}</h3>
                        <p className="text-[10px] text-muted-foreground line-clamp-2 leading-relaxed">{svc.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleBooking} className="glass-card p-8 rounded-3xl space-y-8 border-white/10 shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                        <Phone size={10} className="text-primary" /> Mobile Number
                      </label>
                      <Input
                        type="tel"
                        placeholder="e.g. 9988776655"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        className="bg-secondary/40 border-white/10 h-12 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent text-base font-medium px-4"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                        <Car size={10} className="text-primary" /> Vehicle Model
                      </label>
                      <Input
                        type="text"
                        placeholder="e.g. BMW M4 / RE Interceptor"
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        className="bg-secondary/40 border-white/10 h-12 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent text-base font-medium px-4"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-3">
                      <label className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                        <Gauge size={10} className="text-primary" /> Vehicle Category
                      </label>
                      <RadioGroup defaultValue="car" className="flex gap-4" onValueChange={setVehicleCategory}>
                        <div className="flex items-center space-x-2 bg-secondary/30 p-3 rounded-xl border border-white/5 hover:border-primary/30 transition-all">
                          <RadioGroupItem value="car" id="cat-car" />
                          <Label htmlFor="cat-car" className="flex items-center gap-2 cursor-pointer font-bold uppercase text-xs">
                            <Car size={14} /> Car
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 bg-secondary/30 p-3 rounded-xl border border-white/5 hover:border-primary/30 transition-all">
                          <RadioGroupItem value="bike" id="cat-bike" />
                          <Label htmlFor="cat-bike" className="flex items-center gap-2 cursor-pointer font-bold uppercase text-xs">
                            <Bike size={14} /> Bike
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                        <CreditCard size={10} className="text-primary" /> Payment Method
                      </label>
                      <RadioGroup defaultValue="cash" className="flex gap-4" onValueChange={setPaymentMethod}>
                        <div className="flex items-center space-x-2 bg-secondary/30 p-3 rounded-xl border border-white/5 hover:border-primary/30 transition-all">
                          <RadioGroupItem value="cash" id="pay-cash" />
                          <Label htmlFor="pay-cash" className="flex items-center gap-2 cursor-pointer font-bold uppercase text-xs">
                            <Banknote size={14} /> Cash
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 bg-secondary/30 p-3 rounded-xl border border-white/5 hover:border-primary/30 transition-all">
                          <RadioGroupItem value="online" id="pay-online" />
                          <Label htmlFor="pay-online" className="flex items-center gap-2 cursor-pointer font-bold uppercase text-xs">
                            <CreditCard size={14} /> Online
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black text-lg tracking-widest rounded-xl shadow-xl shadow-primary/30 transition-all hover:scale-[1.005] active:scale-[0.995]"
                >
                  {loading ? 'PROCESSING...' : 'CONFIRM SERVICE RESERVATION'}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="status" className="space-y-8 animate-in fade-in duration-500">
              <form onSubmit={handleCheckStatus} className="neumorphic-flat p-8 rounded-3xl space-y-4">
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] px-1">Check Order Status</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input
                      type="tel"
                      placeholder="Registered mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="bg-secondary/50 border-none h-12 rounded-xl text-base px-4"
                    />
                    <Button type="submit" disabled={loading} className="h-12 px-6 bg-accent text-accent-foreground font-black tracking-widest rounded-xl shadow-lg shadow-accent/10">
                      <Search size={18} />
                    </Button>
                  </div>
                </div>
              </form>

              {statusResults.length > 0 && (
                <div className="grid gap-4">
                  {statusResults.map((booking) => (
                    <Card key={booking.id} className="neumorphic-flat border-none group transition-all hover:translate-y-[-2px]">
                      <CardContent className="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            {booking.vehicleCategory === 'bike' ? <Bike size={24} /> : <Car size={24} />}
                          </div>
                          <div className="space-y-0.5">
                            <h4 className="font-black text-lg uppercase tracking-tight">{booking.serviceName}</h4>
                            <p className="text-xs font-bold text-muted-foreground">{booking.vehicleType} <span className="text-white/20 px-2">|</span> {booking.paymentMethod?.toUpperCase()}</p>
                            <div className="flex items-center gap-2 pt-1">
                              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">ID: {booking.id.slice(0, 8)}</span>
                              <span className="text-white/10">|</span>
                              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">
                                {booking.createdAt?.toDate?.().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) || 'Recent'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Badge className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md ${
                          booking.status === 'completed' ? 'bg-green-500 text-white shadow-green-500/20' :
                          booking.status === 'in-progress' ? 'bg-primary text-white shadow-primary/20' :
                          'bg-yellow-600 text-white shadow-yellow-600/20'
                        }`}>
                          {booking.status}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </section>

        <footer className="pt-12 pb-8 border-t border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-primary p-1.5 rounded-md">
                  <Gauge className="text-white" size={16} />
                </div>
                <h1 className="text-lg font-black uppercase tracking-tighter">Shraddha Traders</h1>
              </div>
              <p className="text-muted-foreground max-sm font-medium text-xs">
                The region's most trusted name in premium vehicle detailing and maintenance. Industrial strength, master precision.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-black text-primary uppercase text-[9px] tracking-[0.3em]">Quick Contact</h4>
              <div className="space-y-2 font-bold text-xs">
                <a 
                  href="https://wa.me/916361637324" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors cursor-pointer"
                >
                  <Phone size={12} className="text-primary" /> +91 63616 37324
                </a>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=16.724611,74.359111" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors cursor-pointer"
                >
                  <MapPin size={12} className="text-primary" /> Rukadi, Maharashtra, India
                </a>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-black text-primary uppercase text-[9px] tracking-[0.3em]">Operational Hours</h4>
              <div className="space-y-2 font-bold text-xs">
                <p className="text-muted-foreground">Mon - Sat: 9 AM - 8 PM</p>
                <p className="text-accent italic">Sunday: Appointment Only</p>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">© 2024 Shraddha Traders. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
