const photo = document.getElementById("photo");
const statusKU = document.getElementById("status");
const button = document.getElementById("new-btn");

function newphoto() {
    statusKU.textContent = 'Loding...';
   photo.src = "https://picsum.photos/600/400?random=" + Date.now();
}

photo.addEventListener('load', function(){
    statusKU.textContent = "";
})

photo.addEventListener("error" , function () {
statusKU.textContent = "Could not load the photo, check your internet"
})

button.addEventListener('click', newphoto);
newphoto(); 