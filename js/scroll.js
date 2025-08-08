document.querySelectorAll('.accordion-button').forEach(button => {
    button.addEventListener('click', function () {
      setTimeout(() => {
        const isExpanded = this.classList.contains('collapsed');

        if (isExpanded) {
          this.innerHTML = this.innerHTML.replace('-', '+');
          this.style.backgroundColor = '';
          this.style.color = '';
        } else {
          this.innerHTML = this.innerHTML.replace('+', '-');
          this.style.backgroundColor = '#081158';
          this.style.color = 'white';
        }
      }, 100); 
    });
  });