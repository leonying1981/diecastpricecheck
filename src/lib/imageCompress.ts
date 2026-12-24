export interface CompressedImage {
  imageBase64: string;
  mimeType: 'image/jpeg' | 'image/png';
  previewDataUrl: string;
  byteSize: number;
}

export function compressImageToBase64(
  file: File,
  maxDim = 800,
  quality = 0.76
): Promise<CompressedImage> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () =>
        reject(new Error('Selected file is not a valid image format.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas image compression is unavailable.'));
          return;
        }

        // White background prevents transparent PNGs from turning black
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const previewDataUrl = canvas.toDataURL('image/jpeg', quality);
        const commaIndex = previewDataUrl.indexOf(',');
        const imageBase64 =
          commaIndex >= 0 ? previewDataUrl.slice(commaIndex + 1) : previewDataUrl;

        if (!imageBase64 || imageBase64.length < 64) {
          reject(
            new Error(
              'Unable to process this photo on your browser. Please try another photo.'
            )
          );
          return;
        }

        const mimeType: 'image/jpeg' | 'image/png' = previewDataUrl.startsWith(
          'data:image/png;'
        )
          ? 'image/png'
          : 'image/jpeg';

        resolve({
          imageBase64,
          mimeType,
          previewDataUrl,
          byteSize: Math.round((imageBase64.length * 3) / 4),
        });
      };

      img.src = typeof reader.result === 'string' ? reader.result : '';
    };

    reader.readAsDataURL(file);
  });
}
