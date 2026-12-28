const form = document.querySelector("#applicationForm");

// console.log(form);


form.addEventListener('submit', (e) => {
  e.preventDefault();
  // console.log("successfully");

  const firstName = document.querySelector("#firstName").value;
  const middleName = document.querySelector("#middleName").value;
  const lastName = document.querySelector("#lastName").value;
  const email = document.querySelector("#email").value;
  const mobile = document.querySelector("#mobile").value;
  const dob = document.querySelector("#dob").value;
  const gender = document.querySelector("#gender").value;
  const maritalStatus = document.querySelector("#maritalStatus").value;
  const nationality = document.querySelector("#nationality").value;
  const bloodGroup = document.querySelector("#bloodGroup").value;
  const currentAddress = document.querySelector("#currentAddress").value;
  const city = document.querySelector("#city").value;
  const state = document.querySelector("#state").value;
  const pinCode = document.querySelector("#pinCode").value;
  const permanentAddress = document.querySelector("#permanentAddress").value;
  const qualification = document.querySelector("#qualification").value;
  const course = document.querySelector("#course").value;
  const college = document.querySelector("#college").value;
  const passingYear = document.querySelector("#passingYear").value;
  const percentage = document.querySelector("#percentage").value;
  const additionalCourse = document.querySelector("#additionalCourse").value;
  const jobPosition = document.querySelector("#jobPosition").value;
  const employmentType = document.querySelector("#employmentType").value;
  const experience = document.querySelector("#experience").value;
  const company = document.querySelector("#company").value;
  const currentSalary = document.querySelector("#currentSalary").value;
  const expectedSalary = document.querySelector("#expectedSalary").value;
  const noticePeriod = document.querySelector("#noticePeriod").value;
  const joiningDate = document.querySelector("#joiningDate").value;
  const technicalSkills = document.querySelector("#technicalSkills").value;
  const preferredLocation = document.querySelector("#preferredLocation").value;
  const relocate = document.querySelector("input[type='radio']:checked");

  let location;

  if (relocate !== null) {
    location = relocate.value;
  }

  const preferredShift = document.querySelector("#preferredShift").value;
  const workMode = document.querySelector("#workMode").value;

  // hobbies

  let hobbies = [];
  document.querySelectorAll(".hobbies:checked").forEach((tag) => {
    hobbies.push(tag.value);
  });

  // const hobbies = document.querySelectorAll("input[type='checkbox']:checked");

  // let selectedHobbies = [];


  // selectedHobbies.filter((hobbi) => {
  //   hobbi.checked === true
  //     ? selectedHobbies.push(hobbi.value)
  //     : selectedHobbies = selectedHobbies.filter((hobbie) => hobbie !== hobby.value);
  // });

  // hobbies.forEach((hobbi) => {
  //   if (hobbi.checked === true) {
  //     selectedHobbies.push(hobbi.value);
  //   }
  // });
  
  // resume
  const resume = document.querySelector("#resume");

  let resumeUpload = resume.files[0];
  
//photo

const profilePhoto = document.querySelector("#profilePhoto");

let photo = profilePhoto.files[0];


//  certificates

const certificates = document.querySelector("#certificates");

let uplodedCertificate = certificates.files[0];

// portfolio

const portfolio = document.querySelector("#portfolio").value;

// signature

const signature = document.querySelector("#signature").value;

// signature

const applicationDate = document.querySelector("#applicationDate").value;


  console.log(firstName + " " + middleName + " " + lastName);
  console.log(email);
  console.log(mobile);
  console.log(dob);
  console.log(gender);
  console.log(maritalStatus);
  console.log(nationality);
  console.log(bloodGroup);
  console.log(currentAddress);
  console.log(city);
  console.log(state);
  console.log(pinCode);
  console.log(permanentAddress);
  console.log(qualification);
  console.log(course);
  console.log(college);
  console.log(passingYear);
  console.log(percentage);
  console.log(additionalCourse);
  console.log(jobPosition);
  console.log(employmentType);
  console.log(experience);
  console.log(company);
  console.log(currentSalary);
  console.log(expectedSalary);
  console.log(noticePeriod);
  console.log(joiningDate);
  console.log(technicalSkills);
  console.log(preferredLocation);
  console.log(location);
  console.log(preferredShift);
  console.log(workMode);
  // console.log(selectedHobbies);
  // console.log(toString);
  console.log(resumeUpload);
  console.log(photo);
  console.log(uplodedCertificate);
  console.log(portfolio);
  console.log(signature);
  console.log(applicationDate);
});