// Local stub of quakejs-files placed at project root
exports.bsp = {
    LUMP: { ENTITIES: 0, SHADERS: 1 },
    load: function (buffer, opts) {
        return { entities: [], shaders: [] };
    }
};

exports.md3 = {
    load: function (buffer) {
        return { skins: [], surfaces: [] };
    }
};

exports.shader = {
    loadScript: function (text) {
        return {};
    },
    loadShader: function (buffer) {
        return { stages: [], innerBox: [], outerBox: [] };
    }
};
