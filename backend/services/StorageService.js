class LocalStorageProvider {
    async uploadFile(file, destinationPath) {
        // With multer diskStorage, the file is already saved.
        // We just return the relative URL to be stored in the DB.
        return `/uploads/items/${file.filename}`;
    }
}

class StorageService {
    constructor(provider) {
        this.provider = provider;
    }

    async upload(file, type) {
        return await this.provider.uploadFile(file, `uploads/${type}/`);
    }
}

// In the future, this can easily be swapped:
// const storageProvider = new S3StorageProvider();
const storageProvider = new LocalStorageProvider();
const storageService = new StorageService(storageProvider);

module.exports = storageService;
