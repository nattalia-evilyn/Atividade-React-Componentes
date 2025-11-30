interface ListaProps {
  titulo: string;
  habilidades: string[]; // Array de textos
}

const ListaHabilidades = ({ titulo, habilidades }: ListaProps) => {
  return (
    <div className="lista-skills">
      <h4>{titulo}</h4>
      <ul>
        {habilidades.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default ListaHabilidades;