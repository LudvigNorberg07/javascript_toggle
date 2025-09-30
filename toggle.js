document.addEventListener("DOMContentLoaded",function(){
    const btn=document.getElementById("btn");
    const btn2=document.getElementById("btn2electricboogalo")

    btn.addEventListener("click",function(){
        btn.classList.add("no_displ");
        btn.classList.remove("displ");
        btn2.classList.add("displ");
        btn2.classList.remove("no_displ");
    });

    btn2.addEventListener("click",function(){
        btn.classList.add("displ");
        btn.classList.remove("no_displ");
        btn2.classList.add("no_displ");
        btn2.classList.remove("displ");
    });
});