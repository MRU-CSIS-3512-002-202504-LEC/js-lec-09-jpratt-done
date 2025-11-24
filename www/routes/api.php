<?php


$router->add("GET", "/api/films", "api/films.get.php");
$router->add("GET", "/api/theatres/:prov", "api/theatres.get.php");
