const { Client } = require('pg');

// 1. 定义连接配置
const client = new Client({
  connectionString: 'postgresql://admin:secret@localhost:5432/mydb'
});

async function main() {
  try {
    // 2. 建立连接
    await client.connect();
    console.log("成功连接到数据库！");

    // 3. 执行我们在第一课写过的查询 SQL
    const res = await client.query('SELECT * FROM chat_sessions;');

    // 4. 打印结果
    console.log("查询到的数据：");
    console.table(res.rows);

  } catch (err) {
    console.error("出错了：", err);
  } finally {
    // 5. 记得关闭连接
    await client.end();
  }
}

main();
