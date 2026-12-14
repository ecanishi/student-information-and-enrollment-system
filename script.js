
// Find the form and the section where submitted information will appear
const studentForm = document.getElementById("studentform");
const resultsection = document.getElementById("resultsection");

// Update the output when the form is submitted
studentForm.addEventListener("submit", function (event){
  event.preventDefault();

  // Read the values entered in the form
  const studentID = document.getElementById("studentID").value.trim();
  const fullname = document.getElementById("fullname").value.trim();
  const course = document.getElementById("course").value.trim();
  const yearlevel = document.getElementById("yearlevel").value;
  const subjectname = document.getElementById("subjectname").value.trim();
  const enrollmentstatus = document.getElementById("enrollmentstatus").value;

  // Display the student and enrollment details together
  document.getElementById("displaystudentID").textContent = "Student ID: " + studentID;
  document.getElementById("displayfullname").textContent = "Full Name: " + fullname;
  document.getElementById("displaycourse").textContent = "Course: " + course;
  document.getElementById("displayyearlevel").textContent = "Year Level: " + yearlevel;
  document.getElementById("displaysubjectname").textContent = "Subject Name: " + subjectname;
  document.getElementById("displayenrollmentstatus").textContent = "Enrollment Status: " + enrollmentstatus;

  // Show the results after a valid submission
  resultsection.hidden = false;
});