export const asset = (path) => {
  const base = import.meta.env.BASE_URL;
  return path.startsWith(base) ? path : `${base}${path.replace(/^\//, '')}`;
};
