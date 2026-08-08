function setActive(element) {
    // Remove 'active' class from all links
    const links = document.querySelectorAll(".sidebar a");
    links.forEach((link) => link.classList.remove("active"));
  
    // Add 'active' class to the clicked link
    element.classList.add("active");
  
    // Hide all sections
    const sections = document.querySelectorAll("div[id]");
    sections.forEach((section) => (section.style.display = "block"));
  
    // Show the respective section
    const targetId = element.getAttribute("href").substring(1); // Get the ID from href
    document.getElementById(targetId).style.display = "contents";
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
        // Toggle sidebar visibility for mobile
        sidebar.classList.toggle('open');
    } else {
        // Collapse or expand sidebar for desktop
        sidebar.classList.toggle('collapsed');
    }
}

// Close sidebar when clicking a link (only for mobile)
document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            document.getElementById('sidebar').classList.remove('open');
        }
    });
});

// Mobile functions to collapse sidebar
document.addEventListener("DOMContentLoaded", function () {
    const sidebar = document.querySelector(".sidebar");
    const toggleBtn = document.querySelector(".sidebar-toggle");

    toggleBtn.addEventListener("click", function () {
        sidebar.classList.toggle("expanded");
    });
});

//Mobile code for main contents
document.addEventListener("DOMContentLoaded", function () {
    const sidebar = document.querySelector(".sidebar");
    const toggleBtn = document.querySelector(".sidebar-toggle");

    toggleBtn.addEventListener("click", function () {
        sidebar.classList.toggle("active");
    });

    // Optional: Close sidebar when clicking outside
    document.addEventListener("click", function (event) {
        if (!sidebar.contains(event.target) && !toggleBtn.contains(event.target)) {
            sidebar.classList.remove("active");
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const voteImage = document.querySelector(".vote-image");
    const homeTitle = document.querySelector(".main-content h1");

    function adjustMobileLayout() {
        if (window.innerWidth <= 768) {
            voteImage.style.height = "200px"; // Reduce image size dynamically
            homeTitle.style.marginTop = "5px"; // Adjust text position
        } else {
            voteImage.style.height = "325px"; // Reset to default for desktop
            homeTitle.style.marginTop = "-215px";
        }
    }

    // Run on load & window resize
    adjustMobileLayout();
    window.addEventListener("resize", adjustMobileLayout);
});

//Logoutbtn Codes
document.getElementById("logoutBtn").addEventListener("click", function(event) {
    event.preventDefault(); // Prevent default link action
    document.getElementById("logoutPopup").style.display = "flex";
});

function closeLogoutPopup() {
    document.getElementById("logoutPopup").style.display = "none";
}

function logout() {
    alert("You have been logged out!"); // Replace this with actual logout logic
    window.location.href = "index.html"; // Redirect to non-user interface page
}

// Profile-Sidebar Codes 
function openProfileSidebar() {
    let sidebar = document.getElementById("profileSidebar");

    // Check if the screen is mobile-sized (less than 768px)
    if (window.innerWidth <= 768) {
        // Mobile behavior: Slide in from left
        if (sidebar.style.left === "0px") {
            sidebar.style.left = "-100%"; // Hide sidebar
        } else {
            sidebar.style.left = "0px"; // Show sidebar
        }
    } else {
        // Desktop behavior: Fixed 250px position
        sidebar.style.left = sidebar.style.left === "0px" ? "250px" : "250px";
    }
}

// Close sidebar when clicking the close button
document.querySelector(".close-bton").addEventListener("click", function () {
    document.getElementById("profileSidebar").style.left = "-450px";
});

// Button triggers file input (Upload File Part)
document.getElementById("uploadVoterIdBtn").addEventListener("click", function () {
    document.getElementById("voterIdUpload").click();
});

// Handling file selection and preview
document.getElementById("voterIdUpload").addEventListener("change", function (event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const img = document.getElementById("voterIdImage");
            img.src = e.target.result;
            img.style.display = "block";
        };
        reader.readAsDataURL(file);

        // Increase progress bar by 25%
        updateProgressBar(25);

        // Update ID Verification status
        updateIDVerificationStatus();
    }
});

// Function to update progress bar
function updateProgressBar(value) {
    const progressBar = document.querySelector(".progress");
    let currentWidth = parseInt(progressBar.style.width) || 0;
    let newWidth = currentWidth + value;

    if (newWidth > 100) newWidth = 100; // Prevent exceeding 100%
    progressBar.style.width = newWidth + "%";

    // Update progress text
    document.querySelector(".progress-text span").textContent = `${100 - newWidth}% left to complete`;
}

// Function to update ID Verification status
function updateIDVerificationStatus() {
    const idVerificationStatus = document.querySelectorAll(".status-item .status")[2]; // Third status item

    if (idVerificationStatus) {
        idVerificationStatus.textContent = "✔ Completed";
        idVerificationStatus.classList.remove("not-done");
        idVerificationStatus.classList.add("completed");
    }
}

// Click to preview voter ID in full screen
document.getElementById("voterIdImage").addEventListener("click", function () {
    const imageUrl = this.src;
    if (imageUrl) {
        window.open(imageUrl, "_blank");
    }
});

// Function to update profile details and lock inputs
function updateProfile() {
    // Get input values
    let hindiName = document.getElementById("inputHindiName").value;
    let name = document.getElementById("inputName").value;
    let hindiFatherName = document.getElementById("inputHindiFatherName").value;
    let fatherName = document.getElementById("inputFatherName").value;
    let gender = document.getElementById("inputGender").value;
    let dob = document.getElementById("inputDOB").value;

    // Check if all fields are filled
    if (!hindiName || !name || !hindiFatherName || !fatherName || !gender || !dob) {
        alert("Please fill in all fields before updating.");
        return;
    }

    // Update profile card details
    document.getElementById("hindiName").textContent = hindiName;
    document.getElementById("name").textContent = name;
    document.getElementById("hindiFatherName").textContent = hindiFatherName;
    document.getElementById("fatherName").textContent = fatherName;
    document.getElementById("gender").textContent = gender;
    document.getElementById("dob").textContent = dob;

    // Disable input fields
    document.querySelectorAll(".user-details-form input, .user-details-form select").forEach(input => {
        input.disabled = true;
    });

    // Change button text to "Edit Details"
    let updateBtn = document.querySelector(".update-btn");
    updateBtn.textContent = "Edit Details";
    updateBtn.setAttribute("onclick", "editProfile()");

    // Update status and progress bar
    document.getElementById("detailsConfirmationStatus").textContent = "✔ Completed";
    document.getElementById("detailsConfirmationStatus").classList.remove("pending");
    document.getElementById("detailsConfirmationStatus").classList.add("completed");

    // Increase progress bar by 50% (Assuming voter ID upload gives 25%, this completes the progress)
    updateProgressBar(50);
}

// Function to enable input fields again for editing
function editProfile() {
    document.querySelectorAll(".user-details-form input, .user-details-form select").forEach(input => {
        input.disabled = false;
    });

    // Change button text back to "Update Details"
    let updateBtn = document.querySelector(".update-btn");
    updateBtn.textContent = "Update Details";
    updateBtn.setAttribute("onclick", "updateProfile()");
}

//Mobile codes for profile sidebar
document.addEventListener("DOMContentLoaded", function () {
    const sidebar = document.querySelector(".profile-sidebar");
    const openBtn = document.querySelector(".open-sidebar");
    const closeBtn = document.querySelector(".close-bton");

    // Open Sidebar
    openBtn.addEventListener("click", function () {
        sidebar.classList.add("active");
    });

    // Close Sidebar
    closeBtn.addEventListener("click", function () {
        sidebar.classList.remove("active");
    });
});


// Typewriter Animation Function
function typewriterEffect(element, text, speed, callback) {
    let i = 0;
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback(); // Trigger next animation
        }
    }
    type();
}

