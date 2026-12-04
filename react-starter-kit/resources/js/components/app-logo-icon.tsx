import { useId } from 'react';
import type { SVGAttributes } from 'react';

/**
 * The app's logo: the mark of Mosaic, a square broken into tiles, drawn as a line in a gradient from
 * teal to blue. Replace it with the project's own logo (and public/favicon.svg, favicon.ico,
 * apple-touch-icon.png) when there is one.
 */
export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    // The gradient is found by its id, which has to be unique when the logo is on a page twice
    const gradient = useId();

    return (
        <svg
            {...props}
            viewBox="0 0 384 384"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient
                    id={gradient}
                    x1="20"
                    y1="20"
                    x2="364"
                    y2="364"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop offset="0" stopColor="#4BDFCB" />
                    <stop offset=".45" stopColor="#27BBE5" />
                    <stop offset="1" stopColor="#3B6FE0" />
                </linearGradient>
            </defs>
            <g
                fill="none"
                stroke={`url(#${gradient})`}
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="42" y="42" width="300" height="300" rx="34" />
                <path d="M164 42 L142 189.33 M42 200 L342 168 M232 179.73 L252 342" />
            </g>
        </svg>
    );
}
