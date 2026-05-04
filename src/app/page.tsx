
"use client";

import React, { useState } from 'react';
import { ShieldCheck, Car, Droplets, Wrench, Search, Phone, ArrowRight, Gauge, Star, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, query, where, getDocs, Timestamp, orderBy } from 'firebase/firestore';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const SERVICES = [
  { id: 'wash', name: 'Premium Car Wash', icon: Droplets, price: '₹499', description: 'Complete exterior and interior cleaning.' },
  { id: 'ppf', name: 'PPF Coating', icon: ShieldCheck, price: '₹15,000+', description: 'Self-healing paint protection film.' },
  { id: 'ceramic', name: 'Ceramic Coating', icon: Car, price: '₹8,000+', description: 'Ultra-durable hydrophobic layer.' },
  { id: 'service', name: 'General Service', icon: Wrench, price: '₹2,499', description: 'Routine check-up and oil change.' },
];

export default function LandingPage() {
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [vehicleType, setVehicleType] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusResults, setStatusResults] = useState<any[]>([]);
  const { toast } = useToast();

  const heroImage = PlaceHolderImages.find(img => img.id === 'detailing');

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
        where('customerPhone', '==', phone),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const results = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setStatusResults(results);
      if (results.length === 0) {
        toast({ title: "No Bookings", description: "No active service bookings found for this number." });
      }
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to fetch status.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[10%] -right-[5%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] w-[30%] h-[30%] bg-accent rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <nav className="sticky top-0 z-50 glass-card p-4 mx-4 mt-4 rounded-2xl flex justify-between items-center shadow-2xl transition-all hover:bg-white/10">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20">
            <Gauge className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tighter uppercase font-headline leading-none">Shraddha</h1>
            <span className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase">Traders</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="hidden md:flex border-primary/50 text-primary animate-pulse font-bold">
            <Star size={12} className="mr-1 fill-primary" /> ELITE PARTNER
          </Badge>
          <Button variant="ghost" size="sm" className="font-bold text-xs uppercase tracking-widest text-muted-foreground hover:text-primary">
            Admin Access
          </Button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-4 md:p-8 space-y-16 relative z-10">
        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-center gap-12 pt-10 pb-6">
          <div className="flex-1 space-y-8 text-center lg:text-left animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-white/5 backdrop-blur-sm">
              <Zap size={14} className="text-accent" />
              <span className="text-xs font-bold tracking-widest uppercase">Next-Gen Vehicle Care</span>
            </div>
            
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase font-headline leading-[0.9]">
              Elite Vehicle <br />
              <span className="text-primary italic">Performance</span>
            </h2>
            
            <p className="text-muted-foreground max-w-xl mx-auto lg:mx-0 text-lg md:text-xl font-medium leading-relaxed">
              Experience industrial-grade protection and detailing mastery. We treat your vehicle as a masterpiece.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black px-8 h-16 text-lg rounded-2xl shadow-2xl shadow-primary/40 group">
                BOOK NOW <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <div className="flex items-center gap-4 px-6 border-l border-white/10">
                <div className="text-left">
                  <div className="text-2xl font-black font-headline leading-none">15k+</div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Vehicles Serviced</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 relative animate-in fade-in zoom-in duration-1000">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl shadow-black/50 aspect-[4/3] group">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt="Premium Detailing"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  priority
                  data-ai-hint="luxury car detailing"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 p-6 glass-card rounded-2xl flex justify-between items-end backdrop-blur-xl">
                <div>
                  <div className="text-xs font-bold text-accent mb-1 uppercase tracking-widest">Featured Service</div>
                  <div className="text-xl font-black uppercase">Nano Ceramic Plus</div>
                </div>
                <Badge className="bg-primary text-white font-bold px-3 py-1">₹12k</Badge>
              </div>
            </div>
            {/* Floating Accents */}
            <div className="absolute -top-6 -right-6 w-24 h-24 neumorphic-flat rounded-3xl flex items-center justify-center animate-bounce duration-[3000ms]">
              <ShieldCheck className="text-primary" size={40} />
            </div>
          </div>
        </section>

        {/* Public Interaction Area */}
        <section className="max-w-5xl mx-auto">
          <Tabs defaultValue="book" className="w-full">
            <TabsList className="grid w-full grid-cols-2 neumorphic-flat p-1.5 mb-10 h-16 rounded-2xl">
              <TabsTrigger value="book" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl py-3 font-black text-xs tracking-widest uppercase transition-all duration-300">
                RESERVE A SLOT
              </TabsTrigger>
              <TabsTrigger value="status" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-xl py-3 font-black text-xs tracking-widest uppercase transition-all duration-300">
                TRACK PROGRESS
              </TabsTrigger>
            </TabsList>

            <TabsContent value="book" className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {SERVICES.map((svc) => (
                  <div
                    key={svc.id}
                    onClick={() => setSelectedService(svc.id)}
                    className={`p-6 rounded-3xl cursor-pointer transition-all duration-500 border-2 flex flex-col justify-between h-full ${
                      selectedService === svc.id 
                      ? 'border-primary bg-primary/10 scale-[1.02] shadow-2xl shadow-primary/20' 
                      : 'border-white/5 bg-secondary/30 hover:bg-secondary/50 hover:border-white/10'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-500 ${selectedService === svc.id ? 'bg-primary text-white' : 'bg-secondary text-primary'}`}>
                        <svc.icon size={24} />
                      </div>
                      <div>
                        <h3 className="font-black text-lg uppercase leading-tight mb-1">{svc.name}</h3>
                        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{svc.description}</p>
                      </div>
                    </div>
                    <div className="mt-6 flex justify-between items-center border-t border-white/5 pt-4">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Starting at</span>
                      <span className="text-accent font-black font-code text-lg">{svc.price}</span>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleBooking} className="glass-card p-10 rounded-[2.5rem] space-y-8 border-white/10 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                      <Phone size={12} className="text-primary" /> Mobile Number
                    </label>
                    <Input
                      type="tel"
                      placeholder="e.g. 9988776655"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="bg-secondary/40 border-white/10 h-14 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent text-lg font-medium px-6"
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2 px-1">
                      <Car size={12} className="text-primary" /> Vehicle Model
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g. BMW M4 Competition"
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value)}
                      className="bg-secondary/40 border-white/10 h-14 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent text-lg font-medium px-6"
                      required
                    />
                  </div>
                </div>
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-black text-xl tracking-widest rounded-2xl shadow-2xl shadow-primary/30 transition-all hover:scale-[1.01] active:scale-[0.99]"
                >
                  {loading ? 'PROCESSING...' : 'CONFIRM SERVICE RESERVATION'}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="status" className="space-y-10 animate-in fade-in duration-500">
              <form onSubmit={handleCheckStatus} className="neumorphic-flat p-10 rounded-[2.5rem] space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] px-1">Check Order Status</label>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Input
                      type="tel"
                      placeholder="Registered mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="bg-secondary/50 border-none h-14 rounded-2xl text-lg px-6"
                    />
                    <Button type="submit" disabled={loading} className="h-14 px-8 bg-accent text-accent-foreground font-black tracking-widest rounded-2xl shadow-xl shadow-accent/20">
                      <Search size={20} />
                    </Button>
                  </div>
                </div>
              </form>

              {statusResults.length > 0 && (
                <div className="grid gap-6">
                  {statusResults.map((booking) => (
                    <Card key={booking.id} className="neumorphic-flat border-none group transition-all hover:translate-y-[-4px]">
                      <CardContent className="p-8 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                            <Car size={32} />
                          </div>
                          <div className="space-y-1">
                            <h4 className="font-black text-xl uppercase tracking-tight">{booking.serviceName}</h4>
                            <p className="text-sm font-bold text-muted-foreground">{booking.vehicleType}</p>
                            <div className="flex items-center gap-2 pt-2">
                              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">ID: {booking.id.slice(0, 8)}</span>
                              <span className="text-white/10">|</span>
                              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                                {booking.createdAt?.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Badge className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg ${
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

        {/* Footer info */}
        <footer className="pt-20 pb-10 border-t border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary p-2 rounded-lg">
                  <Gauge className="text-white" size={20} />
                </div>
                <h1 className="text-xl font-black uppercase tracking-tighter">Shraddha Traders</h1>
              </div>
              <p className="text-muted-foreground max-w-sm font-medium">
                The region's most trusted name in premium vehicle detailing and maintenance. Industrial strength, master precision.
              </p>
            </div>
            <div className="space-y-6">
              <h4 className="font-black text-primary uppercase text-[10px] tracking-[0.3em]">Quick Contact</h4>
              <div className="space-y-3 font-bold text-sm">
                <p className="flex items-center gap-3 text-muted-foreground hover:text-white transition-colors">
                  <Phone size={14} className="text-primary" /> +91 9988776655
                </p>
                <p className="flex items-center gap-3 text-muted-foreground">
                  Industrial Area Phase II, MH
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="font-black text-primary uppercase text-[10px] tracking-[0.3em]">Operational Hours</h4>
              <div className="space-y-3 font-bold text-sm">
                <p className="text-muted-foreground">Mon - Sat: 9 AM - 8 PM</p>
                <p className="text-accent italic">Sunday: Strictly Appointment Only</p>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">© 2024 Shraddha Traders. All rights reserved.</p>
            <div className="flex gap-8">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest hover:text-white cursor-pointer transition-colors">Privacy</span>
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest hover:text-white cursor-pointer transition-colors">Terms</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
