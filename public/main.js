console.log('shaza');



            const buttonEl = document.getElementById("btn-show")
        const popupEls = document.querySelectorAll(".popup")

				buttonEl.addEventListener("click", () => {
					popupEls.forEach((popupEl) => {
                        popupEl.classList.toggle("hide");
                        if (popupEl.classList.contains("hide")) {
                               popupEl.style.padding = " 0"

                        }
                        else {
                             popupEl.style.padding = "30px 0"
                        }


					})
				})
console.log("hello shaza");
