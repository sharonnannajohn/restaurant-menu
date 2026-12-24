
const fs = require("fs").promises;
const path = require("path");

const readData = async (fileName) => {
    const filePath = path.join(__dirname, "..", "data", fileName);

    const content = await fs.readFile(filePath, "utf8");
    return JSON.parse(content);
};

const writeData = async (fileName, data) => {
    const filePath = path.join(__dirname, "..", "data", fileName);

    await fs.writeFile(
        filePath,
        JSON.stringify(data, null, 2),
        "utf8"
    );
};

const generateId = (records, prefix, fieldName) => {
    const numbers = records.map(record => {
        const match = record[fieldName].match(
            new RegExp(`^${prefix}(\\d+)$`)
        );

        return match ? Number(match[1]) : 100;
    });

    const nextNumber = Math.max(100, ...numbers) + 1;

    return `${prefix}${nextNumber}`;
};

module.exports = {
    readData,
    writeData,
    generateId
};
