<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('filetrees', function (Blueprint $table) {
            // Change parent_id to nullable integer (it should reference another filetree id)
            $table->unsignedBigInteger('parent_id')->nullable()->change();
            
            // Make project_folder_name_count nullable for the first instance
            $table->integer('project_folder_name_count')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('filetrees', function (Blueprint $table) {
            $table->string('parent_id')->change();
            $table->integer('project_folder_name_count')->change();
        });
    }
};