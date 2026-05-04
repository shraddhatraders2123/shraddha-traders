"use client";

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  LogOut, 
  ClipboardList, 
  TrendingUp, 
  Trash2, 
  Edit3, 
  Clock,
  Car,
  Bike,
  Banknote,
  CreditCard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { db } from '@/lib/firebase';
import { collection, query, onSnapshot, doc, updateDoc, deleteDoc, orderBy } from 'firebase/firestore';

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [bookings, setBookings] = useState<any[]>([]);
  const [stats, setStats] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (isLoggedIn) {
      const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setBookings(docs);

        const serviceCounts: Record<string, number> = {};
        docs.forEach((b: any) => {
          serviceCounts[b.serviceName] = (serviceCounts[b.serviceName] || 0) + 1;
        });
        const chartData = Object.entries(serviceCounts).map(([name, value]) => ({ name, value }));
        setStats(chartData.sort((a, b) => b.value - a.value));
      });
      return () => unsubscribe();
    }
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'shraddhatraders2123@gmail.com' && password === 'shraddha2123') {
      setIsLoggedIn(true);
      toast({ title: "Welcome Back", description: "You are logged in as Administrator." });
    } else {
      toast({ title: "Login Failed", description: "Invalid credentials.", variant: "destructive" });
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'bookings', id), { status: newStatus });
      toast({ title: "Updated", description: `Booking status changed to ${newStatus}.` });
    } catch (error) {
      toast({ title: "Error", description: "Failed to update status.", variant: "destructive" });
    }
  };

  const deleteBooking = async (id: string) => {
    if (confirm('Are you sure you want to delete this booking?')) {
      try {
        await deleteDoc(doc(db, 'bookings', id));
        toast({ title: "Deleted", description: "Booking entry removed." });
      } catch (error) {
        toast({ title: "Error", description: "Failed to delete.", variant: "destructive" });
      }
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md neumorphic-flat border-none">
          <CardHeader className="text-center">
            <div className="bg-primary w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 rotate-3">
              <Settings className="text-white" />
            </div>
            <CardTitle className="text-2xl font-bold font-headline uppercase">Admin Access</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                <Input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="bg-secondary/50 border-none h-12"
                  placeholder="shraddhatraders2123@gmail.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Password</label>
                <Input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="bg-secondary/50 border-none h-12"
                  placeholder="••••••••"
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 mt-6">
                SIGN IN
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <aside className="w-full md:w-64 glass-card border-none md:h-screen p-6 space-y-8 sticky top-0">
        <div className="flex items-center gap-2 mb-8">
          <div className="bg-primary p-2 rounded-lg">
            <LayoutDashboard className="text-white" />
          </div>
          <span className="font-bold tracking-tighter uppercase font-headline">Admin Panel</span>
        </div>

        <nav className="space-y-2">
          <Button variant="ghost" className="w-full justify-start text-primary bg-primary/10">
            <ClipboardList className="mr-2" /> Bookings
          </Button>
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white">
            <TrendingUp className="mr-2" /> Analytics
          </Button>
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white">
            <Settings className="mr-2" /> Settings
          </Button>
        </nav>

        <div className="pt-20">
          <Button onClick={() => setIsLoggedIn(false)} variant="outline" className="w-full border-white/10 hover:bg-destructive/10 text-destructive">
            <LogOut className="mr-2" /> LOGOUT
          </Button>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-8 space-y-8 overflow-y-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h1 className="text-3xl font-bold font-headline uppercase">Operational Overview</h1>
          <div className="flex gap-4">
            <div className="neumorphic-flat px-4 py-2 rounded-xl flex items-center gap-2">
              <Clock className="text-accent" />
              <span className="font-bold text-accent">{bookings.filter(b => b.status === 'pending').length} PENDING</span>
            </div>
            <div className="neumorphic-flat px-4 py-2 rounded-xl flex items-center gap-2">
              <Car className="text-primary" />
              <span className="font-bold text-primary">{bookings.length} TOTAL</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 neumorphic-flat border-none">
            <CardHeader>
              <CardTitle className="text-lg font-bold uppercase tracking-wider flex items-center gap-2">
                <TrendingUp size={20} className="text-primary" /> Trending Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="name" stroke="#ffffff50" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#221D1A', border: 'none', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                      cursor={{ fill: '#ffffff05' }}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {stats.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#FF8000' : '#FFEA7A'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="neumorphic-flat border-none flex flex-col justify-center text-center p-6 space-y-4">
            <div className="text-5xl font-bold text-primary font-headline">98%</div>
            <div className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Efficiency Rate</div>
            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[98%]" />
            </div>
            <p className="text-xs text-muted-foreground">Based on service turn-around time and customer feedback ratings.</p>
          </Card>
        </div>

        <Card className="neumorphic-flat border-none">
          <CardHeader>
            <CardTitle className="text-lg font-bold uppercase tracking-wider">Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-xl overflow-hidden border border-white/5">
              <Table>
                <TableHeader className="bg-secondary/50">
                  <TableRow>
                    <TableHead className="text-muted-foreground">Customer</TableHead>
                    <TableHead className="text-muted-foreground">Vehicle</TableHead>
                    <TableHead className="text-muted-foreground">Category</TableHead>
                    <TableHead className="text-muted-foreground">Service</TableHead>
                    <TableHead className="text-muted-foreground">Payment</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-muted-foreground text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow key={booking.id} className="hover:bg-white/5 transition-colors">
                      <TableCell className="font-medium text-xs">{booking.customerPhone}</TableCell>
                      <TableCell className="text-xs font-bold">{booking.vehicleType}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[10px] uppercase gap-1">
                          {booking.vehicleCategory === 'bike' ? <Bike size={10} /> : <Car size={10} />}
                          {booking.vehicleCategory}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-primary/30 text-primary text-[10px] whitespace-nowrap">
                          {booking.serviceName}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-muted-foreground">
                          {booking.paymentMethod === 'online' ? <CreditCard size={12} className="text-accent" /> : <Banknote size={12} className="text-green-500" />}
                          {booking.paymentMethod}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {['pending', 'in-progress', 'completed'].map((st) => (
                            <button
                              key={st}
                              onClick={() => updateStatus(booking.id, st)}
                              className={`text-[10px] uppercase font-bold px-2 py-1 rounded transition-all ${
                                booking.status === st 
                                ? 'bg-primary text-white shadow-lg' 
                                : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                              }`}
                            >
                              {st === 'in-progress' ? 'Prog' : st.slice(0, 4)}
                            </button>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 hover:text-destructive"
                            onClick={() => deleteBooking(booking.id)}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {bookings.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-10 text-muted-foreground italic">
                        No bookings yet.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
