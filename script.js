
const slides = document.querySelectorAll('.carousel-slide');
const modal = document.getElementById('modal');
const modalImagen = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const closeModal = document.querySelector('.close');

slides.forEach(slides => {
    slides.addEventListener('click', function(){
        modal.style.display = "flex";
        modalImagen.src = this.querySelector('img').src;
        modalTitle.textContent = this.querySelector('img').getAttribute('data-title');
        modalDescription.textContent = this.querySelector('img').getAttribute('data-description');
        modal.style.display = 'block';
    });     
    
});

closeModal.addEventListener('click',function(){
    modal.style.display = 'none';
})

window.addEventListener("click", e => {
    if(e.target == modal){
        modal.style.display = "none";
    }
});


