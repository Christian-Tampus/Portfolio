/*
==================================================
Last Updated: 12/11/2026
Version: [1]
==================================================
*/

/*
==================================================
Program Start
==================================================
*/
console.log("[SYSTEM MESSAGE] Program Start!");

/*
==================================================
Constants
==================================================
*/
const PROJECT1_LINK = "https://cs-470-ai-project-app-3c0cc8276da9.herokuapp.com/";
const PROJECT2_LINK = "https://custom-programming-language-project.onrender.com/";
const PROJECT3_LINK = "https://discard-app-frontend-0e89f7f8e4c0.herokuapp.com/";
const PROJECT4_LINK = "";

/*
==================================================
Project Link Click Event Listeners
==================================================
*/
document.getElementById("project1Image").addEventListener("click", () => {
    window.open(PROJECT1_LINK, "_blank", "noopener,noreferrer");
});

document.getElementById("project2Image").addEventListener("click", () => {
    window.open(PROJECT2_LINK, "_blank", "noopener,noreferrer");
});

document.getElementById("project3Image").addEventListener("click", () => {
    window.open(PROJECT3_LINK, "_blank", "noopener,noreferrer");
});

/*
document.getElementById("project4Image").addEventListener("click", () => {
    window.open(PROJECT4_LINK, "_blank", "noopener,noreferrer");
});
*/

/*
==================================================
Program End
==================================================
*/
console.log("[SYSTEM MESSAGE] Program Terminated...");