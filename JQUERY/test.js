 const form = document.querySelector(".form");
 const tableBody = document.querySelector("#tbody");


 function getEntries(){
  const data = localStorage.getItem("formData");

      if(data){
           return JSON.parse(data);
              }else{
                     return [];
                   }
 }

   function renderTable(){
          tableBody.innerHTML = " ";
        const data = getEntries();
          if (data && Array.isArray(data)) {
        data.forEach(formRow => {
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
            tableBody.innerHTML += rowsHTML;
        });
    }


        
}

 window.addEventListener('load', renderTable);

   function savedSelectedCheckbox(){
      const checkedElements = document.querySelectorAll('input[name="hobbies"]:checked');

      const selectedValues = Array.from(checkedElements).map(cb => cb.value);

      // localStorage.setItem("userSelection" , JSON.stringify(selectedValues))
      return selectedValues;
  };

form.addEventListener("submit" , function(e){
    e.preventDefault();

    //form Validation
     const nameRegex = /^[A-Za-z]{2,}$/; 
     const emailRegex = /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z.-]+\.[a-zA-Z]{2,}$/;

  const errorfName = document.querySelector("#errorfName");
  const errorlName = document.querySelector("#errorlName");
  const errorEmail = document.querySelector("#errorEmail");
  const errorAge = document.querySelector("#errorAge");
  const errorGender = document.querySelector("#errorGender");
  const errorCourse = document.querySelector("#errorCourse");
  const errorHobbies = document.querySelector("#errorHobbies");
  const errorSkill = document.querySelector("#errorSkill");
  const errorAgree = document.querySelector("#errorAgree");

  const fname = document.querySelector('input[name = "fname"]').value.trim();
  const lname = document.querySelector('input[name = "lname"]').value.trim();
  const email = document.querySelector('input[name = "email"]').value.trim();
  const age = document.querySelector('input[name = "age"]').value.trim();
  const gender = document.querySelector('input[name = "gender"]:checked');
  const course = document.getElementById('course').value;
  const hobbies = document.querySelector('input[name = "hobbies"]:checked')?.value; 
  const skill = document.querySelector('input[name = "skill"]:checked');
  const agree = document.querySelector('input[name = "agree"]:checked')?.value;

   let isValid = true;

  if(fname === ""){
          errorfName.innerHTML = "First Name Can't be empty or less than 2 character";
           e.preventDefault();
           isValid = false;
  } else if(!nameRegex.test(fname)){
          errorfName.innerHTML = "First Name Can be letters only and should have atleast 2 character";
          e.preventDefault();
          isValid = false;
  } else{
     errorfName.textContent="";
  } if(lname === ""){
          errorlName.innerHTML = "Last Name Can't be empty";
         
          e.preventDefault();
          isValid = false;
  } else if(!nameRegex.test(lname)){
          errorfName.innerHTML = "Last Name Can be letters only and should have atleast 2 character";
         
          e.preventDefault();
          isValid = false;
  } else{
    errorlName.textContent="";
  } if(email === ""){
          errorEmail.innerHTML = "Email Can't be empty";
         
           e.preventDefault();
           isValid = false;
  } else if(!emailRegex.test(email)){
          errorEmail.innerHTML = "Email is not in right format";
          
          e.preventDefault();
          isValid = false;
  } else{
     errorEmail.textContent="";
  } if(age === "" ){
          errorAge.innerHTML = "Age Can't be empty";
         
           e.preventDefault();
           isValid = false;
  } else if(age < 5 && age > 60){
          errorAge.innerHTML = "Invalid Age";
          
           e.preventDefault();
           isValid = false;
  }else{
    errorAge.textContent="";
  } if(!gender){
          errorGender.innerHTML = "Please Select any gender";
         
            e.preventDefault(); 
            isValid = false;
  } else{
     errorGender.textContent="";
  }
  if(course === null || course === ""){
          errorCourse.innerHTML = "Please select a course";
          
           e.preventDefault();
           isValid = false;
  }else{
      errorCourse.textContent="";
  } if(!hobbies){
          errorHobbies.innerHTML = "Please select a hobby";
         
         e.preventDefault();
         isValid = false;
  } else{
       errorHobbies.textContent="";
  } if(!skill){
          errorSkill.innerHTML = "Please select your skill level";
         
           e.preventDefault();
           isValid = false;
  } else{
    errorSkill.textContent="";
  } if(!agree){
          errorAgree.innerHTML = "Please read and agree to terms and condition";
          isValid = false;
           return false;
           
  }else{
    errorAgree.textContent = "";
  }
  if (isValid) {
        alert("Form submitted successfully!");
    
        
    }
    else {
        return false;
    }

   

  const formData = new FormData(e.target);
  const newEntry = Object.fromEntries(formData.entries());
    newEntry.id = Date.now();
    newEntry.hobbies = savedSelectedCheckbox()

  const currentData = getEntries();
  currentData.push(newEntry);

    localStorage.setItem("formData", JSON.stringify(currentData));

    


 renderTable();
    form.reset();

  
})