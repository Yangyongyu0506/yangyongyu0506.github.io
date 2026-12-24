# Translation style guide — Chinese → English / German

The site is a personal academic/robotics portfolio for **Yongyu Yang (杨涌玉)**, an undergraduate in the Department of Automation at Tsinghua University. The Chinese source is in `i18n/source.json` (all keys under `"keys"`). Translate every `zh` value into **English** and **German** for the corresponding output file (`i18n/en.json`, `i18n/de.json`).

## Audience and tone

- Recruiters and engineers in robotics, embodied AI, manipulation, humanoid RL, and multi-UAV systems.
- Tone: precise, technical, confident, and concise. Do not use marketing hype or empty superlatives.
- The hero lede/description and the experience card are first-person ("I"/"ich") where natural; other sections can be neutral.
- English: **American English**, professional academic style. Use sentence case for prose; title case for short section headings is fine.
- German: natural, idiomatic **German** with formal address (**Sie**) for visitors. Write the prose in German; retain established English technical terms (e.g. *Reinforcement Learning*, *sim2real*, *Open Source*, *MCP*) where they are standard in German robotics/ML. Do not produce word-for-word calques.

## Names and proper nouns

| Chinese | English | German |
| --- | --- | --- |
| 杨涌玉 | Yongyu Yang | Yongyu Yang |
| 清华大学 / 自动化系 | Tsinghua University / Department of Automation | Tsinghua-Universität / Fachbereich Automatisierungstechnik (or *Department of Automation*) |
| 北京 · 清华园 | Beijing · Tsinghua Campus | Peking · Tsinghua-Campus |
| 北京厘清智能有限公司 | Beijing Liqing Intelligence Co., Ltd. | Beijing Liqing Intelligence Co., Ltd. |
| 天津昊晨科技有限公司 | Tianjin Haochen Technology Co., Ltd. | Tianjin Haochen Technology Co., Ltd. |
| 机器人巴图鲁挑战赛 | Baturu Robot Challenge | Baturu-Roboter-Challenge |
| 巴图鲁 | Baturu | Baturu |
| 芯动计划 | Xindong Program | Xindong-Programm |
| 芯动计划挑战赛 | Xindong Program Challenge | Xindong-Programm-Challenge |
| IARC 国际空中机器人大赛 Mission 10 | International Aerial Robotics Competition (IARC), Mission 10 | Internationaler Wettbewerb für autonome Luftfahrzeuge (IARC), Mission 10 |
| 机器人操作与具身技能 | Robot Manipulation & Embodied Skills | Robotermanipulation & verkörperte Fähigkeiten |
| 人形机器人强化学习 | Humanoid Reinforcement Learning | Reinforcement Learning für humanoide Roboter |
| 多机自主系统 | Multi-UAV Autonomy | Multi-UAV-Autonomie |
| OpenAMR / OpenArm 2 / Pinocchio / TankBot / CUADC / Tinker / FuRoC / RoboCup@Home / Evo-RL / WarBot / WarriorBot / YEmbeddedLib / Pyrraria | keep as-is | keep as-is |

Use the official/consistent names from the source notes. Do not translate repository names, framework names, robot names, product names, email addresses, or URLs.

## Technical terminology (suggested)

