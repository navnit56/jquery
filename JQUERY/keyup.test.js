

        
$('.input').on('input', function() { 

        const errorfName = $("#errorfName");
const fname = $(this).val().trim();
if (fname === "") {
            errorfName.text("First Name Can't be empty or less than 2 character");
            e.preventDefault();
            isValid = false;
        } else if (!nameRegex.test(fname)) {
            errorfName.text("First Name Can be letters only and should have atleast 2 character");
            e.preventDefault();
            isValid = false;
        } else {
            errorfName.text("");
        }

        const errorlName = $("#errorlName");
         const lname = $(this).val().trim();
         if (lname === "") {
            errorlName.text("Last Name Can't be empty or less than 2 character");
            e.preventDefault();
            isValid = false;
        } else if (!nameRegex.test(lname)) {
            errorlName.text("Last Name Can be letters only and should have atleast 2 character");
            e.preventDefault();
            isValid = false;
        } else {
            errorlName.text("");
            isValid = true;
        }

        const errorEmail = $("#errorEmail");
        const email = $(this).val().trim();
        if (email === "") {
            errorEmail.text("Email Can't be empty");
            e.preventDefault();
            isValid = false;
        } else if (!emailRegex.test(email)) {
            errorEmail.text("Email is not in valid format");
            e.preventDefault();
            isValid = false;
        } else {
            errorEmail.text("");
            isValid = true;
        }

        const errorAge = $("#errorAge");
         const age = $(this).val().trim();
          if (age === "") {
            errorAge.text("Age Can't be empty");
            e.preventDefault();
            isValid = false;
        } else if (age < 5 && age > 60 ) {
            errorAge.text("Age is not valid ");
            e.preventDefault();
            isValid = false;
        } else if(!ageRegex.test(age)){
            errorAge.text('Age can only be from 5 to 60');
             e.preventDefault();
            isValid = false;

        } else {
            errorAge.text("");
            isValid = true;
        }

        const errorGender = $("#errorGender");
        const gender = $(this).is(':checked').val();
        if (!gender) {
            errorGender.text("Please Select any gender");
            e.preventDefault();
            isValid = false;

        } else {
            errorGender.text("");
            isValid = true;
        }

        const errorCourse = $("#errorCourse");
           const course = $(this).val();
           if (!course) {
            errorCourse.text("Please Select a course");
            e.preventDefault();
            isValid = false;

        } else {
            errorCourse.text("");
            isValid = true;
        }


        const errorHobbies = $("#errorHobbies");
        const hobbies = $(this).is(':checked').val();
        if (!hobbies) {
            errorHobbies.text("Please Select a Hobby");
            e.preventDefault();
            isValid = false;

        } else {
            errorHobbies.text("");
            isValid = true;
        }

        const errorSkill = $("#errorSkill");
        const skill = $(this)(':checked').val();
        if (!skill) {
            errorSkill.text("Please select your skill level");
            e.preventDefault();
            isValid = false;

        } else {
            errorSkill.text("");
            isValid = true;
        }


        const errorAgree = $("#errorAgree");
        const agree = $(this)(':checked').val();
        if (!agree) {
            errorAgree.text("Please read and agree to terms and condition");
            e.preventDefault();
            isValid = false;
        } else {
            errorAgree.text("");
            isValid = true;
        }

});
