const testimonialsArray = [
    {
        author: {
            name: 'Amir Khan',
            image: 'author-01.jpg',
        },
        text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptates voluptate,Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptatesLorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptates',
        date: '23rd May',
    },
    {
        author: {
            name: 'Abdullah Shah',
            image: 'author-02.jpg',
        },
        text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptates voluptate,Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptatesLorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptates',
        date: '15th June',
    },
];

const containerElement = document.querySelector('.testimonials-container');

const makeTestimonialCard = testimonial => {
    return `
    <div class= "testimonial-card">
    <img src="${testimonial.author.image}">
    <h2>${testimonial.author.name}</h2>
    <p>${testimonial.text}</p>
    <date id="date">Written on ${testimonial.date}</date>
    </div>`
}

let currentTestimonial = 0;

const nextTestimonial = () => {
    if (currentTestimonial < testimonialsArray.length - 1) {
        currentTestimonial += 1;
        updatePage();
    }    
}

const previousTestimonial = () => {
    if (currentTestimonial > 0 ) {
        currentTestimonial -= 1;
        updatePage();
    }
}

const updatePage = () => {
    let markup = makeTestimonialCard(testimonialsArray[currentTestimonial]);

    if (testimonialsArray.length > 0 ) {
        markup += `<nav>
        <button onclick="previousTestimonial()">Previous</button>
        <button onclick="nextTestimonial()">Next</button>
        </nav>`
    }
    containerElement.innerHTML = markup;
}
updatePage();
