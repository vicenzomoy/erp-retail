<?php

namespace App\Services\Owner;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use RuntimeException;

/**
 * Reset seluruh database ke kondisi awal (migrate:fresh --seed).
 *
 * Semua tabel di-drop lalu dibuat ulang dari migration, kemudian diisi ulang
 * oleh DatabaseSeeder (master data + user demo). Seluruh transaksi, jurnal,
 * audit log, dan sesi login ikut terhapus.
 */
class DatabaseResetService
{
    public const CONFIRMATION_WORD = 'CONFIRM';

    public function reset(string $actorLabel): void
    {
        // Lock pakai store "file" karena cache "database" ikut di-drop saat reset.
        $lock = Cache::store('file')->lock('owner:database-reset', 600);

        if (! $lock->get()) {
            throw new RuntimeException('Reset database sedang berjalan. Tunggu hingga selesai.');
        }

        try {
            @set_time_limit(0);

            Log::warning('Database reset dimulai', ['by' => $actorLabel]);

            $exitCode = Artisan::call('migrate:fresh', [
                '--seed'  => true,
                '--force' => true,
            ]);

            if ($exitCode !== 0) {
                throw new RuntimeException('Reset database gagal: ' . trim(Artisan::output()));
            }

            Log::warning('Database reset selesai', ['by' => $actorLabel]);
        } finally {
            $lock->release();
        }
    }
}
