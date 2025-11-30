interface ProdutoProps {
  nome: string;
  preco: number;
  descricao: string;
}

const CardProduto = ({ nome, preco, descricao }: ProdutoProps) => {
  return (
    <div className="card-produto">
      <h3>{nome}</h3>
      <p>{descricao}</p>
      {/* Formatando o número para moeda brasileira */}
      <span className="preco">
        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(preco)}
      </span>
    </div>
  );
};

export default CardProduto;