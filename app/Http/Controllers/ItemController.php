<?php

namespace App\Http\Controllers;

use App\Models\Item;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ItemController extends Controller
{
    public function index(Request $request){
        // Ambil query string dari frontend
        $search = $request->search;
        $filterCategory = $request->category;
        $sortField = $request->sort_field ?? 'created_at';
        $sortDirection = $request->sort_direction ?? 'desc';

        $item = Item::query()
            // Search
            ->when($search, function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%");
            })

            // Sorting
            ->when($sortField && $sortDirection, function ($q) use ($sortField, $sortDirection) {
                // whitelist agar user tidak bisa sort sembarangan
                $allowedFields = ['name', 'price', 'created_at'];
                if (!in_array($sortField, $allowedFields)) {
                    $sortField = 'created_at';
                }

                $q->orderBy($sortField, $sortDirection);
            })
            ->paginate()
            ->withQueryString(); // penting agar pagination tidak menghilangkan filter

        return inertia('Item/Index', [
            'item' => $item,

            // Kirim kembali nilai filter agar UI tetap sinkron
            'filters' => [
                'search' => $search,
                'sort_field' => $sortField,
                'sort_direction' => $sortDirection,
            ],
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
            'price' => 'required|numeric|min:0',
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
