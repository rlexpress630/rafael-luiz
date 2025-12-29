
import React from 'react';
import { Delivery, DeliveryStatus } from '../types';
import { COLORS, ICONS } from '../constants';

interface DeliveryCardProps {
  delivery: Delivery;
  onUpdateStatus?: (id: string, newStatus: DeliveryStatus) => void;
  onViewDetails?: (delivery: Delivery) => void;
}

const DeliveryCard: React.FC<DeliveryCardProps> = ({ delivery, onUpdateStatus, onViewDetails }) => {
  const statusColors = {
    [DeliveryStatus.AWAITING]: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
    [DeliveryStatus.IN_ROUTE]: 'bg-blue-500/20 text-blue-500 border-blue-500/30',
    [DeliveryStatus.DELIVERED]: 'bg-green-500/20 text-green-500 border-green-500/30',
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 flex flex-col gap-3 hover:border-red-500 transition-colors">
      <div className="flex justify-between items-start">
        <div className="flex flex-col">
          <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Destinatário</span>
          <span className="text-white font-medium">{delivery.recipient}</span>
        </div>
        <span className={`text-[10px] px-2 py-1 rounded-full border ${statusColors[delivery.status]}`}>
          {delivery.status}
        </span>
      </div>
      
      <div className="flex items-center gap-2 text-gray-400">
        <ICONS.Map className="w-4 h-4 text-red-500" />
        <span className="text-sm truncate">{delivery.address}</span>
      </div>

      {delivery.scheduledDate && (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-red-600/10 rounded-lg border border-red-600/20">
          <svg className="w-3.5 h-3.5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-[10px] font-bold text-red-500 uppercase">
            Agendado: {new Date(delivery.scheduledDate).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      )}

      <div className="flex justify-between items-center mt-2 border-t border-gray-700 pt-3">
        <span className="text-[10px] text-gray-500">
          ID: {delivery.id}
        </span>
        <button 
          onClick={() => onViewDetails?.(delivery)}
          className="bg-red-600 hover:bg-red-500 text-white text-xs px-3 py-1.5 rounded-lg font-medium flex items-center gap-2 transition-all"
        >
          Detalhes <ICONS.ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default DeliveryCard;
