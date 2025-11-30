<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Item;

class DashboardController extends Controller
{
    public function index(){
    return Inertia::render('Dashboard', [
        'totalItems' => Item::count(),
        ]);
        }
}
