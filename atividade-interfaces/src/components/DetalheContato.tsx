// Definindo o tipo do objeto separadamente para organizar
type Endereco = {
  cidade: string;
  estado: string;
}

interface ContatoProps {
  email: string;
  endereco: Endereco; // Propriedade que é um objeto
}

const DetalheContato = ({ email, endereco }: ContatoProps) => {
  return (
    <div className="contato-info">
      <p>📧 {email}</p>
      <p>📍 {endereco.cidade} - {endereco.estado}</p>
    </div>
  );
};

export default DetalheContato;