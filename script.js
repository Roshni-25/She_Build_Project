let sections = document.querySelectorAll("body > section");


let navLinks = document.querySelectorAll('a[href^="#"]');


function showSection(sectionId) {

    sections.forEach(function(section) {

        section.classList.add("hidden");

    });

    let selectedSection = document.getElementById(sectionId);

    if (selectedSection) {

        selectedSection.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
}


showSection("home");


navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        let sectionId = link.getAttribute("href").substring(1);

        if (document.getElementById(sectionId)) {

            event.preventDefault();

            showSection(sectionId);

        }

    });

});



let form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let selectedEvent = document.getElementById("event").value;

    let message = document.getElementById("message");

    if (name.trim() === "" || email.trim() === "" || selectedEvent === "") {

        message.style.color = "red";
        message.innerText = "Please fill all the fields!";

    } else {

        message.style.color = "green";

        message.innerText =
            "Thank you " + name +
            "! You have successfully registered for " +
            selectedEvent + ".";

        form.reset();

    }

});
