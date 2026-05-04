
"use client";

import React, { useState } from 'react';
import { ShieldCheck, Car, Droplets, Wrench, Search, Phone, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, query, where, getDocs, Timestamp, orderBy } from 'firebase/firestore';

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
      setLoading(setLoading(false));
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
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      {/* Header */}
      <nav className="sticky top-0 z-50 glass-card p-4 mx-4 mt-4 rounded-2xl flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg rotate-12">
            <Wrench className="text-white -rotate-12" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter uppercase font-headline">Shraddha Traders</h1>
        </div>
        <Badge variant="outline" className="border-primary/50 text-primary animate-pulse">
          OPEN NOW
        </Badge>
      </nav>

      <main className="max-w-6xl mx-auto p-4 md:p-8 space-y-12">
        {/* Hero */}
        <section className="text-center space-y-6 pt-10">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase font-headline">
            Elite Vehicle <span className="text-primary underline decoration-accent decoration-wavy">Performance</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Precision detailing, industrial strength protection, and expert care for your machine. 
            Book your slot in seconds with just your mobile number.
          </p>
        </section>

        {/* Public Interaction Area */}
        <section className="max-w-4xl mx-auto">
          <Tabs defaultValue="book" className="w-full">
            <TabsList className="grid w-full grid-cols-2 neumorphic-flat p-1 mb-8">
              <TabsTrigger value="book" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg py-3">
                BOOK SERVICE
              </TabsTrigger>
              <TabsTrigger value="status" className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg py-3">
                CHECK STATUS
              </TabsTrigger>
            </TabsList>

            <TabsContent value="book" className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SERVICES.map((svc) => (
                  <div
                    key={svc.id}
                    onClick={() => setSelectedService(svc.id)}
                    className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
                      selectedService === svc.id 
                      ? 'border-primary bg-primary/10 scale-105 neumorphic-inset' 
                      : 'border-transparent neumorphic-flat hover:border-white/10'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className={`p-3 rounded-xl ${selectedService === svc.id ? 'bg-primary text-white' : 'bg-secondary text-primary'}`}>
                        <svc.icon size={24} />
                      </div>
                      <span className="text-accent font-bold font-code">{svc.price}</span>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{svc.name}</h3>
                    <p className="text-sm text-muted-foreground">{svc.description}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleBooking} className="glass-card p-8 rounded-3xl space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                      <Phone size={14} className="text-primary" /> Mobile Number
                    </label>
                    <Input
                      type="tel"
                      placeholder="10-digit number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="bg-secondary/50 border-none h-12 focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                      <Car size={14} className="text-primary" /> Vehicle Model
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g. BMW M4"
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value)}
                      className="bg-secondary/50 border-none h-12 focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-[0_0_20px_rgba(255,128,0,0.4)]"
                >
                  {loading ? 'PROCESSING...' : 'CONFIRM BOOKING'} <ArrowRight className="ml-2" />
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="status" className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <form onSubmit={handleCheckStatus} className="neumorphic-flat p-8 rounded-3xl space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Enter Registered Mobile Number</label>
                  <div className="flex gap-2">
                    <Input
                      type="tel"
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="bg-secondary/50 border-none h-12"
                    />
                    <Button type="submit" disabled={loading} className="h-12 bg-accent text-accent-foreground hover:bg-accent/90">
                      <Search />
                    </Button>
                  </div>
                </div>
              </form>

              {statusResults.length > 0 && (
                <div className="grid gap-4">
                  {statusResults.map((booking) => (
                    <Card key={booking.id} className="neumorphic-flat border-none">
                      <CardContent className="p-6 flex justify-between items-center">
                        <div className="space-y-1">
                          <h4 className="font-bold text-lg">{booking.serviceName}</h4>
                          <p className="text-sm text-muted-foreground">{booking.vehicleType}</p>
                          <p className="text-xs text-muted-foreground/50">
                            Booked: {booking.createdAt?.toDate().toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className={`px-4 py-1 uppercase font-bold ${
                          booking.status === 'completed' ? 'bg-green-500' :
                          booking.status === 'in-progress' ? 'bg-primary' :
                          'bg-yellow-600'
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
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/5">
          <div className="space-y-2">
            <h4 className="font-bold text-primary uppercase text-sm tracking-widest">Location</h4>
            <p className="text-muted-foreground">Industrial Area Phase II, Auto Hub, MH 40001</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-primary uppercase text-sm tracking-widest">Hours</h4>
            <p className="text-muted-foreground">Mon - Sat: 9:00 AM - 8:00 PM</p>
          </div>
          <div className="space-y-2 text-md-right">
            <h4 className="font-bold text-primary uppercase text-sm tracking-widest">Contact</h4>
            <p className="text-muted-foreground">+91 9988776655</p>
          </div>
        </section>
      </main>
    </div>
  );
}
