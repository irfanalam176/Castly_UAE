// utils/formatDate.ts
function formatDate(date: Date | null){
  if (!date) return ''; // handle null dates
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  return date.toLocaleDateString('en-US', options);
};

export default formatDate