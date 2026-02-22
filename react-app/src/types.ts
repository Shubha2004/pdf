export interface ImageItem {
    id: string;
    file: File;
    previewUrl: string;
    width: number;
    height: number;
}

export interface Settings {
    pageSize: 'A4' | 'Letter' | 'Custom';
    customWidth?: number; // mm
    customHeight?: number; // mm
    orientation: 'portrait' | 'landscape';
    margin: 'none' | 'small' | 'medium';
    fit: 'fit' | 'original' | 'stretch';
    compression: 'low' | 'medium' | 'high';
    downscaleImages: boolean;
}
