export interface CategoryMeta {
  title: string;
  shortLabel: string;
  desc: string;
  icon: string;
  bg: string;
  text: string;
  border: string;
  accent: string;
}

export const CATEGORIES_CONFIG: Record<string, CategoryMeta> = {
  'Pothole or Damaged Road': {
    title: 'Pothole or Damaged Road',
    shortLabel: 'Road Damage',
    desc: 'Asphalt craters, road depressions, and hazardous potholes.',
    icon: '🚧',
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    accent: 'amber'
  },
  'Broken Streetlight': {
    title: 'Broken Streetlight',
    shortLabel: 'Streetlight',
    desc: 'Dark corridors, non-functioning LED poles, or damaged wiring.',
    icon: '💡',
    bg: 'bg-yellow-50',
    text: 'text-yellow-800',
    border: 'border-yellow-200',
    accent: 'yellow'
  },
  'Garbage Accumulation': {
    title: 'Garbage Accumulation',
    shortLabel: 'Sanitation',
    desc: 'Overflowing dumpsters, domestic waste heaps, and uncollected trash.',
    icon: '🗑️',
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    accent: 'emerald'
  },
  'Drainage or Sewage Problem': {
    title: 'Drainage or Sewage Problem',
    shortLabel: 'Drainage',
    desc: 'Stagnant wastewater, blocked storm drains, and manhole leaks.',
    icon: '🌊',
    bg: 'bg-cyan-50',
    text: 'text-cyan-800',
    border: 'border-cyan-200',
    accent: 'cyan'
  },
  'Water Leakage': {
    title: 'Water Leakage',
    shortLabel: 'Water Supply',
    desc: 'Main distribution line leaks, broken municipal water valves.',
    icon: '💧',
    bg: 'bg-blue-50',
    text: 'text-blue-800',
    border: 'border-blue-200',
    accent: 'blue'
  },
  'Damaged Footpath': {
    title: 'Damaged Footpath',
    shortLabel: 'Pedestrian Walkway',
    desc: 'Broken pavers, missing pedestrian tiles, and walkway encroachments.',
    icon: '🚶',
    bg: 'bg-orange-50',
    text: 'text-orange-800',
    border: 'border-orange-200',
    accent: 'orange'
  },
  'Other Public Problem': {
    title: 'Other Public Problem',
    shortLabel: 'Other Issue',
    desc: 'Fallen trees, dangerous utility poles, or civic infrastructure damage.',
    icon: '⚠️',
    bg: 'bg-purple-50',
    text: 'text-purple-800',
    border: 'border-purple-200',
    accent: 'purple'
  }
};

export const getCategoryMeta = (category: string): CategoryMeta => {
  return (
    CATEGORIES_CONFIG[category] || {
      title: category || 'Civic Infrastructure',
      shortLabel: category || 'General',
      desc: 'Public infrastructure grievance.',
      icon: '🏛️',
      bg: 'bg-slate-50',
      text: 'text-slate-700',
      border: 'border-slate-200',
      accent: 'slate'
    }
  );
};

