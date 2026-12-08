import { useQuery } from '@tanstack/react-query';
import type { Agent, ApiResponse, ValorantMap, Weapon } from '../types/valorant';
import { useLanguage } from '../i18n';

const API_BASE = 'https://valorant-api.com/v1';

async function requestApi<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`API request failed (${response.status})`);
  return response.json() as Promise<T>;
}

export function useAgents() {
  const { language } = useLanguage();
  const apiLanguage = language === 'th' ? 'th-TH' : 'en-US';
  return useQuery({
    queryKey: ['valorant', 'agents', apiLanguage],
    queryFn: async () => {
      const result = await requestApi<ApiResponse<Agent[]>>(
        `${API_BASE}/agents?isPlayableCharacter=true&language=${apiLanguage}`,
      );
      return result.data
        .filter((agent) => agent.isPlayableCharacter && agent.displayIcon)
        .sort((a, b) => a.displayName.localeCompare(b.displayName, language));
    },
    staleTime: 1000 * 60 * 60 * 12,
    retry: 1,
  });
}

export function useAgent(id: string | undefined) {
  const { language } = useLanguage();
  const apiLanguage = language === 'th' ? 'th-TH' : 'en-US';
  return useQuery({
    queryKey: ['valorant', 'agent', id, apiLanguage],
    enabled: Boolean(id),
    queryFn: async () => {
      const result = await requestApi<ApiResponse<Agent>>(
        `${API_BASE}/agents/${id}?language=${apiLanguage}`,
      );
      return result.data;
    },
    staleTime: 1000 * 60 * 60 * 12,
    retry: 1,
  });
}

export function useMaps() {
  const { language } = useLanguage();
  const apiLanguage = language === 'th' ? 'th-TH' : 'en-US';
  return useQuery({
    queryKey: ['valorant', 'maps', apiLanguage],
    queryFn: async () => {
      const result = await requestApi<ApiResponse<ValorantMap[]>>(
        `${API_BASE}/maps?language=${apiLanguage}`,
      );
      return result.data
        .filter((map) => map.displayName && map.splash)
        .sort((a, b) => a.displayName.localeCompare(b.displayName, language));
    },
    staleTime: 1000 * 60 * 60 * 24,
    retry: 1,
  });
}

export function useWeapons() {
  const { language } = useLanguage();
  const apiLanguage = language === 'th' ? 'th-TH' : 'en-US';
  return useQuery({
    queryKey: ['valorant', 'weapons', apiLanguage],
    queryFn: async () => {
      const result = await requestApi<ApiResponse<Weapon[]>>(`${API_BASE}/weapons?language=${apiLanguage}`);
      return result.data;
    },
    staleTime: 1000 * 60 * 60 * 24,
    retry: 1,
  });
}
