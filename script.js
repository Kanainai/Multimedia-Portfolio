document.addEventListener('DOMContentLoaded', function () {
    const items = document.querySelectorAll('.portfolio-item');
    const modal = document.getElementById('image-modal');
    const img = document.getElementById('modal-image');
    const cap = document.getElementById('caption');
    const closeBtn = document.querySelector('.close-button');
    const prevBtn = document.querySelector('.prev-button');
    const nextBtn = document.querySelector('.next-button');
    let prev = null;
    let currentIndex = 0;
    const images = Array.from(items).map(item => ({
        src: item.querySelector('img').src,
        description: item.getAttribute('data-description')
    }));

    const openItem = function (item) {
        prev = document.activeElement;
        const i = item.querySelector('img');
        currentIndex = images.findIndex(image => image.src === i.src);
        img.src = i ? i.src : '';
        cap.textContent = item.getAttribute('data-description') || '';
        modal.style.display = 'block';
        modal.setAttribute('aria-hidden', 'false');
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
        try { closeBtn.focus(); } catch (e) {}
    };

    const showImage = (index) => {
        if (index < 0) {
            currentIndex = images.length - 1;
        } else if (index >= images.length) {
            currentIndex = 0;
        }
        img.src = images[currentIndex].src;
        cap.textContent = images[currentIndex].description || '';
        img.classList.remove('zoom-in'); // Reset zoom on image change
    }

    const closeModal = function () {
        modal.classList.remove('show');
        modal.addEventListener('transitionend', function handler() {
            modal.style.display = 'none';
            modal.removeEventListener('transitionend', handler);
        });
        modal.setAttribute('aria-hidden', 'true');
        img.src = '';
        img.classList.remove('zoom-in'); // Reset zoom on close
        if (prev && typeof prev.focus === 'function') {
            prev.focus();
        }
    };

    img.addEventListener('click', function () {
        img.classList.toggle('zoom-in');
    });

    prevBtn.addEventListener('click', () => {
        showImage(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        showImage(currentIndex + 1);
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
            showImage(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
            showImage(currentIndex + 1);
        } else if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });

    items.forEach(function (item) {
        const imgElement = item.querySelector('img');
        const loaderElement = item.querySelector('.loader');

        if (imgElement.complete) {
            loaderElement.style.display = 'none';
            imgElement.classList.add('loaded');
        } else {
            imgElement.addEventListener('load', function () {
                loaderElement.style.display = 'none';
                imgElement.classList.add('loaded');
            });
        }

        item.addEventListener('click', function () {
            openItem(item);
        });
        item.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                e.preventDefault();
                openItem(item);
            }
        });
    });

    closeBtn.addEventListener('click', function () {
        closeModal();
    });

    closeBtn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            closeModal();
        }
    });

    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });
});