import {
  BookOutlined,
  LogoutOutlined,
  MenuOutlined,
  RadarChartOutlined,
  ReadOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Avatar, Breadcrumb, Button, Drawer, Dropdown, Layout, Menu, Space, Typography } from 'antd'
import type { BreadcrumbProps } from 'antd'
import { useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAppStore } from '../../store'
import { learningArchiveMap } from '../../pages/LearningArchive/data'
import styles from './index.module.less'

const { Header, Sider, Content } = Layout

interface PageMeta {
  title: string
  desc: string
}

interface BreadcrumbMeta {
  title: string
  path?: string
}

const pageMetaMap: Record<string, PageMeta> = {
  '/learning-archive': {
    title: '学习归档',
    desc: '按日期查看学习计划、面试答案和阶段性学习沉淀。',
  },
  '/learning-showcase': {
    title: '03-26 学习展示',
    desc: '展示 2026-03-26 这一天的学习内容，包括 Redux、Agent 与 Tool Calling 的整理和面试表达。',
  },
  '/learning-20260330': {
    title: '03-30 学习展示',
    desc: '展示 2026-03-30 这一天的学习内容，包括 this 的绑定规则、箭头函数的 this，以及 RAG 的基础认知。',
  },
  '/learning-20260331': {
    title: '03-31 学习展示',
    desc: '展示 2026-03-31 这一天的学习内容，包括原型链、prototype 与 __proto__ 的关系，以及 Embedding 和向量化检索。',
  },
  '/learning-20260401': {
    title: '04-01 学习展示',
    desc: '展示 2026-04-01 这一天的学习内容，包括深拷贝、浅拷贝、引用类型，以及向量数据库和语义检索的基础认知。',
  },
  '/learning-20260402': {
    title: '04-02 学习展示',
    desc: '展示 2026-04-02 这一天的学习内容，包括防抖、节流、手写思路，以及 Function Calling 和传统接口调用的区别。',
  },
  '/learning-20260403': {
    title: '04-03 学习展示',
    desc: '展示 2026-04-03 这一天的学习内容，包括 Promise 的状态与链式调用，以及多模态和真实产品输入方式的基础认知。',
  },
  '/learning-20260404': {
    title: '04-04 学习展示',
    desc: '展示 2026-04-04 这一天的学习内容，包括 async / await、Promise 的关系，以及上下文窗口与模型容量上限的基础认知。',
  },
  '/learning-20260405': {
    title: '04-05 学习展示',
    desc: '展示 2026-04-05 这一天的周复盘内容，包括 this、原型链、深浅拷贝，以及 RAG、Function Calling、多模态和上下文窗口的综合串联。',
  },
  '/learning-20260406': {
    title: '04-06 学习展示',
    desc: '展示 2026-04-06 这一天的学习内容，包括浏览器缓存、强缓存与协商缓存，以及推理模型和普通生成模型的区别。',
  },
  '/learning-20260410': {
    title: '04-10 学习展示',
    desc: '展示 2026-04-10 这一天的学习内容，包括 Webpack、Vite 和模型输出稳定性的整理与表达。',
  },
  '/learning-20260411': {
    title: '04-11 学习展示',
    desc: '展示 2026-04-11 这一天的学习内容，包括项目表达、性能优化案例和 AI 产品链路拆解。',
  },
  '/learning-20260414': {
    title: '04-14 学习展示',
    desc: '展示 2026-04-14 这一天的学习内容：TypeScript 的 any / unknown / never，高频概念 + 代码写法 + 面试表达。',
  },
  '/learning-20260415': {
    title: '04-15 学习展示',
    desc: '展示 2026-04-15 这一天的学习内容：TypeScript 泛型与 AI 结构化输出，从前端视角理解复用、约束和数据稳定性。',
  },
  '/learning-20260416': {
    title: '04-16 学习展示',
    desc: '展示 2026-04-16 这一天的学习内容：联合类型、交叉类型、类型守卫，以及前端接 AI 输出时的校验与兜底。',
  },
  '/learning-20260417': {
    title: '04-17 学习展示',
    desc: '展示 2026-04-17 这一天的学习内容：tsconfig、strict、模块解析与目标版本，以及 AI 产品里的可观测性与基础工程能力。',
  },
  '/learning-20260623': {
    title: '06-23 学习展示',
    desc: '展示 2026-06-23 这一天的学习内容：JS 语言运行机制闭环——闭包、作用域链、执行上下文、变量提升、调用栈、var/let/const，以及 Token 与前端 AI 应用。',
  },
  '/about': {
    title: '关于项目',
    desc: '查看 lucio-learning-hub 的定位、结构和使用方式。',
  },
}

