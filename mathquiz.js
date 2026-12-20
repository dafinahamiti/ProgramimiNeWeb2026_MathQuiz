if (document.getElementById("emri") !== null) {

    let forma = document.querySelector("form");

    if (forma !== null) {

        let emri = document.getElementById("emri");
        let email = document.getElementById("email");
        let mosha = document.getElementById("mosha");
        let niveli = document.getElementById("niveli");

        let mesazhi = document.getElementById("mesazhi-regjistrimit");

        forma.addEventListener("submit", function(event) {

            event.preventDefault();

            if (emri.value.trim().length < 3) {
                mesazhi.textContent =
                    "Emri duhet te kete se paku 3 karaktere!";
                return;
            }

            if (mosha.value === "" ||
                Number(mosha.value) < 15 ||
                Number(mosha.value) > 25) {

                mesazhi.textContent =
                    "Mosha duhet te jete nga 15 deri ne 25!";
                return;
            }

            if (niveli.value === "") {
                mesazhi.textContent =
                    "Ju lutem zgjidhni nivelin!";
                return;
            }

            sessionStorage.setItem("emri", emri.value.trim());
            sessionStorage.setItem("email", email.value);
            sessionStorage.setItem("mosha", mosha.value);
            sessionStorage.setItem("niveli", niveli.value);

            if (niveli.value === "lehte") {
                window.location.href = "QuizILehte.html";
            }
            else if (niveli.value === "mesatare") {
                window.location.href = "QuizMesatar.html";
            }
            else if (niveli.value === "veshtire") {
                window.location.href = "QuizIVeshtire.html";
            }

        });
    }
}

let formaLehte = document.getElementById("quiz-form");

if (formaLehte !== null &&
    window.location.pathname.includes("QuizILehte.html")) {

    let pyetjet = formaLehte.querySelectorAll("fieldset");

    let butoniPerfundo =
        formaLehte.querySelector('button[type="submit"]');

    let butoniRifillo =
        formaLehte.querySelector('button[type="reset"]');

    let paraprake = document.createElement("button");
    paraprake.type = "button";
    paraprake.textContent = "Pyetja paraprake";

    let tjera = document.createElement("button");
    tjera.type = "button";
    tjera.textContent = "Pyetja tjeter";

    let numerimi = document.createElement("p");
    let mesazhi = document.createElement("p");

    formaLehte.insertBefore(numerimi, pyetjet[0]);
    formaLehte.insertBefore(paraprake, butoniPerfundo);
    formaLehte.insertBefore(tjera, butoniPerfundo);
    formaLehte.appendChild(mesazhi);

    let pyetjaAktuale = 0;

    function shfaqPyetjen() {

        pyetjet.forEach(function(pyetje, index) {

            if (index === pyetjaAktuale) {
                pyetje.style.display = "block";
            } else {
                pyetje.style.display = "none";
            }

        });

        numerimi.textContent =
            "Pyetja " + (pyetjaAktuale + 1) + " nga 10";

        paraprake.disabled = pyetjaAktuale === 0;

        if (pyetjaAktuale === 9) {
            tjera.style.display = "none";
            butoniPerfundo.style.display = "inline-block";
            butoniRifillo.style.display = "inline-block";
        } else {
            tjera.style.display = "inline-block";
            butoniPerfundo.style.display = "none";
            butoniRifillo.style.display = "none";
        }
    }

    paraprake.addEventListener("click", function() {

        if (pyetjaAktuale > 0) {
            pyetjaAktuale--;
            mesazhi.textContent = "";
            shfaqPyetjen();
        }

    });

    tjera.addEventListener("click", function() {

        if (pyetjaAktuale < 9) {
            pyetjaAktuale++;
            mesazhi.textContent = "";
            shfaqPyetjen();
        }

    });

    let pergjigjet = {
        q1: "20",
        q2: "25",
        q3: "6",
        q4: "30",
        q5: "80",
        q6: "12",
        q7: "26 cm",
        q8: "48",
        q9: "11",
        q10: "1/6"
    };

    formaLehte.addEventListener("submit", function(event) {

        event.preventDefault();

        let pike = 0;

        for (let i = 1; i <= 10; i++) {

            let zgjedhja = formaLehte.querySelector(
                'input[name="q' + i + '"]:checked'
            );

            if (zgjedhja === null) {

                mesazhi.textContent =
                    "Ju lutem pergjigjuni ne te gjitha pyetjet!";

                pyetjaAktuale = i - 1;
                shfaqPyetjen();
                return;
            }

            if (zgjedhja.value === pergjigjet["q" + i]) {
                pike = pike + 10;
            }
        }

        sessionStorage.setItem("rezultati", pike);
        sessionStorage.setItem("niveli", "lehte");

        window.location.href = "Rezultatet.html";

    });

    formaLehte.addEventListener("reset", function() {

        pyetjaAktuale = 0;
        mesazhi.textContent = "";
        shfaqPyetjen();

    });

    shfaqPyetjen();
}

