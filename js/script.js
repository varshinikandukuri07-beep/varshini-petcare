
/* =========================================
   VARSHINI CLINIC - JAVASCRIPT
   ========================================= */


/* =========================================
   CURRENT YEAR
   ========================================= */

const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach(function(element) {
    element.textContent = new Date().getFullYear();
});


/* =========================================
   APPOINTMENT FORM
   ========================================= */

const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {

    appointmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const ownerName =
            document.getElementById("ownerName").value.trim();

        const petName =
            document.getElementById("petName").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const service =
            document.getElementById("service").value;

        const date =
            document.getElementById("appointmentDate").value;

        if (ownerName === "" ||
            petName === "" ||
            phone === "" ||
            service === "" ||
            date === "") {

            alert("Please fill in all required details.");

            return;
        }

        if (phone.length < 10) {

            alert("Please enter a valid phone number.");

            return;
        }

        alert(
            "Appointment request submitted successfully!\n\n" +
            "Thank you for choosing Varshini Clinic."
        );

        appointmentForm.reset();

    });
}


/* =========================================
   CONTACT FORM
   ========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("contactName").value.trim();

        const email =
            document.getElementById("contactEmail").value.trim();

        const message =
            document.getElementById("contactMessage").value.trim();

        if (name === "" ||
            email === "" ||
            message === "") {

            alert("Please fill in all the details.");

            return;
        }

        alert(
            "Thank you, " + name +
            "!\n\nYour message has been received."
        );

        contactForm.reset();

    });
}


/* =========================================
   REVIEW FORM
   ========================================= */

const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {

    reviewForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const reviewerName =
            document.getElementById("reviewerName").value.trim();

        const reviewText =
            document.getElementById("reviewText").value.trim();

        const rating =
            document.getElementById("rating").value;

        if (reviewerName === "" ||
            reviewText === "" ||
            rating === "") {

            alert("Please complete your review.");

            return;
        }

        alert(
            "Thank you for your review, " +
            reviewerName +
            "!"
        );

        reviewForm.reset();

    });
}


/* =========================================
   HOME SERVICE OPTION
   ========================================= */

const homeService =
    document.getElementById("homeService");

const homeServiceDetails =
    document.getElementById("homeServiceDetails");

if (homeService && homeServiceDetails) {

    homeService.addEventListener("change", function() {

        if (homeService.value === "Yes") {

            homeServiceDetails.style.display = "block";

        } else {

            homeServiceDetails.style.display = "none";

        }

    });
}


/* =========================================
   MOBILE MENU
   ========================================= */

const menuButton =
    document.getElementById("menuButton");

const navigation =
    document.querySelector(".main-navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function() {

        navigation.classList.toggle("show");

    });

}


/* =========================================
   SMOOTH SCROLL
   ========================================= */

const scrollLinks =
    document.querySelectorAll('a[href^="#"]');

scrollLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId =
            this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const target =
            document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});