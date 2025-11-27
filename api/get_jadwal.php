<?php
header("Content-Type: application/json; charset=utf-8");

$host = "localhost";
$user = "root";
$pass = "";
$db   = "jadwal_kuliah";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Koneksi database gagal"]);
    exit;
}

$q = isset($_GET['q']) ? trim($_GET['q']) : null;

$sql = "SELECT kelas, hari, nama_matkul, periode_jam, kode_ruangan, sks, jumlah_murid
        FROM jadwal";

$params = [];
$where = [];

if ($q) {
    $where[] = "LOWER(nama_matkul) LIKE ?";
    $params[] = "%" . strtolower($q) . "%";
}

if (!empty($where)) {
    $sql .= " WHERE " . implode(" AND ", $where);
}

$sql .= " ORDER BY FIELD(hari,'Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'), periode_jam";

$stmt = $conn->prepare($sql);
if ($stmt === false) {
    http_response_code(500);
    echo json_encode(["error" => "Prepare statement gagal"]);
    exit;
}

if (!empty($params)) {
    $types = str_repeat('s', count($params));
    $stmt->bind_param($types, ...$params);
}

$stmt->execute();
$res = $stmt->get_result();

$out = [];
while ($row = $res->fetch_assoc()) {
    $out[] = $row;
}

echo json_encode($out, JSON_UNESCAPED_UNICODE);

$conn->close();
