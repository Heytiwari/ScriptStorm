const applicationForm = document.querySelector("#applicationForm");

applicationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    applicationForm.innerHTML();
});