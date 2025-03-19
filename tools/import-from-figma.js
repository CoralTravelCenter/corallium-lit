
import { exportToDirectory, importFromFigma, convertSVGToMask, runSVGO } from "@iconify/tools";

import dotenv from 'dotenv';
dotenv.config({ path: ['.env.local', '.env'] });

const groups2import = [
    'userinterface',
    // 'arrows',
    // 'chat',
    // 'datetime',
    // 'weather',
    // 'building',
    // 'locationandmap',
    // 'payment',
    // 'traveling'
];

const rename_map = {
    'userinterface': 'ui',
    'locationandmap': 'map'
}

const { iconSet } = await importFromFigma({
    file: process.env.FIGMA_CORAL_ICONS_FILE_ID,
    token: process.env.FIGMA_API_TOKEN,
    // pages: ['Regular Style'],
    // pages: ['Thin Style'],
    pages: ['Thin Style', 'Regular Style', 'Solid Style'],
    cacheDir: 'import-cache',
    depth: 3,
    iconNameForNode: (node) => {
        if (node.type === 'COMPONENT' && node.width === 24) {
            let [group, name] = node.name.split('/');
            group = group.trim();
            name = name.trim();
            let icon_style_name = node.parents[0].name.split(/\s+/)[0].toLowerCase();
            if (groups2import.includes(namePart2fileName(group))) {
                let icon_name = `${ namePart2fileName(group, 'rename') }--${ namePart2fileName(name) }--${ icon_style_name }`;
                console.log('name: %o', icon_name);
                return icon_name;
            }
        }
        return null;
    },
});

// iconSet.forEachSync((name, type) => {
//     const icon_svg = iconSet.toSVG(name);
//     convertSVGToMask(icon_svg, { force: true });
//     runSVGO(icon_svg);
//     iconSet.fromSVG(name, icon_svg);
// });

await exportToDirectory(iconSet, { log: true, target: 'dist/lib/coral/icons' });

// =====================================================================================================================
function namePart2fileName(part, do_rename) {
    const cleaned_part = part.toLowerCase().replace(/\W/g, '').split(/\s+/).join('-');
    return (do_rename && rename_map[cleaned_part]) ? rename_map[cleaned_part] : cleaned_part;
}

