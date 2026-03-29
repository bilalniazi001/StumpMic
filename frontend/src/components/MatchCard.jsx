import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MatchCard = ({ match }) => {
  const { id, team1, team2, status, format, live_data } = match;
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/match/${id}`)}
      className="bg-background rounded-xl p-4 border border-gray-100 hover:border-secondary transition-all cursor-pointer group"
    >
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-medium text-gray-400">{format} International</span>
        {status === 'Live' && (
          <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded text-[10px] font-bold animate-pulse">LIVE</span>
        )}
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-[10px] font-bold">
              {team1?.short_name?.[0]}
            </div>
            <span className="font-bold">{team1?.short_name || 'T1'}</span>
          </div>
          <span className="font-mono font-bold">{live_data?.current_score || '0/0'}</span>
        </div>
        <div className="flex justify-between items-center opacity-60">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-[10px] font-bold">
              {team2?.short_name?.[0]}
            </div>
            <span className="font-bold">{team2?.short_name || 'T2'}</span>
          </div>
          <span className="font-mono">{live_data?.overs ? `(${live_data.overs})` : 'Yet to bat'}</span>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t border-gray-200">
        <p className="text-xs text-secondary font-semibold">
          {live_data?.last_balls ? `Last: ${live_data.last_balls}` : 'Match in progress'}
        </p>
      </div>
    </div>
  );
};

export default MatchCard;
