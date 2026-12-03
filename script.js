document.addEventListener("DOMContentLoaded", function () {

    var menuButton = document.getElementById("menuButton");
    var siteNav = document.getElementById("siteNav");
    if (menuButton) {
        menuButton.addEventListener("click", function () {
            siteNav.classList.toggle("show");
            var opened = siteNav.classList.contains("show");
            menuButton.textContent = opened ? "✕" : "☰";
            menuButton.setAttribute("aria-expanded", opened);
        });
    }

    var themeButton = document.getElementById("themeButton");
    if (themeButton) {
        themeButton.addEventListener("click", function () {
            var dark = document.body.classList.toggle("dark-mode");
            themeButton.setAttribute("aria-pressed", dark);
        });
    }

    var lessonSearch = document.getElementById("lessonSearch");
    if (lessonSearch) {
        lessonSearch.addEventListener("input", function () {
            var word = lessonSearch.value.trim().toLowerCase();
            var lessons = document.getElementsByClassName("lesson-card");
            var count = 0;
            for (var i = 0; i < lessons.length; i++) {
                var lessonText = lessons[i].textContent.toLowerCase();
                if (lessonText.includes(word)) {
                    lessons[i].style.display = "block";
                    count++;
                } else {
                    lessons[i].style.display = "none";
                }
            }
            document.getElementById("noLesson").hidden = count > 0;
        });
    }

    var filterButtons = document.getElementsByClassName("filter-btn");
    for (var i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function () {
            var category = this.getAttribute("data-filter");
            var pictures = document.getElementsByClassName("gallery-item");
            var shown = 0;
            for (var j = 0; j < pictures.length; j++) {
                var pictureCategory = pictures[j].getAttribute("data-category");
                if (category == "all" || category == pictureCategory) {
                    pictures[j].style.display = "block";
                    shown++;
                } else {
                    pictures[j].style.display = "none";
                }
            }
            for (var k = 0; k < filterButtons.length; k++) {
                filterButtons[k].classList.remove("active");
            }
            this.classList.add("active");
            document.getElementById("galleryCount").textContent = "Showing " + shown + " artworks";
        });
    }

    var artQuiz = document.getElementById("artQuiz");
    if (artQuiz) {
        artQuiz.addEventListener("submit", function (event) {
            event.preventDefault();
            var answers = ["c", "a", "a"];
            var score = 0;
            var answered = 0;
            for (var i = 1; i <= 3; i++) {
                var selected = document.querySelector(
                    'input[name="q' + i + '"]:checked');
                if (selected) {
                    answered++;
                    if (selected.value == answers[i - 1]) {
                        score++;
                    }
                }
            }
            if (answered < 3) {
                document.getElementById("quizResult").textContent = "Please answer all three questions.";
            } else {
                document.getElementById("quizResult").textContent = "Your score is " + score + " out of 3.";
            }
        });
        artQuiz.addEventListener("reset", function () {
            document.getElementById("quizResult").textContent = "";
        });
    }

    var contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            var name = document.getElementById("fullName").value.trim();
            var email = document.getElementById("email").value.trim();
            var subject = document.getElementById("subject").value;
            var message = document.getElementById("message").value.trim();
            var valid = true;
            document.getElementById("formStatus").textContent = "";

            document.getElementById("nameError").textContent = "";
            document.getElementById("emailError").textContent = "";
            document.getElementById("subjectError").textContent = "";
            document.getElementById("messageError").textContent = "";

            if (name.length < 2) {
                document.getElementById("nameError").textContent = "Please enter your name.";
                valid = false;
            }
            if (!document.getElementById("email").validity.valid ||
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                document.getElementById("emailError").textContent = "Please enter a valid email address.";
                valid = false;
            }
            if (subject == "") {
                document.getElementById("subjectError").textContent = "Please select a subject.";
                valid = false;
            }
            if (message.length < 5) {
                document.getElementById("messageError").textContent = "Please write at least 5 characters.";
                valid = false;
            }

            if (valid) {
                document.getElementById("formStatus").textContent =
                    "Thank you! Your entries are valid. No message was sent.";
                contactForm.reset();
            } else {
                document.getElementById("formStatus").textContent = "Please correct the errors above.";
            }
        });
    }

    var xmlRows = document.getElementById("xmlRows");
    if (xmlRows) {
        fetch("xml/art-lessons.xml")
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("XML file was not found");
                }
                return response.text();
            })
            .then(function (data) {
                var parser = new DOMParser();
                var xml = parser.parseFromString(data, "text/xml");
                if (xml.getElementsByTagName("parsererror").length > 0) {
                    throw new Error("XML file has an error");
                }
                var lessons = xml.getElementsByTagName("lesson");
                xmlRows.textContent = "";
                for (var i = 0; i < lessons.length; i++) {
                    var row = document.createElement("tr");
                    var id = lessons[i].getAttribute("id");
                    var name = lessons[i].getElementsByTagName("name")[0].textContent;
                    var type = lessons[i].getElementsByTagName("type")[0].textContent;
                    var level = lessons[i].getElementsByTagName("level")[0].textContent;
                    var time = lessons[i].getElementsByTagName("time")[0].textContent;
                    var values = [id, name, type, level, time];
                    for (var j = 0; j < values.length; j++) {
                        var cell = document.createElement("td");
                        cell.textContent = values[j];
                        row.appendChild(cell);
                    }
                    xmlRows.appendChild(row);
                }
                document.getElementById("xmlStatus").textContent =
                    "XML loaded successfully. " + lessons.length + " lesson records found.";
            })
            .catch(function () {
                document.getElementById("xmlStatus").textContent =
                    "Could not load XML. Open the project using Live Server.";
                xmlRows.innerHTML = "<tr><td colspan='5'>XML data could not be loaded.</td></tr>";
            });
    }
});
