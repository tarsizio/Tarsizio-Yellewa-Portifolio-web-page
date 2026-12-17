const form =document.querySelector("form");
const fullName =document.getElementById("name");
const email =document.getElementById("email");
const phoneNumber =document.getElementById("phone");
const subject =document.getElementById("subject");
const message =document.getElementById("message");


function sendEmail(){

    const bodymessage =
    `Full name: ${fullName.value} <br>
    Email: ${email.value} <br>
   Phone Number: ${phoneNumber.value} <br>
   Subject: ${subject.value} <br>
  Message: ${message.value} <br>
   `;

    Email.send({
        Host : "smtp.elasticemail.com",
        Username : "yellewatarsizio@gmail.com",
        Password : "3C8308EA55D9BE119ABD4D200EE5F563900C",
        To : 'yellewatarsizio@gmail.com',
        From :'yellewatarsizio@gmail.com',
        Subject : subject.value,
        Body : message
    }).then(
      message => {
        if (message == "OK"){
            Swal.fire({
                title: "Submitted!",
                text: "Message sent successfully!",
                icon: "success"
              });
        }
       }
    );
}

function checkInputs(){
    const items = document.querySelector(".item");
    for (const item of items){
        if(item.value == ""){
            item.classList.add("error");
            item.parentElement.classList.add("error");
        }
    }
}

form.addEventListener("submit",(e)=>{
     e.preventDefault();
     checkInputs();

   //  sendEmail();
});