let formaMesatar = document.getElementById("quiz-form");

if (formaMesatar !== null &&
    window.location.pathname.includes("QuizMesatar.html")) {

    let pyetjet = formaMesatar.querySelectorAll("fieldset");

    let butoniPerfundo =
        formaMesatar.querySelector('button[type="submit"]');

    let butoniRifillo =
        formaMesatar.querySelector('button[type="reset"]');

    let paraprake = document.createElement("button");
    paraprake.type = "button";
    paraprake.textContent = "Pyetja paraprake";

    let tjera = document.createElement("button");
    tjera.type = "button";
    tjera.textContent = "Pyetja tjeter";

    let numerimi = document.createElement("p");
    let mesazhi = document.createElement("p");

    formaMesatar.insertBefore(numerimi, pyetjet[0]);
    formaMesatar.insertBefore(paraprake, butoniPerfundo);
    formaMesatar.insertBefore(tjera, butoniPerfundo);
    formaMesatar.appendChild(mesazhi);

    let pyetjaAktuale = 0;

    function shfaqPyetjen() {

        pyetjet.forEach(function(pyetje, index) {

            if (index === pyetjaAktuale) {
                pyetje.style.display = "block";
            } else {
                pyetje.style.display = "none";
            }

        });

        numerimi.textContent =
            "Pyetja " + (pyetjaAktuale + 1) + " nga 10";

        paraprake.disabled = pyetjaAktuale === 0;

        if (pyetjaAktuale === 9) {
            tjera.style.display = "none";
            butoniPerfundo.style.display = "inline-block";
            butoniRifillo.style.display = "inline-block";
        } else {
            tjera.style.display = "inline-block";
            butoniPerfundo.style.display = "none";
            butoniRifillo.style.display = "none";
        }
    }

    paraprake.addEventListener("click", function() {

        if (pyetjaAktuale > 0) {
            pyetjaAktuale--;
            mesazhi.textContent = "";
            shfaqPyetjen();
        }

    });

    tjera.addEventListener("click", function() {

        if (pyetjaAktuale < 9) {
            pyetjaAktuale++;
            mesazhi.textContent = "";
            shfaqPyetjen();
        }

    });

    let pergjigjet = {
        q1: "30",
        q2: "42",
        q3: "2x",
        q4: "50",
        q5: "6",
        q6: "540°",
        q7: "1/4",
        q8: "7 dhe -7",
        q9: "10 vjec",
        q10: "4 here"
    };

    formaMesatar.addEventListener("submit", function(event) {

        event.preventDefault();

        let pike = 0;

        for (let i = 1; i <= 10; i++) {

            let zgjedhja = formaMesatar.querySelector(
                'input[name="q' + i + '"]:checked'
            );

            if (zgjedhja === null) {

                mesazhi.textContent =
                    "Ju lutem pergjigjuni ne te gjitha pyetjet!";

                pyetjaAktuale = i - 1;
                shfaqPyetjen();
                return;
            }

            if (zgjedhja.value === pergjigjet["q" + i]) {
                pike = pike + 10;
            }
        }

        sessionStorage.setItem("rezultati", pike);
        sessionStorage.setItem("niveli", "mesatare");

        window.location.href = "Rezultatet.html";

    });

    formaMesatar.addEventListener("reset", function() {

        pyetjaAktuale = 0;
        mesazhi.textContent = "";
        shfaqPyetjen();

    });

    shfaqPyetjen();
}

let formaVeshtire = document.getElementById("quiz-form");

