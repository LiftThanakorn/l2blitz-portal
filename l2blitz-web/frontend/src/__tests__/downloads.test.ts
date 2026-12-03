import { describe, expect, it } from 'vitest';
import { DOWNLOAD_RELEASE, googleDriveUrl, publicDownloadUrl } from '../config/downloads';

describe('published downloads', () => {
  it('matches the single official production folder', () => {
    expect(googleDriveUrl(DOWNLOAD_RELEASE.folderUrl)).toBe('https://drive.google.com/drive/folders/1ufz_CB8rAoAVX4uXEuejVjOQ8L_e_tbh?usp=sharing');
    expect(Object.keys(DOWNLOAD_RELEASE)).toEqual(['folderUrl']);
  });
  it('rejects invalid mirrors', () => {
    expect(googleDriveUrl('https://drive.google.com.evil.example/file')).toBeNull();
    expect(googleDriveUrl('http://drive.google.com/file')).toBeNull();
    expect(googleDriveUrl('')).toBeNull();
    expect(googleDriveUrl('https://docs.google.com/uc?export=download&id=valid')).not.toBeNull();
  });
  it('requires credential-free HTTPS', () => {
    expect(publicDownloadUrl('http://example.com/launcher.exe')).toBeNull();
    expect(publicDownloadUrl('https://user:pass@example.com/')).toBeNull();
    expect(publicDownloadUrl('https://example.com/launcher.exe')).toBe('https://example.com/launcher.exe');
  });
});
