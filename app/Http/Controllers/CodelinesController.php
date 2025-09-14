<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\NotemateCodeline;

class CodelinesController extends Controller
{
    public function process(Request $request)
    {
        $validated = $request->validate([
            'file_path' => 'required|string',
            'framefile_id' => 'required|integer'
        ]);

        $fullPath = $validated['file_path'];
        
        // Check if file exists and is readable
        if (!file_exists($fullPath) || !is_readable($fullPath)) {
            return response()->json([
                'success' => false, 
                'message' => 'File not found or not readable'
            ], 404);
        }

        // Read file lines
        $lines = file($fullPath, FILE_IGNORE_NEW_LINES);
        
        // Create codeline records for each line
        $codelines = [];
        foreach ($lines as $lineNumber => $lineContent) {
            $codelines[] = [
                'framefile_id' => $validated['framefile_id'],
                'codeline' => $lineContent,
                'comment' => null,
                'language' => null,
                'created_at' => now(),
                'updated_at' => now()
            ];
        }

        // Bulk insert codelines
        if (!empty($codelines)) {
            NotemateCodeline::insert($codelines);
        }

        return response()->json([
            'success' => true,
            'lines_processed' => count($codelines)
        ]);
    }
}