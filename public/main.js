console.log('shaza');



const buttonEl = document.getElementById("btn-show")
const popupEls = document.querySelectorAll(".popup")


  function showPopups() {
    popupEls.forEach((popupEl) => {
        popupEl.classList.add("show");
        popupEl.style.padding = "30px 0"
          popupEl.style.maxHeight = "100%"

    });
  }

  // Function to hide popups
  function hidePopups() {
    popupEls.forEach((popupEl) => {
        popupEl.classList.remove("show");
        console.log("it work")
        popupEl.style.padding = "0"
        popupEl.style.maxHeight = "0"


    });
  }

buttonEl.addEventListener("mouseover", showPopups);
// buttonEl.addEventListener("mouseleave", hidePopups);
  popupEls.forEach((popupEl) => {
		popupEl.addEventListener("mouseleave", hidePopups)
	})

const link1 = document.getElementById("link1")
link1.addEventListener("mouseover", hidePopups)
link1.addEventListener("mouseleave", hidePopups)

const link2 = document.getElementById("link2")
link2.addEventListener("mouseover", hidePopups)
link2.addEventListener("mouseleave", hidePopups)

const link3 = document.getElementById("link3")
link3.addEventListener("mouseover", hidePopups)
link3.addEventListener("mouseleave", hidePopups)

const link4 = document.getElementById("link4")
link4.addEventListener("mouseover", hidePopups)
link4.addEventListener("mouseleave", hidePopups)

const link5 = document.getElementById("link5")
link5.addEventListener("mouseover", hidePopups)
link5.addEventListener("mouseleave", hidePopups)

//side bar
const toogleBtn = document.getElementById("toggle")

const closeEl=document.getElementById("close")
var menu = document.querySelector(".sidebar")
closeEl.addEventListener("click", () => {
    menu.style.width = "0%";



 });
toogleBtn.addEventListener("click", () => {

    menu.style.width = "100%";



});
