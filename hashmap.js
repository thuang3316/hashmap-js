class HashMap {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.data = Array.from({ length: this.capacity }, () => []);
        this.entities = 0;
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    } 

    resize() {
        const oldData = this.data;
        this.capacity *= 2;
        this.data = Array.from({ length: this.capacity }, () => []);
        this.entities = 0;

        for (const bucket of oldData) {
            for (const [key, value] of bucket) {
                this.set(key, value);
            }
        }
    }

    set(key, value) {
        const hashCode = this.hash(key);
        for (const item of this.data[hashCode]) {
            if (item[0] === key) {
                item[1] = value;
                return;
            }
        }
        this.data[hashCode].push([key, value]);

        // handle expansion
        this.entities ++;
        if (this.entities > this.capacity * this.loadFactor) {
            this.resize();
        }
    }

    get(key) {
        const hashCode = this.hash(key);
        for (const item of this.data[hashCode]) {
            if (item[0] === key) {
                return item[1];
            }
        }
        return null;
    }

    has(key) {
        const hashCode = this.hash(key);
        return this.data[hashCode].some(item => item[0] === key);
    }

    remove(key) {
        const hashCode = this.hash(key);
        const bucket = this.data[hashCode];
        const len = bucket.length;
        for (let i=0; i<len; i++) {
            if (bucket[i][0] === key) {
                bucket.splice(i,1);
                this.entities --;
                return true;
            }
        }
        return false;
    }

    length() {
        return this.entities;
    }

    clear() {
        this.capacity = 16;
        this.data = Array.from({ length: this.capacity }, () => []);
        this.entities = 0;
    }

    keys() {
        const keyList = [];
        for (const bucket of this.data) {
            for (const pair of bucket) {
                keyList.push(pair[0]);
            }
        }
        return keyList;
    }

    values() {
        const valueList = [];
        for (const bucket of this.data) {
            for (const pair of bucket) {
                valueList.push(pair[1]);
            }
        }
        return valueList;
    }

    entries() {
        const entryList = [];
        for (const bucket of this.data) {
            for (const pair of bucket) {
                entryList.push(pair);
            }
        }
        return entryList;
    }
}

const test = new HashMap() // or HashMap() if using a factory
test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

test.set('sneakers', 'green')

console.log(test.keys());
console.log(test.length());