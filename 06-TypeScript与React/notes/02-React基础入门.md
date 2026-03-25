# React 第一课：从“写页面”到“拼乐高”

以前写网页，我们是写 HTML（骨架）+ CSS（皮囊）+ JavaScript（动作），它们是分开的。
**React 的核心思想是：把网页拆成一个个“组件（Component）”，就像拼乐高一样。**

## 1. 什么是组件？
在 React 里，**组件就是一个返回了 HTML 结构的 JavaScript 函数**。

```tsx
// 这是一个叫 Button 的组件
function Button() {
  return (
    <button>点击我</button>
  );
}
```
*(注意：这种在 JS 里面直接写 HTML 的语法叫 **JSX**。因为我们还用了 TypeScript，所以文件后缀通常是 `.tsx`)*

## 2. 怎么把组件拼起来？
你写好了一个组件，就可以像用普通的 HTML 标签一样去用它。

```tsx
function App() {
  return (
    <div>
      <h1>欢迎来到我的网站</h1>
      {/* 这里复用了刚才写的 Button 组件，而且用了两次！ */}
      <Button />
      <Button />
    </div>
  );
}
```

## 3. 给组件传参数 (Props)
如果我们希望两个按钮的文字不一样怎么办？就像函数的参数一样，组件也可以接收参数，这个参数在 React 里叫 **Props**。

```tsx
// 1. 先用 TS 定义这个组件能接收什么参数
interface ButtonProps {
  text: string;
}

// 2. 在函数的括号里接收参数
function CustomButton(props: ButtonProps) {
  return (
    <button>{props.text}</button>
  );
}

// 3. 使用的时候传进去
function App() {
  return (
    <div>
      <CustomButton text="登录" />
      <CustomButton text="注册" />
    </div>
  );
}
```

## 4. 让页面“动”起来 (State)
上面的组件都是静态的。如果我们要实现一个“点击按钮，数字加 1”的功能，就需要让组件记住自己的“状态（State）”。
在 React 里，最常用的“记住状态”的工具叫 `useState`（这是一种 Hook）。

```tsx
import { useState } from 'react';

function Counter() {
  // count 是当前的值，setCount 是修改这个值的专属函数。初始值是 0。
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>你点击了 {count} 次</p>
      {/* 点击按钮时，调用 setCount 让 count + 1 */}
      <button onClick={() => setCount(count + 1)}>
        点我加1
      </button>
    </div>
  );
}
```
**核心魔法：** 只要你调用了 `setCount` 修改了数据，React 就会**自动**重新运行这个组件函数，把页面上显示的数字更新掉！你不需要手动去操作 DOM。

## 总结
看懂 React 代码的三个法宝：
1. **大写字母开头的函数** -> 这是一个组件。
2. **函数的参数 (props)** -> 这是外面传给它的配置。
3. **`useState`** -> 这是组件内部自己在维护的会变化的数据。

下一节，我们直接写一个 `.tsx` 文件来看看它的实际样子。