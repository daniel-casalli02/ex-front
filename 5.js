export default function ListagemAntiga() {
  const itens = ["Espada", "Escudo", "Poção"];

  return (
    <ul>
      {itens.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}