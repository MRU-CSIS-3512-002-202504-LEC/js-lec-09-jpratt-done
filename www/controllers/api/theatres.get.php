<?php
// Set the header to the correct Content-Type.
header('Content-Type: application/json');

$prov_abbr = trim($_GET['prov'] ?? '');

if (empty($prov_abbr)) {
    http_response_code(400);
    echo json_encode(['message' => 'No province provided.']);
    exit();
}

require path_to('database/DatabaseQueries.php');
$queries = new DatabaseQueries();
$theatres = $queries->theatres_in($prov_abbr);

$response = [
    'count' => count($theatres),
    'matches' => $theatres,
];

http_response_code(200);

echo json_encode($response);
