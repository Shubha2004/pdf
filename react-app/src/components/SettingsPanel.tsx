import React from 'react';
import { Settings } from '../types';

interface SettingsPanelProps {
    settings: Settings;
    setSettings: (s: Settings | ((prev: Settings) => Settings)) => void;
    activeTab: 'standard' | 'compressor';
}

export default function SettingsPanel({ settings, setSettings, activeTab }: SettingsPanelProps) {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setSettings(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="space-y-5">
            <h2 className="text-lg font-bold flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                PDF Configuration
            </h2>

            <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Page Size</label>
                <div className="relative">
                    <select name="pageSize" value={settings.pageSize} onChange={handleChange} className="w-full bg-slate-100 dark:bg-slate-900 border-none font-medium text-slate-700 dark:text-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 appearance-none">
                        <option value="A4">A4 (210 × 297 mm)</option>
                        <option value="Letter">US Letter</option>
                    </select>
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Orientation</label>
                <div className="flex bg-slate-100 dark:bg-slate-900 rounded-lg p-1">
                    <button
                        onClick={() => setSettings(s => ({ ...s, orientation: 'portrait' }))}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${settings.orientation === 'portrait' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                    >
                        Portrait
                    </button>
                    <button
                        onClick={() => setSettings(s => ({ ...s, orientation: 'landscape' }))}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${settings.orientation === 'landscape' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                    >
                        Landscape
                    </button>
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Margins</label>
                <div className="relative">
                    <select name="margin" value={settings.margin} onChange={handleChange} className="w-full bg-slate-100 dark:bg-slate-900 border-none font-medium text-slate-700 dark:text-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 appearance-none">
                        <option value="none">No Margin</option>
                        <option value="small">Small (10mm)</option>
                        <option value="medium">Medium (20mm)</option>
                    </select>
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Image Fit</label>
                <div className="relative">
                    <select name="fit" value={settings.fit} onChange={handleChange} className="w-full bg-slate-100 dark:bg-slate-900 border-none font-medium text-slate-700 dark:text-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 appearance-none">
                        <option value="fit">Fit to Page (Keep Aspect Ratio)</option>
                        <option value="original">Original Size (Centered)</option>
                        <option value="stretch">Stretch to Fill</option>
                    </select>
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                </div>
            </div>

            {activeTab === 'compressor' && (
                <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-700 animate-in fade-in slide-in-from-top-4 duration-300">
                    <div>
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 block text-blue-600 dark:text-blue-400">Compression Engine</label>
                        <div className="grid grid-cols-3 gap-2 bg-slate-100 dark:bg-slate-900 rounded-lg p-1">
                            <button
                                onClick={() => setSettings(s => ({ ...s, compression: 'high' }))}
                                className={`py-2 px-1 text-xs sm:text-sm font-medium rounded-md transition-all ${settings.compression === 'high' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                            >
                                High
                            </button>
                            <button
                                onClick={() => setSettings(s => ({ ...s, compression: 'medium' }))}
                                className={`py-2 px-1 text-xs sm:text-sm font-medium rounded-md transition-all ${settings.compression === 'medium' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                            >
                                Medium
                            </button>
                            <button
                                onClick={() => setSettings(s => ({ ...s, compression: 'low' }))}
                                className={`py-2 px-1 text-xs sm:text-sm font-medium rounded-md transition-all ${settings.compression === 'low' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                            >
                                Low Size
                            </button>
                        </div>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                            {settings.compression === 'high' && "Best quality. Larger PDF file size (~5-15MB)."}
                            {settings.compression === 'medium' && "Recommended. Good quality, medium size (~2-8MB)."}
                            {settings.compression === 'low' && "Strong compression. Smallest file size (~1-5MB), but may look less sharp."}
                        </p>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer group mt-2 w-full">
                        <div className="relative flex items-center justify-center shrink-0">
                            <input
                                type="checkbox"
                                checked={settings.downscaleImages}
                                onChange={(e) => setSettings(s => ({ ...s, downscaleImages: e.target.checked }))}
                                className="appearance-none w-5 h-5 border-2 border-slate-300 dark:border-slate-600 rounded-md checked:bg-blue-500 checked:border-blue-500 transition-colors cursor-pointer"
                            />
                            <svg className={`absolute w-3 h-3 text-white pointer-events-none transition-opacity ${settings.downscaleImages ? 'opacity-100' : 'opacity-0'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors">Downscale large images (max 1500px)</span>
                    </label>
                </div>
            )}

        </div>
    );
}
