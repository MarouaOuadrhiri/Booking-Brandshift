"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  LayoutDashboard, Calendar, Users, CheckCircle, Clock, AlertCircle, 
  Search, Bell, MessageSquare, LogOut, TrendingUp, DollarSign
} from 'lucide-react';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [adminName, setAdminName] = useState('Admin');
  const [activeTab, setActiveTab] = useState('dashboard');
  const router = useRouter();

  // Données factices pour les graphiques (à lier à la DB plus tard si besoin)
  const chartData = [
    { name: 'Lun', value: 400 }, { name: 'Mar', value: 300 },
    { name: 'Mer', value: 600 }, { name: 'Jeu', value: 800 },
    { name: 'Ven', value: 500 }, { name: 'Sam', value: 900 },
    { name: 'Dim', value: 700 },
  ];

  const pieData = [
    { name: 'Web', value: 400 }, { name: 'Branding', value: 300 },
    { name: 'SEO', value: 300 },
  ];
  const COLORS = ['#CE2626', '#E8DBB3', '#1A1A1A'];

  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'admin') { router.push('/login'); return; }
    fetchData();
    setAdminName(localStorage.getItem('userName') || 'Admin');
  }, []);

  const fetchData = async () => {
    const token = localStorage.getItem('token');
    const uRes = await fetch('http://localhost:5000/api/admin/users', { headers: { 'Authorization': token } });
    const rRes = await fetch('http://localhost:5000/api/admin/reservations', { headers: { 'Authorization': token } });
    if (uRes.ok) setUsers(await uRes.json());
    if (rRes.ok) setReservations(await rRes.json());
  };

  const SidebarItem = ({ id, label, icon: Icon }) => (
    <div 
      onClick={() => setActiveTab(id)}
      style={{
        padding: '14px 20px', margin: '4px 15px', borderRadius: '12px', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: '12px',
        backgroundColor: activeTab === id ? 'var(--primary-color)' : 'transparent',
        color: activeTab === id ? '#FFFDEB' : 'var(--text-primary)',
        transition: 'all 0.2s ease', fontWeight: '600'
      }}
    >
      <Icon size={20} />
      <span>{label}</span>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F9F9F7' }}>
      {/* SIDEBAR */}
      <div style={{ width: '260px', backgroundColor: '#FFF', borderRight: '1px solid #EEE', position: 'fixed', height: '100vh', zIndex: 100 }}>
        <div style={{ padding: '30px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '35px', height: '35px', backgroundColor: 'var(--primary-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>B</div>
          <span style={{ fontWeight: '800', fontSize: '1.2rem', color: 'var(--text-primary)' }}>BrandShift</span>
        </div>
        
        <SidebarItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
        <SidebarItem id="reservations" label="Réservations" icon={Calendar} />
        <SidebarItem id="users" label="Utilisateurs" icon={Users} />
        
        <div style={{ position: 'absolute', bottom: '30px', width: '100%', padding: '0 20px' }}>
            <button onClick={() => { localStorage.clear(); router.push('/login'); }} style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #EEE', backgroundColor: 'white', cursor: 'pointer', color: '#666' }}>
              <LogOut size={18} /> Quitter
            </button>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ marginLeft: '260px', flex: 1 }}>
        {/* TOP BAR */}
        <div style={{ height: '80px', backgroundColor: 'white', borderBottom: '1px solid #EEE', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', position: 'sticky', top: 0, zIndex: 90 }}>
          <div style={{ position: 'relative', width: '400px' }}>
            <Search size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#999' }} />
            <input type="text" placeholder="Rechercher..." style={{ width: '100%', padding: '12px 12px 12px 45px', borderRadius: '12px', border: '1px solid #EEE', backgroundColor: '#F9F9F7' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ position: 'relative', cursor: 'pointer' }}><Bell size={22} color="#666" /><span style={{ position: 'absolute', top: '-5px', right: '-5px', backgroundColor: 'var(--primary-color)', color: 'white', fontSize: '10px', padding: '2px 5px', borderRadius: '10px' }}>3</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderLeft: '1px solid #EEE', paddingLeft: '20px' }}>
              <div style={{ textAlign: 'right' }}>{adminName}<div style={{ fontSize: '0.75rem', color: '#999' }}>Manager</div></div>
              <img src="/logo.png" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#EEE' }} />
            </div>
          </div>
        </div>

        <div style={{ padding: '40px' }}>
          {activeTab === 'dashboard' && (
            <div className="animate-up">
              {/* <div style={{ marginBottom: '30px' }}>
                <h2 style={{ fontSize: '1.8rem', fontWeight: '800' }}>Tableau de bord</h2>
                <p style={{ color: '#999' }}>Bienvenue, voici l'activité de votre agence aujourd'hui.</p>
              </div> */}

              {/* STAT CARDS */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
                <StatCard title="Total Booking" value={reservations.length} icon={Calendar} trend="+12%" color="linear-gradient(135deg, #CE2626 0%, #E53E3E 100%)" />
                <StatCard title="Revenue" value="12.5k MAD" icon={DollarSign} trend="+8%" color="linear-gradient(135deg, #1A1A1A 0%, #333 100%)" />
                <StatCard title="Utilisateurs" value={users.length} icon={Users} trend="+5%" color="linear-gradient(135deg, #E8DBB3 0%, #D4C49A 100%)" darkText />
                <StatCard title="Taux Conversion" value="85%" icon={TrendingUp} trend="+2%" color="white" darkText />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                {/* AREA CHART */}
                <div className="glass-card" style={{ padding: '25px', backgroundColor: 'white' }}>
                  <h3 style={{ marginBottom: '20px' }}>Activité des réservations</h3>
                  <div style={{ height: '300px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#CE2626" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#CE2626" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEE" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#999', fontSize: 12}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#999', fontSize: 12}} />
                        <Tooltip />
                        <Area type="monotone" dataKey="value" stroke="#CE2626" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* PIE CHART */}
                <div className="glass-card" style={{ padding: '25px', backgroundColor: 'white', textAlign: 'center' }}>
                  <h3 style={{ marginBottom: '20px', textAlign: 'left' }}>Services demandés</h3>
                  <div style={{ height: '220px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                          {pieData.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '15px', fontSize: '0.8rem' }}>
                    {pieData.map((d, i) => (
                      <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: COLORS[i] }}></div>
                        {d.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Les autres onglets restent similaires mais avec le nouveau style */}
          {activeTab === 'reservations' && (
            <div className="glass-card" style={{ padding: '25px', backgroundColor: 'white' }}>
               <h2 style={{ marginBottom: '20px' }}>Liste des réservations</h2>
               <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #EEE', textAlign: 'left', color: '#999' }}>
                      <th style={{ padding: '15px 0' }}>Client</th>
                      <th style={{ padding: '15px 0' }}>Service</th>
                      <th style={{ padding: '15px 0' }}>Date</th>
                      <th style={{ padding: '15px 0' }}>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map(r => (
                      <tr key={r.id} style={{ borderBottom: '1px solid #F9F9F7' }}>
                        <td style={{ padding: '15px 0' }}><strong>{r.name} {r.lastName}</strong><br/><small>{r.brandName}</small></td>
                        <td style={{ padding: '15px 0' }}>{r.service}</td>
                        <td style={{ padding: '15px 0' }}>{new Date(r.created_at).toLocaleDateString()}</td>
                        <td style={{ padding: '15px 0' }}>
                           <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold', backgroundColor: '#F9F9F7', color: 'var(--primary-color)' }}>{r.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, trend, color, darkText }) {
  return (
    <div className="glass-card" style={{ 
      padding: '25px', background: color, border: 'none',
      color: darkText ? 'var(--text-primary)' : 'white',
      display: 'flex', flexDirection: 'column', gap: '15px',
      boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={20} />
        </div>
        <span style={{ fontSize: '0.8rem', fontWeight: 'bold', opacity: 0.8 }}>{trend}</span>
      </div>
      <div>
        <div style={{ fontSize: '0.85rem', opacity: 0.8, marginBottom: '5px' }}>{title}</div>
        <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>{value}</div>
      </div>
    </div>
  );
}
