////////////////////////////////////////////////////////////1-misol

// 1
// function myFunc<T>(value: T): T {
//     return value;
// }

// 2
// function myFunc<T>(arr: T[]): T {
//     return arr[0];
// }

// 3
// function myFunc<T>(arr: T[]): T {
//     return arr[arr.length - 1];
// }

// 4
// interface myFunc<K, V> {
//     key: K;
//     value: V;
// }

// const obj: myFunc<string, number> = { key: "id", value: 1 };

// 5
// function myFunc<T extends { length: number }>(item: T): number {
//     return item.length;
// }

// 6
// function myFunc(arr: number[]): number {
//     return Math.min(...arr);
// }

//////////////////////////////////////////////////////////// 2-misol

// 1
// function myFunc<T, U>(obj1: T, obj2: U): T & U {
//     return { ...obj1, ...obj2 };
// }

// 2
// function myFunc<T extends number | string>(arr: T[]): T[] {
//     return arr.sort();
// }

// 3
// interface myFunc<T> {
//     create(item: T): void;
//     read(): T[];
//     update(index: number, item: T): void;
//     delete(index: number): void;
// }

// class DatamyFunc<T> implements myFunc<T> {
//     private data: T[] = [];

//     create(item: T): void {
//         this.data.push(item);
//     }

//     read(): T[] {
//         return this.data;
//     }

//     update(index: number, item: T): void {
//         this.data[index] = item;
//     }

//     delete(index: number): void {
//         this.data.splice(index, 1);
//     }
// }

// 4
// class myFunc<T> {
//     private items: T[] = [];

//     add(item: T): void {
//         this.items.push(item);
//     }

//     remove(index: number): void {
//         this.items.splice(index, 1);
//     }

//     getLength(): number {
//         return this.items.length;
//     }
// }

// 5
// function myFunc<T extends number | string>(value: T): T {
//     return value;
// }

// 6
// function myFunc<T>(arr: T[]): T[] {
//     return Array.from(new Set(arr));
// }

//////////////////////////////////////////////////////////// 3-misol

// 1
// class myFunc<K, V> {
//     private store: { key: K; value: V }[] = [];

//     add(key: K, value: V): void {
//         this.store.push({ key, value });
//     }

//     getValue(key: K): V | undefined {
//         const item = this.store.find(pair => pair.key === key);
//         return item ? item.value : undefined;
//     }
// }

// 2
// class myFunc<T> {
//     private items: T[] = [];

//     push(element: T): void {
//         this.items.push(element);
//     }

//     pop(): T | undefined {
//         return this.items.pop();
//     }

//     peek(): T | undefined {
//         return this.items[this.items.length - 1];
//     }

//     isEmpty(): boolean {
//         return this.items.length === 0;
//     }

//     isFull(maxSize: number): boolean {
//         return this.items.length >= maxSize;
//     }
// }

// 3
// function myFunc<T, K extends keyof any>(arr: T[], keySelector: (item: T) => K): Record<K, T[]> {
//     return arr.reduce((groups, item) => {
//         const key = keySelector(item);
//         if (!groups[key]) groups[key] = [];
//         groups[key].push(item);
//         return groups;
//     }, {} as Record<K, T[]>);
// }

// 4
// function myFunc<K, V>(keys: K[], values: V[]): { key: K; value: V }[] {
//     const result: { key: K; value: V }[] = [];
//     const length = Math.min(keys.length, values.length);

//     for (let i = 0; i < length; i++) {
//         result.push({ key: keys[i], value: values[i] });
//     }

//     return result;
// }

// // 5
// class myFunc<T> {
//     private items: T[] = [];

//     constructor(private maxLength: number) { }

//     add(item: T): void {
//         if (this.items.length >= this.maxLength) {
//             throw new Error("Maksimal uzunlikdan oshib ketdi!");
//         }
//         this.items.push(item);
//     }

//     getAll(): T[] {
//         return this.items;
//     }
// }

// //////////////////////////////////////////////////////////// 4-misol

// // 1
// class myFunc<T> {
//     private items: T[] = [];
//     private maxSize: number;

//     constructor(maxSize: number = Infinity) {
//         this.maxSize = maxSize;
//     }

//     enqueue(item: T): void {
//         if (this.items.length >= this.maxSize) {
//             throw new Error("Navbat to‘la!");
//         }
//         this.items.push(item);
//     }

//     dequeue(): T | undefined {
//         return this.items.shift();
//     }

//     peek(): T | undefined {
//         return this.items[0];
//     }

//     isEmpty(): boolean {
//         return this.items.length === 0;
//     }

//     isFull(): boolean {
//         return this.items.length >= this.maxSize;
//     }
// }

// // 2
// interface myFunc<T> {
//     value: T;
//     children?: myFunc<T>[];
// }

// // 3
// function myFunc<T>(arr: any[], type: string): T[] {
//     return arr.filter(item => typeof item === type) as T[];
// }

// // 4
// function myFunc<T>(arr: T[]): T[] {
//     return Array.from(new Set(arr));
// }

// // 5
// class myFunc<K extends string, V extends number> {
//     private store: Record<K, V> = {} as Record<K, V>;

//     add(key: K, value: V): void {
//         this.store[key] = value;
//     }

//     get(key: K): V | undefined {
//         return this.store[key];
//     }
// }
