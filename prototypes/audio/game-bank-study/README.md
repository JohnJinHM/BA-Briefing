# 游戏原声与 low-poly 回放音效试听

本机试听文件在 `.local/game-sfx-study/listen/`。先听 `00-map-sequence.wav` 的 5.05 秒虚构场景，再听 `00-ab-comparison.wav`。对照中每组先播游戏库里的一个采样，再播改制版。两者按最响的 80 毫秒做了加权电平匹配。游戏运行时还会叠加其他采样、距离衰减和空间效果。

| 事件 | 原声 / 改制版起点（秒） | 来源 | 改制思路 |
|---|---|---|---|
| 点选单位 | 0.24 / 1.34 | `UI.bank` · `UI_CHOSE_UNIT-001Y` | 降调并保留按键接触声，加上两次相隔 34 毫秒的短促共鸣，0.19 秒收住。 |
| UH-60 掠过 | 2.30 / 5.13 | `SFX_Unit.bank` · `BA_SFX_UH60_Rotor_Close` | 从近处旋翼采样的第 1 秒起取 2.48 秒作对照。改制版留下叶片的拍动，叠入约 17 Hz 的脉冲，音高、亮度与声像随掠过变化。 |
| 坦克主炮 | 8.38 / 10.58 | `SFX_Weapon.bank` · `SFX_SH_MainGun_125mm_Generic_Close1` | 对照播放 8.94 秒原采样的前 1.85 秒。改制保留起音，补一记向下收的低音和一次很短的反射，0.49 秒结束。 |
| 据点占领 | 11.84 / 13.54 | `UI.bank` · `BA_Captured_Point` | 测量原提示前后两段的主音，降两个八度，合成一问一答的双音。后半拍补低八度，尾音逐渐展开。 |

## 本机重做

游戏目录按 BAX 的 `docs/guides/replay-modeling.md` 定位。三个 FMOD 音效库在 `BrokenArrow_Data/StreamingAssets/`。按本机 Fmod Bank Tools 的 README 解出表中四个同名 WAV，放在 `.local/game-sfx-study/sources/`。此次原始采样均为 44.1 kHz 立体声。

用带 NumPy 和 SciPy 的 Python，从 BA-Briefing 根目录运行

```powershell
python prototypes/audio/game-bank-study/render.py .local/game-sfx-study/sources .local/game-sfx-study/listen
```

输出包括四个单音、原声对照和场景联播，格式为 48 kHz 立体声 PCM16 WAV。原声和含原采样的试听混音仅保存在本机。场景联播的时序为听感演示，尚未绑定回放事件。

## 项目预览

在本地运行 `npm run dev`，打开开发服务器的 `/?audio-preview`。片段展示 Central Village 对局中的炮弹烟幕、载具烟幕、航弹、核爆、履带行进与旋翼掠过。播放中可滚轮缩放或平移镜头。单音区可在 250、1,500、6,000 米的虚拟听距反复播放同一个采样。

网页与 BAX 共用 17 种回放音效，音频保存在 `src/replay-soundbank/combat.ogg`，索引为 `bank.json`。正交与透视采用相同取景下的听距。距离增加时，声音变轻、高频逐渐衰减，靠近画面边缘的声源可平滑移出镜头。旋翼比履带传得远，核爆的低频尾声保留最久。点选和占领维持原有响度。行进声按回放轨迹播放，履带与旋翼各留一个最清楚的声源，停车、暂停或跳播时淡出。

重做音效包时，按首轮的来源表和 `pack_combat.py` 中的 `VOICES` 从游戏库导出同名 WAV。履带和旋翼来自 `SFX_Unit.bank` 的 `BA_SFX_TRACKS_Heavy_1` 和 `BA_SFX_UH60_Rotor_Close`。以下命令在 BA-Briefing 根目录运行，需要 NumPy、SciPy 和 FFmpeg。

```powershell
python prototypes/audio/game-bank-study/render.py .local/game-sfx-study/sources .local/game-sfx-study/v2
python prototypes/audio/game-bank-study/pack_combat.py .local/game-sfx-study/sources .local/game-sfx-study/v2 ../BA-Units/output/database.json src/replay-soundbank
```

## 烟幕补充音库

本机游戏 `SFX_Weapon.bank` 的事件目录中有 `SFX_Expl_SMK_80-105`、`SFX_Expl_SMK_120-122`、`SFX_Expl_SMK_152-155`（事件时间轴各 1 秒）和 `SmokeScreen_Explosion_Little`（5.53 秒）。旧的样本索引另列有 `SFX_Explosion_Smoke_Vehicle`。本次读取的是事件定义；用于制作的波形来自上次解包的地面落点和迫击炮采样。

烟幕弹保留一个低沉的接触音，后接较长的气尾（0.78 秒）；载具使用较轻的双脉冲（间隔 96 毫秒，全长 0.52 秒）。两个声音的音量沿用战斗库的 80 毫秒加权响度标准，目标电平分别为 −22.5 和 −24.5 dB，普通落点为 −20 dB。单声道 Opus 图集在播放时按地图位置声像化。重做：

```powershell
python prototypes/audio/game-bank-study/pack_smoke.py .local/game-sfx-study/sources src/replay-soundbank
```

`?showcase=10007718&audio-preview=smoke` 可在同一视距试听两个单音，也可跳到 05:18 和 05:44 对局片段。
