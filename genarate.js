const form = document.getElementById("details");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        localStorage.setItem("collegeName", document.getElementById("collegeName").value);
        localStorage.setItem("fullName", document.getElementById("fullName").value);
        localStorage.setItem("rollNo", document.getElementById("roll-no").value);
        localStorage.setItem("studentId", document.getElementById("studentId").value);
        localStorage.setItem("birthday", document.getElementById("birthday").value);
        localStorage.setItem("branchName", document.getElementById("branchName").value);
        localStorage.setItem("mobileNo", document.getElementById("mobileNo").value);
        localStorage.setItem("fullAddress", document.getElementById("fullAddress").value);
        localStorage.setItem("bloodGroup", document.getElementById("BloodGroup").value);

        const photoInput = document.getElementById("image-upload");
        const signInput = document.getElementById("signature-upload");

        const photoFile = photoInput.files ? photoInput.files[0] : null;
        const signFile = signInput.files ? signInput.files[0] : null;

        if (photoFile) {
            const reader1 = new FileReader();
            reader1.onloadend = function() {
                localStorage.setItem("savedPhoto", reader1.result);
                handleSignature(signFile);
            };
            reader1.readAsDataURL(photoFile);
        } else {
            localStorage.removeItem("savedPhoto");
            handleSignature(signFile);
        }

    });
}

function handleSignature(signFile) {
    if (signFile) {
        const reader2 = new FileReader();
        reader2.onloadend = function() {
            localStorage.setItem("savedSign", reader2.result);
            window.location.href = "icard.html";
        };
        reader2.readAsDataURL(signFile);
    } else {
        localStorage.removeItem("savedSign");
        window.location.href = "icard.html";
    }
}

if (document.getElementById("college")) {
    // Fill text values
    document.getElementById("college").innerText = localStorage.getItem("collegeName") || "";
    document.getElementById("name").innerText = localStorage.getItem("fullName") || "";
    document.getElementById("roll").innerText = localStorage.getItem("rollNo") || "";
    document.getElementById("id").innerText = localStorage.getItem("studentId") || "";
    document.getElementById("id2").innerText = localStorage.getItem("studentId") || "";
    document.getElementById("branch").innerText = localStorage.getItem("branchName") || "";
    document.getElementById("phone").innerText = localStorage.getItem("mobileNo") || "";
    document.getElementById("address").innerText = localStorage.getItem("fullAddress") || "";
    document.getElementById("bloodGroup").innerText = localStorage.getItem("bloodGroup") || "";

    const rawDate = localStorage.getItem("birthday"); 

    if (rawDate) {
        const dateParts = rawDate.split("-"); 
        const formattedDate = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;

        document.getElementById("DOB").innerText = formattedDate;
    } else {
        document.getElementById("DOB").innerText = "";
    }

    const savedPhoto = localStorage.getItem("savedPhoto");
    const savedSign = localStorage.getItem("savedSign");

    if (savedPhoto) {
        document.getElementById("card-photo").src = savedPhoto; 
    }
    if (savedSign) {
        document.getElementById("card-sign").src = savedSign;
    }
}
