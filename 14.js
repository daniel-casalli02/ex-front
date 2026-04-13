import { useState } from 'react';

export default function DepositoDuplo() {
  const [dinheiro, setDinheiro] = useState(0);

  const transferir = () => {
    setDinheiro(valorAnterior => valorAnterior + 100);
    setDinheiro(valorAnterior => valorAnterior + 100);
  };

  return (
    <div>
      <h1>Saldo: R$ {dinheiro}</h1>
      <button onClick={transferir}>Depositar R$ 200,00</button>
    </div>
  );
}