import { useState, useEffect } from 'react';

export default function PuxadorInfinito() {
  const [dados, setDados] = useState([]);

  useEffect(() => {
    fetch('https://api.banco.com/dados')
      .then(res => res.json())
      .then(info => setDados(info));
  }, []); 

  return (
    <ul>
      {dados.map(item => <li key={item.id}>{item.nome}</li>)}
    </ul>
  );
}