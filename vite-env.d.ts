/// <reference types="vite/client" />

// CSS modules
declare module '*.css' {
    const classes: { [key: string]: string };
    export default classes;
}

// CSS files (non-modules)
declare module '*.css?inline' {
    const css: string;
    export default css;
}

// Other asset types that Vite handles
declare module '*.svg' {
    import * as React from 'react';
    const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    export default ReactComponent;
}

declare module '*.png' {
    const src: string;
    export default src;
}

declare module '*.jpg' {
    const src: string;
    export default src;
}

declare module '*.jpeg' {
    const src: string;
    export default src;
}

declare module '*.gif' {
    const src: string;
    export default src;
}

declare module '*.webp' {
    const src: string;
    export default src;
}
