export const getScoreColorClass = (score: number): string => {
  if (score >= 90) return 'excellent';
  if (score >= 80) return 'good';
  if (score >= 50) return 'fair';
  return 'poor';
};

export const getScoreBadgeClass = (score: number): string => {
  if (score >= 80) return 'bg-green-100 text-green-800';
  if (score >= 50) return 'bg-yellow-100 text-yellow-800';
  return 'bg-red-100 text-red-800';
};

export const getScoreBgClass = (score: number): string => {
  if (score >= 80) return 'bg-green-100 text-green-800';
  if (score >= 50) return 'bg-yellow-100 text-yellow-800';
  return 'bg-red-100 text-red-800';
};

export const getScoreStyles = (score: number) => {
  if (score >= 90) return {
    bg: 'bg-green-100',
    text: 'text-green-800',
    gradient: 'linear-gradient(135deg, #10b981, #059669)'
  };
  if (score >= 80) return {
    bg: 'bg-green-100',
    text: 'text-green-800',
    gradient: 'linear-gradient(135deg, #34d399, #10b981)'
  };
  if (score >= 50) return {
    bg: 'bg-yellow-100',
    text: 'text-yellow-800',
    gradient: 'linear-gradient(135deg, #fbbf24, #f59e0b)'
  };
  return {
    bg: 'bg-red-100',
    text: 'text-red-800',
    gradient: 'linear-gradient(135deg, #f87171, #ef4444)'
  };
};