| Chinese | English | German |
| --- | --- | --- |
| 具身智能 | embodied AI | Embodied AI (or *verkörperte KI*) |
| 抓取生成 | grasp generation | Greifgenerierung |
| 运动规划 | motion planning | Bewegungsplanung |
| 执行安全 | execution safety | Ausführungssicherheit |
| 失败恢复 | failure recovery | Fehlerwiederherstellung |
| 技能接口 | skill interface | Skill-Schnittstelle |
| 抓取链路 | grasp pipeline | Greifpipeline |
| 位姿示教 | pose teaching | Posen-Teaching / Posen einlernen |
| 末端执行器 | end effector | Endeffektor |
| 执行租约 | execution lease | Execution Lease |
| 两阶段执行 | two-phase execution | zweiphasige Ausführung |
| 串行化准入 | serialized admission | serialisierte Zulassung |
| 计划过期 | plan expiry | Ablauf des Plans |
| 碰撞重检 | collision re-check | erneute Kollisionsprüfung |
| 锁存 | latch | Latch |
| 可切换候选 / 立即停机 | switchable candidates / immediate stop | wechselbare Kandidaten / sofortiger Stopp |
| 评分感知加权 A* | score-aware weighted A* | Score-bewusster gewichteter A* |
| 占据栅格 | occupancy grid | Belegungsraster |
| 边界容差 | boundary tolerance | Randtoleranz |
| 多机地图融合 | multi-UAV map fusion | Kartenfusion mehrerer UAVs |
| 热力图 | heatmap | Heatmap |
| 地面站 | ground control station (GCS) | Bodenkontrollstation (GCS) |
| 离线语音 | offline speech | Offline-Spracherkennung |
| 二次确认 | double confirmation | doppelte Bestätigung |
| 双图层地图 | dual-layer map | zweischichtige Karte |
| 手机端重规划 | on-device replanning | Umplanung auf dem Smartphone |
| 评分复核 | score review | Score-Überprüfung |
| 训练管线 | training pipeline | Trainingspipeline |
| 奖励与步态设计 | reward and gait design | Reward- und Gangartdesign |
| 地形课程 | terrain curriculum | Terrain-Curriculum |
| 足间距 / 摆动高度 / 支撑时长 / 平滑项 | foot spacing / swing height / stance duration / smoothness term | Fußabstand / Schwunghöhe / Standdauer / Glättungsterm |
| 投机最优解 / 投机步态 | reward-hacking optimum / reward-hacking gait | Reward-Hacking-Optimum / Reward-Hacking-Gangart |
| 并腿 / 单腿主导 / 自干涉 | feet-together / single-leg dominance / self-interference | zusammengeführte Füße / Ein-Bein-Dominanz / Selbstinterferenz |
| 连续可导约束项 | continuously differentiable constraint terms | stetig differenzierbare Constraint-Terme |
| 镜像对称增强 | mirror-symmetry augmentation | Spiegelsymmetrie-Augmentierung |
| 循迹 / 仿真器 | line following / simulator | Linienfolge / Simulator |
| 俯视赛道 | top-down track | Top-down-Rennstrecke |
| 梯形视野 | trapezoidal field of view | trapezförmiges Sichtfeld |
| 透视变换 | perspective transform | Perspektivtransformation |
| 车载画面 | onboard camera view | Onboard-Kamerabild |
| 闭环调试 | closed-loop debugging | Closed-Loop-Debugging |
| 预训练 | pretraining | Vortraining |
| 数据合成 | data synthesis | Datensynthese |
| 爬虫 | crawler | Crawler |
| 视觉识别 | visual recognition | Bilderkennung |
| 志愿者 / 实习生 | volunteer / intern | Freiwilliger / Praktikant |
| 队长 / 三等奖 | team lead / third prize | Teamleiter / dritter Preis |
| 实机强化学习 | real-robot reinforcement learning | Reinforcement Learning auf realen Robotern |
| 价值函数 → 策略 → 闭环 rollout | value function → policy → closed-loop rollout | Wertfunktion → Policy → Closed-Loop-Rollout |
| VLA 策略后训练与微调 | VLA policy post-training and fine-tuning | VLA-Policy-Posttraining und Feintuning |
| 多机协同区域探索 | multi-UAV collaborative area exploration | kooperative Gebietserkundung mit mehreren UAVs |
| 路径规划 / 数据回传 | path planning / data transmission | Pfadplanung / Datenübertragung |
| 编队 | formation | Formation |
| 编程与系统 / 机器人操作 / 机器人系统 / 学习与控制 | programming and systems / robot manipulation / robot systems / learning and control | Programmierung und Systeme / Robotermanipulation / Robotersysteme / Lernen und Regelung |
| 笛卡尔控制 | Cartesian control | kartesische Regelung |
| 奖励 / 课程设计 | reward / curriculum design | Reward- / Lehrplandesign |
| 开源与协作 | open source and collaboration | Open Source und Zusammenarbeit |
| 审阅中 / 本地验证 / 上游 review | under review / local verification / upstream review | in Prüfung / lokale Validierung / Upstream-Review |
| 创建者 · 维护者 / 成员 | creator · maintainer / member | Ersteller · Maintainer / Mitglied |
| 队伍官网 / 队伍主页 | team website / team homepage | Team-Website / Team-Homepage |
| 地面站源码 / 本站源码 | GCS source / site source | GCS-Quellcode / Quellcode dieser Website |
| 公开仓库 | public repositories | öffentliche Repositories |

