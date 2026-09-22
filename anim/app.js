const sound = document.getElementById('trainSound');
const train = document.querySelector('.train');

train.addEventListener('animationiteration', () => {
  sound.volume = 0.2;
  sound.currentTime = 0;
  // sound.play();
 
});