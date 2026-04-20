$(document).ready(function () {

    const form = $(".form");
    const tableBody = $("#tbody");

    function getEntries() {
        const data = localStorage.getItem("formData");
        console.log(data);
        return (data) ? JSON.parse(data) : [];
    }
    $("#closeBtn").click(function () {
        $(".popup-overlay").css('display', 'none');
        
    })

     $("#closeBtn-empty").click(function () {
        $(".popup-overlay-empty").css('display', 'none');
        
    })


    function renderTable() {

        tableBody.html("");
        const tdata = getEntries();

        if (tdata && Array.isArray(tdata)) {
            tdata.forEach(formRow => {
                const rowsHTML = `
                <tr>
                    <td>${formRow.fname}</td>
                    <td>${formRow.lname}</td>
                    <td>${formRow.email}</td>
                    <td>${formRow.age}</td>
                    <td>${formRow.gender}</td>
                    <td>${formRow.course}</td>
                    <td>${formRow.hobbies}</td>
                    <td>${formRow.skill}</td>
                    <td>${formRow.agree}</td>
                </tr>`;

                // tableBody.html(tableBody + rowsHTML);
                tableBody.append(rowsHTML);

            });
        }
        console.log('render table fine');
    }

    renderTable();

    function savedSelectedCheckbox() {
        const checkedElements = $('input[name ="hobbies"]:checked');
        const selectedValues = Array.from(checkedElements).map(cb => cb.value);
        return selectedValues;
    }

  

        //FORM Validation
        
      

        const nameRegex = /^[A-Za-z]{2,}$/;
        const emailRegex = /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z.-]+\.[a-zA-Z]{2,}$/;
        const ageRegex = /^\d{1,2}$/;


        // Error messages

        //truthynes
        let tfname = false;
        let tlname = false;
        let temail = false;
        let tage = false;
        let tskill = false;
        let thobby = false;
        let tcourse = false;
        let tgender = false;
        let tagree = false;



        //test start


        isValid = false;
$('form :input').on('input', function(e) { 
    var id = e.target.id;
 if (id === "fname"){
        const errorfName = $("#errorfName");
 const fname = $('input[name="fname"]').val().trim();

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
           tfname = true;
        }
    }
    if(id === 'lname'){
        const errorlName = $("#errorlName");
          const lname = $('input[name="lname"]').val().trim();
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
           tlname = true;
        }
    }
    if(id === 'email'){
        const errorEmail = $("#errorEmail");
        const email = $('input[name="email"]').val().trim();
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
           temail = true;
        }
    }
    if(id === 'age'){
        const errorAge = $("#errorAge");
        const age = $('input[name="age"]').val().trim();
          if (age === "") {
            errorAge.text("Age Can't be empty");
            e.preventDefault();
            isValid = false;
        } else if (age < 5 || age > 60 ) {
            errorAge.text("Age is not valid ");
            e.preventDefault();
         isValid = false;
        } else if(!ageRegex.test(age)){
            errorAge.text('Age can only be from 5 to 60');
             e.preventDefault();
            isValid = false;

        } else {
            errorAge.text("");
            tage = true;
        }
    }

    if(id === 'gender'){
        const errorGender = $("#errorGender");
        const gender = $('input[name="gender"]:checked').val();
        if (!gender) {
            errorGender.text("Please Select any gender");
            e.preventDefault();
           isValid = false;

        } else {
            errorGender.text("");
            tgender = true;
        }
    }
    if(id === 'course'){
        const errorCourse = $("#errorCourse");
          const course = $('#course').val();
           if (!course) {
            errorCourse.text("Please Select a course");
            e.preventDefault();
          isValid = false;

        } else {
            errorCourse.text("");
            tcourse = true;
            
        }

    }

    if(id === 'hobbies'){
        const errorHobbies = $("#errorHobbies");
        const hobbies = $('input[name="hobbies"]:checked').val();
        if (!hobbies) {
            errorHobbies.text("Please Select a Hobby");
            e.preventDefault();
      isValid = false;

        } else {
            errorHobbies.text("");
            thobby = true;
        }
    }
    if(id === 'skill'){
        const errorSkill = $("#errorSkill");
       const skill = $('input[name="skill"]:checked').val();
        if (!skill) {
            errorSkill.text("Please select your skill level");
            e.preventDefault();
          isValid = false;

        } else {
            errorSkill.text("");
           tskill = true;
        }
    }
        if(id === 'agree'){
        const errorAgree = $("#errorAgree");
       const agree = $('input[name="agree"]:checked').val();
        if (!agree) {
            errorAgree.text("Please read and agree to terms and condition");
            e.preventDefault();
            return false;
       isValid = false;
        } else {
            errorAgree.text("");
            tagree = true;
        }
    }
});
//test end


