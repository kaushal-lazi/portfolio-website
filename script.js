// STICKY HEADER ON SCROLL
const stickyHeader = document.getElementById('sticky-header');
window.addEventListener('scroll', () => {
  if(window.scrollY > window.innerHeight / 2){
    stickyHeader.classList.add('active');
  } else {
    stickyHeader.classList.remove('active');
  }
});
// WORK SECTION FLOATING SHAPES
const workCanvas = document.getElementById('work-bg');
const workCtx = workCanvas.getContext('2d');
workCanvas.width = window.innerWidth;
workCanvas.height = document.querySelector('.work').offsetHeight;

let shapes = [];

class Shape {
  constructor() {
    this.x = Math.random() * workCanvas.width;
    this.y = Math.random() * workCanvas.height;
    this.size = Math.random() * 50 + 30;
    this.speedX = (Math.random() - 0.5) * 1;
    this.speedY = (Math.random() - 0.5) * 1;
    this.color = `rgba(51,58,47,${Math.random()*0.1 + 0.05})`;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x > workCanvas.width) this.x = 0;
    if(this.x < 0) this.x = workCanvas.width;
    if(this.y > workCanvas.height) this.y = 0;
    if(this.y < 0) this.y = workCanvas.height;
  }
  draw() {
    workCtx.fillStyle = this.color;
    workCtx.beginPath();
    workCtx.arc(this.x,this.y,this.size,0,Math.PI*2);
    workCtx.fill();
  }
}

function initShapes() {
  shapes = [];
  for(let i=0;i<40;i++){
    shapes.push(new Shape());
  }
}

function animateShapes() {
  workCtx.clearRect(0,0,workCanvas.width,workCanvas.height);
  shapes.forEach(s => {s.update(); s.draw();});
  requestAnimationFrame(animateShapes);
}

initShapes();
animateShapes();

window.addEventListener('resize', () => {
  workCanvas.width = window.innerWidth;
  workCanvas.height = document.querySelector('.work').offsetHeight;
  initShapes();
});


