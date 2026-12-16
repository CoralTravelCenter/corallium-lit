import { svg, render } from 'lit';

let sequence = 0;

// Fragment URLs resolve in the painted element's tree, including nested shadow roots.
export class IconFilter {
    private readonly id = `coral-filter-${sequence++}`;
    private target?: HTMLElement;
    private container?: SVGSVGElement;
    private frame = 0;
    private lastPaint = 0;
    private color?: string;
    private readonly visibility = new IntersectionObserver(entries => {
        const entry = entries.at(-1);
        if (!entry || entry.target !== this.target) return;
        cancelAnimationFrame(this.frame);
        if (entry.isIntersecting) this.frame = requestAnimationFrame(this.paint);
    });

    private readonly paint = (time: number) => {
        if (!this.target) return;
        if (time - this.lastPaint >= 50) {
            this.tint();
            this.lastPaint = time;
        }
        this.frame = requestAnimationFrame(this.paint);
    };

    private tint() {
        if (!this.target || !this.container) return;
        const color = getComputedStyle(this.target).color;
        if (color === this.color) return;
        this.color = color;
        render(svg`<filter id=${this.id} color-interpolation-filters="sRGB">
            <feFlood flood-color=${color} result="tint"></feFlood>
            <feComposite in="tint" in2="SourceAlpha" operator="in"></feComposite>
        </filter>`, this.container);
    }

    sync(target: HTMLElement | undefined, icons: Record<string, string | undefined>) {
        if (this.target !== target) this.clear();
        if (!target?.isConnected) return 'none';
        if (!this.container) {
            this.target = target;
            const root = target.getRootNode();
            this.container = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            this.container.setAttribute('aria-hidden', 'true');
            this.container.style.cssText = 'position:absolute;pointer-events:none;width:0;height:0';
            (root instanceof ShadowRoot ? root : target.ownerDocument.body).append(this.container);
            this.visibility.observe(target);
        }
        for (const [key, name] of Object.entries(icons)) {
            const url = name ? `url(https://b2ccdn.coral.ru/content/lib/corallium/icons/${name}.svg)` : 'none';
            target.style.setProperty(`--${key}-url`, url);
            target.style.setProperty(`--${key}-content`, name ? "''" : 'none');
        }
        this.tint();
        return `url(#${this.id})`;
    }

    clear() {
        this.visibility.disconnect();
        cancelAnimationFrame(this.frame);
        this.container?.remove();
        this.container = undefined;
        this.color = undefined;
        for (const key of ['icon', 'icon-prefix', 'icon-suffix']) {
            this.target?.style.removeProperty(`--${key}-url`);
            this.target?.style.removeProperty(`--${key}-content`);
        }
        this.target = undefined;
    }
}
