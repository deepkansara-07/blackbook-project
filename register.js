
document.addEventListener("DOMContentLoaded", function () {
    const generateOtpBtn = document.getElementById("generateOtpBtn");
    const registrationForm = document.getElementById("registrationForm");
    let generatedOtp = ""; // Stores the generated OTP
    let timerInterval;

    // Function to generate a 6-digit OTP
    function generateOtp() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    // Function to start the OTP timer
    function startTimer(durationInSeconds) {
        let timeRemaining = durationInSeconds;
        const timerText = document.getElementById("timer");

        if (timerInterval) {
            clearInterval(timerInterval);
        }

        // Disable Resend OTP initially
        const resendOtpBtn = document.getElementById("resendOtpBtn");
        resendOtpBtn.disabled = true;
        resendOtpBtn.classList.remove("enabled");

        timerInterval = setInterval(() => {
            let minutes = Math.floor(timeRemaining / 60);
            let seconds = timeRemaining % 60;
            timerText.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

            if (timeRemaining <= 0) {
                clearInterval(timerInterval);
                resendOtpBtn.disabled = false; // Enable Resend OTP
                resendOtpBtn.classList.add("enabled");
            }
            timeRemaining--;
        }, 1000);
    }

    // Function to validate OTP
    function validateOtp() {
        let enteredOtp = Array.from(document.querySelectorAll(".otp-box"))
            .map(input => input.value)
            .join("");

        if (enteredOtp.length !== 6) {
            document.getElementById("otpError").innerText = "Please enter all 6 digits.";
            document.getElementById("otpError").style.display = "block";
            return;
        }

        if (enteredOtp === generatedOtp) {
            document.getElementById("otpError").style.display = "none"; // Hide error message
            alert("✅ OTP Verified Successfully! You can now enter additional details.");

            // Show additional details section
            registrationForm.innerHTML = `
                <h2>Password</h2>
                <!-- Create Password -->
                        <div class="input-box">
                            <span class="icon"><ion-icon name="lock-closed"></ion-icon></span>
                            <input type="password" id="password" oninput="checkPasswordStrength()" required>
                            <label>Create Password</label>
                            <div id="passwordStrength"></div>
                        </div>

                        <!-- Confirm Password -->
                        <div class="input-box">
                            <span class="icon"><ion-icon name="lock-closed"></ion-icon></span>
                            <input type="password" id="confirmPassword" oninput="validatePasswordMatch()" required>
                            <label>Confirm Password</label>
                            <p id="passwordMatchMessage" style="color: red; display: none;">Passwords do not match.</p>
                        </div>
                        <!-- Submit Button -->
                        <a href="login.html"class="btn" id="registerBtn" data-translate="register" >Register</a>
            `;
        } else {
            document.getElementById("otpError").innerText = "❌ Incorrect OTP. Please try again.";
            document.getElementById("otpError").style.display = "block"; // Show error message
        }
    }

    // Function to handle OTP sending
    function sendOtp() {
        let phoneNumberInput = document.getElementById("phoneNumber").value;
    
        if (phoneNumberInput.length !== 10) {
            alert("❌ Please enter a valid 10-digit phone number.");
            return;
        }
    
        generatedOtp = generateOtp();
        console.log("Generated OTP:", generatedOtp); // Debugging, remove in production
    
        // Update registrationForm with OTP fields dynamically
        registrationForm.innerHTML = `
            <h2>Enter OTP</h2>
            <div class="otp-section">
                <span class="icon"><ion-icon name="lock-open"></ion-icon></span>
                <div class="otp-container">
                    <input type="text" class="otp-box" maxlength="1">
                    <input type="text" class="otp-box" maxlength="1">
                    <input type="text" class="otp-box" maxlength="1">
                    <input type="text" class="otp-box" maxlength="1">
                    <input type="text" class="otp-box" maxlength="1">
                    <input type="text" class="otp-box" maxlength="1">
                </div>
            </div>
            <div class="otp-timer">
                <p id="timerText">Resend OTP in <span id="timer">2:00</span></p>
                <button type="button" id="resendOtpBtn" class="otp-btn" disabled>Resend OTP</button>
            </div>
            <p id="otpError" style="color: red; display: none;">Incorrect OTP entered.</p>
            <button type="button" id="verifyOtpBtn" class="otp-btn">Verify OTP</button>
        `;
    
        // **Force OTP Section to be Visible**
        document.querySelector(".otp-section").style.display = "flex";
        document.querySelector(".otp-section").style.visibility = "visible";
        document.querySelector(".otp-section").style.opacity = "1";
    
        // Start OTP timer
        startTimer(30);
    
        // Simulate sending OTP (Replace with actual OTP API call)
        alert(`Your OTP is: ${generatedOtp}`);
    
        // Attach event listener to OTP inputs for automatic cursor movement
        document.querySelectorAll(".otp-box").forEach((input, index, inputs) => {
            input.addEventListener("input", function () {
                if (this.value.length === 1 && index < inputs.length - 1) {
                    inputs[index + 1].focus();
                }
            });
        });
    
        // Attach event listener to "Verify OTP" button
        document.getElementById("verifyOtpBtn").addEventListener("click", validateOtp);
    
        // Attach event listener to "Resend OTP" button
        document.getElementById("resendOtpBtn").addEventListener("click", function () {
            generatedOtp = generateOtp(); // Generate new OTP
            console.log("Resent OTP:", generatedOtp);
    
            startTimer(120); // Restart timer
            this.disabled = true; // Lock Resend OTP again
            this.classList.remove("enabled");
    
            alert(`Your new OTP is: ${generatedOtp}`); // Simulate sending OTP again
        });
    }
    

    // Attach event listener to "Generate OTP" button
    generateOtpBtn.addEventListener("click", sendOtp);
});


// Function to check password strength
function checkPasswordStrength() {
    const password = document.getElementById("password").value;
    const strengthIndicator = document.getElementById("passwordStrength");

    let strength = 0;

    if (password.length >= 8) strength++; // Minimum length check
    if (/[A-Z]/.test(password)) strength++; // Uppercase letter check
    if (/[a-z]/.test(password)) strength++; // Lowercase letter check
    if (/[0-9]/.test(password)) strength++; // Numeric check
    if (/[\W]/.test(password)) strength++; // Special character check

    // Display password strength feedback
    let strengthText = ["Weak", "Moderate", "Strong", "Very Strong"];
    let colors = ["red", "orange", "blue", "green"];

    strengthIndicator.textContent = strengthText[strength - 1] || "Too Weak";
    strengthIndicator.style.color = colors[strength - 1] || "red";
}

// Function to validate password match
function validatePasswordMatch() {
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("passwordMatchMessage");

    if (password === confirmPassword && password !== "") {
        message.style.display = "none";
    } else {
        message.style.display = "block";
    }
}



