import chokidar from 'chokidar';
import fs from 'fs';
import { dirname, join, relative, resolve } from 'path';

const SRC_DIR = resolve('src');
const DIST_DIR = resolve('dist');

function getDistPath(srcPath: string): string {
    const relativePath = relative(SRC_DIR, srcPath);
    return join(DIST_DIR, relativePath);
}

function isAsset(filePath: string): boolean {
    return filePath.endsWith('.graphql') || filePath.endsWith('.json');
}

function copyFile(srcPath: string): void {
    if (!isAsset(srcPath)) return;
    const destPath = getDistPath(srcPath);
    fs.mkdirSync(dirname(destPath), {
        recursive: true,
    });

    fs.copyFileSync(srcPath, destPath);

    console.log(`[assets] copied ${srcPath}`);
}

function deleteFile(srcPath: string): void {
    if (!isAsset(srcPath)) return;
    const destPath = getDistPath(srcPath);
    if (fs.existsSync(destPath)) {
        fs.unlinkSync(destPath);
        console.log(`[assets] deleted ${destPath}`);
    }
}

function copyAllAssets(srcDir: string): void {
    const entries = fs.readdirSync(srcDir, {
        withFileTypes: true,
    });
    for (const entry of entries) {
        const fullPath = join(srcDir, entry.name);
        if (entry.isDirectory()) {
            copyAllAssets(fullPath);
        } else if (isAsset(fullPath)) {
            copyFile(fullPath);
        }
    }
}

void copyAllAssets(SRC_DIR);

const watchMode = process.argv.includes('--watch');

if (watchMode) {
    console.log('[assets] watch mode enabled');

    chokidar
        .watch(SRC_DIR, { ignoreInitial: true })
        .on('add', copyFile)
        .on('unlink', deleteFile)
        .on('change', copyFile);
}
