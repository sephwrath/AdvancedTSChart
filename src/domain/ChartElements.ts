export interface HorizontalLine {
    id: string;
    y: number;
    color?: string;
    width?: number;
    label?: string;
}

export interface VerticalLine {
    id: string;
    x: Date;
    color?: string;
    width?: number;
    label?: string;
}

export interface HorizontalBar {
    id: string;
    start: Date;
    end: Date;
    y: number;
    height: number;
    color?: string;
    label?: string;
}

export interface VerticalBar {
    id: string;
    x: number;
    start: Date;
    end: Date;
    width: number;
    color?: string;
    label?: string;
}