import React, { createContext, useContext, useState } from 'react';

export type StatusPedido = 'pendente' | 'em_rota' | 'entregue' | 'cancelado';

export interface Endereco {
  rua: string;
  numero: string;
  bairro: string;
  cep: string;
  cidade: string;
  estado: string;
  latitude?: number;
  longitude?: number;
  ordem?: number;
}

export interface Pedido {
  id: string;
  cliente: string;
  telefone: string;
  endereco: Endereco;
  status: StatusPedido;
  motoboy?: string;
  observacoes: string;
  dataCriacao: string;
  dataEntrega?: string;
  comprovante?: {
    foto: string;
    nomeRecebedor: string;
    documento: string;
    parentesco: string;
    data: string;
  };
}

export interface PedidosContextType {
  pedidos: Pedido[];
  addPedido: (pedido: Omit<Pedido, 'id' | 'dataCriacao'>) => void;
  updatePedido: (id: string, updates: Partial<Pedido>) => void;
  deletePedido: (id: string) => void;
  getPedidoById: (id: string) => Pedido | undefined;
  getPedidosByStatus: (status: StatusPedido) => Pedido[];
  getPedidosByMotoboy: (motoboy: string) => Pedido[];
}

const PedidosContext = createContext<PedidosContextType | undefined>(undefined);

// Mock data
const MOCK_PEDIDOS: Pedido[] = [
  {
    id: '001',
    cliente: 'João Silva',
    telefone: '(11) 99999-0001',
    endereco: {
      rua: 'Rua A',
      numero: '123',
      bairro: 'Centro',
      cep: '01310-100',
      cidade: 'São Paulo',
      estado: 'SP',
      latitude: -23.5505,
      longitude: -46.6333,
    },
    status: 'entregue',
    motoboy: 'Carlos',
    observacoes: 'Entregar entre 9h e 17h',
    dataCriacao: '2024-02-25',
    dataEntrega: '2024-02-25',
    comprovante: {
      foto: 'https://via.placeholder.com/300',
      nomeRecebedor: 'João Silva',
      documento: '123.456.789-00',
      parentesco: 'Próprio',
      data: '2024-02-25',
    },
  },
  {
    id: '002',
    cliente: 'Maria Santos',
    telefone: '(11) 99999-0002',
    endereco: {
      rua: 'Av. B',
      numero: '456',
      bairro: 'Vila Mariana',
      cep: '04102-010',
      cidade: 'São Paulo',
      estado: 'SP',
      latitude: -23.5891,
      longitude: -46.6553,
    },
    status: 'em_rota',
    motoboy: 'Pedro',
    observacoes: 'Ligação antes de chegar',
    dataCriacao: '2024-02-25',
  },
  {
    id: '003',
    cliente: 'José Oliveira',
    telefone: '(11) 99999-0003',
    endereco: {
      rua: 'Rua C',
      numero: '789',
      bairro: 'Consolação',
      cep: '01302-001',
      cidade: 'São Paulo',
      estado: 'SP',
      latitude: -23.5505,
      longitude: -46.6556,
    },
    status: 'pendente',
    observacoes: 'Não deixar com vizinhos',
    dataCriacao: '2024-02-25',
  },
];

export function PedidosProvider({ children }: { children: React.ReactNode }) {
  const [pedidos, setPedidos] = useState<Pedido[]>(MOCK_PEDIDOS);

  const addPedido = (pedido: Omit<Pedido, 'id' | 'dataCriacao'>) => {
    const newPedido: Pedido = {
      ...pedido,
      id: 'ped_' + Date.now(),
      dataCriacao: new Date().toISOString().split('T')[0],
    };
    setPedidos([...pedidos, newPedido]);
  };

  const updatePedido = (id: string, updates: Partial<Pedido>) => {
    setPedidos(
      pedidos.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const deletePedido = (id: string) => {
    setPedidos(pedidos.filter((p) => p.id !== id));
  };

  const getPedidoById = (id: string) => {
    return pedidos.find((p) => p.id === id);
  };

  const getPedidosByStatus = (status: StatusPedido) => {
    return pedidos.filter((p) => p.status === status);
  };

  const getPedidosByMotoboy = (motoboy: string) => {
    return pedidos.filter((p) => p.motoboy === motoboy);
  };

  const value: PedidosContextType = {
    pedidos,
    addPedido,
    updatePedido,
    deletePedido,
    getPedidoById,
    getPedidosByStatus,
    getPedidosByMotoboy,
  };

  return (
    <PedidosContext.Provider value={value}>{children}</PedidosContext.Provider>
  );
}

export function usePedidos(): PedidosContextType {
  const context = useContext(PedidosContext);
  if (context === undefined) {
    throw new Error('usePedidos must be used within a PedidosProvider');
  }
  return context;
}
