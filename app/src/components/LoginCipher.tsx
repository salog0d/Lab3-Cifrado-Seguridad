import React, { useState } from 'react';
import { encryptData, decryptData } from '../utils/crypto';

const LoginCipher: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [decryptedPassword, setDecryptedPassword] = useState('');
  const [dbSimulated, setDbSimulated] = useState<{ user: string; pass: string } | null>(null);

  const handleEncrypt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;

    const encrypted = encryptData(password);
    
    // Simulamos guardar en la base de datos
    setDbSimulated({
      user: username,
      pass: encrypted
    });
    
    alert('¡Datos cifrados y "guardados" en la base de datos!');
  };

  const handleDecrypt = () => {
    if (!dbSimulated) return;
    
    const decrypted = decryptData(dbSimulated.pass);
    setDecryptedPassword(decrypted);
  };

  const handleClear = () => {
    setUsername('');
    setPassword('');
    setDecryptedPassword('');
    setDbSimulated(null);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <h2>Simulador de Cifrado de Login</h2>
      
      <form onSubmit={handleEncrypt} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div>
          <label htmlFor="username">Usuario:</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Contraseña (Sensible):</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
            required
          />
        </div>
        <button type="submit" style={{ padding: '10px', cursor: 'pointer', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}>
          Cifrar y "Guardar"
        </button>
      </form>

      {dbSimulated && (
        <div style={{ marginTop: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#f9f9f9' }}>
          <h3>Estado en la Base de Datos (Simulado)</h3>
          <p><strong>Usuario:</strong> {dbSimulated.user}</p>
          <p style={{ wordBreak: 'break-all' }}><strong>Contraseña Cifrada:</strong> {dbSimulated.pass}</p>
          
          <div style={{ marginTop: '10px' }}>
            <button onClick={handleDecrypt} style={{ padding: '8px', cursor: 'pointer', marginRight: '10px' }}>
              Descifrar para Verificar
            </button>
            <button onClick={handleClear} style={{ padding: '8px', cursor: 'pointer' }}>
              Limpiar Todo
            </button>
          </div>

          {decryptedPassword && (
            <div style={{ marginTop: '10px', color: '#d32f2f' }}>
              <strong>Contraseña Descifrada:</strong> {decryptedPassword}
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: '30px', fontSize: '0.9em', color: '#666' }}>
        <p><em>Nota: En una app real, el cifrado de contraseñas suele hacerse con Hashing (ej: bcrypt), pero para datos que necesitan ser recuperados (como emails o IDs) se usa Cifrado Simétrico como AES.</em></p>
      </div>
    </div>
  );
};

export default LoginCipher;
