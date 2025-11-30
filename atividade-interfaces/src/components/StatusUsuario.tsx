interface StatusProps {
  online: boolean; // Recebe verdadeiro ou falso
  nomeUsuario: string;
}

const StatusUsuario = ({ online, nomeUsuario }: StatusProps) => {
  return (
    <div className="status-container">
      <span className={`indicador ${online ? 'online' : 'offline'}`}></span>
      <p>
        {nomeUsuario} está {online ? <strong>Online</strong> : <em>Offline</em>}
      </p>
    </div>
  );
};

export default StatusUsuario;