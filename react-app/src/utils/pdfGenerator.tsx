import { jsPDF } from 'jspdf';
import { ImageItem, Settings } from '../types';
import toast from 'react-hot-toast';

export const generatePDF = async (
    images: ImageItem[],
    settings: Settings,
    onProgress: (current: number, total: number) => void
) => {
    try {
        let pageWidth = 210;
        let pageHeight = 297;

        if (settings.pageSize === 'Letter') {
            pageWidth = 215.9;
            pageHeight = 279.4;
        } else if (settings.pageSize === 'Custom' && settings.customWidth && settings.customHeight) {
            pageWidth = settings.customWidth;
            pageHeight = settings.customHeight;
        }

        // Handle orientation 
        // jsPDF uses portrait orientation [smaller, larger] and landscape [larger, smaller]
        // so we sort width/height based on orientation
        let finalWidth = Math.min(pageWidth, pageHeight);
        let finalHeight = Math.max(pageWidth, pageHeight);
        if (settings.orientation === 'landscape') {
            finalWidth = Math.max(pageWidth, pageHeight);
            finalHeight = Math.min(pageWidth, pageHeight);
        }

        const doc = new jsPDF({
            orientation: settings.orientation,
            unit: 'mm',
            format: [finalWidth, finalHeight],
            compress: true
        });

        let marginVal = 0;
        if (settings.margin === 'small') marginVal = 10;
        if (settings.margin === 'medium') marginVal = 20;

        const maxContentWidth = finalWidth - marginVal * 2;
        const maxContentHeight = finalHeight - marginVal * 2;

        for (let i = 0; i < images.length; i++) {
            onProgress(i + 1, images.length);
            if (i > 0) doc.addPage();

            const imgData = images[i];

            let scaleX = maxContentWidth / imgData.width;
            let scaleY = maxContentHeight / imgData.height;

            let printW = imgData.width;
            let printH = imgData.height;

            if (settings.fit === 'fit') {
                const scale = Math.min(scaleX, scaleY);
                printW = imgData.width * scale;
                printH = imgData.height * scale;
            } else if (settings.fit === 'stretch') {
                printW = maxContentWidth;
                printH = maxContentHeight;
            } else {
                // Original size: clip to max dimensions so it doesn't overflow page
                if (printW > maxContentWidth) printW = maxContentWidth;
                if (printH > maxContentHeight) printH = maxContentHeight;
            }

            // Center
            const xOffset = marginVal + (maxContentWidth - printW) / 2;
            const yOffset = marginVal + (maxContentHeight - printH) / 2;

            // Compression logic (via canvas)
            // We ALWAYS re-encode to JPEG to enforce the chosen quality, even for PNG
            let formatToUse = 'JPEG';
            let quality = settings.compression === 'high' ? 0.95 : settings.compression === 'medium' ? 0.8 : 0.6;

            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            let finalSrc = imgData.previewUrl;

            if (ctx) {
                // Determine max dim
                let cW = imgData.width;
                let cH = imgData.height;

                // Optional downscaling for massive images to save memory
                if (settings.downscaleImages) {
                    const maxDim = 1500;
                    if (cW > maxDim || cH > maxDim) {
                        const rt = Math.min(maxDim / cW, maxDim / cH);
                        cW *= rt;
                        cH *= rt;
                    }
                }

                canvas.width = cW;
                canvas.height = cH;

                // Fill with white background in case image is a transparent PNG
                ctx.fillStyle = '#FFF';
                ctx.fillRect(0, 0, cW, cH);

                const imageObj = new Image();
                imageObj.src = imgData.previewUrl;
                await new Promise(r => imageObj.onload = r);
                ctx.drawImage(imageObj, 0, 0, cW, cH);

                finalSrc = canvas.toDataURL('image/jpeg', quality);
            }

            doc.addImage(finalSrc, formatToUse, xOffset, yOffset, printW, printH, undefined, 'FAST');
        }

        const timestamp = new Date().toISOString().replace(/[-:.]/g, '').substring(0, 14);
        const pdfBlob = doc.output('blob');
        const pdfUrl = URL.createObjectURL(pdfBlob);

        const sizeMB = (pdfBlob.size / (1024 * 1024)).toFixed(2);
        console.log(`[PDF Gen] Generated PDF size: ${sizeMB} MB with ${settings.compression} compression.`);

        // Auto download
        const a = document.createElement('a');
        a.href = pdfUrl;
        a.download = `converted-images-${timestamp}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        toast.success((t) => (
            <div className="flex flex-col gap-2">
                <span className="font-medium text-slate-800">PDF Downloaded Successfully!</span>
                <span className="text-xs text-slate-500 font-medium">
                    File size: ≈ {sizeMB} MB ({settings.compression.charAt(0).toUpperCase() + settings.compression.slice(1)} compression)
                </span>
                {parseFloat(sizeMB) > 10 && (
                    <span className="text-xs text-amber-600 font-medium bg-amber-50 p-1.5 rounded border border-amber-200">
                        File is large – try stronger compression or fewer pages.
                    </span>
                )}
                <a href={pdfUrl} target="_blank" onClick={() => toast.dismiss(t.id)} className="text-sm text-blue-600 hover:underline">Click to Preview in Browser</a>
            </div>
        ), { duration: 8000 });

    } catch (err) {
        console.error(err);
        toast.error('Failed to generate PDF');
    }
};
