function validateform(){
    var username = document.getElementById("username");

if(username ===""){
 alert("Please fill out all Fields.");


}
document.getElementById("message").textcontent = "Registration complete";
return false;

}
const Login = document.getElementById("Login");
Login.onclick = function(){
if( validateform){
    alert("Please fill out all Fields");
    return false;
}
else{
     alert("register complete");
}

}