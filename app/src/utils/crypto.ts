import CryptoJS from 'crypto-js';

// En una aplicación real, esta llave debe estar en variables de entorno (.env)
// y nunca debe exponerse en el lado del cliente si el descifrado ocurre en el servidor.
const SECRET_KEY = 'mi-llave-secreta-super-segura';

/**
 * Cifra un texto plano usando AES.
 * @param data Texto a cifrar.
 * @returns String cifrado en formato Base64.
 */
export const encryptData = (data: string): string => {
  return CryptoJS.AES.encrypt(data, SECRET_KEY).toString();
};

/**
 * Descifra un string cifrado en AES.
 * @param cipherText Texto cifrado en Base64.
 * @returns Texto original descifrado.
 */
export const decryptData = (cipherText: string): string => {
  const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
};
