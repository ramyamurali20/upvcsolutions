document.addEventListener("DOMContentLoaded", function(){

    const form = document.getElementById("contactForm");

    if(form){
        form.addEventListener("submit", function(e){

            // OPTIONAL: prevent page reload
            e.preventDefault();

            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let phone = document.getElementById("phone").value;
            let subject = document.getElementById("subject").value;
            let message = document.getElementById("message").value;

            let whatsappNumber = "918124918282";

            let text = "New Enquiry:\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Phone: " + phone + "\n" +
            "Subject: " + subject + "\n" +
            "Message: " + message;

            let url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);

            window.open(url, "_blank");

            setTimeout(function () {
                alert("✅ Your message has been sent! We will contact you soon.");
            }, 500);

        });
    }

});
/*
form.addEventListener("submit", function(e){

    // Let form submit normally (for email)
    
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value;

    let whatsappNumber = "918124918282";

    let text = `New Enquiry:
Name: ${name}
Email: ${email}
Phone: ${phone}
Subject: ${subject}
Message: ${message}`;

    let url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);

    // Open WhatsApp AFTER short delay
    setTimeout(() => {
        window.open(url, "_blank");
    }, 1000);

});

document.addEventListener("DOMContentLoaded", function(){

    const form = document.getElementById("contactForm");

    if(form){
        form.addEventListener("submit", function(e){

            // Collect values
            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let phone = document.getElementById("phone").value;
            let subject = document.getElementById("subject").value;
            let message = document.getElementById("message").value;

            let whatsappNumber = "918124918282"; // 🔴 Your number

            let text = `New Enquiry:
Name: ${name}
Email: ${email}
Phone: ${phone}
Subject: ${subject}
Message: ${message}`;

            let url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);

            // Open WhatsApp
            window.open(url, "_blank");

            // Success popup
            setTimeout(() => {
                alert("✅ Your message has been sent! We will contact you soon.");
            }, 500);

        });
    }

});
*/