const bcrypt = require('bcryptjs');

class MockModel {
    constructor(name, schema) {
        this.name = name;
        this.schema = schema;
        this.data = [];
    }

    // Helper to simulate Mongoose document
    _toDoc(item) {
        if (!item) return null;
        const doc = { ...item, id: item._id };

        // Add save method
        doc.save = async () => {
            const index = this.data.findIndex(d => d._id === doc._id);
            if (index !== -1) {
                this.data[index] = doc;
            } else {
                this.data.push(doc);
            }
            return this._toDoc(doc);
        };

        // Add matchPassword for User
        if (this.name === 'User') {
            doc.matchPassword = async function (enteredPassword) {
                return await bcrypt.compare(enteredPassword, this.password);
            };
        }

        // Add deleteOne
        doc.deleteOne = async () => {
            const idx = this.data.findIndex(d => d._id === doc._id);
            if (idx !== -1) this.data.splice(idx, 1);
        };

        return doc;
    }

    find(query = {}) {
        let results = this.data.filter(item => {
            for (let key in query) {
                if (item[key] !== query[key]) return false;
            }
            return true;
        });

        const docs = results.map(i => this._toDoc(i));

        // Return Query-like object
        return {
            select: function () { return this; },
            sort: function () { return this; },
            then: function (resolve) { resolve(docs); }
        };
    }

    findOne(query) {
        const item = this.data.find(item => {
            for (let key in query) {
                if (item[key] !== query[key]) return false;
            }
            return true;
        });

        const doc = this._toDoc(item);

        // Return Query-like object
        return {
            select: function () { return this; },
            then: function (resolve) { resolve(doc); }
        };
    }

    async findById(id) {
        const item = this.data.find(i => i._id === id);
        return this._toDoc(item);
    }

    async create(data) {
        const newItem = {
            ...data,
            _id: Math.random().toString(36).substr(2, 9),
            createdAt: new Date()
        };

        // Handle pre-save hooks manually (like password hashing)
        if (this.name === 'User' && newItem.password) {
            const salt = await bcrypt.genSalt(10);
            newItem.password = await bcrypt.hash(newItem.password, salt);
        }

        // Add default user for Tasks if missing (hack logic if needed, but controller handles it)

        this.data.push(newItem);
        return this._toDoc(newItem);
    }

    async findByIdAndUpdate(id, update, options) {
        const index = this.data.findIndex(i => i._id === id);
        if (index === -1) return null;

        this.data[index] = { ...this.data[index], ...update };
        return this._toDoc(this.data[index]);
    }
}

module.exports = MockModel;
