import chokidar from 'chokidar';
import axios from 'axios';
import path from 'path';

class FileWatcher {
    constructor() {
        this.watcher = null;
        this.activeFolder = null;
        this.baseUrl = 'http://ahoy_studio2.test'; // Updated to match your current project
        this.checkInterval = 5000; // Check for active folder changes every 5 seconds
    }

    async start() {
        console.log('🚀 File Watcher starting...');
        
        // Check for active folder and start watching
        await this.checkAndWatch();
        
        // Set interval to check for active folder changes
        setInterval(() => {
            this.checkAndWatch();
        }, this.checkInterval);
    }

    async checkAndWatch() {
        try {
            const response = await axios.get(`${this.baseUrl}/notemate/codefolders`);
            const folders = response.data;
            const activeFolder = folders.find(folder => folder.is_working);

            if (!activeFolder) {
                if (this.watcher) {
                    console.log('❌ No active folder found, stopping watcher');
                    this.stopWatcher();
                }
                return;
            }

            // If active folder changed, restart watcher
            if (!this.activeFolder || this.activeFolder.id !== activeFolder.id) {
                console.log(`📁 Active folder changed: ${activeFolder.path}`);
                this.startWatcher(activeFolder);
            }

        } catch (error) {
            console.error('❌ Error checking active folder:', error.message);
        }
    }

    startWatcher(folder) {
        // Stop existing watcher if any
        this.stopWatcher();

        this.activeFolder = folder;
        const watchPath = folder.path;

        console.log(`👀 Starting to watch: ${watchPath}`);

        // Create new watcher with comprehensive exclusions
        this.watcher = chokidar.watch(watchPath, {
            ignored: [
                // Pattern-based exclusions (more comprehensive)
                /(^|[\/\\])\../, // Hidden files/folders (starts with dot)
                /node_modules/, // Any path containing node_modules
                /vendor/, // Any path containing vendor  
                /\.git/, // Any path containing .git
                /storage\/logs/, // storage/logs paths
                /storage\/framework/, // storage/framework paths
                /storage\/cache/, // storage/cache paths
                /public\/storage/, // Laravel storage link
                /public\/hot/, // Laravel hot reload
                /resources\/js\/actions/, // Generated action files
                /resources\/js\/routes/, // Generated route files
                /\.vscode/, // VS Code settings
                /\.idea/, // PhpStorm settings
                /dist\//, // Build outputs
                /build\//, // Build outputs
                /coverage\//, // Test coverage
                /\.nuxt\//, // Nuxt.js files
                /\.next\//, // Next.js files
                /\.DS_Store$/, // macOS files
                /Thumbs\.db$/, // Windows thumbnails
                /\.log$/, // Log files
                /\.cache$/, // Cache files
                /\.tmp$/, // Temporary files
                /\.temp$/, // Temporary files
                /\.phpunit\.result\.cache/, // PHPUnit cache
                /composer\.lock$/, // Composer lock (usually auto-generated)
                /package-lock\.json$/, // NPM lock (usually auto-generated)
                /yarn\.lock$/, // Yarn lock (usually auto-generated)
                /\.env\.backup/, // Environment backups
                /\.env\.local/, // Local environment files
                /bootstrap\/cache/, // Laravel bootstrap cache
                // File extensions to ignore
                /\.(swp|swo|bak|orig|rej)$/, // Editor backup files
                /~$/, // Temporary files ending with ~
            ],
            ignoreInitial: true,
            persistent: true,
            depth: 10,
            awaitWriteFinish: {
                stabilityThreshold: 100,
                pollInterval: 50
            }
        });

        // Set up event listeners
        this.watcher
            .on('add', (filePath) => this.handleChange('new', filePath))
            .on('change', (filePath) => this.handleChange('modified', filePath))
            .on('unlink', (filePath) => this.handleChange('deleted', filePath))
            .on('error', (error) => console.error('❌ Watcher error:', error))
            .on('ready', () => console.log('✅ Initial scan complete. Ready for changes.'));
    }

    stopWatcher() {
        if (this.watcher) {
            this.watcher.close();
            this.watcher = null;
            this.activeFolder = null;
        }
    }

    async handleChange(type, filePath) {
        if (!this.activeFolder) return;

        // Get relative path from the watched folder
        const relativePath = path.relative(this.activeFolder.path, filePath);
        
        console.log(`📝 ${type.toUpperCase()}: ${relativePath}`);

        try {
            await axios.post(`${this.baseUrl}/notemate/file-changes`, {
                codefolder_id: this.activeFolder.id,
                file_path: relativePath,
                change_type: type,
                detected_at: new Date().toISOString()
            });
        } catch (error) {
            console.error('❌ Error sending change to server:', error.message);
        }
    }
}

// Start the watcher
const watcher = new FileWatcher();
watcher.start();

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n⏹️  Shutting down file watcher...');
    watcher.stopWatcher();
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n⏹️  Shutting down file watcher...');
    watcher.stopWatcher();
    process.exit(0);
});