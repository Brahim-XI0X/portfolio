<?php
$nom = $_POST["nom"];
$pre = $_POST["pre"];
$date = $_POST["date"];
$tel = $_POST["tel"];
$genre = $_POST["genre"];
$email = $_POST["email"];
$pass = $_POST["pass1"];
$id = mysqli_connect("localhost","root","","log in");
$req1 = "insert into users values('$nom' , '$pre' ,'$date' , '$tel' , '$genre'  , '$email'  ,'$pass');";
$res = mysqli_query($id,$req1);
if(mysqli_affected_rows($id) == -1) {
    echo "Failed sign in";
} else {
    echo "Succées sign in";
}
mysqli_close($id);
?>