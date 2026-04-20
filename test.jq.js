$(document).ready(function () {

    const form = $(".form");
    const tableBody = $("#tbody");

    

    function getEntries() {
        const data = localStorage.getItem("formData");
        return data ? JSON.parse(data) : [];
    }

    function renderTable() {
        tableBody.html("");

        const data = getEntries();

        data.forEach(row => {
            const html = `
                <tr>
                    <td>${row.fname}</td>
                    <td>${row.lname}</td>
                    <td>${row.email}</td>
                    <td>${row.age}</td>
                    <td>${row.gender}</td>
                    <td>${row.course}</td>
                    <td>${row.hobbies}</td>
                    <td>${row.skill}</td>
                    <td>${row.agree}</td>
                </tr>
            `;
            tableBody.append(html);
        });
    }

    renderTable();

    function getHobbies() {
        return $('input[name="hobbies"]:checked')
            .map(function () { return this.value; })
            .get();
    }

  

    const nameRegex = /^[A-Za-z]{2,}$/;
    const emailRegex = /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z.-]+\.[a-zA-Z]{2,}$/;

    let tfname = false;
    let tlname = false;
    let temail = false;
    let tage = false;
    let tgender = false;
    let tcourse = false;
    let thobby = false;
    let tskill = false;
    let tagree = false;

    function validateFname() {
        const val = $("#fname").val().trim();
        if (!nameRegex.test(val)) {
            $("#errorfName").text("Enter valid first name");
            tfname = false;
        } else {
            $("#errorfName").text("");
            tfname = true;
        }
    }

    function validateLname() {
        const val = $("#lname").val().trim();
        if (!nameRegex.test(val)) {
            $("#errorlName").text("Enter valid last name");
            tlname = false;
        } else {
            $("#errorlName").text("");
            tlname = true;
        }
    }

    function validateEmail() {
        const val = $("#email").val().trim();
        if (!emailRegex.test(val)) {
            $("#errorEmail").text("Invalid email");
            temail = false;
        } else {
            $("#errorEmail").text("");
            temail = true;
        }
    }

    function validateAge() {
        const val = $("#age").val().trim();
        if (val < 5 || val > 60 || val === "") {
            $("#errorAge").text("Age must be 5–60");
            tage = false;
        } else {
            $("#errorAge").text("");
            tage = true;
        }
    }

    function validateGender() {
        if (!$('input[name="gender"]').is(":checked")) {
            $("#errorGender").text("Select gender");
            tgender = false;
        } else {
            $("#errorGender").text("");
            tgender = true;
        }
    }

    function validateCourse() {
        if (!$("#course").val()) {
            $("#errorCourse").text("Select course");
            tcourse = false;
        } else {
            $("#errorCourse").text("");
            tcourse = true;
        }
    }

    function validateHobbies() {
        if ($('input[name="hobbies"]:checked').length === 0) {
            $("#errorHobbies").text("Select at least one hobby");
            thobby = false;
        } else {
            $("#errorHobbies").text("");
            thobby = true;
        }
    }

    function validateSkill() {
        if (!$('input[name="skill"]').is(":checked")) {
            $("#errorSkill").text("Select skill level");
            tskill = false;
        } else {
            $("#errorSkill").text("");
            tskill = true;
        }
    }

    function validateAgree() {
        if (!$("#agree").is(":checked")) {
            $("#errorAgree").text("You must agree");
            tagree = false;
        } else {
            $("#errorAgree").text("");
            tagree = true;
        }
    }

  

    $("#fname").on("input", validateFname);
    $("#lname").on("input", validateLname);
    $("#email").on("input", validateEmail);
    $("#age").on("input", validateAge);

    $('input[name="gender"]').on("change", validateGender);
    $("#course").on("change", validateCourse);
    $('input[name="hobbies"]').on("change", validateHobbies);
    $('input[name="skill"]').on("change", validateSkill);
    $("#agree").on("change", validateAgree);

  

    $("#closeBtn").click(() => $(".popup-overlay").hide());
    $("#closeBtn-empty").click(() => $(".popup-overlay-empty").hide());

  

    form.submit(function (e) {
        e.preventDefault();

      
        validateFname();
        validateLname();
        validateEmail();
        validateAge();
        validateGender();
        validateCourse();
        validateHobbies();
        validateSkill();
        validateAgree();

        if (tfname && tlname && temail && tage && tgender && tcourse && thobby && tskill && tagree) {

            const formData = new FormData(this);
            const newEntry = Object.fromEntries(formData.entries());

            newEntry.id = Date.now();
            newEntry.hobbies = getHobbies();

            const data = getEntries();
            data.push(newEntry);

            localStorage.setItem("formData", JSON.stringify(data));

            renderTable();

            $(".popup-overlay").show();
            this.reset();

        } else {
            $(".popup-overlay-empty").show();
        }
    });

});