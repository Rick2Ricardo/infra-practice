// 1. 基础类型练习
let message: string = "Hello TypeScript!";
let count: number = 42;
let isDone: boolean = false;

// 2. 故意写错类型看看编辑器的反应
// (在 Trae/VS Code 里，下一行会有一条红线，因为你试图把字符串赋值给数字变量)
// count = "I am a string";

// 3. 数组练习
let userList: string[] = ["Alice", "Bob", "Charlie"];
// userList.push(100); // 这行如果取消注释也会报错，因为 100 不是字符串

// 4. 接口 (Interface) 练习
interface Product {
  id: number;
  name: string;
  price: number;
  description?: string; // 可选属性
}

// 正常赋值
let laptop: Product = {
  id: 1,
  name: "MacBook Pro",
  price: 15000
};

// 故意漏掉必需的属性
// let badProduct: Product = {
//   id: 2,
//   name: "iPhone"
//   // 报错：缺少 price 属性
// };

// 5. 函数类型练习
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

// 正确调用
let total = calculateTotal(100, 2);

// 错误调用
// let badTotal = calculateTotal(100, "2"); // 报错："2" 是字符串，而函数需要数字

console.log("TS 编译没报错！");