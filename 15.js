import { useState, useEffect } from 'react';

export default function BuscaAtenta() {
  const [termo, setTermo] = useState('Martelo');

  useEffect(() => {
    fetch(`https://loja.com/produtos?q=${termo}`).then(res => res.json());
    
    console.log(`Buscando por: ${termo}`);
  }, [termo]); 
  return (
    <input 
      value={termo} 
      onChange={e => setTermo(e.target.value)} 
    />
  );
}