const rootBreadcrumb: BreadcrumbMeta = {
  title: '学习项目',
  path: '/learning-archive',
}

const defaultMeta = pageMetaMap['/learning-archive']

const getArchiveDetailMeta = (pathname: string): PageMeta | undefined => {
  const match = pathname.match(/^\/learning-archive\/([^/]+)$/)
  if (!match) {
    return undefined
  }

  const date = decodeURIComponent(match[1])
  const record = learningArchiveMap[date]

  return {
    title: record ? `${record.date} 学习计划` : `${date} 学习计划`,
    desc: record
      ? `${record.weekday} · ${record.duration} · ${record.status}`
      : '查看这一天的学习计划、面试答案和阶段性学习沉淀。',
  }
}

const getPageMeta = (pathname: string): PageMeta => {
  return getArchiveDetailMeta(pathname) ?? pageMetaMap[pathname] ?? defaultMeta
}

const getCurrentMenuKey = (pathname: string, menuKeys: string[]) => {
  if (pathname.startsWith('/learning-archive/')) {
    return '/learning-archive'
  }

  return menuKeys.includes(pathname) ? pathname : '/learning-archive'
}

const getBreadcrumbMeta = (pathname: string, currentTitle: string): BreadcrumbMeta[] => {
  if (pathname.startsWith('/learning-archive/')) {
    return [
      rootBreadcrumb,
      {
        title: '学习归档',
        path: '/learning-archive',
      },
      {
        title: currentTitle,
      },
    ]
  }

  if (pathname === '/learning-archive') {
    return [
      rootBreadcrumb,
      {
        title: currentTitle,
      },
    ]
  }

  return [
    rootBreadcrumb,
    {
      title: currentTitle,
    },
  ]
}

const MainLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAppStore()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const menuItems = [
    { key: '/learning-archive', icon: <BookOutlined />, label: '学习归档' },
    {
      key: 'march-group',
      icon: <RadarChartOutlined />,
      label: '三月学习',
      children: [
        { key: '/learning-showcase', label: '03-26 学习展示' },
        { key: '/learning-20260330', label: '03-30 学习展示' },
        { key: '/learning-20260331', label: '03-31 学习展示' },
      ],
    },
    {
      key: 'april-group',
      icon: <RadarChartOutlined />,
      label: '四月学习',
      children: [
        { key: '/learning-20260401', label: '04-01 学习展示' },
        { key: '/learning-20260402', label: '04-02 学习展示' },
        { key: '/learning-20260403', label: '04-03 学习展示' },
        { key: '/learning-20260404', label: '04-04 学习展示' },
        { key: '/learning-20260405', label: '04-05 学习展示' },
        { key: '/learning-20260406', label: '04-06 学习展示' },
        { key: '/learning-20260410', label: '04-10 学习展示' },
        { key: '/learning-20260411', label: '04-11 学习展示' },
        { key: '/learning-20260414', label: '04-14 学习展示' },
        { key: '/learning-20260415', label: '04-15 学习展示' },
        { key: '/learning-20260416', label: '04-16 学习展示' },
        { key: '/learning-20260417', label: '04-17 学习展示' },
      ],
    },
    {
      key: 'june-group',
      icon: <RadarChartOutlined />,
      label: '六月学习',
      children: [{ key: '/learning-20260623', label: '06-23 学习展示' }],
    },
    { key: '/about', icon: <ReadOutlined />, label: '关于项目' },
  ]

  const menuKeys = menuItems.flatMap((item) =>
    'children' in item ? item.children!.map((child) => child.key) : [item.key]
  )
  const currentKey = getCurrentMenuKey(location.pathname, menuKeys)

  // 根据当前路径确定默认展开的子菜单组
  const getOpenKeys = (pathname: string): string[] => {
    const marchKeys = ['/learning-showcase', '/learning-20260330', '/learning-20260331']
    const aprilKeys = menuKeys.filter((k) => k.startsWith('/learning-202604'))
    const juneKeys = menuKeys.filter((k) => k.startsWith('/learning-202606'))
    if (marchKeys.includes(pathname)) return ['march-group']
    if (aprilKeys.includes(pathname)) return ['april-group']
    if (juneKeys.includes(pathname)) return ['june-group']
    return ['march-group', 'april-group', 'june-group']
  }
  const currentMeta = getPageMeta(location.pathname)
  const breadcrumbMeta = getBreadcrumbMeta(location.pathname, currentMeta.title)
  const breadcrumbItems: BreadcrumbProps['items'] = breadcrumbMeta.map((item, index) => {
    const isCurrent = index === breadcrumbMeta.length - 1
    const targetPath = item.path

    return {
      title:
        targetPath && !isCurrent ? (
          <Link className={styles.breadcrumbLink} to={targetPath}>
            {item.title}
          </Link>
        ) : (
          item.title
        ),
    }
  })

  return (
    <Layout className={styles.mainLayout}>
      <Sider width={248} theme="light" className={styles.sider}>
        <div className={styles.brand}>
          <Typography.Title level={4} className={styles.brandTitle}>
            Lucio Learning Hub
          </Typography.Title>
          <Typography.Text className={styles.brandDesc}>学习展示与面试归档项目</Typography.Text>
        </div>

        <div className={styles.menuWrap}>
          <Menu
            mode="inline"
            selectedKeys={[currentKey]}
            defaultOpenKeys={getOpenKeys(location.pathname)}
            items={menuItems}
            onClick={({ key }) => navigate(key)}
          />
        </div>
      </Sider>

      <Drawer
        placement="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="页面导航"
        className={styles.mobileDrawer}
      >
        <Menu
          mode="inline"
          selectedKeys={[currentKey]}
          defaultOpenKeys={getOpenKeys(location.pathname)}
          items={menuItems}
          onClick={({ key }) => {
            navigate(key)
            setDrawerOpen(false)
          }}
        />
      </Drawer>

      <Layout className={styles.mainContent}>
        <Header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.mobileTopBar}>
              <Button
                type="default"
                icon={<MenuOutlined />}
                className={styles.mobileMenuButton}
                onClick={() => setDrawerOpen(true)}
              >
                菜单
              </Button>
              <Breadcrumb items={breadcrumbItems} />
            </div>
            <div className={styles.pageIntro}>
              <Typography.Title level={3} className={styles.pageTitle}>
                {currentMeta.title}
              </Typography.Title>
              <Typography.Text className={styles.pageDesc}>{currentMeta.desc}</Typography.Text>
            </div>
          </div>

          <div className={styles.headerRight}>
            <Dropdown
              menu={{
                items: [
                  {
                    key: 'logout',
                    icon: <LogoutOutlined />,
                    label: '退出登录',
                    onClick: () => {
                      logout()
                      navigate('/learning-archive')
                    },
                  },
                ],
              }}
            >
              <Space className={styles.user} size={12}>
                <Avatar icon={<UserOutlined />} />
                <div className={styles.userInfo}>
                  <Typography.Text strong className={styles.userName}>
                    {user?.name ?? 'Lucio'}
                  </Typography.Text>
                  <Typography.Text type="secondary" className={styles.userRole}>
                    前端学习中
                  </Typography.Text>
                </div>
              </Space>
            </Dropdown>
          </div>
        </Header>

        <Content className={styles.content}>
          <div className={styles.contentInner}>
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout
