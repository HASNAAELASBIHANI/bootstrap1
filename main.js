
document.getElementById("btn").addEventListener("click",function(e){
    e.preventDefault()

const correctEmail="hasnaa"
const correctpassword ="1234"
   
    let eml = document.getElementById("name").value
    console.log(eml);

    let pw = document.getElementById("password").value
    console.log(pw);
    
    let message = document.getElementById("message")
    

if (eml==correctEmail && pw==correctpassword) {
     console.log("true");
     message.innerHTML ="true value"
     alert("conecter")
    
}else{
    console.log("false"); 
     message.innerHTML ="false value"
      alert("your email or password incorrect")
}
}) 

/*function login() {
    let eml = document.getElementById("email").Value;
    let pw = document.getElementById("password").Value;

    if (eml== "hasnaa"&& pw== "1234") {
        document.getElementById("message").innerHTML="login sucess";
    }
    else{
        document.getElementById("message").innerHTML="email or password inco";
    }
    
}*/


/* 
document.getElementById("form");

function login(z) {
    const x ="hasnaa"
    const y= "111"

    let user= document.getElementById("name").value;
    console.log("name");

    let password= document.getElementById("password").value;
    console.log("password");

    if (x==user && y==password ) {
        alert("connecter")
    }else{
        alert("non connecter ")
    }
    
    

}
*/




