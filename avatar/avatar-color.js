import { useEffect, useState } from 'react';
/** A part of the color space, five bits for each channel. */
class Box {
    histogram;
    min;
    max;
    count;
    constructor(histogram, min, max) {
        this.histogram = histogram;
        this.min = min;
        this.max = max;
        let count = 0;
        this.forEach((_, amount) => { count += amount; });
        this.count = count;
    }
    get volume() {
        return (this.max[0] - this.min[0] + 1) * (this.max[1] - this.min[1] + 1) * (this.max[2] - this.min[2] + 1);
    }
    forEach(visit) {
        for (const [key, amount] of this.histogram) {
            const color = [key >> 10, (key >> 5) & 31, key & 31];
            if (color.every((value, channel) => value >= this.min[channel] && value <= this.max[channel]))
                visit(color, amount);
        }
    }
    average() {
        const sum = [0, 0, 0];
        this.forEach((color, amount) => color.forEach((value, channel) => { sum[channel] += amount * (value + 0.5) * 8; }));
        return [Math.trunc(sum[0] / this.count), Math.trunc(sum[1] / this.count), Math.trunc(sum[2] / this.count)];
    }
    split() {
        if (this.count === 1)
            return [this];
        const sides = this.max.map((value, channel) => value - this.min[channel]);
        const channel = sides.indexOf(Math.max(...sides));
        const from = this.min[channel];
        const to = this.max[channel];
        const slices = new Map();
        this.forEach((color, amount) => slices.set(color[channel], (slices.get(color[channel]) ?? 0) + amount));
        const totals = new Map();
        let total = 0;
        for (let value = from; value <= to; value++)
            totals.set(value, (total += slices.get(value) ?? 0));
        let middle = from;
        while (totals.get(middle) <= total / 2)
            middle++;
        const left = middle - from;
        const right = to - middle;
        let cut = left <= right ? Math.min(to - 1, Math.trunc(middle + right / 2)) : Math.max(from, Math.trunc(middle - 1 - left / 2));
        while (!totals.get(cut))
            cut++;
        while (total === totals.get(cut) && totals.get(cut - 1))
            cut--;
        const replace = (color, value) => color.map((old, index) => (index === channel ? value : old));
        return [new Box(this.histogram, this.min, replace(this.max, cut)), new Box(this.histogram, replace(this.min, cut + 1), this.max)];
    }
}
const byCount = (a, b) => a.count - b.count;
const byCountAndVolume = (a, b) => a.count * a.volume - b.count * b.volume;
function splitUntil(boxes, size, order) {
    for (let tries = 0; tries < 1000; tries++) {
        const box = boxes.sort(order).pop();
        if (box.count === 0)
            boxes.push(box);
        else {
            boxes.push(...box.split());
            if (boxes.length >= size)
                return;
        }
    }
}
/** Discord reads five colors from the avatar (median cut, every tenth pixel) and takes the first. */
function mainColor({ data }) {
    const histogram = new Map();
    const min = [31, 31, 31];
    const max = [0, 0, 0];
    for (let index = 0; index < data.length; index += 40) {
        const [red = 0, green = 0, blue = 0, alpha = 0] = data.subarray(index, index + 4);
        if (alpha < 125 || (red > 250 && green > 250 && blue > 250))
            continue;
        const color = [red >> 3, green >> 3, blue >> 3];
        color.forEach((value, channel) => {
            min[channel] = Math.min(min[channel], value);
            max[channel] = Math.max(max[channel], value);
        });
        const key = (color[0] << 10) + (color[1] << 5) + color[2];
        histogram.set(key, (histogram.get(key) ?? 0) + 1);
    }
    if (histogram.size === 0)
        return 'rgb(0 0 0)';
    const boxes = [new Box(histogram, min, max)];
    splitUntil(boxes, 4, byCount);
    splitUntil(boxes, 5, byCountAndVolume);
    return `rgb(${boxes.sort(byCountAndVolume).at(-1).average().join(' ')})`;
}
/** The main color of a picture. While it loads there is none, and one from another site that forbids reading gives none. */
export function useAvatarColor(url, isNeeded) {
    const [result, setResult] = useState();
    useEffect(() => {
        if (!isNeeded)
            return;
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = image.naturalWidth || 128;
            canvas.height = image.naturalHeight || 128;
            const context = canvas.getContext('2d');
            context?.drawImage(image, 0, 0, canvas.width, canvas.height);
            setResult({ url, color: context ? mainColor(context.getImageData(0, 0, canvas.width, canvas.height)) : undefined });
        };
        image.onerror = () => setResult({ url });
        image.src = url;
        return () => { image.onload = image.onerror = null; };
    }, [url, isNeeded]);
    const isLoaded = result?.url === url;
    return { color: isLoaded ? result.color : undefined, isPending: isNeeded && !isLoaded };
}
