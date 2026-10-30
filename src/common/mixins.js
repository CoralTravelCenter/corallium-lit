const { layoutBreakpoints, compact } = require('./layout-breakpoints.json');
const containerBreakpoints = { ...layoutBreakpoints, compact };

registerPlugin({
    install: function(less, mgr, fns) {
        fns.add('content-breakpoints', function() {
            return new less.tree.Value(Object.values(layoutBreakpoints).map(bp => new less.tree.Dimension(bp, 'px')));
        });
        fns.add('container-breakpoint', function(name) {
            const value = containerBreakpoints[name.value];
            if (value === undefined) throw new Error(`Unknown container breakpoint: ${ name.value }`);
            return new less.tree.Dimension(value, 'px');
        });
    },
});
