import { useQuery } from '@tanstack/react-query';
import {
  fetchProducts,
  fetchFeatured,
  fetchProductBySlug,
  fetchCombos,
  fetchComboBySlug,
  fetchSettings,
} from './api.js';

const HOUR = 1000 * 60 * 60;

export const useProducts = (params) =>
  useQuery({
    queryKey: ['products', params],
    queryFn: () => fetchProducts(params),
    staleTime: 5 * 60 * 1000,
  });

export const useFeatured = () =>
  useQuery({ queryKey: ['featured'], queryFn: fetchFeatured, staleTime: 5 * 60 * 1000 });

export const useProduct = (slug) =>
  useQuery({
    queryKey: ['product', slug],
    queryFn: () => fetchProductBySlug(slug),
    enabled: Boolean(slug),
  });

export const useCombos = () =>
  useQuery({ queryKey: ['combos'], queryFn: fetchCombos, staleTime: 5 * 60 * 1000 });

export const useCombo = (slug) =>
  useQuery({
    queryKey: ['combo', slug],
    queryFn: () => fetchComboBySlug(slug),
    enabled: Boolean(slug),
  });

// Settings rarely change; cache aggressively.
export const useSettings = () =>
  useQuery({ queryKey: ['settings'], queryFn: fetchSettings, staleTime: HOUR });
