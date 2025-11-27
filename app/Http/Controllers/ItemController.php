<?php

namespace App\Http\Controllers;

use App\Models\Item;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ItemController extends Controller
{
    
    public function index()
    {
         $item = Item::orderBy('created_at', 'DESC')->paginate(10);
        return Inertia::render('Item/Index', [
            'item' => $item
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Item/Create');
    }

    public function store(Request $request)
    {
        $validate = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'category' => 'required|string|max:255',
            'describ' => 'nullable|string',
        ]);

        Item::create($validate);

        return redirect()->route('item.index')
            ->with('success', 'Item berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Item $item)
    {
       //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Item $item)
    {
        return Inertia::render('Item/Edit', [
            'item' => $item
        ]);
    }

    public function update(Request $request, Item $item)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|max:12|min:0',
            'category' => 'required|string|max:255',
            'describ' => 'nullable|string',
        ]);

        $item->update($validated);

        return redirect()->route('item.index')
            ->with('success', 'Item berhasil di update');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Item $item)
    {
        $item->delete();

        return redirect()->route('item.index')
            ->with('success', 'Item berhasil dihapus');
    }
}
