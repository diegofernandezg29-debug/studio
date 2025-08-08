import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      {...props}
    >
      <g fill="currentColor">
        <rect width="256" height="256" fill="none" />
        <path
          d="M208,88H48a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V96A8,8,0,0,0,208,88ZM164,132a12,12,0,1,1-12-12A12,12,0,0,1,164,132Z"
          opacity="0.2"
        />
        <path d="M224,88.2V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V96A16,16,0,0,1,48,80H188.2a15.8,15.8,0,0,1,11.3,4.7l24.5,24.5A15.8,15.8,0,0,1,224,88.2ZM152,108a24,24,0,1,0,24,24A24,24,0,0,0,152,108Zm0,40a16,16,0,1,1,16-16A16,16,0,0,1,152,148Z" />
        <path d="M48,72H184L128,16Z" />
      </g>
    </svg>
  );
}
