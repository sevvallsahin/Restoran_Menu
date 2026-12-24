<?php
session_start();
try {
    $db = new PDO('mysql:host=' . (getenv('DB_HOST') ?: '127.0.0.1') . ';dbname=' . (getenv('DB_NAME') ?: 'restoran_menu') . ';charset=utf8mb4', getenv('DB_USER') ?: 'root', getenv('DB_PASSWORD') ?: '', [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]);
} catch (PDOException $e) { http_response_code(503); exit('Veritabanına bağlanılamadı. Kurulum yönergelerini kontrol edin.'); }
function e($v) { return htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function go($url) { header('Location: '.$url); exit; }
function flash($msg) { $_SESSION['flash'] = $msg; }
function csrf() { if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32)); return $_SESSION['csrf']; }
function check_csrf() { if (!hash_equals($_SESSION['csrf'] ?? '', $_POST['csrf'] ?? '')) { http_response_code(403); exit('Geçersiz istek.'); } }
function user() { return $_SESSION['user'] ?? null; }
function admin() { return user() && user()['role'] === 'admin'; }
function require_login() { if (!user()) { flash('Devam etmek için giriş yapın.'); go('?page=login'); } }
function require_admin() { if (!admin()) { http_response_code(403); exit('Bu sayfaya erişim yetkiniz yok.'); } }
function money($n) { return '₺' . number_format((float)$n, 2, ',', '.'); }