//         const errorfName = $("#errorfName");
//         const errorlName = $("#errorlName");
//         const errorEmail = $("#errorEmail");
//         const errorAge = $("#errorAge");
//         const errorGender = $("#errorGender");
//         const errorCourse = $("#errorCourse");
//         const errorHobbies = $("#errorHobbies");
//         const errorSkill = $("#errorSkill");
//         const errorAgree = $("#errorAgree");

//         // Input values 

//         const fname = $('input[name="fname"]').val().trim();
//         const lname = $('input[name="lname"]').val().trim();
//         const email = $('input[name="email"]').val().trim();
//         const age = $('input[name="age"]').val().trim();
//         const gender = $('input[name="gender"]:checked').val();
//         const course = $('#course').val();
//         const hobbies = $('input[name="hobbies"]:checked').val();
//         const skill = $('input[name="skill"]:checked').val();
//         const agree = $('input[name="agree"]:checked').val();

//         console.log(gender + skill);

//         let isValid = false;
//  $('form :input').on('input', function() { 

//         if (fname === "") {
//             errorfName.text("First Name Can't be empty or less than 2 character");
//             e.preventDefault();
//             isValid = false;
//         } else if (!nameRegex.test(fname)) {
//             errorfName.text("First Name Can be letters only and should have atleast 2 character");
//             e.preventDefault();
//             isValid = false;
//         } else {
//             errorfName.text("");
//             isValid = true;
//         }
        

//         if (lname === "") {
//             errorlName.text("Last Name Can't be empty or less than 2 character");
//             e.preventDefault();
//             isValid = false;
//         } else if (!nameRegex.test(lname)) {
//             errorlName.text("Last Name Can be letters only and should have atleast 2 character");
//             e.preventDefault();
//             isValid = false;
//         } else {
//             errorlName.text("");
//             isValid = true;
//         }

//         if (email === "") {
//             errorEmail.text("Email Can't be empty");
//             e.preventDefault();
//             isValid = false;
//         } else if (!emailRegex.test(email)) {
//             errorEmail.text("Email is not in valid format");
//             e.preventDefault();
//             isValid = false;
//         } else {
//             errorEmail.text("");
//             isValid = true;
//         }

//         if (age === "") {
//             errorAge.text("Age Can't be empty");
//             e.preventDefault();
//             isValid = false;
//         } else if (age < 5 && age > 60 ) {
//             errorAge.text("Age is not valid ");
//             e.preventDefault();
//             isValid = false;
//         } else if(!ageRegex.test(age)){
//             errorAge.text('Age can only be from 5 to 60');
//              e.preventDefault();
//             isValid = false;

//         } else {
//             errorAge.text("");
//             isValid = true;
//         }


//         if (!gender) {
//             errorGender.text("Please Select any gender");
//             e.preventDefault();
//             isValid = false;

//         } else {
//             errorGender.text("");
//             isValid = true;
//         }

//         if (!course) {
//             errorCourse.text("Please Select a course");
//             e.preventDefault();
//             isValid = false;

//         } else {
//             errorCourse.text("");
//             isValid = true;
//         }

//         if (!hobbies) {
//             errorHobbies.text("Please Select a Hobby");
//             e.preventDefault();
//             isValid = false;

//         } else {
//             errorHobbies.text("");
//             isValid = true;
//         }

//         if (!skill) {
//             errorSkill.text("Please select your skill level");
//             e.preventDefault();
//             isValid = false;

//         } else {
//             errorSkill.text("");
//             isValid = true;
//         }

//         if (!agree) {
//             errorAgree.text("Please read and agree to terms and condition");
//             e.preventDefault();
//             isValid = false;
//         } else {
//             errorAgree.text("");
//             isValid = true;
//         }
//    });     
        $(".form").submit(function (e) {
        e.preventDefault();
        console.log('submit event working');
          

        if (tagree && tage && tfname && tlname && temail && tcourse && thobby && tskill && tgender) {
                $(".popup-overlay").css('display', 'block');
                return false;
        } else {
            $(".popup-overlay-empty").css('display', 'block')
           
        }
        


        const formData = new FormData($(e.target)[0]);
        const newEntry = Object.fromEntries(formData.entries());

        newEntry.id = Date.now();
        newEntry.hobbies = savedSelectedCheckbox()

        const currentData = getEntries();
        currentData.push(newEntry);

        localStorage.setItem("formData", JSON.stringify(currentData));

        renderTable();
        isValid = false;
        $(form).trigger('reset');

    })
});