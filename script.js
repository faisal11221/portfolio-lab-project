const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "Dark Mode";
    } else {
        themeBtn.textContent = "Light Mode";
    }
});


fetch("server.php")
    .then(response => response.json())
    .then(data => {
        document.getElementById("fullName").textContent = data.profile.full_name;
        document.getElementById("title").textContent = data.profile.title;
        document.getElementById("aboutText").textContent = data.profile.intro_text;
        document.getElementById("aboutText2").textContent = data.profile.about_me;
        document.getElementById("profileImage").src = data.profile.profile_image;

        document.getElementById("project1").innerHTML = `
<h3>Portfolio Website</h3>
<p>${data.profile.project_1}</p>
`;

document.getElementById("project2").innerHTML = `
<h3>Student Management System</h3>
<p>${data.profile.project_2}</p>
`;

document.getElementById("project3").innerHTML = `
<h3>Academic Advisor System</h3>
<p>${data.profile.project_3}</p>
`;

document.getElementById("project4").innerHTML = `
<h3>University Communication Platform</h3>
<p>${data.profile.project_4}</p>
`;

document.getElementById("project5").innerHTML = `
<h3>Educational Resources Management System</h3>
<p>${data.profile.project_5}</p>
`;
        const skillsContainer = document.getElementById("skillsContainer");

        data.skills.forEach(skill => {
            const skillCard = document.createElement("div");
            skillCard.className = "skill-card";
            skillCard.textContent = skill.skill_name;
            skillsContainer.appendChild(skillCard);
        });
    });