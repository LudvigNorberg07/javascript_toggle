document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("btn");
  const btn2 = document.getElementById("btn2electricboogalo");
  
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  btn.addEventListener("click", function () {
    btn.classList.add("no_displ");
    btn.classList.remove("displ");
    btn2.classList.add("displ");
    btn2.classList.remove("no_displ");

    btn2.style.backgroundColor = getRandomColor();
  });

  btn2.addEventListener("click", function () {
    btn.classList.add("displ");
    btn.classList.remove("no_displ");
    btn2.classList.add("no_displ");
    btn2.classList.remove("displ");

    btn.style.backgroundColor = getRandomColor();
  });
});
