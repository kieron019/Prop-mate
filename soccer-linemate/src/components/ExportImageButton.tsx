import { toPng } from 'html-to-image';
import { useState } from 'react';

interface ExportImageButtonProps {
  targetId: string; // element id to export
  filename?: string;
}

export default function ExportImageButton({ targetId, filename = 'lineup.png' }: ExportImageButtonProps) {
  const [isExporting, setIsExporting] = useState(false);

  const exportPng = async () => {
    const el = document.getElementById(targetId);
    if (!el) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(el, { cacheBust: true, pixelRatio: 2, backgroundColor: '#0f5132' });
      const link = document.createElement('a');
      link.download = filename;
      link.href = dataUrl;
      link.click();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button onClick={exportPng} className="btn-primary" disabled={isExporting}>
      {isExporting ? 'Exporting…' : 'Export PNG'}
    </button>
  );
}
