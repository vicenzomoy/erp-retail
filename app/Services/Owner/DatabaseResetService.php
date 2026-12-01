<?php

namespace App\Services\Owner;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use RuntimeException;

/**
 * Reset seluruh database ke kondisi awal (migrate:fresh --seed).
 *
 * Semua tabel di-drop lalu dibuat ulang dari migration, kemudian diisi ulang
 * oleh DatabaseSeeder (master data + user demo). Seluruh transaksi, jurnal,
 * audit log, dan sesi login ikut terhapus.
 *
 * Reset dijalankan lewat koneksi "pgsql_direct" (DATABASE_URL_DIRECT, tanpa
 * pooler) karena DDL migrate:fresh tidak bisa lewat pooler Neon. Aktivitas
 * aplikasi lainnya tetap memakai koneksi default (DATABASE_URL, pooler).
 */
class DatabaseResetService
{
    public const CONFIRMATION_WORD = 'CONFIRM';

    public const DIRECT_CONNECTION = 'pgsql_direct';

    public function reset(string $actorLabel): void
    {
        // Lock pakai store "file" karena cache "database" ikut di-drop saat reset.
        $lock = Cache::store('file')->lock('owner:database-reset', 600);

        if (! $lock->get()) {
            throw new RuntimeException('Reset database sedang berjalan. Tunggu hingga selesai.');
        }

        $originalDefault = config('database.default');

        try {
            @set_time_limit(0);

            Log::warning('Database reset dimulai', ['by' => $actorLabel, 'connection' => self::DIRECT_CONNECTION]);

            // Seeder & model memakai koneksi default, jadi selama reset
            // default dialihkan sementara ke koneksi direct.
            DB::purge(self::DIRECT_CONNECTION);
            config(['database.default' => self::DIRECT_CONNECTION]);
            DB::setDefaultConnection(self::DIRECT_CONNECTION);

            $exitCode = Artisan::call('migrate:fresh', [
                '--database' => self::DIRECT_CONNECTION,
                '--seed'     => true,
                '--force'    => true,
            ]);

            if ($exitCode !== 0) {
                throw new RuntimeException('Reset database gagal: ' . trim(Artisan::output()));
            }

            Log::warning('Database reset selesai', ['by' => $actorLabel]);
        } finally {
            // Kembalikan ke koneksi pooler untuk sisa request (logout, session, dll).
            config(['database.default' => $originalDefault]);
            DB::setDefaultConnection($originalDefault);
            DB::purge(self::DIRECT_CONNECTION);
            DB::purge($originalDefault);

            $lock->release();
        }
    }
}
