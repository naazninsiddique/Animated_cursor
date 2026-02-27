let smallCursor = document.querySelector(".smallCursor");
let shadowCursor = document.querySelector(".shadowCursor");
let mouseX = 0;
let mouseY = 0;
let animatedId = null;
let timer = null;
let isAnimating = false;
document.addEventListener("mousemove", function (event) {
  mouseX = event.clientX;
  mouseY = event.clientY;
  smallCursor.style.left = mouseX + "px";
  smallCursor.style.top = mouseY + "px";
  if (!isAnimating) {
    //it runs only one time
    isAnimating = true;
    animatedcursor();
  }
  clearTimeout(timer);
  timer = setTimeout(() => {
    cancelAnimationFrame(animatedId);
    isAnimating = false;
    animatedId = null;
  }, 2000);
});
function animatedcursor() {
  let currentX = parseFloat(shadowCursor.style.left) || 0;
  let currentY = parseFloat(shadowCursor.style.top) || 0;
  let distanceX = mouseX - currentX;
  let distanceY = mouseY - currentY;
  shadowCursor.style.left = currentX + distanceX * 0.1 + "px";
  shadowCursor.style.top = currentY + distanceY * 0.1 + "px";
  animatedId = requestAnimationFrame(animatedcursor);
  console.log(animatedId);
}
