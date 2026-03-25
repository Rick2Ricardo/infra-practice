import React, { useState } from 'react';

// 1. 定义一个带参数的组件 (Props)
interface WelcomeProps {
  name: string;
}

function Welcome(props: WelcomeProps) {
  return <h2>欢迎, {props.name}!</h2>;
}

// 2. 定义一个带状态的组件 (State)
function Counter() {
  // count 初始值是 0
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '10px' }}>
      <p>当前点击次数: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        点击加 1
      </button>
      <button onClick={() => setCount(0)} style={{ marginLeft: '10px' }}>
        重置
      </button>
    </div>
  );
}

// 3. 把它们拼装到主页面里
export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h1>我的第一个 React 页面</h1>
      
      {/* 使用组件，并传入 props */}
      <Welcome name="Susiyuan" />
      
      {/* 我们可以复用组件 */}
      <Counter />
      <Counter />
    </div>
  );
}