export const portfolioData = {
  asOf: '2026.12',
  profile: {
    name: 'Max Ma',
    avatar: 'https://avatars.githubusercontent.com/u/104949824?v=4',
    role: {
      zh: '开源技术生态专家',
      en: 'Open Source Ecosystem Specialist'
    },
    company: {
      zh: '地平线 · 地瓜机器人 (D-Robotics)',
      en: 'Horizon Robotics · D-Robotics'
    },
    education: {
      zh: '杭州电子科技大学 · 智能科学与技术',
      en: 'Hangzhou Dianzi University · Intelligent Science & Technology'
    },
    location: {
      zh: '南京，中国',
      en: 'Nanjing, China'
    },
    badge: {
      label: 'Ultralytics YOLO Contributor',
      url: 'https://github.com/ultralytics/ultralytics/pull/24019'
    },
    links: {
      github: 'https://github.com/maxma615',
      email: 'machao04615@gmail.com',
      bilibili: 'https://space.bilibili.com/1502198730',
      forum: 'https://forum.d-robotics.cc/t/topic/31265',
      homepage: 'https://maxma615.github.io/maxma615/'
    },
    about: {
      zh: [
        '我是 Max Ma，现任地平线-地瓜机器人（D-Robotics）开源技术生态专家，本科毕业于杭州电子科技大学智能科学与技术专业。',
        '我专注于边缘计算与端侧 AI，核心工作围绕 BPU 模型量化与精度验证、视觉与具身智能模型在 RDK 硬件上的落地，以及面向 AI 编程 Agent 的开发者工具生态建设。近期我为 Ultralytics YOLO 贡献了原生 format=rdk 导出支持（PR #24019 已合入主干）。'
      ],
      en: [
        'I am Max Ma, an Open Source Ecosystem Specialist at D-Robotics (Horizon Robotics), with a B.Eng. in Intelligent Science and Technology from Hangzhou Dianzi University.',
        'I focus on Edge Computing and On-Device AI—covering BPU INT8 quantization and accuracy verification, deploying vision and embodied AI models on RDK hardware, and building developer tooling for AI coding agents. Recently, I contributed native format=rdk export support to Ultralytics YOLO (PR #24019 merged).'
      ]
    }
  },
  featuredContribution: {
    status: 'Merged · 2026.12',
    repo: 'ultralytics/ultralytics#24019',
    url: 'https://github.com/ultralytics/ultralytics/pull/24019',
    title: {
      zh: 'Ultralytics YOLO · 原生 format=rdk 导出支持',
      en: 'Ultralytics YOLO · Native format=rdk Export Support'
    },
    summary: {
      zh: '面向 D-Robotics RDK X5 BPU 新增本地一键 INT8 量化编译导出（yolo export format=rdk），实现 body/tail ONNX 拆分与校准集成，覆盖 Detect / Segment / Pose / OBB / Classify / Semantic / Depth 共 7 类任务。',
      en: 'Added one-command local INT8 compilation and calibration for D-Robotics RDK X5 BPU (yolo export format=rdk), implementing body/tail ONNX splitting across Detect, Segment, Pose, OBB, Classify, Semantic, and Depth.'
    },
    tags: ['Ultralytics YOLO', 'RDK X5 BPU', 'INT8 Quantization', 'ONNX']
  },
  projects: [
    {
      title: 'RDK Model Zoo & Web Model Catalog',
      role: { zh: 'Maintainer', en: 'Maintainer' },
      description: {
        zh: 'D-Robotics 官方边缘 AI 模型库与 BPU 量化部署工作流，覆盖视觉、大模型、语音与 VLA；维护在线 Web Model Catalog、基准测试表与 CI 校验链路。',
        en: 'Official Edge AI Model Zoo and BPU quantization workflows for D-Robotics RDK boards across vision, LLM, speech, and VLA, paired with an interactive Web Model Catalog.'
      },
      tags: ['Model Zoo', 'BPU', 'Quantization', 'Python / C++'],
      links: [
        { label: 'GitHub', url: 'https://github.com/D-Robotics/rdk_model_zoo' },
        { label: 'Web Catalog', url: 'https://d-robotics.github.io/rdk_model_zoo/' }
      ]
    },
    {
      title: 'RDK Agent Skills & Docs MCP',
      role: { zh: 'Maintainer', en: 'Maintainer' },
      description: {
        zh: '面向 Claude Code、Codex、Cursor 等 AI 编程 Agent 的 98 项 RDK 技能中心，配合 rdk-docs-mcp 与量化实战课程仓库，帮助开发者快速完成板卡诊断与端侧部署。',
        en: 'A 98-skill RDK Agent Skills hub for Claude Code, Codex, and Cursor, alongside rdk-docs-mcp and hands-on BPU/YOLO quantization courseware.'
      },
      tags: ['Agent Skills', 'MCP', 'AI Coding', 'Courseware'],
      links: [
        { label: 'rdk-skills', url: 'https://github.com/D-Robotics/rdk-skills' },
        { label: 'rdk-docs-mcp', url: 'https://github.com/D-Robotics/rdk-docs-mcp' },
        { label: 'course-demos', url: 'https://github.com/D-Robotics/rdk-course-demos' }
      ]
    },
    {
      title: 'YOLO26 Vision Lab (Detect · Track · Depth)',
      role: { zh: 'Author', en: 'Author' },
      description: {
        zh: '运行于单块 RDK S100P 的原生 C++17 双模型视觉管线，共享 BPU 调度器完成 YOLO26 目标检测与单目深度估计，结合 CPU ByteTrack 追踪与零构建实时 Web 仪表盘。',
        en: 'Native C++17 dual-model vision pipeline on a single RDK S100P sharing the BPU scheduler for YOLO26 detection and monocular depth, paired with CPU ByteTrack and a live browser dashboard.'
      },
      tags: ['C++17', 'RDK S100P', 'YOLO26', 'ByteTrack'],
      links: [
        { label: 'GitHub', url: 'https://github.com/maxma615/yolo26-detect-depth-demo' }
      ]
    },
    {
      title: 'LeRobot ACT on RDK & ROS 2 Vision',
      role: { zh: 'Contributor / Author', en: 'Contributor / Author' },
      description: {
        zh: '参与 RDK S100 上 LeRobot ACT 叠衣服策略的量化导出与 BPU 部署工具链，以及基于 ROS 2 信号触发与视觉大模型的赛道事件分析管线。',
        en: 'Contributed RDK S100 BPU quantization and deployment tooling for LeRobot ACT policies on SO100 arms, plus a ROS 2 vision event pipeline integrating VLM inference.'
      },
      tags: ['LeRobot / ACT', 'ROS 2', 'BPU', 'VLM'],
      links: [
        { label: 'rdk_LeRobot_tools', url: 'https://github.com/maxma615/rdk_LeRobot_tools' },
        { label: 'racing_vision_ai', url: 'https://github.com/maxma615/racing_vision_ai' }
      ]
    }
  ],
  skills: [
    {
      category: { zh: '模型与端侧部署', en: 'Edge AI & Models' },
      items: ['Ultralytics YOLO', 'PyTorch', 'ONNX', 'RDK BPU INT8 量化', '精度验证与调优', 'LeRobot / ACT']
    },
    {
      category: { zh: '开发与机器人', en: 'Languages & Robotics' },
      items: ['Python', 'C / C++17', 'Linux / Shell', 'ROS / ROS 2', 'RDK X5 / S100', 'STM32']
    },
    {
      category: { zh: '开源与开发者工具', en: 'Tooling & Ecosystem' },
      items: ['Agent Skills', 'MCP', 'Git / GitHub Actions', 'Model Zoo', '中英文技术文档']
    }
  ],
  experience: [
    {
      period: { zh: '2026 — 现在', en: '2026 — Present' },
      org: { zh: '地平线 · 地瓜机器人 (D-Robotics)', en: 'Horizon Robotics · D-Robotics' },
      role: { zh: '开源技术生态专家', en: 'Open Source Ecosystem Specialist' },
      summary: {
        zh: '负责 RDK Model Zoo、RDK Agent Skills 与上游开源生态集成（含 Ultralytics YOLO format=rdk 导出支持）。',
        en: 'Driving RDK Model Zoo, RDK Agent Skills, and upstream open-source integrations including Ultralytics YOLO format=rdk.'
      }
    },
    {
      period: { zh: '2025', en: '2025' },
      org: { zh: '地瓜机器人 D-Robotics · 开发者生态部', en: 'D-Robotics · Developer Ecosystem' },
      role: { zh: '机器人应用开发实习生', en: 'Robotics Application Engineering Intern' },
      summary: {
        zh: '参与 RDK S100 模型量化与精度验证、LeRobot ACT 边缘部署、RDK X5 小智 AI 适配与中英文文档维护。',
        en: 'Worked on RDK S100 quantization & accuracy validation, LeRobot ACT deployment, RDK X5 voice adaptation, and developer docs.'
      }
    },
    {
      period: { zh: '2022 — 2026', en: '2022 — 2026' },
      org: { zh: '杭州电子科技大学', en: 'Hangzhou Dianzi University' },
      role: { zh: '智能科学与技术 · 本科', en: 'B.Eng. in Intelligent Science & Technology' },
      summary: {
        zh: '围绕机器视觉、深度学习与智能机器人开展实践；获校一等奖学金两次（2024）、校二等奖学金一次（2025）。',
        en: 'Focused on computer vision, deep learning, and robotics; awarded First-Class Scholarship twice (2024) and Second-Class Scholarship (2025).'
      }
    }
  ],
  awards: [
    {
      date: '2024.12',
      event: { zh: '全国大学生智能车竞赛（5G 远程组）', en: 'National Smart Car Competition (5G Remote)' },
      result: { zh: '全国一等奖 · 第 3 名', en: 'National 1st Prize (3rd Place)' }
    },
    {
      date: '2024.09',
      event: { zh: '全国大学生智能车竞赛（地平线智慧医疗组）', en: 'National Smart Car Competition (Smart Medical)' },
      result: { zh: '全国一等奖 · 第 3 名', en: 'National 1st Prize (3rd Place)' }
    },
    {
      date: '2025.01',
      event: { zh: '全国大学生物理实验竞赛', en: 'National Physics Experiment Competition' },
      result: { zh: '全国三等奖 · 浙江省一等奖', en: 'National 3rd / Zhejiang 1st Prize' }
    },
    {
      date: '2023.08',
      event: { zh: '全国大学生机器人创意大赛', en: 'National Robot Innovation Competition' },
      result: { zh: '全国二等奖', en: 'National 2nd Prize' }
    }
  ],
  writing: [
    {
      date: '2025.07',
      platform: { zh: '地瓜机器人论坛', en: 'D-Robotics Forum' },
      title: {
        zh: '一文带你完成20届智能车备赛',
        en: 'A Practical Guide to the 20th National Smart Car Competition'
      },
      url: 'https://forum.d-robotics.cc/t/topic/31265'
    }
  ]
};