if (formaVeshtire !== null &&
    window.location.pathname.includes("QuizIVeshtire.html")) {

    let pyetjet = formaVeshtire.querySelectorAll("fieldset");

    let butoniPerfundo =
        formaVeshtire.querySelector('button[type="submit"]');

    let butoniRifillo =
        formaVeshtire.querySelector('button[type="reset"]');

    let paraprake = document.createElement("button");
    paraprake.type = "button";
    paraprake.textContent = "Pyetja paraprake";

    let tjera = document.createElement("button");
    tjera.type = "button";
    tjera.textContent = "Pyetja tjeter";

    let numerimi = document.createElement("p");
    let mesazhi = document.createElement("p");

    formaVeshtire.insertBefore(numerimi, pyetjet[0]);
    formaVeshtire.insertBefore(paraprake, butoniPerfundo);
    formaVeshtire.insertBefore(tjera, butoniPerfundo);
    formaVeshtire.appendChild(mesazhi);

    let pyetjaAktuale = 0;

    function shfaqPyetjen() {

        pyetjet.forEach(function(pyetje, index) {

            if (index === pyetjaAktuale) {
                pyetje.style.display = "block";
            } else {
                pyetje.style.display = "none";
            }

        });

        numerimi.textContent =
            "Pyetja " + (pyetjaAktuale + 1) + " nga 10";

        paraprake.disabled = pyetjaAktuale === 0;

        if (pyetjaAktuale === 9) {
            tjera.style.display = "none";
            butoniPerfundo.style.display = "inline-block";
            butoniRifillo.style.display = "inline-block";
        } else {
            tjera.style.display = "inline-block";
            butoniPerfundo.style.display = "none";
            butoniRifillo.style.display = "none";
        }
    }

    paraprake.addEventListener("click", function() {

        if (pyetjaAktuale > 0) {
            pyetjaAktuale--;
            mesazhi.textContent = "";
            shfaqPyetjen();
        }

    });

    tjera.addEventListener("click", function() {

        if (pyetjaAktuale < 9) {
            pyetjaAktuale++;
            mesazhi.textContent = "";
            shfaqPyetjen();
        }

    });

    let pergjigjet = {
        q1: "9x^2-10x+2",
        q2: "(4/3)x^3 + C",
        q3: "x=2, x=3",
        q4: "3/8",
        q5: "-2",
        q6: "1102.50€",
        q7: "9",
        q8: "32",
        q9: "10cm",
        q10: "(x-2)^2+(y-2)^2=4"
    };

    formaVeshtire.addEventListener("submit", function(event) {

        event.preventDefault();

        let pike = 0;

        for (let i = 1; i <= 10; i++) {

            let zgjedhja = formaVeshtire.querySelector(
                'input[name="q' + i + '"]:checked'
            );

            if (zgjedhja === null) {

                mesazhi.textContent =
                    "Ju lutem pergjigjuni ne te gjitha pyetjet!";

                pyetjaAktuale = i - 1;
                shfaqPyetjen();
                return;
            }

            if (zgjedhja.value === pergjigjet["q" + i]) {
                pike = pike + 10;
            }
        }

        sessionStorage.setItem("rezultati", pike);
        sessionStorage.setItem("niveli", "veshtire");

        window.location.href = "Rezultatet.html";

    });

    formaVeshtire.addEventListener("reset", function() {

        pyetjaAktuale = 0;
        mesazhi.textContent = "";
        shfaqPyetjen();

    });

    shfaqPyetjen();
}

let rezultati = document.getElementById("rezultati");

if (rezultati !== null) {

    let emri = sessionStorage.getItem("emri");
    let piket = sessionStorage.getItem("rezultati");
    let niveli = sessionStorage.getItem("niveli");

    if (emri !== null && piket !== null && niveli !== null) {

        let titulli = document.createElement("h3");
        titulli.textContent = "Urime, " + emri + "!";

        let niveliTekst = document.createElement("p");

        if (niveli === "lehte") {
            niveliTekst.textContent = "Niveli: I lehte";
        }
        else if (niveli === "mesatare") {
            niveliTekst.textContent = "Niveli: Mesatar";
        }
        else if (niveli === "veshtire") {
            niveliTekst.textContent = "Niveli: I veshtire";
        }

        let piketTekst = document.createElement("p");
        piketTekst.textContent = "Piket e fituara: " + piket + " / 100";

        let vleresimi = document.createElement("p");

        let numriPikeve = Number(piket);

        if (numriPikeve <= 30) {
            vleresimi.textContent = "Vazhdo te ushtrosh!";
        }
        else if (numriPikeve >= 40 && numriPikeve <= 60) {
            vleresimi.textContent = "Mire, por mund te permiresohesh!";
        }
        else if (numriPikeve >= 70 && numriPikeve <= 80) {
            vleresimi.textContent = "Shume mire!";
        }
        else if (numriPikeve >= 90 && numriPikeve <= 100) {
            vleresimi.textContent = "Shkelqyeshem!";
        }
        else {
            vleresimi.textContent = "Rezultati nuk ka kategori te percaktuar.";
        }

        rezultati.textContent = "";

        rezultati.appendChild(titulli);
        rezultati.appendChild(niveliTekst);
        rezultati.appendChild(piketTekst);
        rezultati.appendChild(vleresimi);

    }
}
