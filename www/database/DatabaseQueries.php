<?php

require path_to('core/DatabaseHelper.php');

class DatabaseQueries
{
    private $db_helper;

    public function __construct()
    {
        $config = require 'config.php';
        $this->db_helper = new DatabaseHelper($config);
    }

    public function __destruct()
    {
        $this->disconnect();
    }

    public function disconnect()
    {
        $this->db_helper->close_connection();
    }

    public function movies_with_title($search_term)
    {
        // As outlined here: https://phpdelusions.net/pdo#like
        $prepared_search_term = "$search_term%";
        $sql = <<<SQL
            SELECT tmdb_id,title
            FROM movies 
            WHERE title LIKE :prepared_search_term
        SQL;

        return $this->db_helper->run(
            $sql,
            [
                ':prepared_search_term' => $prepared_search_term
            ]
        )->fetchAll();
    }

    public function theatres_in($prov)
    {
        $sql = <<<SQL
            SELECT theatre_name, id
            FROM theatres 
            WHERE province_abbr = :prov
            ORDER BY 1
        SQL;

        return $this->db_helper->run(
            $sql,
            [
                ':prov' => $prov
            ]
        )->fetchAll();
    }
}
