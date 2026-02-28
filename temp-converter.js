module.exports = function (RED) {
    function TempConverterNode(config) {
        RED.nodes.createNode(this, config);
        var node = this;
        this.unit = config.unit;

        node.on('input', function (msg) {
            let temp = parseFloat(msg.payload);

            if (isNaN(temp)) {
                node.error("Помилка: payload не є числом", msg);
                return;
            }

            if (node.unit === 'c2f') {
                msg.payload = (temp * 9 / 5) + 32;
            } else {
                msg.payload = (temp - 32) * 5 / 9;
            }

            node.send(msg);
        });
    }
    RED.nodes.registerType("temp-converter", TempConverterNode);
}