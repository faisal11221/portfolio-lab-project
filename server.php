<?php

$host = "localhost";
$username = "root";
$password = "";
$database = "portfolio_db";

$conn = mysqli_connect($host, $username, $password, $database);

if (!$conn) {
    die("Connection failed");
}

$profileQuery = mysqli_query($conn, "SELECT * FROM page_content LIMIT 1");
$profile = mysqli_fetch_assoc($profileQuery);

$skillsQuery = mysqli_query($conn, "SELECT * FROM skills");

$skills = [];

while ($row = mysqli_fetch_assoc($skillsQuery)) {
    $skills[] = $row;
}

$data = [
    "profile" => $profile,
    "skills" => $skills
];

header("Content-Type: application/json");
echo json_encode($data);

?>