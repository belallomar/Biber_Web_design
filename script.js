
    fetch('bikes.json')
        .then(response => response.json())
        .then(data => {
            const bikeList = document.getElementById('bike-list');
            bikeList.innerHTML = ''; 

            data.forEach((bike, index) => {
                const bikeDiv = document.createElement('div');
                bikeDiv.className = 'bike';
                bikeDiv.innerHTML = `
                    <img src="/photos/bike${index + 1}.jpeg" alt="${bike.name}">
                    <h2>${bike.name}</h2>
                    <p>Price: $${bike.price}</p>
                    <a href="bike1d.html?bikeIndex=${index}">More Details</a>
                `;
                bikeList.appendChild(bikeDiv);
            });
        })
        .catch(error => console.error('Error loading bike data:', error));

    function scrollToHome() {
        const homeSection = document.getElementById('home1');
        homeSection.scrollIntoView({ behavior: 'smooth' });
    }

    function scrollToBikes() {
        const bikeList = document.getElementById('bike-list1');
        bikeList.scrollIntoView({ behavior: 'smooth' });
    }

    function scrollToabout() {
        const aboutSection = document.getElementById('about');
        aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
     function scrollToContact() {
        const contactSection = document.getElementById('contact1');
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }

    document.getElementById('contactForm').addEventListener('submit', function (event) {
        event.preventDefault();

        const email = document.getElementById('email').value;
        const topic = document.getElementById('topic').value;
        const message = document.getElementById('message').value;

        console.log('Email:', email);
        console.log('Topic:', topic);
        console.log('Message:', message);

        alert('Thank you for reaching out! Your message has been sent.');

        this.reset();
    });