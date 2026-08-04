
function Perfil(){
    const usuario = {nombre: "Diego Padilla Hurtado",
        email: "est26@gmail.com",
        telefono: "449 548 06 51",

    };
    
    return(
        <div>
            <h1>MI PERFIL</h1>
            <p><strong>Nombre:</strong> {usuario.nombre}</p>
            <p><strong>email:</strong> {usuario.email}</p>
            <p><strong>Telefono:</strong> {usuario.telefono}</p>
        </div>
    );
}

export default Perfil