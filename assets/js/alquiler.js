const propiedadesEnAlquiler = [
    { 
        name: 'Apartemento Céntrico  está ubicado cerca del Teatro Colón y Avenidas Principales',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK62728-sXmW-xNdfN4gKHOfJFjO87HWll8_oePELY7Q&s=10',
        desc: 'Este departamento de lujo, está ubicado en zona residencial y es apto para extranjeros y personas con movilidad reducida',
        address: '213 calle Avenida 9 de Julio, Capital Federal CA 3491',
        rooms: 3,
        baths: 2,
        price: 2000,
        smoke: false,
        pets: true 
    },      
    { 
        name: 'Apartamento Luminoso, Decoración de Vanguardia',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0UeJYCLA90ch8vTNB58NwogYRvHLVj9evi-bvD8FMwQ&s=10',
        desc: 'Este hermoso apartamento con vista a la costanera de Vicente López',
        address: '758 Avenida del Libertador Buenos Aires, CA 8956',
        rooms: 3,
        baths: 2,
        price: 2500,
        smoke: true,
        pets: true 
    },
    { 
        name: 'Departamento Moderno en " Las 3 Torres"',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4euJktKKFX1v2Diq-bUZBCrtk5J0qOFknGrCyNmB6rA&s=10',
        desc: 'Este elegante departamento está ubicado en zona tranquila y residencial ideal para personas de edad',
        address: '321 calle Antonio Beliz, CA 3419',
        rooms: 2,
        baths: 1,
        price: 2200,
        smoke: false,
        pets: false  
    } ,
    { 
        name: 'Casa Modesta en las afueras del Barrio Ezeiza Buenos Aires',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuy39Yh_anRCd2dP5Qx1Re05XZ8NkieIC2lPAQRqiVZA&s=10',
        desc: 'Casa muy funcional, cercanía al aeropuerto de Ezeiza, zona tranquila y segura',
        address: '13455 calle María de las Mercedes CA 9960',
        rooms: 5,
        baths: 3,
        price: 9080,
        smoke: true,
        pets: true  
    } ,
    { 
        name: 'Monoambiente de Estilo Francés, todo incluido exclusivo personas con movilidad reducida',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF69EdmSAaalsEzjblzd0r6ZrTrnLx9sFJpATnqNoPQw&s=10',
        desc: 'Este monoambiente se encuentran todos los servicios incluidos, con moviliaria y terminaciones de origen francés',
        address: '154 calle Monterrey, México CA 48670',
        rooms: 1,
        baths: 1,
        price: 6700,
        smoke: false,
        pets: true  
    } ,
    { 
        name: 'Departamento en el corazón  de la Ciudad de Neuquén, ideal para estudiantes',
        imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpqDz7cma_eBHOhJdk5VndqtbZ-mhO_3szNHHiG73PGg&s=10',
        desc: 'Este departamento se encuentra cerca del principal centro comercial, zona de bancos y universidades',
        address: '970 calle Los Alerces CA 2412',
        rooms: 4,
        baths: 2,
        price: 8900,
        smoke: true,
        pets: true  
    } 
];

function renderizarPropiedadesEnAlquiler() {
    let contenedor;
    let limite;

    if (document.getElementById('propiedadesAlquilerIndex')) {
        contenedor = document.getElementById('propiedadesAlquilerIndex');
        limite = 3;
    } else if (document.getElementById('propiedadesAlquiler')) {
        contenedor = document.getElementById('propiedadesAlquiler');
        limite = propiedadesEnAlquiler.length;
    }

    for (let i = 0; i < limite; i++) {
        const propiedad = propiedadesEnAlquiler[i];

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
document.addEventListener('DOMContentLoaded', renderizarPropiedadesEnAlquiler);
