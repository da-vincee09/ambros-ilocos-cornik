   // Get the modal
   var modal = document.getElementById("myModal");

   // Get the close button
   var span = document.getElementsByClassName("close")[0];

   // Get the loading indicator
   var loading = document.getElementById("loading");

   // Function to open the modal
   function openModal() {
       modal.style.display = "block";
   }


   function openEarnModal() {
    var modal = document.getElementById("ear");
    modal.style.display = "block";
}


   // Function to close the modal
   function closeModal() {
       modal.style.display = "none";

        // Delay the opening of the modal by 15 seconds
    setTimeout(function() {
       openEarnModal();
    }, 15000); // 15 seconds in milliseconds
   }

   // Function to close the modal and open it after a 15-second delay


   function closeEarnModal() {
    var modal = document.getElementById("ear");
    modal.style.display = "none";
}

   // Function to show the loading indicator
   function showLoading() {
       loading.style.display = "block";
   }

   // Function to hide the loading indicator
   function hideLoading() {
       loading.style.display = "none";
   }

   // When the user clicks the close button or anywhere outside the modal, close it
   span.onclick = function () {
       closeModal();
   }

   window.onclick = function (event) {
       if (event.target == modal) {
           closeModal();
       }
   }


   document.getElementById("emailForm").addEventListener("submit", function (event) {
       event.preventDefault(); // Prevent the default form submission

       // Serialize the form data
       var formData = new FormData(this);

       // Show the loading indicator
       showLoading();

       // Send an AJAX request to send_email.php
       var xhr = new XMLHttpRequest();
       xhr.open("POST", "PHPMailer/send/send_email.php", true);
       // In your AJAX success callback
       xhr.onreadystatechange = function () {
           if (xhr.readyState == 4) {
               // Hide the loading indicator
               hideLoading();

               // Clear the input fields
               document.getElementById("customerName").value = "";
               document.getElementById("senderEmail").value = "";
               document.getElementById("message").value = "";

               if (xhr.status == 200) {
                   // Handle the response here (e.g., display a success message or update the page)

                   // Open the modal
                   openModal();
               } else {
                   // Handle errors if needed
               }
           }
       };
       xhr.send(formData);
   });



   
   const openModalIframeButton = document.getElementById("openModalIframe");
   const contactform = document.querySelector(".contactform");
   const iframecontainer = document.querySelector(".iframecontainer");

   // Listen for messages from the iframe
   window.addEventListener("message", function (event) {
       if (event.data === "closeIframe") {
           // Close the iframe and show the content
           iframecontainer.style.display = "none";
           contactform.style.display = "block";


       }
   });

   // Listen for messages from other JavaScript files
   window.addEventListener("message", function (event) {
       if (event.data === "openModal") {
           // Open the modal when the "openModal" message is received
           openModal();
           iframecontainer.style.display = "none";
           contactform.style.display = "block";
       }
   });

      // Listen for messages from other JavaScript files
      window.addEventListener("message", function (event) {
        if (event.data === "showloading") {
            // Open the modal when the "openModal" message is received
           showLoading();
         
        }
    });

       // Listen for messages from other JavaScript files
       window.addEventListener("message", function (event) {
        if (event.data === "hideloading") {
            // Open the modal when the "openModal" message is received
         hideLoading();
         
        }
    });

    function openIframemodal(){
        contactform.style.display = "none";
       iframecontainer.style.display = "block";
       closeEarnModal();
       
    }


   openModalIframeButton.addEventListener("click", function () {
       // Hide the contactform
       contactform.style.display = "none";
       // Show the iframecontainer
       iframecontainer.style.display = "block";
   });