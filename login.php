<?php
$email = $_POST["email"];
$pass = $_POST["pass1"];
$admine = $_POST["admin"];
$id = mysqli_connect("localhost","root","","log in");
$req1 = "select * from users where email = '$email';";
$res = mysqli_query($id, $req1);
$nb = mysqli_num_rows($res) ;
if ($nb == 0) {
    echo "Utilisateur n'exite pas, veuillez crée un compte";
} else {
    while ($row = mysqli_fetch_array($res)) {
        $pass2 = $row["pass"];
        if ($pass2 == $pass) {
            if ($admine == "Admin" and $email == "aziz27@gmail.com" or $email == "hatem@gmail.com" or $email == "ibrahimbdhiafi47@gmail.com") {
                echo "Welcome admin";
            } elseif (($admine == "Admin" and !($email == "aziz27@gmail.com" or $email == "hatem@gmail.com" or $email == "ibrahimbdhiafi47@gmail.com")) ){
                echo "Vous etes n'est pas admin!";
            }
            else {
                header("Location: index.html");
            }
        }
        else {
            echo "<h1>mot de passe ghalet !!</h1>";
        }
    }
}
?>