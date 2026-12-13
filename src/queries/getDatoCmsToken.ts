export const getDatoCmsToken = (): string => {
  const token = process.env.REACT_APP_DATOCMS_ROR_TOKEN;
  if (!token) {
    throw new Error('REACT_APP_DATOCMS_ROR_TOKEN is not configured');
  }
  return token;
};
