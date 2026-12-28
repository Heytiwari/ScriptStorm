const form = document.querySelector("#applicationForm");

// console.log(form);

const reset = () => {
  document.querySelector("#firstName").value = "";
  document.querySelector("#middleName").value = "";
  document.querySelector("#lastName").value = "";
  document.querySelector("#email").value = "";
  document.querySelector("#mobile").value = "";
  document.querySelector("#dob").value = "";
  document.querySelector("#gender").value = "";
  document.querySelector("#maritalStatus").value = "";
  document.querySelector("#nationality").value = "";
  document.querySelector("#bloodGroup").value = "";
  document.querySelector("#currentAddress").value = "";
  document.querySelector("#city").value = "";
  document.querySelector("#state").value = "";
  document.querySelector("#pinCode").value = "";
  document.querySelector("#permanentAddress").value = "";
  document.querySelector("#qualification").value = "";
  document.querySelector("#course").value = "";
  document.querySelector("#college").value = "";
  document.querySelector("#passingYear").value = "";
  document.querySelector("#percentage").value = "";
  document.querySelector("#additionalCourse").value = "";
  document.querySelector("#jobPosition").value = "";
  document.querySelector("#employmentType").value = "";
  document.querySelector("#experience").value = "";
  document.querySelector("#company").value = "";
  document.querySelector("#currentSalary").value = "";
  document.querySelector("#expectedSalary").value = "";
  document.querySelector("#noticePeriod").value = "";
  document.querySelector("#joiningDate").value = "";
  document.querySelector("#technicalSkills").value = "";
  document.querySelector("#preferredLocation").value = "";
  document.querySelectorAll("input[type='radio']:checked").forEach((tag) => {
    tag.checked = false;
  });
  document.querySelectorAll(".hobbies:checked").forEach((tag) => {
    tag.checked = false;
  });

  const agreed = document.querySelector("#declaration");

  if (agreed) {
    agreed.checked = false;
  }

  document.querySelector("#submitForm").disabled = true;
};

const employeeForm = () => {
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

  const agreed = document.querySelector("#declaration");
  const submitForm = document.querySelector("#submitForm");

  submitForm.disabled = true;

  agreed.addEventListener("change", () => {
    // submitForm.disabled = !agreed.checked;
    if (agreed.checked === true) {
      submitForm.disabled = false;
    } else {
      submitForm.disabled = true;
    }
  });

  const employeeDetails = {
    FullName: firstName + " " + middleName + " " + lastName,
    Email: email,
    Mobile: mobile,
    DOB: dob,
    Gender: gender,
    MaritalStatus: maritalStatus,
    Nationality: nationality,
    BloodGroup: bloodGroup,
    CurrentAddress: currentAddress,
    City: city,
    State: state,
    Pin: pinCode,
    PermanentAddress: permanentAddress,
    Qualification: qualification,
    Course: course,
    Collage: college,
    PassingYear: passingYear,
    Percentage: percentage,
    AdditionalCourse: additionalCourse,
    JobPosition: jobPosition,
    EmploymentType: employmentType,
    Experience: experience,
    Company: company,
    CurrentSalary: currentSalary,
    ExpectedSalary: expectedSalary,
    NoticePeriod: noticePeriod,
    JoiningDate: joiningDate,
    TechnicalSkills: technicalSkills,
    PreferredLocation: preferredLocation,
    Location: location,
    PreferredShift: preferredShift,
    WorkMode: workMode,
    ResumeUpload: resumeUpload,
    Photo: photo,
    UplodedCertificate: uplodedCertificate,
    Portfolio: portfolio,
    Signature: signature,
    ApplicationDate: applicationDate
  }

  console.log(employeeDetails);

};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  // console.log("successfully");
  employeeForm();
  reset();

});