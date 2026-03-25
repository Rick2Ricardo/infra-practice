# Infra Practice: 从零到一的云原生与全栈实践

这是一个用于记录个人云原生基础设施（Kubernetes、Docker、云网络）、数据库（PostgreSQL）以及全栈开发（TypeScript + React）学习与实操过程的仓库。

## 🎯 学习目标

本仓库的核心目标是建立一套完整的系统认知，打通从前端页面到后端服务，再到基础设施部署的完整链路：

1. **基础部署链路**：云服务器 -> Minikube -> Kubernetes 基础对象 -> 服务部署与持久化。
2. **应用运行链路**：外部请求 -> Load Balancer (LB) -> Kubernetes Service -> Pod/StatefulSet。
3. **数据存储链路**：本地嵌入式数据库 -> 外部 PostgreSQL 的迁移与适配。
4. **前端开发链路**：基于 TypeScript 和 React 的组件化开发与前后端协作。

## 📁 目录结构

项目按照学习阶段和知识领域进行了模块化划分，每个模块下包含 `notes`（学习笔记）、`practice`（实操代码）和 `assets`（截图/素材）三个子目录：

- **[01-环境与基础设施](./01-环境与基础设施/)**: ECS、Linux、Docker 与 Minikube 基础。
- **[02-Kubernetes核心对象](./02-Kubernetes核心对象/)**: Pod, Deployment, Service, PV/PVC。
- **[03-业务场景与有状态服务](./03-业务场景与有状态服务/)**: StatefulSet 的应用与数据持久化。
- **[04-网络入口与流量链路](./04-网络入口与流量链路/)**: LB, VIP, 与 K8s 网络路由。
- **[05-PostgreSQL与数据库迁移](./05-PostgreSQL与数据库迁移/)**: PostgreSQL 基础、Docker 部署、Node.js 连接与 CRUD 实操。
- **[06-TypeScript与React](./06-TypeScript与React/)**: TS 类型系统入门、React 组件化思想与状态管理 (Hooks)。

## 🚀 当前进度

- [x] 仓库结构初始化与规范制定
- [x] 学习路径整体规划 ([查看详细规划](./学习路径规划.md))
- [x] **模块 05**: PostgreSQL 容器化部署、基础 CRUD 验证、Node.js 代码连接实操
- [x] **模块 06**: TypeScript 类型系统核心概念、React 组件与 State 基础认知
- [ ] **模块 01**: Mac/云端 Docker 环境配置与 Minikube 部署
- [ ] **模块 02**: Kubernetes 核心概念实操

## 🛠️ 快速开始

克隆仓库到本地：

```bash
git clone https://github.com/Rick2Ricardo/infra-practice.git
cd infra-practice
```

*（各模块的具体运行方式，请参考对应目录下的实操笔记）*
