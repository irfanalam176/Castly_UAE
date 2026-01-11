export const formatIban = (value: string) => {
  // FORMAT THE IABN
  let cleaned = value.replace(/[^a-zA-Z0-9]/g, '');

  if (cleaned.length > 4) {
    cleaned = cleaned.replace(/(.{4})(?=.)/g, '$1 ');
  }

  return cleaned.toLocaleUpperCase();
};
