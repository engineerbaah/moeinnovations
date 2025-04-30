<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve form data
    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    
    // Simple validation: Check if fields are empty
    if (empty($name) || empty($email)) {
        echo "Both Name and Email are required!";
        exit;
    }

    // Send email
    $to = "khingspotlessbrem@gmail.com";
    $subject = "New Newsletter Signup";
    $message = "New subscriber: \nName: $name \nEmail: $email";
    $headers = "From: noreply@yoursite.com";

    if (mail($to, $subject, $message, $headers)) {
        echo "Thank you for subscribing!";
    } else {
        echo "Error: Unable to send email.";
    }
}
?>
