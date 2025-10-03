use(anime_store);

db.productos.insertMany(
    {
        "sku": "A101",
        "name": "Figura Naruto Uzumaki",
        "category": "Figuras",
        "price": 120000,
        "stock": 10,
        "anime": "Naruto",
        "rating": 4.8,
        "tags": ["coleccionable", "resina", "edición especial"],
        "provider": {
            "name": "OtakuDistribuciones",
            "country": "Japón"
        }

    });

// Agregar a todos los productos las siguientes propiedades:
/**
available: true
origin: "Importado" */

db.productos.insertOne(
    {},
    {
        $set: {
            "available": true,
            "origin": "Importado"
        }
    }
);


//Actualizar un dato
//Producto con sku: A034, actualizar stock a 15.
db.productos.updateOne(
    { sku: "A034" },
    {
        $set: {
            stock: 15
        }
    }
);

//Producto con sku: A018, cambiar el country del provider a "Colombia".

db.productos.updateOne(
    { sku: "A018" },
    {
        $set: {
            provider: {
                name: "ShueishaLatino",
                country: "Colombia"
            }
        }
    }
);

//Producto con sku: A059, agregar un nuevo tag: "oferta".

db.productos.updateOne(
    { sku: "A059" },
    {
        $push: {
            tags: "oferta"
        }
    }
); //NO EXISTE EL A059

//Producto con sku: A012, agregar dos nuevos tags: "nuevo", "popular".

db.productos.updateOne(
    { sku: "A012" },
    {
        $push: {
            tags: { $each: ["popular", "nuevo"] }

        }
    }
);

//Producto con sku: A025, agregar los tags "descuento", "outlet".
db.productos.updateOne(
    { sku: "A025" },
    {
        $push: {
            tags: { $each: ["descuento", "outlet"] }

        }
    }
);

//Producto llamado "Camiseta Goku Ultra Instinct", cambiar el price a 45000.

db.productos.updateOne(
    { "name": "Camiseta Goku Ultra Instinct" },
    {
        $set: {
            "price": 45000,
        }
    }
);


//Renombrar la propiedad origin a import_type.

db.productos.updateMany(
    {},
    {
        $rename: {"origin": "import_type"}
    }
);

//Cambiar el import_type a "Nacional" para los productos cuyo proveedor esté en Colombia.

db.productos.updateMany(
    { "provider.country": 'Colombia'},
    {
        $set: {"import_type": "Nacional"}
    }
);

//Mostrar los productos de la categoría "Mangas"

db.productos.find({ category: "Mangas" });

//Mostrar los productos que tienen un precio mayor a 50000
db.productos.find(
    {
        price: {
            $gt: 50000
        }
    }
);
//Mostrar los productos que no son de la categoría "Figuras"
db.productos.find(
    {
        category: {
            $ne: "Figuras"
        }
    }
);

//Mostrar el sku, name y tags de los productos que tienen calificación mayor a 4.5.
db.productos.find(
    {
        rating: {
            $gt: 4.5
        }
    },
    {
        sku: 1,
        name: 1,
        tags: 1
    }
);

//Mostrar sku, name, y price de los productos con stock menor a 5.

db.productos.find(
    {
        stock: {
            $lt: 5
        }
    },{
        sku: 1,
        name: 1,
        tags: 1
    }
);

//Eliminar la propiedad available de todos los documentos.
db.productos.updateMany(
    {},
    {
        $unset: { "available": "" }
    }
);

//Eliminar el tag "descuento" del producto con sku: A025.

db.productos.updateOne(
    { sku: "A025" },
    { $pull: { tags: "descuento" } }
);

//Eliminar los tags "nuevo" y "popular" del producto con sku: A012.

db.productos.updateOne(
    { sku: "A012" },
    { $pull: { tags: {$in: ["nuevo","popular" ]} }}
);

//Eliminar el producto con sku: A043.

db.productos.deleteOne({ sku: "A043" });

//Eliminar todos los productos con stock igual a 0.

db.productos.deleteMany({ stock: { $eq: 0 } });


