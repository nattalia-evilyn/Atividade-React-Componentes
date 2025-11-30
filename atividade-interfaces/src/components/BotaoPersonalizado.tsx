

// Interface define o contrato do que o botão precisa receber
interface BotaoProps {
  texto: string;
  cor?: 'azul' | 'verde' | 'vermelho'; // Propriedade opcional
}

const BotaoPersonalizado = ({ texto, cor = 'azul' }: BotaoProps) => {
  return (
    <button className={`btn-base ${cor}`}>
      {texto}
    </button>
  );
};

export default BotaoPersonalizado;