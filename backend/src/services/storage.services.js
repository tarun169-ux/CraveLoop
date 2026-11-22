const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

let imagekit;

function getImageKitClient() {
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) {
        console.error("IMAGEKIT_PRIVATE_KEY is not configured");
    }

    if (!imagekit) {
        imagekit = new ImageKit({ privateKey });
    }

    return imagekit;
}

async function uploadFile(file, filename) {
    const result = await getImageKitClient().files.upload({
        file: await toFile(file, filename),
        fileName: filename,
    });
    return result;
}

module.exports = {
    uploadFile,
};