const propiedadesEnVenta = [
    { 
        name: 'Residencia de lujo está ubicado en zona exclusiva de la ciudad cerca de todo',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ4faOhfabU-amrOka4u1s_rzWvca03ZOJBxy18S2vPg&s=10',
        desc:'Esta residencia está ubicado en una zona residencial',
        address: '474 Avenida New York, CA 8589', 
        rooms: 5,
        baths: 5,
        price: 5000,
        smoke: false,
        pets: false 
    },      
    { 
        name: 'Casa acogedora en Country Privado',
        imgSrc: 'https://imgar.zonapropcdn.com/avisos/1/00/59/03/94/00/360x266/2050893145.jpg?isFirstImage=true',
        desc: ' Esta casa acogedora se encuentra ubicada al Norte del Camping de Golf One',
        address: '899 calle Las Heras, Capital Federal, CA 3456',
        rooms: 4,
        baths: 2,
        price: 1500,
        smoke: false,
        pets: true 
    },
    { 
        name: 'Casa con Diseño Moderno',
        imgSrc: 'https://d1acdg20u0pmxj.cloudfront.net/listings/84fc026d-d580-4d6a-a45a-0111518851b9/860x440/87cc8f43-0285-413b-9076-dd91a4fc4363.jpg',
        desc: 'Este casa de lujo ofrece una pileta, solarium , spa y cancha de tenis vistas espectaculares',
        address: '781  Avenida Torrente, San Isidro Buenos Aires, CA 7832',
        rooms: 5,
        baths: 3,
        price: 6500,
        smoke: false,
        pets: true  
    } ,
    { 
        name: 'Casa Minimalista con Piedras y Vista Panorámica',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT73z6Ywa7K6rkFEOQBzK2U3qHkAYdUY6P-81xRJXc79Q&s',
        desc: 'Vista a los Lagos de en sueño',
        address: '428 Avenida de Los Incas, Córdoba CA 2275',
        rooms: 6,
        baths: 6,
        price: 74500,
        smoke: true,
        pets: false  
    } ,
    { 
        name: 'Cabaña de Veraneo en Las Colinas ideal para el relax',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYU-ycx4fWMhDnyDr9-bFQlIk-xf33cBAJ-pl2Z88CFA&s',
        desc: 'Tiene una vista impresionante al mar',
        address: '2010 Paseo General Rivas, Mar del Plata CA 2169',
        rooms: 10,
        baths: 8,
        price: 50788,
        smoke: true,
        pets: true  
    } ,
    { 
        name: 'Casa Minimalista Amplia, Cómoda y de Gran Confort',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0BZovsQXVRlDRaz3DU9f4OM7pxncEoh2nXkYjKVcN5Q&s',
        desc: 'Ofrece espacios verdes de gran longitud ideal para familias',
        address: '1070 Avenida Las Rocas , Mendoza CA 4233',
        rooms: 5,
        baths: 4,
        price: 10000,
        smoke: false,
        pets: true  
    } 
];




function renderizarPropiedadesEnVenta() {
    let contenedor;
    let limite;

    if (document.getElementById('propiedadesVentaIndex')) {
        contenedor = document.getElementById('propiedadesVentaIndex');
        limite = 3;
    } else if (document.getElementById('propiedadesVenta')) {
        contenedor = document.getElementById('propiedadesVenta');
        limite = propiedadesEnVenta.length;
    }

    for (let i = 0; i < limite; i++) {
        const propiedad = propiedadesEnVenta[i];

        const divCol = document.createElement('div');
        divCol.className = 'col-md-4 mb-4';

        const cardDiv = document.createElement('div');
        cardDiv.className = 'card';
        divCol.appendChild(cardDiv);

        const img = document.createElement('img');
        img.src = propiedad.imgSrc;
        img.className = 'card-img-top';
        img.alt = propiedad.name;
        cardDiv.appendChild(img);

        const cardBody = document.createElement('div');
        cardBody.className = 'card-body';
        cardDiv.appendChild(cardBody);

        cardBody.innerHTML = `
            <h5 class="card-title">${propiedad.name}</h5>
            <p class="card-text">${propiedad.desc}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${propiedad.address}</p>
            <p>
                <i class="fas fa-bed"></i> ${propiedad.rooms} Habitaciones |
                <i class="fas fa-bath"></i> ${propiedad.baths} Baños
            </p>
            <p><i class="fas fa-dollar-sign"></i> ${propiedad.price}</p>
            <p class="${propiedad.smoke ? 'text-success' : 'text-danger'}">
                <i class="${propiedad.smoke ? 'fas fa-smoking' : 'fas fa-smoking-ban'}"></i> ${propiedad.smoke ? 'Permitido fumar' : 'No se permite fumar'}
            </p>
            <p class="${propiedad.pets ? 'text-success' : 'text-danger'}">
                <i class="${propiedad.pets ? 'fas fa-paw' : 'fa-solid fa-ban'}"></i> ${propiedad.pets ? 'Mascotas permitidas' : 'No se permiten mascotas'}
            </p>
        `;

        contenedor.appendChild(divCol);
    }
}

document.addEventListener('DOMContentLoaded', renderizarPropiedadesEnVenta);
