<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Services\Analytics\SalesAnalyticsService;
use App\Services\Owner\DatabaseResetService;
use App\Services\Owner\OwnerDashboardService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class OwnerDashboardController extends Controller
{
    public function __construct(
        private readonly OwnerDashboardService $dashboardService,
        private readonly SalesAnalyticsService $salesAnalytics,
    ) {}

    public function index(Request $request): Response
    {
        return Inertia::render('Owner/Dashboard', [
            'salesAnalysis'     => $this->salesAnalytics->getAnalysis(60),
            'kpis'              => $this->dashboardService->getExecutiveKpis(),
            'pendingApprovals'  => $this->dashboardService->getPendingDiscountApprovals(),
            'channels'          => $this->dashboardService->getSalesChannelBreakdown(),
            'topProducts'       => $this->dashboardService->getTopProducts(5),
            'salesTeam'         => $this->dashboardService->getSalesTeamPerformance(),
        ]);
    }

    public function omsetToday(Request $request): Response
    {
        return Inertia::render('Owner/Reports/OmsetToday', [
            'kpiSummary' => $this->dashboardService->getExecutiveKpis(),
            'report'     => $this->dashboardService->getOmsetTodayDetails(),
        ]);
    }

    public function omsetMonth(Request $request): Response
    {
        $selectedMonth = $request->query('month');

        return Inertia::render('Owner/Reports/OmsetMonth', [
            'kpiSummary' => $this->dashboardService->getExecutiveKpis(),
            'report'     => $this->dashboardService->getOmsetMonthDetails($selectedMonth),
        ]);
    }

    public function grossProfit(Request $request): Response
    {
        $period = $request->query('period', 'mtd');

        return Inertia::render('Owner/Reports/GrossProfit', [
            'kpiSummary' => $this->dashboardService->getExecutiveKpis(),
            'report'     => $this->dashboardService->getGrossProfitDetails($period),
        ]);
    }

    public function cashBank(Request $request): Response
    {
        return Inertia::render('Owner/Reports/CashBank', [
            'kpiSummary' => $this->dashboardService->getExecutiveKpis(),
            'report'     => $this->dashboardService->getCashBankDetails(),
        ]);
    }

    public function receivables(Request $request): Response
    {
        return Inertia::render('Owner/Reports/Receivables', [
            'kpiSummary' => $this->dashboardService->getExecutiveKpis(),
            'report'     => $this->dashboardService->getReceivablesDetails(),
        ]);
    }

    public function payables(Request $request): Response
    {
        return Inertia::render('Owner/Reports/Payables', [
            'kpiSummary' => $this->dashboardService->getExecutiveKpis(),
            'report'     => $this->dashboardService->getPayablesDetails(),
        ]);
    }

    /**
     * Reset seluruh database ke kondisi awal (seed). Wajib mengetik "CONFIRM".
     * Setelah reset, semua sesi login hilang sehingga user diarahkan ke halaman login.
     */
    public function resetDatabase(Request $request, DatabaseResetService $resetService): RedirectResponse
    {
        abort_unless($request->user()?->isOwnerLevel(), 403, 'Hanya Owner / Super Admin yang dapat mereset database.');

        $request->validate([
            'confirmation' => ['required', 'string'],
        ]);

        if ($request->input('confirmation') !== DatabaseResetService::CONFIRMATION_WORD) {
            throw ValidationException::withMessages([
                'confirmation' => 'Ketik "CONFIRM" (huruf kapital) untuk melanjutkan reset database.',
            ]);
        }

        $actor = $request->user()->username ?? $request->user()->email ?? (string) $request->user()->id;

        try {
            $resetService->reset($actor);
        } catch (\RuntimeException $e) {
            throw ValidationException::withMessages(['confirmation' => $e->getMessage()]);
        }

        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login')->with('status', 'Database berhasil direset ke kondisi awal. Silakan login kembali.');
    }
}
