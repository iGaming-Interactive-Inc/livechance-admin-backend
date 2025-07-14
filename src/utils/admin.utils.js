import { v4 as uuidv4 } from 'uuid';
export const getAdminTokenCacheKey = (adminId) => {
  return `AdminToken-${adminId}`
}

export const generateSixDigitCode = () => {
  const uuid = uuidv4();
  const sixDigitCode = uuid.replace(/\D/g, '').slice(0, 6);
  return sixDigitCode
}