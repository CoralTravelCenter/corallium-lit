import { svg, render } from 'lit';

let sequence = 0;

// Keep the requested spelling as the key: both files may exist and differ.
const iconUrls = new Map<string, Promise<string | undefined>>();

function loadIcon(url: string) {
    return new Promise<string | undefined>(resolve => {
        const image = new Image();
        image.onload = () => resolve(url);
        image.onerror = () => resolve(undefined);
        image.src = url;
    });
}

function resolveIcon(name: string) {
    const cached = iconUrls.get(name);
    if (cached) return cached;

    const base = 'https://b2ccdn.coral.ru/content/lib/corallium/icons/';
    const url = `${base}${name}.svg`;
    const parts = /^(\w+)(--?)(\w+)\2(\w+)$/.exec(name);
    if (!parts) return Promise.resolve(url);

    const alternate = [parts[1], parts[3], parts[4]].join(parts[2] === '-' ? '--' : '-');
    const pending = loadIcon(url)
        .then(src => src ?? loadIcon(`${base}${alternate}.svg`))
        .then(src => {
            if (!src) iconUrls.delete(name);
            return src;
        });
    iconUrls.set(name, pending);
    return pending;
}

export class IconFilter {
    private revision = 0;
    private readonly id = `coral-filter-${sequence++}`;
    private target?: HTMLElement;
    private readonly containers: SVGSVGElement[] = [];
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
        if (!this.target) return;
        const color = getComputedStyle(this.target).color;
        if (color === this.color) return;
        this.color = color;
        const filter = svg`<filter id=${this.id} color-interpolation-filters="sRGB">
            <feFlood flood-color=${color} result="tint"></feFlood>
            <feComposite in="tint" in2="SourceAlpha" operator="in"></feComposite>
        </filter>`;
        for (const container of this.containers) render(filter, container);
    }

    sync(target: HTMLElement | undefined, icons: Record<string, string | { src: string } | undefined>) {
        if (this.target !== target) this.clear();
        if (!target?.isConnected) return 'none';
        if (!this.target) {
            this.target = target;
            const root = target.getRootNode();
            const { ownerDocument } = target;
            // Safari can resolve a shadow element's filter URL against the document.
            const hosts = root instanceof ShadowRoot ? [root, ownerDocument.body] : [ownerDocument.body];
            for (const host of hosts) {
                const container = ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'svg');
                container.setAttribute('aria-hidden', 'true');
                container.style.cssText = 'position:absolute;pointer-events:none;width:0;height:0';
                host.append(container);
                this.containers.push(container);
            }
            this.visibility.observe(target);
        }
        const revision = ++this.revision;
        for (const [key, icon] of Object.entries(icons)) {
            const apply = (src?: string) => {
                if (revision !== this.revision) return;
                target.style.setProperty(`--${key}-url`, src ? `url(${JSON.stringify(src)})` : 'none');
            };
            apply(typeof icon === 'string' ? undefined : icon?.src);
            if (typeof icon === 'string' && icon) resolveIcon(icon).then(apply);
            target.style.setProperty(`--${key}-content`, icon ? "''" : 'none');
        }
        this.tint();
        return `url(#${this.id})`;
    }

    clear() {
        this.revision++;
        this.visibility.disconnect();
        cancelAnimationFrame(this.frame);
        for (const container of this.containers) container.remove();
        this.containers.length = 0;
        this.color = undefined;
        for (const key of ['icon', 'icon-prefix', 'icon-suffix']) {
            this.target?.style.removeProperty(`--${key}-url`);
            this.target?.style.removeProperty(`--${key}-content`);
        }
        this.target = undefined;
    }
}
