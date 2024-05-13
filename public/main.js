console.log('shaza');



        const buttonEl = document.getElementById("btn-show")
        const popupEls = document.querySelectorAll(".popup")

				// buttonEl.addEventListener("mouseover", () => {
				// 	popupEls.forEach((popupEl) => {
				// 		popupEl.classList.toggle("hide")
				// 		if (popupEl.classList.contains("hide")) {
				// 			popupEl.style.padding = "0"
				// 		} else {
				// 			popupEl.style.padding = "30px 0"
				// 		}
				// 	})
// })
                  // Add event listener to button for mouseover event
//   buttonEl.addEventListener("mouseover", () => {
//     // Show popup elements and adjust padding
//     popupEls.forEach((popupEl) => {
//         popupEl.classList.add("show");
//         popupEl.style.padding = "30px 0"
//     });
//   });

//   // Add event listener to button for mouseout event
//   buttonEl.addEventListener("mouseout", () => {
//     // Hide popup elements and adjust padding
//     popupEls.forEach((popupEl) => {
//         popupEl.classList.remove("show");
//         	popupEl.style.padding = "0"
//     });
//   });





// // Get button element and popup elements
//   const buttonEl = document.getElementById("btn-show");
//   const popupEls = document.querySelectorAll(".popup");

  // Function to show popups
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
  popupEls.forEach((popupEl) => {
		popupEl.addEventListener("mouseleave", hidePopups)
	})

const link1 = document.getElementById("link1")
link1.addEventListener("mouseover", hidePopups)

const link2 = document.getElementById("link2")
link2.addEventListener("mouseover", hidePopups)

const link3 = document.getElementById("link3")
link3.addEventListener("mouseover", hidePopups)

const link4 = document.getElementById("link4")
link4.addEventListener("mouseover", hidePopups)



// document.addEventListener("DOMContentLoaded", function () {
// 	// Get links and popups by their IDs

//     const buttonEl = document.getElementById("btn-show");
// 	const link2 = document.getElementById("link-2")
// 	const popupEls = document.querySelectorAll(".popup")

// 	// Function to show popup when hovering over a link
// 	function showPopup(link, popup) {
// 		link.addEventListener("mouseover", function () {
// 			// Hide all popups
// 			hideAllPopups()
// 			// Show the popup related to this link
// 			popup.style.display = "block"
// 		})

// 		link.addEventListener("mouseout", function () {
// 			// Hide the popup when mouse moves out of the link
// 			popup.style.display = "none"
// 		})
// 	}

// 	// Function to hide all popups
// 	function hideAllPopups() {
// 		popupEls.forEach(function (popup) {
// 			popup.style.display = "none"
// 		})
// 	}

// 	// Attach event listeners to the links
// 	showPopup(link1, popupEls)

// })

console.log("hello shaza");

// document.addEventListener("DOMContentLoaded", function () {
// 	const slideContainer = document.querySelector(".slide-container")
// 	const slides = document.querySelectorAll(".slide")
// 	let currentIndex = 0

// 	// Function to update slide width based on viewport size
// 	function updateSlideWidth() {
// 		const viewportWidth = window.innerWidth
// 		 const slideWidth = viewportWidth <= 768 ? viewportWidth : 768 // Maximum width for each slide
// 		// slideContainer.style.width = `${slides.length * slideWidth}px` // Set total width of the slider container
// 		slides.forEach((slide) => {
// 			 slide.style.width = `${slideWidth}px` // Set width of each slide
// 		})
// 		slideContainer.style.transform = `translateX(-${
// 			currentIndex * slideWidth
// 		}px)` // Adjust position based on current index
// 	}

// 	// Update slide width on initial load and window resize
// 	window.addEventListener("resize", updateSlideWidth)
// 	updateSlideWidth()

// 	document.querySelector(".slide-right").addEventListener("click", function () {
// 		currentIndex = (currentIndex + 1) % slides.length // Move to the next slide (looping)
// 		slideContainer.style.transform = `translateX(-${
// 			currentIndex * slides[0].offsetWidth
// 		}px)`
// 	})

// 	document.querySelector(".slide-left").addEventListener("click", function () {
// 		currentIndex = (currentIndex - 1 + slides.length) % slides.length // Move to the previous slide (looping)
// 		slideContainer.style.transform = `translateX(-${
// 			currentIndex * slides[0].offsetWidth
// 		}px)`
// 	})
// })


// //people

// window.addEventListener('DOMContentLoaded', function () {
//     const slider = document.querySelector('.people-slider');
//     let slidesToShow = 4; // Number of slides to show on a laptop
//     const nextBtn = document.getElementById('next');
//     const prevBtn = document.getElementById('prev');

//     function setSlidesToShow () {
//         if (window.innerWidth < 768) { // Adjust for smaller screens
//             slidesToShow = 1;
//         } else {
//             slidesToShow = 4;
//         }
//     }

//     function updateSliderWidth () {
//         const slideWidth = 100 / slidesToShow;
//         const slideCount = slider.children.length;


//         if (window.innerWidth < 768) {

//         }
//         else {
//               slider.style.width = slideWidth * slideCount + "%"
//         }

//     }

//     function updateSlidePosition () {
//         const slideWidth = 100 / slidesToShow;
//         slider.style.transform = 'translateX(' + (-slideWidth * currentSlide) + '%)';
//     }

//     let currentSlide = 0;

//     function nextSlide () {
//         if (currentSlide < slider.children.length - slidesToShow) {
//             currentSlide++;
//             updateSlidePosition();
//         }
//     }

//     function prevSlide () {
//         if (currentSlide > 0) {
//             currentSlide--;
//             updateSlidePosition();
//         }
//     }

//     setSlidesToShow();
//     updateSliderWidth();
//     window.addEventListener('resize', function () {
//         setSlidesToShow();
//         updateSliderWidth();
//         updateSlidePosition();
//     });

//     nextBtn.addEventListener('click', nextSlide);
//     prevBtn.addEventListener('click', prevSlide);
// });

// let vid = document.getElementById("myVideo")
// let playIcon = document.getElementById("play-icon")
// vid.addEventListener("click", toggleVid)

// function toggleVid() {
// 	if (vid.paused) {
//         vid.play();
//         playIcon.classList.add("disable-icon")



// 	} else {
//         vid.pause()
//           playIcon.classList.remove("disable-icon")
// 	}
// }
