const { readFileSync } = require('node:fs');
const { dirname, join } = require('node:path');


registerPlugin({
    install: function(less, mgr, fns) {
        // Read the same JSON as Vite without reusing Node's cached values after edits.
        const file = join(dirname(this.filename), 'layout-breakpoints.json');
        const { layoutBreakpoints, containerBreakpoints, compact } = JSON.parse(readFileSync(file, 'utf8'));
        const dimensions = scale => new less.tree.Value(
            Object.values(scale).map(bp => new less.tree.Dimension(bp, 'px'))
        );
        fns.add('viewport-breakpoints', () => dimensions(layoutBreakpoints));
        fns.add('container-breakpoints', () => dimensions(containerBreakpoints));
        fns.add('container-breakpoint', function(name) {
            const value = name.value === 'compact' ? compact : containerBreakpoints[name.value];
            if (value === undefined) throw new Error(`Unknown container breakpoint: ${ name.value }`);
            return new less.tree.Dimension(value, 'px');
        });
    },
});
