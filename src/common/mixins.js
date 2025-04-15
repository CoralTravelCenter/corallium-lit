const { layoutBreakpoints } = require('./layout-breakpoints.cjs');

registerPlugin({
    install: function(less, mgr, fns) {
        fns.add('content-breakpoints', function() {
            const assumed_padding = 16;
            return Object.values(layoutBreakpoints).map(bp => {
                // return bp ? `${ bp - 2 * assumed_padding }px` : '0px';
                return `${ bp }px`;
            }).join(', ');
            // return `0px, ${ 768 - 2 * assumed_padding }px, ${ 1024 - 2 * assumed_padding }px, ${ 1280 - 2 * assumed_padding }px, 1368px`;
        });
    },
});