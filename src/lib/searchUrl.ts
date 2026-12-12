import type { FilterState, PropertyType } from '../types';
import { ALL_AMENITIES_LIST } from '../data/mockProperties';

const PROPERTY_TYPES: PropertyType[] = [
  'Single Family',
  'Condo',
  'Townhouse',
  'Luxury Villa',
  'Penthouse',
  'Multi-Family',
  'Land',
];

const LISTING_TYPES = ['all', 'sale', 'rent'] as const;
const SORT_OPTIONS = ['featured', 'price-asc', 'price-desc', 'newest', 'sqft-desc'] as const;
const FILTER_QUERY_KEYS = [
  'q',
  'listing',
  'types',
  'minPrice',
  'maxPrice',
  'beds',
  'baths',
  'minSqFt',
  'maxSqFt',
  'amenities',
  'sort',
];

function readNumber(
  searchParams: URLSearchParams,
  key: string,
  fallback: number,
  min: number,
  max: number,
): number {
  const raw = searchParams.get(key);
  if (raw === null || raw.trim() === '') return fallback;

  const value = Number(raw);
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

function readList(searchParams: URLSearchParams, key: string): string[] {
  return (searchParams.get(key) ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
}

export function parseFiltersFromSearch(search: string, defaults: FilterState): FilterState {
  const searchParams = new URLSearchParams(search);
  const listingValue = searchParams.get('listing');
  const sortValue = searchParams.get('sort');
  const minPrice = readNumber(searchParams, 'minPrice', defaults.minPrice, 0, 10000000);
  const maxPrice = Math.max(
    minPrice,
    readNumber(searchParams, 'maxPrice', defaults.maxPrice, 0, 10000000),
  );
  const minSqFt = readNumber(searchParams, 'minSqFt', defaults.minSqFt, 0, 20000);
  const maxSqFt = Math.max(
    minSqFt,
    readNumber(searchParams, 'maxSqFt', defaults.maxSqFt, 0, 20000),
  );

  return {
    ...defaults,
    searchQuery: searchParams.get('q') ?? defaults.searchQuery,
    listingType: LISTING_TYPES.includes(listingValue as (typeof LISTING_TYPES)[number])
      ? (listingValue as FilterState['listingType'])
      : defaults.listingType,
    propertyTypes: readList(searchParams, 'types').filter(
      (value): value is PropertyType => PROPERTY_TYPES.includes(value as PropertyType),
    ),
    minPrice,
    maxPrice,
    minBeds: readNumber(searchParams, 'beds', defaults.minBeds, 0, 4),
    minBaths: readNumber(searchParams, 'baths', defaults.minBaths, 0, 4),
    minSqFt,
    maxSqFt,
    amenities: readList(searchParams, 'amenities').filter((value) =>
      ALL_AMENITIES_LIST.includes(value),
    ),
    sortBy: SORT_OPTIONS.includes(sortValue as (typeof SORT_OPTIONS)[number])
      ? (sortValue as FilterState['sortBy'])
      : defaults.sortBy,
  };
}

export function buildFilterSearchParams(filters: FilterState): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.searchQuery.trim()) params.set('q', filters.searchQuery.trim());
  if (filters.listingType !== 'all') params.set('listing', filters.listingType);
  if (filters.propertyTypes.length) params.set('types', filters.propertyTypes.join(','));
  if (filters.minPrice > 0) params.set('minPrice', String(filters.minPrice));
  if (filters.maxPrice < 10000000) params.set('maxPrice', String(filters.maxPrice));
  if (filters.minBeds > 0) params.set('beds', String(filters.minBeds));
  if (filters.minBaths > 0) params.set('baths', String(filters.minBaths));
  if (filters.minSqFt > 0) params.set('minSqFt', String(filters.minSqFt));
  if (filters.maxSqFt < 20000) params.set('maxSqFt', String(filters.maxSqFt));
  if (filters.amenities.length) params.set('amenities', filters.amenities.join(','));
  if (filters.sortBy !== 'featured') params.set('sort', filters.sortBy);

  return params;
}

export function createSearchUrl(filters: FilterState, currentUrl: string): string {
  const url = new URL(currentUrl);
  FILTER_QUERY_KEYS.forEach((key) => url.searchParams.delete(key));
  buildFilterSearchParams(filters).forEach((value, key) => url.searchParams.set(key, value));
  return url.toString();
}
