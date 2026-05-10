const users = [
    {
        username: "johndoe",
        password: "password123",
        photos: [
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKtKkuCjVMZ09HHU7OxCs0h7421BzTwVWGjA&s", numberOfLikes: 150 },
            { url: "https://media.licdn.com/dms/image/D4E12AQG0hyhZmq0AyQ/article-cover_image-shrink_600_2000/0/1700488940348?e=2147483647&v=beta&t=eZtDe_xSbm65L-mR1tnM8vnfMpM3aWcSe8rw8o7sjSs", numberOfLikes: 230 }
        ]
    },
    {
        username: "janesmith",
        password: "securePass456",
        photos: [
            { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDCsqRYLAFDdL4Ix_AHai7kNVyoPV9Ssv1xg&s", numberOfLikes: 120 },
            { url: "https://cdn.pixabay.com/photo/2024/02/28/07/42/european-shorthair-8601492_1280.jpg", numberOfLikes: 300 },
            { url: "https://i.pinimg.com/originals/9b/59/d0/9b59d0084e3394c4228cf404bc112a51.jpg", numberOfLikes: 100 }
        ]
    }
];


const loginForm = document.querySelector("form");
const wrapper = document.querySelector(".wrapper");
const photosContainer = document.createElement("div");
photosContainer.className = "photos-container";
document.body.appendChild(photosContainer);
photosContainer.style.display = "none"; 


loginForm.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const usernameInput = document.querySelector("input[type='text']").value.trim();
    const passwordInput = document.querySelector("input[type='password']").value.trim();

    
    const user = users.find(u => u.username === usernameInput && u.password === passwordInput);

    if (user) {
        wrapper.style.display = "none";
        photosContainer.style.display = "block";



        photosContainer.innerHTML = `
            <header class="photos-header">
            <ul class="ul__lists">
        <li class="list">Oll photo</li>
        <li class="list">jhone photo</li>
        <li class="list">janesmith photo</li>
    </ul>
         <button id="logoutButton" class="btn logout-btn">Logout</button>
            </header>
        `;

        const gallery = document.createElement("div");
        gallery.className = "gallery";

        user.photos.forEach(photo => {
            const photoDiv = document.createElement("div");
            photoDiv.className = "photo";

            const img = document.createElement("img");
            img.src = photo.url;
            img.alt = "User photo";

            const likes = document.createElement("p");
            likes.textContent = `${photo.numberOfLikes} likes`;

            photoDiv.appendChild(img);
            photoDiv.appendChild(likes);
            gallery.appendChild(photoDiv);
        });

        photosContainer.appendChild(gallery);

        
        document.getElementById("logoutButton").addEventListener("click", function () {
            photosContainer.style.display = "none";
            wrapper.style.display = "block";
        });
    } else {
        alert("Invalid username or password!");
    }
});
