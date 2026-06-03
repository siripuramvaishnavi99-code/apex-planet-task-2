// Form Validation

document.getElementById("contactForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let formMessage = document.getElementById("formMessage");

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === "" || email === "" || phone === "" || message === ""){
        formMessage.style.color = "red";
        formMessage.textContent = "All fields are required!";
        return;
    }

    if(!emailPattern.test(email)){
        formMessage.style.color = "red";
        formMessage.textContent = "Invalid Email Address!";
        return;
    }

    formMessage.style.color = "green";
    formMessage.textContent = "Form Submitted Successfully!";

    document.getElementById("contactForm").reset();

});


// Dynamic To-Do List

function addTask(){

    let input = document.getElementById("todoInput");

    let task = input.value.trim();

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <button class="delete-btn">Delete</button>
    `;

    li.querySelector(".delete-btn")
    .addEventListener("click", function(){
        li.remove();
    });

    document.getElementById("taskList")
    .appendChild(li);

    input.value = "";
}