<?php
// Set the header to the correct Content-Type.
header('Content-Type: application/json');

$search_term = trim($_GET['term'] ?? '');

if (empty($search_term)) {
    http_response_code(400);
    echo json_encode(['message' => 'No search term provided.']);
    exit();
}

require path_to('database/DatabaseQueries.php');
$queries = new DatabaseQueries();
$movies = $queries->movies_with_title($search_term);

$response = [
    'count' => count($movies),
    'matches' => $movies,
];

http_response_code(200);

sleep(3);

echo json_encode($response);
