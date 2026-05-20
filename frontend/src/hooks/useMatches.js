import { useQuery } from '@tanstack/react-query';
import { getLiveMatches } from '../services/matchService';

export const useLiveMatches = () => {
  return useQuery({
    queryKey: ['liveMatches'],
    queryFn: getLiveMatches,
    refetchInterval: 30000, // Poll every 30s as a fallback for sockets
  });
};
