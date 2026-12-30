export const PAGE_SIZE = 24;

export const STATUS_STYLES = {
  Active: {
    badge: 'bg-[#DCE9E0] text-[#173F35] border-[#C4DACB]',
    dot: 'bg-[#173F35]',
  },
  'Strike Off': {
    badge: 'bg-[#F8EFEF] text-[#783434] border-[#E7D0D0]',
    dot: 'bg-[#8F4343]',
  },
  Amalgamated: {
    badge: 'bg-[#F7F1E5] text-[#6B5329] border-[#E3D3B3]',
    dot: 'bg-[#C5A46D]',
  },
  'Under Liquidation': {
    badge: 'bg-[#F1F3F0] text-[#4E5851] border-[#DCE1DC]',
    dot: 'bg-[#737D76]',
  },
};

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'name_asc', label: 'Company Name (A–Z)' },
  { value: 'name_desc', label: 'Company Name (Z–A)' },
  { value: 'capital_desc', label: 'Paid-up Capital (High to Low)' },
  { value: 'capital_asc', label: 'Paid-up Capital (Low to High)' },
  { value: 'incorporated_desc', label: 'Newest Incorporated' },
  { value: 'incorporated_asc', label: 'Oldest Incorporated' },
];

export const SEARCH_SUGGESTIONS = [
  { label: 'Chandika Textiles', query: 'Chandika Textiles', tag: 'Exact' },
  { label: 'Chndika', query: 'Chndika', tag: 'Spelling' },
  { label: 'Sahaidriya', query: 'Sahaidriya', tag: 'Spelling' },
  { label: 'Everline Foods', query: 'Everline Foods', tag: 'Former name' },
  { label: 'U63241UP2023PTC100000', query: 'U63241UP2023PTC100000', tag: 'CIN' },
  { label: 'Manthan Logistics', query: 'Manthan Logistics', tag: 'Similar' },
];