## Formatting rules

1. **Preserve HTML.** For keys with `"hasHtml": true`, keep the tags, classes, attributes, links and arrow markers (e.g. `<strong>`, `<code>`, `<span class="nowrap">`, `<span class="role-sep">`, `<i aria-hidden="true">→</i>`, `<br class="lede-br">`, `<a ...>Evo-RL</a>`). Translate only the visible text. Keep `<code>` contents (identifiers such as `arm`, `job_id`, `move_to_saved_pose`, `booster_deploy`) unchanged. Keep the `nowrap` classes where they protect short phrases; you may drop a `nowrap` wrapper only if the English/German text no longer needs it.
2. **Do not translate** the keys, URLs, email addresses, repository names, tool names, model names, or metrics. Keep numbers, units, and dates (`25`, `16`, `9`, `120 s`, `+4,637`, `−2,107`, `122`, `29`, `2026.03`, `2026.04`, `2026.08`, `2026.01`, `2025.09`, `2025.06`, `2025.10`, `3.8`, `4.0`, `654`, `2024 — 2028`, `@Yangyongyu0506`) unchanged. Translate relative date words such as `至今` → *Present* / *heute*.
3. **No Chinese characters** in the English or German values. Use “Yongyu Yang” for the personal name in translated metadata/404/footer text. The visible English/German name (hero heading, header brand and 404 brand) is `Yongyu Yang` via the separate `name.display` key; the Chinese page keeps `杨涌玉`.
4. **Image/OG locale:** set `meta.ogLocale` to `en_US` (English) / `de_DE` (German).
5. **UI placeholders:** preserve `{code}` in `ui.lang.change`. Put the code outside ASCII parentheses (e.g. “Change language: {code}” / “Sprache wechseln: {code}”) so the accessible name includes the visible language code. The visible language choices 中文 / English / Deutsch themselves are not translated.
6. **CV PDF:** the linked PDF is currently Chinese. In English/German, where a label has room, say “CV (Chinese PDF)” / “Lebenslauf (chinesisches PDF)” (the header button can stay short as `CV`).
7. **Design labels not in the source** (e.g. `Research`, `Selected Work`, `CASE 01`, `FIG. 01`, `EMBODIMENT`, `ARM`, `HUMANOID`, `AERIAL`, `ONE LOOP`, `NOW`, `FILES`, `TESTS`, `STATUS`, SVG labels, and English `.rc-en` labels) are intentionally left in English by design. Do not add translations for them.
8. When a translated value sits directly next to an inline link or span (for example the `more.repos.*` fragments), include the boundary spaces that the Chinese full-width colon/parentheses provided visually. Otherwise English/German will render `repositories:repo(description)` without spaces.
9. Maintain consistent terminology **across all keys** within a language. Prefer the glossary above.
10. Output **valid JSON** objects mapping every key from `source.json` to a single string. Do not wrap the JSON in Markdown fences. Do not add or remove keys. Use UTF-8.
