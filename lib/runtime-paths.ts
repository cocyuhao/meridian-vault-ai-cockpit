import os from 'os';

export function getHomeDir(): string {
    return process.env.HOME || process.env.USERPROFILE || os.homedir() || '/tmp';
}

export function getPathBasename(targetPath: string): string {
    const parts = targetPath.split(/[\\/]+/).filter(Boolean);
    return parts[parts.length - 1] || targetPath;
}
