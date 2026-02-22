import React from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, rectSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Trash2, GripVertical } from 'lucide-react';
import { ImageItem } from '../types';

interface ImageGridProps {
    images: ImageItem[];
    onRemove: (id: string) => void;
    onReorder: (images: ImageItem[]) => void;
}

export default function ImageGrid({ images, onRemove, onReorder }: ImageGridProps) {
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            const oldIndex = images.findIndex((img) => img.id === active.id);
            const newIndex = images.findIndex((img) => img.id === over.id);
            onReorder(arrayMove(images, oldIndex, newIndex));
        }
    };

    return (
        <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>
                    {images.length} Image{images.length !== 1 ? 's' : ''} Selected
                </h2>
                <span className="text-sm text-slate-500 dark:text-slate-400 font-medium bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-full">
                    Drag to reorder
                </span>
            </div>

            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={images.map(i => i.id)} strategy={rectSortingStrategy}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {images.map((image, index) => (
                            <SortableImageItem
                                key={image.id}
                                image={image}
                                index={index}
                                onRemove={onRemove}
                            />
                        ))}
                    </div>
                </SortableContext>
            </DndContext>
        </div>
    );
}

interface SortableItemProps {
    image: ImageItem;
    index: number;
    onRemove: (id: string) => void;
}

function SortableImageItem({ image, index, onRemove }: SortableItemProps) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: image.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 2 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`relative aspect-[3/4] group rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border ${isDragging ? 'border-blue-500 shadow-xl scale-105' : 'border-slate-200 dark:border-slate-700'} shadow-sm transition-all`}
        >
            <img
                src={image.previewUrl}
                alt={`Page ${index + 1}`}
                className="w-full h-full object-contain p-2 pointer-events-none"
            />

            {/* Overlay controls */}
            <div className={`absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${isDragging ? '!opacity-0' : ''}`}>

                <div
                    {...attributes}
                    {...listeners}
                    className="absolute top-2 left-2 p-1.5 bg-white/90 dark:bg-slate-800/90 rounded-lg cursor-grab active:cursor-grabbing text-slate-700 dark:text-slate-200 hover:text-blue-600 transition-colors shadow-sm"
                    title="Drag to reorder"
                >
                    <GripVertical size={18} />
                </div>

                <div className="absolute top-2 right-2 flex gap-1">
                    <button
                        onClick={(e) => { e.stopPropagation(); onRemove(image.id); }}
                        className="p-1.5 bg-red-500/90 hover:bg-red-600 rounded-lg text-white transition-colors shadow-sm"
                        title="Remove image"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>

                <div className="absolute bottom-2 left-2 right-2 text-center pointer-events-none">
                    <span className="bg-slate-900/80 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm border border-white/10 backdrop-blur-md">
                        Page {index + 1}
                    </span>
                </div>
            </div>
        </div>
    );
}
