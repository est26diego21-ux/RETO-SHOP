const productos = [{
    id: 1,
    nombre: "Funda de telefono",
    precio: 500,
    stock: 10,
    imagen: "https://m.media-amazon.com/images/I/61W+2q5BKhL._AC_UF1000,1000_QL80_.jpg",
    descripcion: "Funda para telefono, adaptable para cualquier modelo de smartphone"
},
{
    id: 2,
    nombre: "Perritos",
    precio: 10,
    stock: 100,
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJPR8OObuf55aprd0xgmZqKd5SZ6vCHh6g7w&s",
    descripcion: "Funda para telefono, adaptable para cualquier modelo de smartphone"
},
{
    id: 3,
    nombre: "audifonos",
    precio: 300,
    stock: 2,
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDgq92h2eK6v9qP8Lvb76wnlfc0wJorKlweQ&s",
    descripcion: "Funda para telefono, adaptable para cualquier modelo de smartphone"
},
{
    id: 4,
    nombre: "Gatitos",
    precio: 200,
    stock: 35,
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1mu_ZownJdWsVM5me7G1dswMQiiAOJzjhWA&s",
    descripcion: "Funda para telefono, adaptable para cualquier modelo de smartphone"
},
{
    id: 5,
    nombre: "Capibara",
    precio: 5000,
    stock: 0,
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfj3pAT1hFOE9n3Bc-y85IB_wioOKtZF2yEw&s",
    descripcion: "Funda para telefono, adaptable para cualquier modelo de smartphone"
}];

const conReintentos = async(fn, intentos = 3) => {
    for (let i = 1; i < intentos; i++) {
        try{
            return await fn();
        }catch(error){
            if(i=== intentos) throw error;
            await new Promise((r) => setTimeout(r, 1000*i));
        }
    };
};

const pedirProductos = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const huboError = Math.random() < 0.3;
            if (huboError) {
                reject(new Error("Error de conexion"));
            } else {
                resolve(productos);
            }
        }, 500);
    });
};

export const obtenerProductos = () => conReintentos(pedirProductos, 3);

export const obtenerProductosporId = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
          const productFound = productos.find((producto) => producto.id === Number(id));
          if (productFound){
            resolve(productFound);
          } else {
            reject(new Error("No exisite un producto con el id: ", id));
          }
        }, 1000);
    });
};