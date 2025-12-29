
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Delivery, DeliveryStatus, User, Company, ReportData, OptimizedRoute, Notification } from './types';
import { ICONS, COLORS } from './constants';
import DeliveryCard from './components/DeliveryCard';
import CameraCapture from './components/CameraCapture';
import { optimizeRoutes } from './services/geminiService';

const MOCK_COMPANIES: Company[] = [
  { id: '1', name: 'Alimentos S.A.', cnpj: '12.345.678/0001-90' },
  { id: '2', name: 'Logística Total', cnpj: '98.765.432/0001-10' },
];

const INITIAL_DELIVERIES: Delivery[] = [
  { id: 'd1', companyId: '1', address: 'Av. Paulista, 1000, SP', recipient: 'João Silva', status: DeliveryStatus.AWAITING, createdAt: new Date() },
  { id: 'd2', companyId: '2', address: 'Rua Augusta, 450, SP', recipient: 'Maria Santos', status: DeliveryStatus.IN_ROUTE, createdAt: new Date() },
  { id: 'd3', companyId: '1', address: 'Faria Lima, 3500, SP', recipient: 'Tech Center', status: DeliveryStatus.DELIVERED, createdAt: new Date(), deliveryTime: new Date() },
];

const STORAGE_KEYS = {
  DELIVERIES: 'rlexpress_deliveries',
  COMPANIES: 'rlexpress_companies',
  OPTIMIZED_ROUTE: 'rlexpress_optimized_route',
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<'LOGIN' | 'DASHBOARD' | 'ADD_DELIVERY' | 'DETAIL' | 'ADM' | 'COMPANIES' | 'HISTORY'>('LOGIN');
  const [deliveries, setDeliveries] = useState<Delivery[]>(INITIAL_DELIVERIES);
  const [companies, setCompanies] = useState<Company[]>(MOCK_COMPANIES);
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isCheckingGPS, setIsCheckingGPS] = useState(false);
  const [gpsAccuracy, setGpsAccuracy] = useState<number | null>(null);
  const [optimizedRoute, setOptimizedRoute] = useState<OptimizedRoute | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [viewingImage, setViewingImage] = useState<string | null>(null);
  const [showItinerary, setShowItinerary] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [newCompany, setNewCompany] = useState({ name: '', cnpj: '' });
  const [newDelivery, setNewDelivery] = useState({ companyId: '', address: '', recipient: '', scheduledDate: '' });
  const [admFilter, setAdmFilter] = useState({ date: '', companyId: '', searchId: '' });

  // Load persisted data on mount
  useEffect(() => {
    const savedDeliveries = localStorage.getItem(STORAGE_KEYS.DELIVERIES);
    const savedCompanies = localStorage.getItem(STORAGE_KEYS.COMPANIES);
    const savedRoute = localStorage.getItem(STORAGE_KEYS.OPTIMIZED_ROUTE);

    if (savedDeliveries) {
      try {
        const parsed = JSON.parse(savedDeliveries).map((d: any) => ({
          ...d,
          createdAt: new Date(d.createdAt),
          pickupTime: d.pickupTime ? new Date(d.pickupTime) : undefined,
          deliveryTime: d.deliveryTime ? new Date(d.deliveryTime) : undefined,
          scheduledDate: d.scheduledDate ? new Date(d.scheduledDate) : undefined,
        }));
        setDeliveries(parsed);
      } catch (e) {
        console.error("Erro ao carregar entregas salvas", e);
      }
    }

    if (savedCompanies) {
      try {
        setCompanies(JSON.parse(savedCompanies));
      } catch (e) {
        console.error("Erro ao carregar empresas salvas", e);
      }
    }

    if (savedRoute) {
      try {
        setOptimizedRoute(JSON.parse(savedRoute));
      } catch (e) {
        console.error("Erro ao carregar rota salva", e);
      }
    }
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DELIVERIES, JSON.stringify(deliveries));
  }, [deliveries]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPANIES, JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    if (optimizedRoute) {
      localStorage.setItem(STORAGE_KEYS.OPTIMIZED_ROUTE, JSON.stringify(optimizedRoute));
    } else {
      localStorage.removeItem(STORAGE_KEYS.OPTIMIZED_ROUTE);
    }
  }, [optimizedRoute]);

  const addNotification = useCallback((message: string, type: Notification['type'] = 'INFO') => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [{ id, message, type }, ...prev]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail === 'adm@rlexpress.com' || (loginEmail === 'adm@quickroute.com' && loginPass === 'admin123')) {
      setUser({ id: '1', name: 'Administrador', role: 'ADM' });
      setCurrentPage('ADM');
      addNotification("Bem-vindo ao Painel de Controle, Administrador!", "INFO");
    } else {
      setUser({ id: '2', name: 'Entregador Alpha', role: 'DRIVER' });
      setCurrentPage('DASHBOARD');
      addNotification("Sessão iniciada como Entregador. Boa rota!", "INFO");
    }
  };

  const handleAddDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    const delivery: Delivery = {
      id: Math.random().toString(36).substr(2, 9),
      companyId: newDelivery.companyId,
      address: newDelivery.address,
      recipient: newDelivery.recipient,
      scheduledDate: newDelivery.scheduledDate ? new Date(newDelivery.scheduledDate) : undefined,
      status: DeliveryStatus.AWAITING,
      createdAt: new Date(),
    };
    setDeliveries(prev => [delivery, ...prev]);
    setNewDelivery({ companyId: '', address: '', recipient: '', scheduledDate: '' });
    setCurrentPage(user?.role === 'ADM' ? 'ADM' : 'DASHBOARD');
    addNotification(`Entrega ${delivery.id} cadastrada${delivery.scheduledDate ? ' e agendada' : ''} com sucesso!`, "SUCCESS");
  };

  const handleAddCompany = (e: React.FormEvent) => {
    e.preventDefault();
    const company: Company = {
      id: Math.random().toString(36).substr(2, 9),
      ...newCompany,
    };
    setCompanies(prev => [...prev, company]);
    setNewCompany({ name: '', cnpj: '' });
    addNotification(`Empresa ${company.name} cadastrada com sucesso!`, "SUCCESS");
  };

  const handleSharePhoto = async (base64: string, label: string) => {
    if (!navigator.share) {
      addNotification("Seu navegador não suporta compartilhamento nativo.", "WARNING");
      return;
    }

    try {
      const response = await fetch(base64);
      const blob = await response.blob();
      const file = new File([blob], `${label.toLowerCase().replace(/\s/g, '_')}.jpg`, { type: 'image/jpeg' });
      
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `RL EXPRESS - ${label}`,
          text: `Comprovante de ${label.toLowerCase()} - Entrega ${selectedDelivery?.id}`,
        });
        addNotification("Compartilhamento iniciado!", "SUCCESS");
      } else {
        addNotification("Não é possível compartilhar este arquivo.", "WARNING");
      }
    } catch (error) {
      console.error("Erro ao compartilhar:", error);
      addNotification("Falha ao iniciar compartilhamento.", "WARNING");
    }
  };

  const updateDeliveryPhoto = (id: string, photo: string, type: 'PICKUP' | 'DELIVERY') => {
    const now = new Date();
    
    setDeliveries(prev => prev.map(d => {
      if (d.id === id) {
        if (type === 'PICKUP') {
          addNotification(`📦 Entrega ${id}: Coleta registrada! Status: Em Rota.`, "INFO");
          return { ...d, pickupPhoto: photo, pickupTime: now, status: DeliveryStatus.IN_ROUTE };
        }
        if (type === 'DELIVERY') {
          addNotification(`✅ Entrega ${id}: Concluída e finalizada!`, "SUCCESS");
          return { ...d, deliveryPhoto: photo, deliveryTime: now, status: DeliveryStatus.DELIVERED };
        }
      }
      return d;
    }));

    if (selectedDelivery?.id === id) {
      setSelectedDelivery(prev => {
        if (!prev) return null;
        if (type === 'PICKUP') return { ...prev, pickupPhoto: photo, pickupTime: now, status: DeliveryStatus.IN_ROUTE };
        if (type === 'DELIVERY') return { ...prev, deliveryPhoto: photo, deliveryTime: now, status: DeliveryStatus.DELIVERED };
        return prev;
      });
    }
  };

  const updateDeliveryNotes = (id: string, notes: string, type: 'PICKUP' | 'DELIVERY') => {
    setDeliveries(prev => prev.map(d => {
      if (d.id === id) {
        return type === 'PICKUP' ? { ...d, pickupNotes: notes } : { ...d, deliveryNotes: notes };
      }
      return d;
    }));
    
    if (selectedDelivery?.id === id) {
      setSelectedDelivery(prev => {
        if (!prev) return null;
        return type === 'PICKUP' ? { ...prev, pickupNotes: notes } : { ...prev, deliveryNotes: notes };
      });
    }
  };

  const handleOptimize = async () => {
    const activeDeliveries = deliveries.filter(d => d.status !== DeliveryStatus.DELIVERED);
    const addresses = activeDeliveries.map(d => d.address);
    
    if (addresses.length < 2) {
      addNotification("Adicione pelo menos 2 entregas ativas para otimizar a rota.", "WARNING");
      return;
    }

    setIsOptimizing(true);
    
    const result = await optimizeRoutes(addresses);
    setOptimizedRoute(result);
    
    setDeliveries(prev => {
      const reordered = [...prev].sort((a, b) => {
        if (a.status === DeliveryStatus.DELIVERED && b.status !== DeliveryStatus.DELIVERED) return 1;
        if (b.status === DeliveryStatus.DELIVERED && a.status !== DeliveryStatus.DELIVERED) return -1;
        
        const idxA = result.order.indexOf(a.address);
        const idxB = result.order.indexOf(b.address);
        
        if (idxA === -1 && idxB !== -1) return 1;
        if (idxB === -1 && idxA !== -1) return -1;
        return idxA - idxB;
      });
      return reordered;
    });

    addNotification("Inteligência Artificial: Rota otimizada com sucesso!", "SUCCESS");
    setIsOptimizing(false);
  };

  const handleCheckGPS = () => {
    if (!navigator.geolocation) {
      addNotification("GPS não suportado neste navegador.", "WARNING");
      return;
    }

    setIsCheckingGPS(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const accuracy = Math.round(position.coords.accuracy);
        setGpsAccuracy(accuracy);
        setIsCheckingGPS(false);
        if (accuracy <= 20) {
          addNotification(`Sinal de GPS Forte: Precisão de ${accuracy} metros.`, "SUCCESS");
        } else {
          addNotification(`Sinal de GPS: Precisão de ${accuracy} metros.`, "INFO");
        }
      },
      (error) => {
        setIsCheckingGPS(false);
        setGpsAccuracy(null);
        addNotification("Erro ao obter localização ou permissão negada.", "WARNING");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleOpenMaps = useCallback((targetAddress?: string) => {
    if (targetAddress) {
      const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(targetAddress)}`;
      window.open(url, '_blank');
      return;
    }

    if (!selectedDelivery) return;

    const isWorkingOnRoute = selectedDelivery.status === DeliveryStatus.IN_ROUTE;
    const hasActiveRoute = optimizedRoute && optimizedRoute.order.length > 1;

    if (isWorkingOnRoute && hasActiveRoute) {
      const destination = optimizedRoute!.order[optimizedRoute!.order.length - 1];
      const waypoints = optimizedRoute!.order.slice(0, -1).join('|');
      const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&waypoints=${encodeURIComponent(waypoints)}`;
      window.open(url, '_blank');
      addNotification("Abrindo Rota Otimizada com Waypoints...", "INFO");
    } else {
      const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(selectedDelivery.address)}`;
      window.open(url, '_blank');
      addNotification("Abrindo destino direto no Maps...", "INFO");
    }
  }, [selectedDelivery, optimizedRoute, addNotification]);

  const filteredDeliveries = useMemo(() => {
    return deliveries.filter(d => {
      const matchCompany = admFilter.companyId ? d.companyId === admFilter.companyId : true;
      const matchDate = admFilter.date ? d.createdAt.toDateString() === new Date(admFilter.date + 'T00:00:00').toDateString() : true;
      const matchSearch = admFilter.searchId ? (d.id.toLowerCase().includes(admFilter.searchId.toLowerCase()) || d.recipient.toLowerCase().includes(admFilter.searchId.toLowerCase())) : true;
      return matchCompany && matchDate && matchSearch;
    });
  }, [deliveries, admFilter]);

  const historyDeliveries = useMemo(() => {
    return deliveries
      .filter(d => d.status === DeliveryStatus.DELIVERED || d.pickupTime)
      .sort((a, b) => {
        const timeA = b.deliveryTime?.getTime() || b.pickupTime?.getTime() || 0;
        const timeB = a.deliveryTime?.getTime() || a.pickupTime?.getTime() || 0;
        return timeA - timeB;
      });
  }, [deliveries]);

  const groupedDeliveries = useMemo(() => {
    const groups: Record<string, Delivery[]> = {};
    filteredDeliveries.forEach(d => {
      if (!groups[d.companyId]) groups[d.companyId] = [];
      groups[d.companyId].push(d);
    });
    return groups;
  }, [filteredDeliveries]);

  const stats = useMemo((): ReportData => {
    return {
      totalDeliveries: filteredDeliveries.length,
      deliveredCount: filteredDeliveries.filter(d => d.status === DeliveryStatus.DELIVERED).length,
      inRouteCount: filteredDeliveries.filter(d => d.status === DeliveryStatus.IN_ROUTE).length,
      awaitingCount: filteredDeliveries.filter(d => d.status === DeliveryStatus.AWAITING).length,
    };
  }, [filteredDeliveries]);

  const ItineraryTimeline = () => {
    if (!optimizedRoute) return null;
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-6 animate-in slide-in-from-right duration-500 my-4 shadow-xl">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <ICONS.Map className="w-5 h-5 text-red-600" /> Itinerário por Etapa
          </h3>
          <button onClick={() => setShowItinerary(false)} className="text-[10px] font-black text-gray-500 uppercase tracking-widest hover:text-red-600 transition-colors">Fechar</button>
        </div>
        
        <div className="relative pl-8 space-y-8">
          <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gray-800"></div>
          {optimizedRoute.order.map((address, index) => {
            const delivery = deliveries.find(d => d.address === address);
            const isCompleted = delivery?.status === DeliveryStatus.DELIVERED;
            
            return (
              <div key={`${address}-${index}`} className={`relative flex flex-col gap-2 ${isCompleted ? 'opacity-40' : ''}`}>
                <div className={`absolute -left-[25px] w-4 h-4 rounded-full border-4 border-black z-10 ${isCompleted ? 'bg-green-500' : 'bg-red-600'}`}></div>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">ETAPA {index + 1}</span>
                    <h4 className="text-sm font-bold text-white mt-1">{delivery?.recipient || 'Parada'}</h4>
                    <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{address}</p>
                  </div>
                  {!isCompleted && (
                    <button 
                      onClick={() => handleOpenMaps(address)}
                      className="p-2 bg-red-600/10 text-red-500 rounded-xl border border-red-600/20 hover:bg-red-600 hover:text-white transition-all shrink-0"
                    >
                      <ICONS.Map className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        
        <button 
          onClick={() => handleOpenMaps()}
          className="w-full bg-red-600 text-white font-black py-4 rounded-2xl text-xs uppercase tracking-widest shadow-xl shadow-red-900/10 hover:bg-red-500 transition-all"
        >
          Navegar Rota Otimizada Completa
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col pb-20 overflow-x-hidden font-sans">
      {/* Modals & Notifications */}
      {viewingImage && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-in fade-in" onClick={() => setViewingImage(null)}>
          <button className="absolute top-6 right-6 p-3 bg-red-600 rounded-full text-white shadow-xl z-[210] hover:bg-red-500 transition-all">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <img src={viewingImage} alt="Preview" className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl" onClick={e => e.stopPropagation()} />
        </div>
      )}

      <div className="fixed top-20 right-4 left-4 z-[100] flex flex-col gap-3 pointer-events-none max-w-md mx-auto">
        {notifications.map(n => (
          <div key={n.id} className={`p-4 rounded-2xl shadow-2xl border-l-4 bg-gray-900/95 backdrop-blur-md pointer-events-auto transition-all animate-bounce-subtle ${n.type === 'SUCCESS' ? 'border-green-500' : n.type === 'WARNING' ? 'border-yellow-500' : 'border-red-600'}`}>
            <p className="text-xs font-semibold">{n.message}</p>
          </div>
        ))}
      </div>

      {currentPage === 'LOGIN' ? (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-red-600 flex items-center justify-center gap-3">
                <ICONS.Box className="w-10 h-10" /> RL EXPRESS
              </h1>
              <p className="mt-2 text-gray-400">Entrega rápida, controle absoluto.</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4 bg-gray-900 p-8 rounded-3xl border border-gray-800">
              <input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} required className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:border-red-600 outline-none transition-all" placeholder="adm@rlexpress.com" />
              <input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} required className="w-full bg-black border border-gray-800 rounded-xl px-4 py-3 text-white focus:border-red-600 outline-none transition-all" placeholder="Senha" />
              <button type="submit" className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg">Entrar</button>
              <p className="text-[10px] text-center text-gray-600 uppercase tracking-widest font-bold">Acesso restrito para colaboradores</p>
            </form>
          </div>
        </div>
      ) : (
        <>
          <header className="bg-gray-900/80 backdrop-blur-md border-b border-gray-800 p-4 sticky top-0 z-50">
            <div className="max-w-4xl mx-auto flex justify-between items-center">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage(user?.role === 'ADM' ? 'ADM' : 'DASHBOARD')}>
                <ICONS.Box className="w-6 h-6 text-red-600" />
                <span className="font-bold text-lg">RL EXPRESS</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black px-2 py-1 bg-red-600 text-white rounded-md uppercase">{user?.role}</span>
                <button onClick={() => setCurrentPage('LOGIN')} className="text-gray-500 hover:text-white transition-colors">Sair</button>
              </div>
            </div>
          </header>

          <main className="flex-1 max-w-4xl w-full mx-auto p-4 space-y-6">
            {currentPage === 'DASHBOARD' && (
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-2xl font-bold">Suas Entregas</h2>
                    <p className="text-sm text-gray-500">Logado como: {user?.name}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleCheckGPS} className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-all">
                      <ICONS.Location className={`w-5 h-5 ${isCheckingGPS ? 'animate-pulse text-red-500' : 'text-gray-400'}`} />
                    </button>
                    <button onClick={handleOptimize} disabled={isOptimizing} className="bg-red-600 text-white text-xs px-4 py-2 rounded-full font-bold shadow-lg hover:bg-red-500 transition-all flex items-center gap-2">
                      {isOptimizing ? '...' : <ICONS.Chart className="w-4 h-4" />} OTIMIZAR
                    </button>
                  </div>
                </div>

                {optimizedRoute && (
                  <div className="bg-red-600/10 border border-red-600/30 rounded-2xl p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Rota Ativa</span>
                      <button onClick={() => setShowItinerary(!showItinerary)} className="text-[10px] font-bold underline">VER ETAPAS</button>
                    </div>
                    <div className="flex gap-4 text-xs">
                      <span>⏱️ {optimizedRoute.estimatedTime}</span>
                      <span>📍 {optimizedRoute.distance}</span>
                    </div>
                  </div>
                )}
                
                {showItinerary && <ItineraryTimeline />}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {deliveries.filter(d => d.status !== DeliveryStatus.DELIVERED).map(d => (
                    <DeliveryCard key={d.id} delivery={d} onViewDetails={(del) => { setSelectedDelivery(del); setCurrentPage('DETAIL'); }} />
                  ))}
                </div>
              </div>
            )}

            {currentPage === 'HISTORY' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Histórico Geral</h2>
                <div className="bg-gray-900 p-4 rounded-2xl border border-gray-800 flex flex-col md:flex-row gap-4">
                  <input type="text" placeholder="Filtrar por nome ou ID..." className="flex-1 bg-black border border-gray-800 rounded-xl p-3 text-sm" value={admFilter.searchId} onChange={e => setAdmFilter({...admFilter, searchId: e.target.value})} />
                  <select className="bg-black border border-gray-800 rounded-xl p-3 text-sm" value={admFilter.companyId} onChange={e => setAdmFilter({...admFilter, companyId: e.target.value})}>
                    <option value="">Todas Empresas</option>
                    {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="space-y-3">
                  {historyDeliveries.filter(d => {
                    const matchC = admFilter.companyId ? d.companyId === admFilter.companyId : true;
                    const matchS = admFilter.searchId ? (d.id.toLowerCase().includes(admFilter.searchId.toLowerCase()) || d.recipient.toLowerCase().includes(admFilter.searchId.toLowerCase())) : true;
                    return matchC && matchS;
                  }).map(d => (
                    <div key={d.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-4 flex justify-between items-center">
                      <div>
                        <p className="text-[10px] font-bold text-gray-600 uppercase">#{d.id}</p>
                        <h4 className="font-bold">{d.recipient}</h4>
                        <p className="text-xs text-gray-500">{d.address}</p>
                      </div>
                      <div className="text-right flex flex-col gap-2">
                        <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${d.status === DeliveryStatus.DELIVERED ? 'bg-green-600/20 text-green-500' : 'bg-blue-600/20 text-blue-500'}`}>
                          {d.status}
                        </span>
                        <button onClick={() => { setSelectedDelivery(d); setCurrentPage('DETAIL'); }} className="text-[10px] font-bold text-red-500 hover:underline">DETALHES</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentPage === 'ADM' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Gestão</h2>
                  <div className="flex gap-2">
                    <button onClick={() => setCurrentPage('COMPANIES')} className="bg-gray-800 text-white text-xs px-4 py-2 rounded-xl font-bold">Empresas</button>
                    <button onClick={() => setCurrentPage('ADD_DELIVERY')} className="bg-red-600 text-white text-xs px-4 py-2 rounded-xl font-bold shadow-lg shadow-red-900/20">+ Entrega</button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-gray-900 p-4 rounded-2xl border border-gray-800">
                    <p className="text-[10px] text-gray-500 uppercase">Total</p>
                    <p className="text-2xl font-bold">{stats.totalDeliveries}</p>
                  </div>
                  <div className="bg-gray-900 p-4 rounded-2xl border border-gray-800">
                    <p className="text-[10px] text-green-500 uppercase">Entregues</p>
                    <p className="text-2xl font-bold text-green-500">{stats.deliveredCount}</p>
                  </div>
                  <div className="bg-gray-900 p-4 rounded-2xl border border-gray-800">
                    <p className="text-[10px] text-blue-500 uppercase">Em Rota</p>
                    <p className="text-2xl font-bold text-blue-500">{stats.inRouteCount}</p>
                  </div>
                  <div className="bg-gray-900 p-4 rounded-2xl border border-gray-800">
                    <p className="text-[10px] text-yellow-500 uppercase">Pendentes</p>
                    <p className="text-2xl font-bold text-yellow-500">{stats.awaitingCount}</p>
                  </div>
                </div>

                <div className="bg-gray-900 p-4 rounded-2xl border border-gray-800 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input type="text" placeholder="Buscar..." className="bg-black border border-gray-800 rounded-xl p-3 text-sm" value={admFilter.searchId} onChange={e => setAdmFilter({...admFilter, searchId: e.target.value})} />
                    <select className="bg-black border border-gray-800 rounded-xl p-3 text-sm" value={admFilter.companyId} onChange={e => setAdmFilter({...admFilter, companyId: e.target.value})}>
                      <option value="">Empresa...</option>
                      {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                    <input type="date" className="bg-black border border-gray-800 rounded-xl p-3 text-sm" value={admFilter.date} onChange={e => setAdmFilter({...admFilter, date: e.target.value})} />
                  </div>
                </div>

                <div className="space-y-8">
                  {(Object.entries(groupedDeliveries) as [string, Delivery[]][]).map(([compId, items]) => {
                    const comp = companies.find(c => c.id === compId);
                    return (
                      <section key={compId} className="space-y-4 animate-in slide-in-from-bottom duration-500">
                        <div className="flex items-center gap-2 border-b border-gray-800 pb-2">
                          <div className="w-1.5 h-4 bg-red-600 rounded-full"></div>
                          <h4 className="text-sm font-black uppercase">{comp?.name || 'Geral'}</h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {items.map(d => <DeliveryCard key={d.id} delivery={d} onViewDetails={(del) => { setSelectedDelivery(del); setCurrentPage('DETAIL'); }} />)}
                        </div>
                      </section>
                    );
                  })}
                </div>
              </div>
            )}

            {currentPage === 'DETAIL' && selectedDelivery && (
              <div className="space-y-6 pb-12 animate-in fade-in duration-300">
                <div className="flex items-center gap-4">
                  <button onClick={() => setCurrentPage(user?.role === 'ADM' ? 'ADM' : 'DASHBOARD')} className="p-2 bg-gray-900 rounded-xl hover:text-red-500 transition-all"><ICONS.Home className="w-6 h-6"/></button>
                  <h2 className="text-2xl font-bold">Detalhes</h2>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden">
                  <div className="p-6 space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl font-bold">{selectedDelivery.recipient}</h3>
                        <p className="text-sm text-gray-400 mt-1">{selectedDelivery.address}</p>
                      </div>
                      <span className={`text-[10px] px-3 py-1 rounded-full font-bold border ${selectedDelivery.status === DeliveryStatus.DELIVERED ? 'border-green-500 text-green-500' : 'border-red-600 text-red-600'}`}>{selectedDelivery.status}</span>
                    </div>

                    {selectedDelivery.scheduledDate && (
                      <div className="p-4 bg-red-600/5 rounded-2xl border border-red-600/20">
                        <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-1">DATA E HORA AGENDADA</p>
                        <p className="text-lg font-bold">{new Date(selectedDelivery.scheduledDate).toLocaleString('pt-BR')}</p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <CameraCapture label="Foto da Coleta" photo={selectedDelivery.pickupPhoto} onCapture={b => updateDeliveryPhoto(selectedDelivery.id, b, 'PICKUP')} disabled={!!selectedDelivery.pickupPhoto} />
                      <CameraCapture label="Foto da Entrega" photo={selectedDelivery.deliveryPhoto} onCapture={b => updateDeliveryPhoto(selectedDelivery.id, b, 'DELIVERY')} disabled={!selectedDelivery.pickupPhoto || !!selectedDelivery.deliveryPhoto} />
                    </div>

                    {(selectedDelivery.status !== DeliveryStatus.DELIVERED) && (
                      <button onClick={() => handleOpenMaps()} className="w-full bg-red-600 py-4 rounded-2xl font-bold shadow-lg hover:bg-red-500 transition-all flex items-center justify-center gap-2">
                        <ICONS.Map className="w-5 h-5"/> NAVEGAR PARA O DESTINO
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {currentPage === 'COMPANIES' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Empresas</h2>
                <form onSubmit={handleAddCompany} className="bg-gray-900 p-6 rounded-2xl border border-gray-800 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input placeholder="Nome" value={newCompany.name} onChange={e => setNewCompany({...newCompany, name: e.target.value})} className="bg-black border border-gray-800 p-3 rounded-xl" required />
                  <input placeholder="CNPJ" value={newCompany.cnpj} onChange={e => setNewCompany({...newCompany, cnpj: e.target.value})} className="bg-black border border-gray-800 p-3 rounded-xl" required />
                  <button className="md:col-span-2 bg-red-600 py-3 rounded-xl font-bold">Adicionar Empresa</button>
                </form>
                <div className="space-y-2">
                  {companies.map(c => (
                    <div key={c.id} className="bg-gray-900 p-4 rounded-xl border border-gray-800 flex justify-between">{c.name} <span className="text-xs text-gray-500 font-mono">{c.cnpj}</span></div>
                  ))}
                </div>
              </div>
            )}

            {currentPage === 'ADD_DELIVERY' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Nova Entrega</h2>
                <form onSubmit={handleAddDelivery} className="bg-gray-900 p-6 rounded-2xl border border-gray-800 space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Empresa Solicitante</label>
                    <select value={newDelivery.companyId} onChange={e => setNewDelivery({...newDelivery, companyId: e.target.value})} className="w-full bg-black border border-gray-800 p-3 rounded-xl" required>
                      <option value="">Selecione a Empresa...</option>
                      {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Dados do Recebedor</label>
                    <input placeholder="Nome do Destinatário" value={newDelivery.recipient} onChange={e => setNewDelivery({...newDelivery, recipient: e.target.value})} className="w-full bg-black border border-gray-800 p-3 rounded-xl" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Local da Entrega</label>
                    <input placeholder="Endereço Completo" value={newDelivery.address} onChange={e => setNewDelivery({...newDelivery, address: e.target.value})} className="w-full bg-black border border-gray-800 p-3 rounded-xl" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-red-500 uppercase tracking-widest ml-1">Agendamento (Opcional)</label>
                    <input type="datetime-local" value={newDelivery.scheduledDate} onChange={e => setNewDelivery({...newDelivery, scheduledDate: e.target.value})} className="w-full bg-black border border-gray-800 p-3 rounded-xl text-white outline-none focus:border-red-600 transition-all" />
                  </div>
                  <button className="w-full bg-red-600 py-4 rounded-xl font-bold shadow-lg shadow-red-900/20 mt-4 hover:bg-red-500 transition-all">Confirmar Cadastro</button>
                </form>
              </div>
            )}
          </main>

          <nav className="fixed bottom-0 left-0 right-0 bg-gray-900/95 backdrop-blur-md border-t border-gray-800 p-4 flex justify-around items-center z-50">
            <button onClick={() => setCurrentPage(user?.role === 'ADM' ? 'ADM' : 'DASHBOARD')} className={`flex flex-col items-center gap-1 transition-all ${['ADM', 'DASHBOARD'].includes(currentPage) ? 'text-red-600 scale-110' : 'text-gray-500'}`}>
              <ICONS.Home className="w-6 h-6" /><span className="text-[10px] font-bold">INÍCIO</span>
            </button>
            <button onClick={() => selectedDelivery && setCurrentPage('DETAIL')} disabled={!selectedDelivery} className={`flex flex-col items-center gap-1 transition-all ${currentPage === 'DETAIL' ? 'text-red-600 scale-110' : 'text-gray-500'} disabled:opacity-20`}>
              <ICONS.Map className="w-6 h-6" /><span className="text-[10px] font-bold">MAPA</span>
            </button>
            <button onClick={() => setCurrentPage('HISTORY')} className={`flex flex-col items-center gap-1 transition-all ${currentPage === 'HISTORY' ? 'text-red-600 scale-110' : 'text-gray-500'}`}>
              <ICONS.Chart className="w-6 h-6" /><span className="text-[10px] font-bold">HISTÓRICO</span>
            </button>
          </nav>
        </>
      )}
    </div>
  );
};

export default App;
