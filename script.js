
const burnBtn = document.getElementById('burnBtn');
    const ravan = document.getElementById('ravan');
    const arrow = document.getElementById('arrow');
    const fire = document.getElementById('fire');
    const arrowSound = document.getElementById('arrowSound');
    const fireSound = document.getElementById('fireSound');

    burnBtn.addEventListener('click', () => {
      arrow.style.left = "50%";
      arrowSound.play();

      setTimeout(() => {
        fire.style.display = "block";
        fireSound.play();
        ravan.style.opacity = 0.2;
      }, 1000);

      setTimeout(() => {
        ravan.style.display = "none";
        arrow.style.display = "none";
        burnBtn.innerText = "🎉 Ravan is Defeated!";
      }, 4000);
    });