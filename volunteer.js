const form =
document.getElementById("volunteerForm");

const volunteerList =
document.getElementById("volunteerList");

let volunteers =
JSON.parse(
localStorage.getItem("volunteers")
) || [];

function displayVolunteers() {

    volunteerList.innerHTML = "";

    volunteers.forEach(v => {

        volunteerList.innerHTML += `
            <div class="volunteer-card">

                <h3>${v.name}</h3>

                <p>${v.email}</p>

                <p>${v.interest}</p>

            </div>
        `;
    });
}

displayVolunteers();

form.addEventListener("submit", e => {

    e.preventDefault();

    const volunteer = {

        name:
        document.getElementById("name").value,

        email:
        document.getElementById("email").value,

        phone:
        document.getElementById("phone").value,

        interest:
        document.getElementById("interest").value,

        message:
        document.getElementById("message").value
    };

    volunteers.push(volunteer);

    localStorage.setItem(
        "volunteers",
        JSON.stringify(volunteers)
    );

    alert(
        "Thank you for registering!"
    );

    form.reset();

    displayVolunteers();
});