// Trigger Animation for Header and Paragraph
document.addEventListener("DOMContentLoaded", () => {
    const headerElement = document.querySelector(".main-content h1");

    // Clear initial content (in case it's pre-filled in HTML)
    headerElement.innerHTML = "";

    // Start typing for the header first, then the paragraph
    typewriterEffect(headerElement, "Ready to Cast Your Vote for a Digital India", 100, () => {
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const headerElement = document.querySelector("#Support .main-content h2");

    // Clear initial content (in case it's pre-filled in HTML)
    headerElement.innerHTML = "";

    // Start typing for the header first, then the paragraph
    typewriterEffect(headerElement, "Help and Support", 100, () => {
    });
});

//Code to redirect to voting portal
document.getElementById("voteButton").addEventListener("click", function() {
    window.location.href = "portal.html"; // Ensure this file exists in the right directory
});

//Clickable Card function
const cards = document.querySelectorAll('.card');
const partyCardsContainer = document.querySelector('.party-cards');

cards.forEach((card) => {
    const readMoreBtn = card.querySelector('.read-more');

    card.addEventListener('click', () => {
        // Check if the card is already expanded
        const isExpanded = card.classList.contains('expanded');

        // Remove expanded class from all cards
        cards.forEach((c) => c.classList.remove('expanded'));

        // Remove blur class from container
        partyCardsContainer.classList.remove('blurred');

        if (!isExpanded) {
            // Expand the clicked card
            card.classList.add('expanded');
            // Add blurred class to container
            partyCardsContainer.classList.add('blurred');
        }
    });
});


// Function to adjust the width of the marquee animation based on available space
function adjustMarquee() {
    const marqueeLeft = document.querySelector('.marquee-left span');
    const marqueeRight = document.querySelector('.marquee-right span');
    const containerWidth = document.querySelector('.text-container').offsetWidth;

    // Set the width of the text spans to be large enough to cover the container width
    marqueeLeft.style.animationDuration = (containerWidth / 100) + 's';
    marqueeRight.style.animationDuration = (containerWidth / 100) + 's';
}

// Listen for window resize to adjust the animations dynamically
window.addEventListener('resize', adjustMarquee);

// Call the function once to set the initial width
adjustMarquee();


//Mobile Adjustments for Text-container Section
document.addEventListener("DOMContentLoaded", function () {
    const marquees = document.querySelectorAll(".marquee-left span, .marquee-right span");

    marquees.forEach((marquee) => {
        marquee.addEventListener("mouseenter", function () {
            this.style.animationPlayState = "paused"; // Pause animation on hover
        });

        marquee.addEventListener("mouseleave", function () {
            this.style.animationPlayState = "running"; // Resume animation on hover out
        });
    });
});

// -------- Voting portal Codes ---------

function selectParty(button) {
    // Reset all buttons to red
    document.querySelectorAll(".evm-button").forEach(btn => btn.classList.remove("selected"));
    
    // Set the clicked button to green
    button.classList.add("selected");
}

function selectParty(button) {
    document.querySelectorAll(".evm-button").forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
}

function confirmVote() {
    document.getElementById("vote-popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("vote-popup").style.display = "none";
}

function submitVote() {
    alert("Your vote has been successfully submitted!");
    closePopup();

    // Redirect user to 'dashboard.html' after 3 seconds (3000ms)
    setTimeout(function() {
        window.location.href = "home.html";
    }, 3000);
}

//---------------------------------------------------------------------------------------------------
//Support Section Codes

// Function to switch sections when clicking buttons
function openSection(sectionId, button) {
    // Hide all sections
    document.querySelectorAll(".content-section").forEach(section => {
        section.classList.remove("active-section");
    });

    // Show the selected section
    document.getElementById(sectionId).classList.add("active-section");

    // Remove 'active' from all buttons
    document.querySelectorAll(".tab-button").forEach(btn => {
        btn.classList.remove("active");
    });

    // Add 'active' class to the clicked button
    button.classList.add("active");
}

// Function to toggle FAQ answer
function toggleAnswer(iconElement) {
    let faqItem = iconElement.closest(".faq-item"); // Get the parent FAQ item
    let answer = faqItem.querySelector(".faq-answer");

    // Toggle the answer visibility
    if (answer.style.display === "block") {
        answer.style.display = "none";
        iconElement.classList.remove("active");
    } else {
        answer.style.display = "block";
        iconElement.classList.add("active");
    }

    // Rotate the icon when active
    faqItem.classList.toggle("active");
}

// Function to toggle the answer visibility
function toggleHelp(element) {
    let helpItem = element.closest(".help-item");
    let answer = helpItem.querySelector(".help-answer");

    // Toggle the answer visibility
    if (answer.style.display === "block") {
        answer.style.display = "none";
    } else {
        answer.style.display = "block";
    }

    // Rotate the dropdown icon
    helpItem.classList.toggle("active");
}

// Simulating Live Chat Function
function startChat() {
    alert("Live Chat is currently unavailable. Please try again later.");
}

document.addEventListener("DOMContentLoaded", function() {
    const issueForm = document.getElementById("technical-issue-form");

    issueForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Prevents page reload

        // Simulating form submission
        document.getElementById("issue-message").textContent = "Thank you! Your issue has been reported.";
        issueForm.reset();
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const feedbackForm = document.getElementById("feedback-form");

    feedbackForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Prevents page reload
        
        // Simulating form submission
        document.getElementById("feedback-message").textContent = "Thank you for your feedback!";
        feedbackForm.reset();
    });
});
