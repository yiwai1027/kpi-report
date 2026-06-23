import {
  ApiOutlined,
  CodeOutlined,
  ExperimentOutlined,
  FunctionOutlined,
  RocketOutlined,
  SafetyOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons'
import { Card, Col, Row, Space, Tag, Typography } from 'antd'
import styles from './index.module.less'

const closureCounterCode = `function createCounter() {
  let count = 0
  return function () {
    count++
    return count
  }
}
const counter = createCounter()
counter() // 1
counter() // 2
counter() // 3`

const leakCode = `function bindEvent() {
  const bigData = new Array(1000000).fill('x')
  // 业务逻辑里根本没用 bigData
  document.getElementById('btn').onclick = function () {
    console.log('clicked')
  }
  // 解法：用完置空
  // bigData = null
}`

const varLetConstCode = `// 1. 作用域不同
function test() {
  if (true) {
    var a = 1   // 函数作用域
    let b = 2   // 块级作用域
  }
  console.log(a) // 1
  console.log(b) // ReferenceError
}

// 2. 提升表现不同
console.log(x) // undefined
var x = 1
// console.log(y) // ReferenceError
let y = 2

// 3. const 是只读绑定
const obj = { name: 'lucio' }
obj.name = 'lucy' // 可以
// obj = {}         // 报错`

const summaryCards = [
  {
    title: '前端主线',
    value: 'JS 语言运行机制闭环',
    desc: '把闭包、作用域链、执行上下文、变量提升、调用栈、var/let/const 串成一条线，从"知道怎么用"到"能讲清为什么"。',
    icon: <CodeOutlined />,
    tone: 'blue',
  },
  {
    title: 'AI 主线',
    value: 'Token 与前端工程',
    desc: '理解 Token 是什么、为什么影响成本和速度，以及前端在 AI 应用里要处理的输入、截断、上下文管理三件事。',
    icon: <ApiOutlined />,
    tone: 'violet',
  },
  {
    title: '今日关键目标',
    value: '形成 JS 基础闭环',
    desc: '把分散的闭包、作用域、提升、调用栈四个概念互相串起来，从单一知识点升级成"一条能讲清的链路"。',
    icon: <SafetyOutlined />,
    tone: 'green',
  },
]

const closurePoints = [
  {
    title: '闭包定义',
    text: '闭包是指函数能够访问它定义时所在作用域里的变量，即使外层函数已经执行完毕。本质是函数和它的词法环境的组合。',
    icon: <FunctionOutlined />,
  },
  {
    title: '应用场景 1：防抖节流',
    text: '函数内部需要保存 timer 变量，每次触发清旧的、设新的，这个 timer 靠闭包在多次调用之间共享。',
    icon: <ThunderboltOutlined />,
  },
  {
    title: '应用场景 2：私有变量',
    text: '把变量定义在函数内部，外部拿不到，只能通过返回的方法访问和修改，相当于 ES6 之前模拟 private 的方式。',
    icon: <SafetyOutlined />,
  },
  {
    title: '闭包与内存泄漏',
    text: '外层作用域被内部函数引用住就无法被 GC 回收。常见于 setInterval 没清、addEventListener 没 remove、React 卸载后异步回调还引用 state。解法是用完置 null、或在 useEffect return 里清理。',
    icon: <ExperimentOutlined />,
  },
]

const scopePoints = [
  {
    title: '作用域链是什么',
    text: 'JS 查找变量的路径，从当前作用域开始一层层往外找，直到全局。找不到就抛 ReferenceError。',
  },
  {
    title: '词法作用域 / 静态作用域',
    text: '作用域链在函数定义时就确定了，所以函数无论在哪里被调用，访问的都是定义时所在的外层变量。',
  },
  {
    title: '与闭包的关系',
    text: '闭包能成立的根本原因就是词法作用域：内部函数被返回出去后，依然能沿着定义时就绑定好的作用域链找到外层变量。',
  },
]

const varPoints = [
  {
    title: '作用域不同',
    text: 'var 是函数作用域，let 和 const 是块级作用域，只在 {} 里有效。',
  },
  {
    title: '变量提升 + TDZ',
    text: 'var 提升并初始化为 undefined，let / const 也提升但不能提前访问（暂时性死区），所以会直接报错。',
  },
  {
    title: 'const 是只读绑定',
    text: '声明后不能再重新赋值；如果指向对象，对象内部属性可以改 —— const 控制的是绑定不是值。',
  },
]

const contextPoints = [
  {
    title: '执行上下文',
    text: 'JS 代码运行时的环境，包含变量、this、作用域链。每次函数调用都会创建一份函数上下文。',
  },
  {
    title: '两个阶段',
    text: '创建阶段把 var 变量和函数声明登记好，var 变量初始化为 undefined；执行阶段才逐行跑代码并赋值 —— 这就是变量提升的本质。',
  },
  {
    title: '调用栈',
    text: '函数调用就压栈，执行完就出栈，栈顶是当前正在执行的函数。错误堆栈就是调用栈的快照，从下往上读就是调用顺序。',
  },
]

const tokenPoints = [
  {
    title: 'Token 是什么',
    text: '大模型处理文字的最小单位，不是字符也不是单词，是模型自己的切分方式。英文约 1 Token = 0.75 单词，中文约 1 汉字 = 1-2 Token。',
  },
  {
    title: '三件前端必须关心的事',
    text: '成本（API 按 Token 计费）、速度（Token 越多响应越慢）、上下文窗口上限（超了报错或截断）。',
  },
  {
    title: '前端常见处理',
    text: '输入前预估 Token、检测流式输出是否被截断、管理多轮对话历史长度，避免上下文爆掉。',
  },
]

const answerCards = [
  {
    question: '什么是闭包？',
    answer:
      '闭包是指函数能够访问它定义时所在作用域里的变量，即使外层函数已经执行完毕。它的本质是函数和它的词法环境的组合。在前端开发里很常见，比如用闭包做计数器、缓存、防抖节流、保存 timer，或者实现私有变量。',
  },
  {
    question: '闭包在实际开发里怎么用？',
    answer:
      '我经常用到两个场景：一个是防抖节流，函数内部需要保存一个 timer 变量，每次触发时清掉旧的、设新的，这个 timer 就是靠闭包在多次调用之间保留下来的；另一个是实现私有变量，把变量定义在函数内部，外部拿不到，只能通过返回的方法访问和修改，相当于 ES6 之前模拟 private 的方式。',
  },
  {
    question: '闭包用得不好会有什么问题？怎么避免？',
    answer:
      '闭包用得不好会导致内存泄漏。原因是闭包会一直引用外层函数的作用域，让里面的变量没法被垃圾回收。最常见的场景比如 setInterval 没清、addEventListener 没 remove，或者 React 组件卸载后异步回调还引用着 state。解决方式一般有两种：用完的大对象手动置为 null，主动切断引用；或者及时清理定时器、解绑事件、在 useEffect 的 return 里做副作用清理。',
  },
  {
    question: '什么是作用域链？它和闭包什么关系？',
    answer:
      '作用域链是 JS 查找变量的路径，从当前作用域开始，一层层往外找，直到全局。闭包之所以能访问外层变量，就是因为作用域链在函数定义时就确定了，所以函数无论在哪里被调用，访问的都是定义时所在的外层变量，这也是闭包能成立的根本原因。',
  },
  {
    question: 'var、let、const 有什么区别？',
    answer:
      '第一，作用域不同：var 是函数作用域，let 和 const 是块级作用域，只在 {} 里有效。第二，变量提升表现不同：var 会提升并初始化为 undefined，let 和 const 也会提升，但在声明之前访问会报错，这段区间叫暂时性死区。第三，const 是只读绑定，声明后不能重新赋值，但如果指向对象，对象内部属性还是可以改的。实际开发中默认用 const，需要重新赋值时才用 let，基本不再用 var。',
  },
  {
    question: '什么是执行上下文？为什么 var 会变量提升？',
    answer:
      '执行上下文是 JS 代码运行时的环境，里面包含变量、this、作用域链等信息。它分两个阶段：创建阶段会先扫一遍代码，把 var 变量和函数声明登记好，var 变量会被初始化为 undefined，所以代码里在声明之前访问 var 变量不会报错，只是值是 undefined，这就是所谓的变量提升。执行阶段再一行行跑代码、给变量赋值。调用栈则是用来管理执行上下文的栈结构，函数调用就压栈，执行完就出栈，栈顶就是当前正在执行的函数，错误堆栈就是调用栈的快照。',
  },
  {
    question: 'Token 在前端 AI 应用里为什么重要？',
    answer:
      'Token 是大模型处理文字的最小单位，不是字符也不是单词，是模型自己的切分方式。英文大概 1 个 Token 等于 0.75 个单词，中文 1 个汉字大概 1 到 2 个 Token。前端需要关注 Token 主要是因为三件事：成本（API 按 Token 计费）、速度（Token 越多响应越慢）、上下文窗口上限（超了会报错或截断）。所以前端在做 AI 应用时，常见处理包括：输入前预估 Token、检测流式输出是否被截断、管理多轮对话的历史长度，避免上下文爆掉。',
  },
]

const Learning20260623 = () => {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <Tag color="blue" className={styles.heroTag}>
          LEARNING NOTES · 2026-06-23
        </Tag>
        <Typography.Title level={1} className={styles.heroTitle}>
          JS 运行机制全打通
          <br />
          闭包 · 作用域 · 执行上下文 · Token。
        </Typography.Title>
        <Typography.Paragraph className={styles.heroDesc}>
          今天的核心是把闭包、作用域链、执行上下文、变量提升、调用栈、var/let/const 串成一条完整的
          JS 语言运行机制链，同时补上 Token 在前端 AI
          应用里的关键认知。讲清楚"是什么、为什么、怎么用"三件事，让这些知识不再是孤立考点。
        </Typography.Paragraph>
        <Space wrap>
          <Tag color="gold">闭包</Tag>
          <Tag color="cyan">作用域链</Tag>
          <Tag color="green">执行上下文</Tag>
          <Tag color="purple">变量提升</Tag>
          <Tag color="magenta">调用栈</Tag>
          <Tag color="volcano">var / let / const</Tag>
          <Tag color="blue">Token</Tag>
        </Space>
      </section>

      <Row gutter={[18, 18]}>
        {summaryCards.map((item) => (
          <Col xs={24} md={8} key={item.title}>
            <Card className={`${styles.metricCard} ${styles[item.tone]}`}>
              <div className={styles.metricIcon}>{item.icon}</div>
              <Typography.Text className={styles.metricLabel}>{item.title}</Typography.Text>
              <div className={styles.metricValue}>{item.value}</div>
              <div className={styles.metricDesc}>{item.desc}</div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[20, 20]}>
        <Col xs={24} xl={14}>
          <Card
            title="闭包与作用域"
            extra={<Tag color="blue">前端主线 · 闭包</Tag>}
            className={styles.panelCard}
          >
            <div className={styles.pointList}>
              {closurePoints.map((item) => (
                <div key={item.title} className={styles.pointItem}>
                  <div className={styles.pointIcon}>{item.icon}</div>
                  <div>
                    <Typography.Title level={4}>{item.title}</Typography.Title>
                    <Typography.Paragraph>{item.text}</Typography.Paragraph>
                  </div>
                </div>
              ))}
            </div>
            <Typography.Title level={5} className={styles.schemaTitle}>
              闭包计数器最小例子
            </Typography.Title>
            <pre className={styles.codeBlock}>
              <code>{closureCounterCode}</code>
            </pre>
          </Card>
        </Col>

        <Col xs={24} xl={10}>
          <Card
            title="闭包与内存泄漏"
            extra={<Tag color="red">避坑点</Tag>}
            className={styles.panelCard}
          >
            <div className={styles.aiList}>
              {scopePoints.map((item) => (
                <article key={item.title} className={styles.aiCard}>
                  <Typography.Title level={5}>{item.title}</Typography.Title>
                  <Typography.Paragraph>{item.text}</Typography.Paragraph>
                </article>
              ))}
            </div>
            <Typography.Title level={5} className={styles.schemaTitle}>
              闭包 + 未清理事件的泄漏示例
            </Typography.Title>
            <pre className={styles.codeBlock}>
              <code>{leakCode}</code>
            </pre>
          </Card>
        </Col>
      </Row>

      <Row gutter={[20, 20]}>
        <Col xs={24} xl={12}>
          <Card
            title="var / let / const 三大区别"
            extra={<Tag color="volcano">面试高频</Tag>}
            className={styles.panelCard}
          >
            <div className={styles.aiList}>
              {varPoints.map((item) => (
                <article key={item.title} className={styles.aiCard}>
                  <Typography.Title level={5}>{item.title}</Typography.Title>
                  <Typography.Paragraph>{item.text}</Typography.Paragraph>
                </article>
              ))}
            </div>
            <Typography.Title level={5} className={styles.schemaTitle}>
              三大区别的最小代码
            </Typography.Title>
            <pre className={styles.codeBlock}>
              <code>{varLetConstCode}</code>
            </pre>
          </Card>
        </Col>

        <Col xs={24} xl={12}>
          <Card
            title="执行上下文 + 调用栈"
            extra={<Tag color="purple">运行机制</Tag>}
            className={styles.panelCard}
          >
            <div className={styles.aiList}>
              {contextPoints.map((item) => (
                <article key={item.title} className={styles.aiCard}>
                  <Typography.Title level={5}>{item.title}</Typography.Title>
                  <Typography.Paragraph>{item.text}</Typography.Paragraph>
                </article>
              ))}
            </div>
          </Card>
        </Col>
      </Row>

      <Card
        title="Token 概念与前端视角"
        extra={<Tag color="geekblue">AI 主线</Tag>}
        className={styles.panelCard}
      >
        <Row gutter={[16, 16]}>
          {tokenPoints.map((item) => (
            <Col xs={24} md={8} key={item.title}>
              <div className={styles.tokenCard}>
                <Typography.Title level={5}>{item.title}</Typography.Title>
                <Typography.Paragraph>{item.text}</Typography.Paragraph>
              </div>
            </Col>
          ))}
        </Row>
      </Card>

      <section>
        <Typography.Title level={2} className={styles.sectionTitle}>
          今晚可以直接复述的答案
        </Typography.Title>
        <Row gutter={[18, 18]}>
          {answerCards.map((item) => (
            <Col xs={24} md={12} key={item.question}>
              <Card className={styles.answerCard}>
                <div className={styles.answerBadge}>高频表达</div>
                <Typography.Title level={4} className={styles.answerQuestion}>
                  {item.question}
                </Typography.Title>
                <Typography.Paragraph className={styles.answerText}>
                  {item.answer}
                </Typography.Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      </section>

      <Card className={styles.quoteCard} bordered={false}>
        <Typography.Text className={styles.quoteLabel}>ONE LINE TO REMEMBER</Typography.Text>
        <Typography.Title level={2} className={styles.quoteTitle}>
          闭包能成立是因为词法作用域，变量提升的本质是执行上下文的创建阶段，调用栈的快照就是错误堆栈——
          这三件事串起来，JS 语言运行机制才算真正打通。
        </Typography.Title>
      </Card>

      <Card className={styles.observeCard}>
        <div className={styles.observeHeader}>
          <RocketOutlined className={styles.observeIcon} />
          <div>
            <Typography.Title level={4}>今天的工程视角</Typography.Title>
            <Typography.Paragraph>
              前端主线学的是"JS 这门语言怎么执行"，AI
              主线学的是"模型按什么单位计费和吞上下文"，两边本质上都在补"为什么这样写"的底层认知。
            </Typography.Paragraph>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Learning20260623
