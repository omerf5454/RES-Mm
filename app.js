const resimler= document.querySelectorAll(".resim");
resimler.forEach(
    panel=>{
        panel.addEventListener("click",function(){
        toprak()
            panel.classList.add("active")
        })
    }
)
function toprak(){
    resimler.forEach(panel=>{
        panel.classList.remove("active")
    })
}
