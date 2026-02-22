import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Footer from './components/Footer';
import Dropzone from './components/Dropzone';
import ImageGrid from './components/ImageGrid';
import SettingsPanel from './components/SettingsPanel';
import ConversionOverlay from './components/ConversionOverlay';
import { generatePDF } from './utils/pdfGenerator';
import { ImageItem, Settings } from './types';

type AppTab = 'standard' | 'compressor';

function App() {
    const [activeTab, setActiveTab] = useState<AppTab>('standard');
    const [images, setImages] = useState<ImageItem[]>([]);
    const [settings, setSettings] = useState<Settings>(() => {
        const saved = localStorage.getItem('pdfSettings');
        return saved ? JSON.parse(saved) : {
            pageSize: 'A4',
            orientation: 'portrait',
            margin: 'none',
            fit: 'fit',
            compression: 'medium',
            downscaleImages: true
        };
    });
    const [isConverting, setIsConverting] = useState(false);
    const [progress, setProgress] = useState({ current: 0, total: 0 });
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
        return 'light';
    });

    useEffect(() => {
        if (theme === 'dark') document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('pdfSettings', JSON.stringify(settings));
    }, [settings]);

    const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

    const addImages = (newImages: ImageItem[]) => {
        setImages(prev => [...prev, ...newImages]);
    };

    const removeImage = (id: string) => {
        setImages(prev => prev.filter(img => img.id !== id));
    };

    const reorderImages = (reordered: ImageItem[]) => {
        setImages(reordered);
    };

    const handleConvert = async () => {
        if (images.length === 0) return;
        setIsConverting(true);
        setProgress({ current: 0, total: images.length });

        try {
            // Force strict high quality for standard mode silently
            const conversionSettings: Settings = activeTab === 'compressor' ? settings : {
                ...settings,
                compression: 'high',
                downscaleImages: false
            };
            await generatePDF(images, conversionSettings, (c, t) => setProgress({ current: c, total: t }));
        } catch (error) {
            console.error(error);
        } finally {
            setIsConverting(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center">
            <Toaster position="top-right" />
            <div className="w-full max-w-5xl px-4 py-8 flex-1 flex flex-col gap-6 relative z-10">
                <Header theme={theme} toggleTheme={toggleTheme} activeTab={activeTab} setActiveTab={setActiveTab} />

                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2 space-y-6">
                        <Dropzone onFilesAdded={addImages} />
                        {images.length > 0 && (
                            <ImageGrid
                                images={images}
                                onRemove={removeImage}
                                onReorder={reorderImages}
                            />
                        )}
                    </div>

                    <div className="lg:col-span-1 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 shadow-sm sticky top-8">
                        <SettingsPanel settings={settings} setSettings={setSettings} activeTab={activeTab} />

                        <button
                            onClick={handleConvert}
                            disabled={images.length === 0 || isConverting}
                            className="mt-8 w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:dark:bg-slate-700 disabled:text-slate-500 text-white font-medium rounded-xl transition-all shadow-md hover:shadow-lg disabled:shadow-none flex items-center justify-center gap-2"
                        >
                            {isConverting ? 'Processing...' : activeTab === 'compressor' ? `Compress & Convert ${images.length > 0 ? images.length : ''}` : `Convert ${images.length > 0 ? images.length : ''} to PDF`}
                        </button>
                    </div>
                </main>
            </div>
            <Footer />
            {isConverting && <ConversionOverlay progress={progress} compression={settings.compression} />}
        </div>
    );
}

export default App;
