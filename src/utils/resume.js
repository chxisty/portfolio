export const RESUME_PATH = '/resume.pdf';
export const RESUME_FILENAME = 'Christy_Marrya_George_Resume.pdf';

/**
 * Verifies that /resume.pdf exists and is actually a PDF before triggering download.
 * Prevents SPA rewrites (like Vercel or Vite dev fallback) from downloading index.html as a broken PDF.
 */
export async function handleResumeDownload(event, onMissing) {
  event.preventDefault();

  try {
    const response = await fetch(RESUME_PATH, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (response.ok && contentType.toLowerCase().includes('application/pdf')) {
      const link = document.createElement('a');
      link.href = RESUME_PATH;
      link.download = RESUME_FILENAME;
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return true;
    }
  } catch {
    // Fall through to missing handler
  }

  if (typeof onMissing === 'function') {
    onMissing();
  }
  return false;
}
