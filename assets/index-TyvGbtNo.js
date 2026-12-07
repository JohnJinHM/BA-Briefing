const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./trail-map-MHptvhZZ.js","./trail-map-jX3_934E.css","./unit-gallery-CbC8zsAs.js","./unit-gallery-C54SLxRB.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Xp="modulepreload",Kp=function(s,e){return new URL(s,e).href},yu={},Ns=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let l=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");i=l(t.map(u=>{if(u=Kp(u,n),u in yu)return;yu[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(n)for(let p=a.length-1;p>=0;p--){const _=a[p];if(_.href===u&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":Xp,h||(f.as="script"),f.crossOrigin="",f.href=u,c&&f.setAttribute("nonce",c),document.head.appendChild(f),h)return new Promise((p,_)=>{f.addEventListener("load",p),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},qp={遮蔽烟幕:"Smoke screens",炮弹烟幕:"Shell smoke",载具烟幕:"Vehicle smoke",烟幕弹落点:"Smoke shell impact",载具施放烟幕:"Vehicle smoke discharge","05:44 载具施放烟幕":"05:44 Vehicle smoke discharge","05:18 烟幕弹落点":"05:18 Smoke shell impact","在浏览器里播放《Broken Arrow》的对局回放：单位轨迹、开火、击毁与目标区争夺。回放文件只在本机解析。":"Watch Broken Arrow replays in your browser. Follow units, firefights, kills and objective captures. Replay files are processed on your device.","BA-Briefing · 对局回放":"BA-Briefing · Match replay","《Broken Arrow》对局回放":"Broken Arrow replays",地图预览:"Map preview",语言:"Language",音效预览:"Sound preview",单音试听距离:"Listening distance","近 · 250 米":"Near · 250 m","中 · 1,500 米":"Medium · 1,500 m","远 · 6,000 米":"Far · 6,000 m",其他音效与片段:"More sounds and clips",展示对局:"Featured match","观看 Central Village":"Watch Central Village","5 对 5 · 39:48":"5v5 · 39:48",导入战报:"Import replay",选择回放文件:"Choose a replay file",或把文件拖进页面:"or drop it anywhere on this page","游戏下载的回放在：":"Find your downloaded replays in",文件名形如:"Look for","ru_fight_<比赛编号>.replay.zip":"ru_fight_<match ID>.replay.zip","。文件只在浏览器里解析，不会上传。":". Your browser reads the file locally. It stays on your device.",制作镜头:"Shot production","点选单位查看详情，默认同时聚焦并跟随。":"Select a unit to inspect it. By default, the camera also follows it.",实例编号:"Instance ID","触屏上单指拖动平移，双指捏合缩放、转动调整朝向。打开画面右上角的「单指旋转」后，左右拖动旋转，上下拖动调整俯仰。":"On a touchscreen, drag to pan. Pinch to zoom or twist with two fingers to rotate. Enable one-finger orbit to drag horizontally to rotate or vertically to tilt.","鼠标左键拖动旋转，中键、右键或 Shift 拖动平移，滚轮缩放。默认点选单位或在单位上向上滚轮即可跟随。向下滚轮、平移或双指操作可退出跟随。「回到总览」可重新框住目标区。":"Drag with the left mouse button to orbit. Middle-drag, right-drag or Shift-drag to pan. Scroll to zoom. Click a unit or scroll up over it to follow. Scroll down, pan or use two fingers to stop following. Reset view frames the objectives again.","空格播放暂停，← → 前后五秒。F1 隐藏或显示界面。":"Space plays or pauses. Use ← and → to skip five seconds. F1 hides or shows the interface.","支持 WebMCP。":"Supports WebMCP.","非官方工具，与 Steel Balalaika 无关。地图与单位数据取自游戏文件，权利归原作者所有。":"An unofficial tool unaffiliated with Steel Balalaika. Map and unit data come from the game and belong to their respective owners.",选择地图:"Choose a map",关闭地图预览:"Close map preview",目标区总览:"Frame objectives",完整地图:"Full map","左键旋转 · 右键平移 · 滚轮缩放":"Left-drag to orbit · Right-drag to pan · Scroll to zoom",缩小地图:"Zoom out on map",放大地图:"Zoom in on map",松开以导入回放:"Drop to import replay","把游戏的回放文件（ru_fight_<比赛编号>.replay.zip）拖进页面，或在右侧选择。\n文件只在浏览器里解析，不会上传。":`Drop a replay file (ru_fight_<match ID>.replay.zip) here or choose a file in the sidebar.
The file stays on your device.`,"单位模型加载失败，请重试。":"Could not load the unit models. Please try again.","正在打开地图预览…":"Opening map preview…","地图预览初始化失败，请关闭后重试。":"Could not open the map preview. Close it and try again.","Central Village 展示对局":"Central Village showcase","正在载入 {0}…":"Loading {0}…","载入展示对局失败：{0}":"Could not load the featured match: {0}","已载入 {0}":"Loaded {0}","{0}：{1}":"{0}: {1}",比赛编号:"Match ID",胜方:"Winner",客户端:"Client",全部正常:"All operational","正在读取地图列表…":"Loading map list…",地图列表为空:"The map list is empty","地图加载失败（{0}）":"Could not load map ({0})",编辑:"Edit",编辑回放配色:"Edit replay colors",回放配色:"Replay colors",关闭配色:"Close color editor",恢复默认配色:"Reset colors",地图尺度:"Map scale","按回放的默认俯角和屏幕尺寸绘制，自上而下为本机、队友、对手。":"Models at the replay’s default tilt and screen scale. Rows show your units, allies and opponents.","玩家色的半透明全息体，亮色部件是远看时的识别特征。兵种之外按单位表的 Type 与 Role 分出变体。":"Models use player colors. Bright details help identify units at a distance. Variants follow the unit type and role in the game data.","白色弹体，弹头或尾焰发亮，颜色区分弹种。枪弹只画一段曳光，没有模型。":"Projectile types have different nose or exhaust colors. Small-arms rounds appear as tracers.","拖动转动，双击复位":"Drag to rotate. Double-click to reset.","{0} 种单位模型、{1} 种射弹。拖动卡片里的模型可以转动，双击复位。":"{0} unit models and {1} projectile types. Drag a model to rotate it or double-click to reset.","{0} 个三角面 · 地图上约 {1} px · 近看 {2} m":"{0} triangles · ~{1} px on the map · {2} m close up","弹药表 {0} 种":"Ammunition entries ({0})","单位表 {0} 种":"Unit entries ({0})","04:11 航弹落地":"04:11 Bomb impact","32:47 核爆":"32:47 Nuclear blast","04:56 履带行进":"04:56 Tank tracks","05:00 旋翼掠过":"05:00 Helicopter flyby","14:28 地面交火":"14:28 Ground engagement","00:16 导弹交战":"00:16 Missile engagement","08:24 火炮与落点":"08:24 Artillery impacts",航弹爆炸:"Bomb blast",核爆:"Nuclear blast",机炮:"Autocannon",主炮:"Main gun","迫击炮 / 榴弹":"Mortar / grenade",导弹发射:"Missile launch",炮弹落地:"Shell impact",空爆:"Airburst",单位击毁:"Unit destroyed","音效载入失败，可再次点击试听。":"Could not load the sound. Select it again to retry.",回放里的单位不在对局模型中:"A unit in the replay is missing from the match model",回放里的单位缺少型号:"A unit in the replay has no model ID","回放里的单位 {0} 与对局模型不符":"Unit {0} does not match the match model",回放里没有可以对齐时钟的出生记录或录像日期:"No spawn record or recording date is available to synchronize the replay clock",回放缺少开战时间和开战阶段记录:"The replay has no battle start time or battle phase record","回放文件超过 256 MiB":"The replay exceeds 256 MiB","这不是回放文件：压缩包里没有 manifest.json":"The archive is missing manifest.json. Choose a replay ZIP.",回放内容大小异常:"The replay contents exceed the expected size","暂不支持回放格式 {0}":"Replay format {0} is not supported",回放缺少清单指定的文件:"The replay is missing a file listed in its manifest","回放内容无法解析：{0}":"Could not parse the replay: {0}","无法打开回放 ZIP，文件可能不完整":"Could not open the replay ZIP. The file may be incomplete.","回放记录缺少字段 {0}":"Replay record is missing field {0}",回放记录不完整:"Incomplete replay record",回放里的变长整数过长:"A variable-length integer in the replay is too long",回放里有无效的字段编号:"The replay contains an invalid field number","回放里有不支持的字段类型 {0}":"The replay contains an unsupported field type ({0})",回放数据包长度不符:"Replay packet length mismatch",回放里有未知的位置更新:"The replay contains an unknown position update",无法读取回放:"Could not read the replay",解析回放的后台线程出错:"The replay import worker failed","回放已更换。":"The replay has changed.","请提供 draft 或 recipe 其中一项。":"Provide exactly one of draft or recipe.","镜头单来自另一份回放。":"The shot recipe belongs to a different replay.","未知主题。":"Unknown theme.","未知镜头。":"Unknown shot.","时间超出当前对局。":"Time is outside this match.","查询结束时间早于开始时间。":"The query end time precedes its start time.","镜头单 JSON":"Shot recipe JSON","镜头预览 · 第 {0} 帧":"Shot preview · Frame {0}","导出 {0} / {1} 帧":"Exported {0} of {1} frames","下载 MP4":"Download MP4","剪辑提示点 JSON":"Editing cues JSON","操作已取消。":"Operation cancelled.","请重新读取当前会话。":"Read the current session again.","制作画布正在使用。":"The production canvas is busy.","帧号超出镜头范围。":"Frame number is outside this shot.","请求号已用于另一镜头。":"This request ID is already in use for another shot.","已完成 · {0} 帧":"Complete · Frames: {0}",已取消:"Cancelled","未知导出任务。":"Unknown export job.","片段必须在回放内，且结束时间晚于开始时间。":"The clip must fall within the replay and end after its start time.","请选择偶数宽高、最长边不超过 3840、短边不超过 2160，以及 30 或 60 fps。":"Choose even dimensions up to 3840 on the long edge and 2160 on the short edge, at 30 or 60 fps.","输出帧数超出范围。":"Output frame count is out of range.","未知单位 #{0}":"Unknown unit #{0}","#{0} 在此刻没有位置。可检查 {1}–{2} 秒。":"Unit #{0} has no position at this time. Check {1}–{2} seconds."},Yp={"射弹、开火与烟幕":"Projectiles, gunfire and smoke",预览:"Previews",单位模型:"Unit models",主题:"Theme",回放:"Replay",对局:"Match",预览轨迹图:"Open trail map",选项:"Options",选中单位:"Selected unit",兵种:"Unit class",状态:"Status",血量:"Health",压制:"Suppression",部件:"Components",操作:"Controls",关闭:"Close",重试:"Retry",单指旋转:"One-finger orbit",地图:"Map",时长:"Duration",单位:"Units",解析:"Parse time",未知:"Unknown",不受压制:"Immune to suppression",简报台:"Briefing",热成像:"Thermal",中立:"Neutral",射弹:"Projectiles",目标区:"Objectives",返回回放:"Back to replay",对局回放画面:"Match replay view",视角操作:"Camera controls","切换单指拖动方式，旋转时上下拖动可调整俯仰":"Switch one-finger drag mode. In orbit mode, drag vertically to tilt.",回到总览:"Reset view",停止跟随:"Stop following",跟随中:"Following",播放:"Play",暂停:"Pause",播放倍速:"Playback speed",比赛时间:"Match time",导出视频:"Export video","当前窗口无法退出全屏。":"Could not exit full screen in this window.","正在载入对局…":"Loading match…","对局 #{0}":"Match #{0}",未知地图:"Unknown map","{0} 名玩家 · {1} 个单位 · {2}":"Players: {0} · Units: {1} · {2}","地图资源载入失败（{0}），改用平地显示。":"Map assets could not be loaded ({0}). Showing flat terrain.",这张地图:"this map","没有 {0} 的地图资源，改用平地显示。":"No assets are available for {0}. Showing flat terrain.",脚下光斑:"Unit halos",显示补给:"Show supplies",近期轨迹:"Recent trails",射弹与开火:"Projectiles and gunfire",聚焦并跟随选中单位:"Follow selected units",击毁报幕:"Kill feed",报幕大小:"Kill feed size",报幕不透明度:"Kill feed opacity",正交:"Orthographic",透视:"Perspective",投影方式:"Projection",景深:"Depth of field",游戏单位标签:"In-game unit labels",自动隐藏重叠标签:"Hide overlapping labels",标签不透明度:"Label opacity","导出轨迹图 PNG":"Save trail map PNG","轨迹图载入失败，请重新打开预览。":"Could not load the trail map. Reopen the preview to try again.","玩家 #{0}":"Player #{0}","导弹 / 航弹 / 间瞄 / 火箭 / 炮弹":"Missiles / Bombs / Indirect / Rockets / Shells","目标区 中立 / Alpha / Bravo":"Objectives: Neutral / Alpha / Bravo","目标区 中立 / 我方 / 对方":"Objectives: Neutral / Friendly / Enemy","{0} 目标区易手":"{0} Objective captured",退出全屏:"Exit full screen",进入全屏:"Enter full screen","当前窗口无法切换全屏。":"Full screen is unavailable in this window.",音量:"Volume",回放音量:"Replay volume","回放音量 {0}%":"Replay volume {0}%",未知单位:"Unknown unit","{0} {1}（{2} Pts）击毁 {3}（{4} Pts）":"{0} {1} ({2} pts) destroyed {3} ({4} pts)","单位 #{0}":"Unit #{0}",击毁者未知:"Unknown attacker","{0}–{1} · {2} 次摧毁":"{0}–{1} · Kills: {2}","，跳至首个事件":", jump to the first event",击毁:"destroyed",瞄准:"Targeting",装填:"Loading",光学:"Optics",机动:"Mobility",正常:"Operational",受损:"Damaged",严重受损:"Heavily damaged",镇定:"Calm",受压制:"Suppressed",恐慌:"Panicked",血量未知:"Health unknown",雷达开启:"Radar on",雷达关闭:"Radar off",雷达未知:"Radar status unknown","补给 {0} kg":"Supply {0} kg","乘坐 {0}":"Aboard {0}",载具:"transport","已被击毁（{0}）":"Destroyed at {0}","{0} 部署":"Deploys at {0}",已离场:"Left the field",驻守建筑:"Garrisoned",在林地里:"In forest",在场:"Deployed",本机:"You",队友:"Ally",对手:"Opponent",视角:"View",配色:"Colors",旋转:"Rotate",斜视:"Oblique",侧视:"Side",俯视:"Top",视距:"Viewing distance",默认视距:"Default zoom",全图:"Full map",可旋转的三维轨迹预览:"Interactive 3D trail map",对齐回放视角:"Match replay view",俯视整局:"Top-down overview",投影:"Projection",拖动方式:"Drag mode",按设备拖动:"Device default",拖动旋转:"Drag to orbit",拖动平移:"Drag to pan",缩小:"Zoom out",放大:"Zoom in",单位路线:"Unit trails",按玩家:"By player",按阵营:"By team",透明度:"Opacity",弹药:"Ammunition",显示弹药轨迹:"Show ammunition trails",点位框:"Objective outlines",点位名:"Objective names","请先载入对局。":"Load a match first.",收起设置:"Hide settings",展开设置:"Show settings","正在生成轨迹…":"Generating trails…","PNG 生成失败，请重试。":"Could not create the PNG. Please try again.","正在载入轨迹图底图…":"Loading the trail map background…","弹药层包含记录的导弹轨迹和推算的射弹轨迹。":"Ammunition trails include recorded missile paths and estimated projectile paths.","底图不可用，保存的 PNG 将使用当前地形。":"Map background unavailable. The PNG will use the terrain shown here.","无法生成轨迹图：{0}":"Could not generate the trail map: {0}","自动（当前画面）":"Auto (current view)","4K（2160p）":"4K (2160p)",导出回放视频:"Export replay video","使用当前镜头、投影与图层。时间可填分:秒或秒数。":"Uses the current camera, projection and layers. Enter times as minutes:seconds or seconds.",开始时间:"Start time",结束时间:"End time",导出倍速:"Export speed",帧率:"Frame rate",分辨率:"Resolution",视频预览:"Video preview",视频预览画面:"Video preview canvas",播放预览:"Play preview",暂停预览:"Pause preview",预览进度:"Preview position",视频导出进度:"Video export progress",生成视频:"Generate video","保存 MP4":"Save MP4","成片 {0} · {1} × {2} · {3} fps · MP4":"Output {0} · {1} × {2} · {3} fps · MP4","请在 0:00 至 {0} 之间选择时间，结束须晚于开始。":"Choose times between 0:00 and {0}. End time must be later than start time.",取消导出:"Cancel export","正在准备视频编码…":"Preparing video encoder…","正在导出 {0}%":"Exporting {0}%","视频已就绪 · {0} × {1} · {2}":"Video ready · {0} × {1} · {2}","导出失败：{0}":"Export failed: {0}","无法创建视频画布。":"Could not create the video canvas.","当前设备无法编码 {0} × {1} 的视频。请尝试较低分辨率或更新浏览器 / WebView2。":"This device cannot encode {0} × {1} video. Try a lower resolution or update your browser or WebView2.",履带:"Tracks",旋翼:"Rotors",步枪:"Rifle",机枪:"Machine gun",火炮:"Artillery",命中:"Hit",点选:"Select",占领:"Capture",建筑地面修正与地图网格不匹配:"Building ground corrections do not match the map grid",无效的建筑地面修正单元:"Invalid building ground correction cell",道路几何数据不完整:"Road geometry data is incomplete","不支持的回放场景格式 {0}":"Unsupported replay scene format {0}","建筑模型缺少实例数据：{0}":"Building model lacks instance data: {0}","地图 GLB 应有一块地形网格，实际 {0} 块":"Expected one terrain mesh in the map GLB, found {0}","地图 GLB 的地形没有底图":"The map GLB terrain has no base texture","高度网格大小与 map.json 不符":"Height grid dimensions do not match map.json",侦察:"Recon vehicle","低矮轻车上立一根桅杆，顶端是一对亮色镜筒":"A low vehicle with twin optics on a raised mast.",楔形车体:"Wedge-shaped hull",桅杆:"Mast",双目镜筒:"Twin optics",步兵:"Infantry","三枚菱形人偶呈三角队形，没有车体":"Three diamond figures form a triangle.",领队人偶:"Squad leader",左翼人偶:"Left rifleman",右翼人偶:"Right rifleman",坦克:"Tank","低宽车体，长炮管水平伸出车首":"A long, level gun extends over a low, wide hull.",车体:"Hull",六角炮塔:"Hexagonal turret",长炮管:"Long barrel",步战:"IFV","高车体配小炮塔和短炮，炮塔侧挂亮色导弹箱":"A tall hull carries a small turret, short gun and bright side-mounted missile pod.",高车体:"Tall hull",小炮塔:"Small turret",短炮:"Short gun",导弹箱:"Missile pod",运输:"Transport","前置驾驶室加一节篷布货厢，没有武器":"An unarmed truck with a forward cab and covered cargo bed.",底盘:"Chassis",驾驶室:"Cab",篷布货厢:"Covered cargo bed",补给:"Supply","前置驾驶室，后面堆着三只亮色货箱":"Three bright crates sit behind the cab.","下层货箱 ×2":"Lower crates ×2",上层货箱:"Upper crate",远程防空:"Long-range air defense","两枚亮色导弹陡峭地斜指天空，车尾立雷达板":"Twin missiles point skyward ahead of a rear radar panel.",转台:"Turntable",双联导弹:"Twin missiles",雷达板:"Radar panel","后置大方炮塔，长炮管低角度扬起越过车首":"A long gun rises slightly over the nose from a large rear turret.",后置炮塔:"Rear turret",扬起的炮管:"Elevated barrel",直升机:"Helicopter","亮色交叉桨叶压在尖头机身上，后拖细尾梁":"Bright crossed blades sit above a pointed fuselage with a thin tail boom.",机身:"Fuselage",尾梁与尾翼:"Tail boom and fin",交叉旋翼:"Crossed rotor blades",固定翼:"Fixed-wing aircraft","后掠三角翼与尖机身组成箭头，带一片垂尾":"Swept delta wings and a pointed nose form an arrowhead with a single tail fin.",三角翼:"Delta wings",垂尾:"Tail fin",反坦克车:"ATGM carrier","低矮轻车顶上一根短支柱，架着一对朝前的亮色长发射筒":"Twin forward-facing launch tubes sit on a short mount above a light hull.",轻车体:"Light hull",支柱:"Mount",双联发射筒:"Twin launch tubes",火箭炮:"Rocket artillery","驾驶室后方斜举一只窄长的发射箱，前端压过驾驶室，箱口一面发亮":"A long launcher tilts over the cab with its bright opening facing forward.",发射箱:"Launcher pod",亮色箱口:"Bright launcher opening",迫击炮:"Mortar","方箱车体中部竖起一根粗短的亮色炮管，仰角约 60°":"A short, thick barrel rises at about 60° from the center of a boxy hull.",炮座:"Gun mount",粗短炮管:"Short, thick barrel",近程防空:"Short-range air defense","炮塔两侧向外伸出一对上扬的亮色发射箱，塔后立雷达板":"Elevated launcher pods flank the turret, with a radar panel behind them.",炮塔与横轴:"Turret and crossbar","发射箱 ×2":"Launcher pods ×2",武装直升机:"Attack helicopter","窄长机身伸出一对短翼，翼下挂两只亮色武器吊舱":"Stub wings on a slender fuselage carry two bright weapon pods.",窄机身:"Narrow fuselage",短翼:"Stub wings","武器吊舱 ×2":"Weapon pods ×2",轰炸机:"Bomber","长机身配大展弦比后掠翼，翼下四个亮色发动机短舱":"Long swept wings carry four bright engine nacelles alongside a slender fuselage.",后掠翼:"Swept wings","发动机短舱 ×4":"Engine nacelles ×4","侦察（徒步）":"Recon infantry","两枚人偶，领队举着一对亮色镜筒":"A two-person team with the lead scout holding bright binoculars.",领队人偶与镜筒:"Lead scout with binoculars",僚员人偶:"Second scout","侦察（坦克）":"Recon tank","坦克的车体与长炮管，炮塔上加一根顶着亮色镜筒的桅杆":"A tank hull and long gun with a turret-mounted observation mast.","侦察（步战）":"Recon IFV","步战的高车体、小炮塔和短炮，导弹箱换成顶着亮色镜筒的桅杆":"A tall IFV hull with a small turret, short gun and mast-mounted optics.",无人机:"Fixed-wing drone","细长机身配一副平直的长翼和 V 形尾翼，机头下挂亮色光电球":"Long straight wings and a V-tail frame a thin fuselage with a sensor ball below the nose.",平直长翼:"Long straight wings","V 形尾翼":"V-tail",光电球:"Sensor ball",旋翼无人机:"Rotor drone","小机身伸出 X 形四臂，臂端是四块亮色旋翼":"Four bright rotors sit at the tips of X-shaped arms around a small fuselage.","X 形机臂":"X-shaped arms","旋翼 ×4":"Rotors ×4",其他:"Other","六角底座上悬一枚菱形，表示无法归类的单位":"A diamond floats above a hexagonal base for unclassified units.",六角底座:"Hexagonal base",菱形标记:"Diamond marker",导弹:"Missile","细长白色弹体，四片尾翼，弹头发亮":"A slender white body with four tail fins and a bright nose.",弹体:"Body",发亮的弹头:"Bright nose",十字尾翼:"Cruciform fins",航弹:"Bomb","粗短的水滴形弹体，红色弹头朝下坠落":"A short teardrop body falls with its red nose pointing down.",尾锥与尾翼:"Tail cone and fins",间瞄炮弹:"Indirect-fire shell","短粗的炮弹，橙色引信头，沿高抛弧线飞行":"A short, thick shell with an orange fuze follows a high arc.",发亮的引信头:"Bright fuze",火箭弹:"Rocket","细弹体拖一截橙色尾焰，直线飞行":"A slim rocket flies straight with a short orange exhaust trail.",弹头:"Nose",尾焰:"Exhaust",炮弹:"Shell","整根发亮的白色方柱，像曳光弹一样直飞":"A bright white streak flies straight like a tracer.",曳光弹体:"Tracer body"},Vd={...Yp,...qp},xo="ba-briefing.locale";function bo(s){switch(s?.toLowerCase().split("-")[0]){case"zh":return"zh-CN";case"en":return"en"}}function Mu(s,e,t){return bo(s)??bo(e)??t.map(bo).find(Boolean)??"en"}let ka="zh-CN";const Sl=new Set,Wd=()=>ka;function So(s){ka!==s&&(ka=s,Sl.forEach(e=>e()))}function Gi(s){return Sl.add(s),()=>{Sl.delete(s)}}function yl(s){return Object.hasOwn(Vd,s)}function ve(s,...e){const t=ka==="en"?Vd[s]:s;return e.length?t.replace(/\{(\d+)\}/g,(n,i)=>String(e[Number(i)])):t}class Vn extends Error{constructor(e,t=[]){super(),this.source=e,this.args=t}source;args;get message(){return ve(this.source,...this.args)}}const An=s=>yl(s)?ve(s):s,Pc=new WeakMap;function Tt(s,e){const t=document.createTextNode(e());s.replaceChildren(t),Pc.set(t,()=>{t.data=e()})}const Ml=new WeakMap;function _s(s,e,t){let n=Ml.get(s);n||(n=new Map,Ml.set(s,n)),n.set(e,t),s.setAttribute(e,t())}function Xd(s,e){const t=document.createTreeWalker(s,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);for(e(s);t.nextNode();)e(t.currentNode)}function za(s){Xd(s,e=>{if(e instanceof Text){const t=e.data,n=t.trim();if(!yl(n))return;const i=()=>{e.data=t.replace(n,()=>ve(n))};Pc.set(e,i),i()}else if(e instanceof Element)for(const t of["aria-label","title","alt","content"]){const n=e.getAttribute(t);n&&yl(n)&&_s(e,t,()=>ve(n))}})}function Zp(s){const e=new URL(location.href);let t=null;try{t=localStorage.getItem(xo)}catch{}So(Mu(e.searchParams.get("lang"),t,navigator.languages));const n=()=>{document.documentElement.lang=s.value=Wd()};n(),za(document.documentElement),Gi(()=>{n(),Xd(document,i=>{i instanceof Text?Pc.get(i)?.():i instanceof Element&&Ml.get(i)?.forEach((r,a)=>i.setAttribute(a,r()))})}),window.addEventListener("storage",i=>{if(i.storageArea!==localStorage||i.key!==null&&i.key!==xo)return;const r=new URL(location.href).searchParams.get("lang");So(Mu(r,i.newValue,navigator.languages))}),s.onchange=()=>{const i=s.value;try{localStorage.setItem(xo,i)}catch{}const r=new URL(location.href);r.searchParams.has("lang")&&(r.searchParams.set("lang",i),history.replaceState(history.state,"",r)),So(i)}}function $p(s){return s.arrayBuffer().then(e=>new Promise((t,n)=>{const i=new Worker(new URL(""+new URL("worker-CajHqDYw.js",import.meta.url).href,import.meta.url),{type:"module"});i.onmessage=r=>{i.terminate(),r.data.scene?t({scene:r.data.scene,ms:r.data.ms??0}):r.data.issue?n(new Vn(r.data.issue.source,r.data.issue.args)):n(r.data.error?new Error(r.data.error):new Vn("无法读取回放"))},i.onerror=r=>{i.terminate(),n(r.message?new Error(r.message):new Vn("解析回放的后台线程出错"))},i.postMessage(e,[e])}))}const Jp=["瞄准","装填","光学","机动"],jp=["正常","受损","严重受损"],Kd=["镇定","受压制","恐慌"];function Ea(s,e){let t=0,n=s.length;for(;t<n;){const i=t+n>>>1;s[i][0]<=e?t=i+1:n=i}return s[t-1]}function qd(s,e,t){const n=s&&Ea(s.health,t)?.[1],i=s&&Ea(s.stress,t)?.[1],r=s&&Ea(s.components,t),a=i!=null&&s?.maxStress?i/s.maxStress:null,o=a===null?null:a>=.8?2:a>=(e?.4:.5)?1:0;return{health:n,maxHealth:s?.maxHealth,stressRatio:a,stressLevel:o,stressImmune:s?.maxStress===0,components:r}}const Qp=[12,20,27,31,94,156,163,188,192,221,225,227,231,233,250,251,321,330,389,393,394,448,466,489,508,545,634],em=[16,518],wu={units:Qp,radarlessOptions:em},tm=.05,nm=3,im=1,sm=40;function rm(s,e){const t=Math.floor(s.length/4),n=[],i=[];if(!t)return{track:new Float32Array(0),breaks:i};const r=(c,l)=>n.push(c,s[l*4+1],s[l*4+2],s[l*4+3]),a=(c,l)=>Math.hypot(s[c*4+1]-s[l*4+1],s[c*4+2]-s[l*4+2],s[c*4+3]-s[l*4+3])>tm;r(s[0],0);let o=0;for(let c=1;c<t;c++){if(!a(c,c-1))continue;const l=s[o*4],u=s[c*4];if(u-l>nm){const f=c-1>o?s[(c-1)*4]:l,p=Math.max(f,u-im);p>l&&r(p,o)}const h=n.length-4,d=Math.hypot(s[c*4+1]-n[h+1],s[c*4+2]-n[h+2],s[c*4+3]-n[h+3]);d>sm&&d/Math.max(u-n[h],.001)>e&&(u-.01>n[h]&&n.push(u-.01,n[h+1],n[h+2],n[h+3]),i.push(u)),r(u,c),o=c}return o<t-1&&r(s[(t-1)*4],t-1),{track:Float32Array.from(n),breaks:i}}const ln={Foot:2,Vehicle:4,Rotary:8,FixedWing:16},an={Ifv:10,Tank:11,AntiTank:13,Supply:14,ShortRangeAir:16,ScoutHeli:70,AttackHeli:73,Uav:100,Mlrs:130,Mortar:131,Bomber:162};function am(s){switch(s){case ln.Foot:return 30;case ln.Rotary:return 200;case ln.FixedWing:return 1e3;default:return 60}}const om=s=>s===ln.Rotary||s===ln.FixedWing,lm={207:"artillery",210:"artillery",218:"artillery",382:"artillery",635:"artillery",391:"ifv",24:"tank"};function cm(s,e,t,n){return(n===void 0?void 0:lm[n])??Yd(s,e,t)}function Yd(s,e,t){switch(e){case ln.Foot:return s==="recon"?"reconFoot":"infantry";case ln.Rotary:return s!=="helicopter"||t===an.Uav?"rotorDrone":t===an.AttackHeli||t===an.ScoutHeli?"attackHeli":"helicopter";case ln.FixedWing:return s==="other"?"other":s==="recon"||t===an.Uav?"drone":t===an.Bomber?"bomber":"jet"}switch(s){case"recon":return t===an.Tank?"reconTank":t===an.Ifv?"reconIfv":"recon";case"ifv":return t===an.AntiTank?"atgmCarrier":"ifv";case"artillery":return t===an.Mlrs?"mlrs":t===an.Mortar?"mortar":"artillery";case"airDefense":return t===an.ShortRangeAir?"shorad":"airDefense";case"other":return e!==ln.Vehicle?"other":t===an.Tank?"tank":t===an.Ifv?"ifv":t===an.Supply?"transport":"other"}return s}function Zd(s,e){if(e<s.born||e>=(s.end??1/0))return null;const t=s.weightKg&&Ea(s.weightKg,e)?.[1];return ve("补给 {0} kg",t??"—")}const um=30,Tu=.3;function hm(s){if(s.format!==1)throw new Error(ve("不支持的回放场景格式 {0}",s.format));const e=s.units.map(i=>{const r=i.type??(i.foot?ln.Foot:i.kind==="helicopter"?ln.Rotary:i.kind==="jet"?ln.FixedWing:ln.Vehicle),{track:a,breaks:o}=rm(i.track,am(r)),c=i.role??-1;return{id:i.id,player:i.player,unit:i.unit,kind:i.kind,name:i.name===`型号 #${i.unit}`?`#${i.unit}`:i.name,cost:i.cost??null,thumbnail:i.thumbnail??null,foot:!!i.foot,type:r,role:c,air:om(r),model:cm(i.kind,r,c,i.unit),born:i.born,end:i.end,death:i.death,track:a,carried:i.carried??[],breaks:o,status:i.status,options:i.options,...i.radar?.length?{radar:i.radar}:{}}}),t=s.missiles.filter(i=>i.track.length>=4).map(i=>{const r=Float32Array.from(i.track),a=r[r.length-4];return{...i,track:r,end:Math.min(i.end??a+Tu,a+Tu)}}).sort((i,r)=>i.born-r.born),n=s.shots.map(([i,r,a,o,c,l,u])=>({t:i,shooter:r,ammo:a,target:o,point:c===void 0?null:{x:c,y:l,z:u}})).sort((i,r)=>i.t-r.t);return{match:s.match,map:s.map,mapName:s.mapName,duration:s.duration,players:s.players,units:e,byId:new Map(e.map(i=>[i.id,i])),missiles:t,shots:n,vehicleSmoke:s.vehicleSmoke??[],ammo:new Map(Object.entries(s.ammo).flatMap(([i,r])=>r?[[Number(i),r]]:[])),buildingDestructions:s.buildingDestructions??[],supplies:s.supplies??[],supplyExplosions:s.supplyExplosions??[],deaths:s.deaths,control:s.control,zoneCount:s.zoneCount??null,zones:s.zones??[],hasRadarTelemetry:e.some(i=>(i.radar?.length??0)>0)}}function $d(s,e){const t=s.radar;if(t&&t.length>=2){const n=Uc(t,e,2)-1;if(n<0)return"unknown";const i=t[n*2+1];return i===1?"on":i===0?"off":"unknown"}return!wu.units.includes(s.unit)||s.options?.some(n=>wu.radarlessOptions.includes(n))?"none":"unknown"}const dm={on:"雷达开启",off:"雷达关闭",unknown:"雷达未知",none:null};function Eu(s,e){if(e<s.born||e>=(s.death??1/0)||e>=(s.end??1/0))return null;const t=dm[$d(s,e)];return t&&ve(t)}function Uc(s,e,t=4){let n=0,i=Math.floor(s.length/t);for(;n<i;){const r=n+i>>1;s[r*t]<=e?n=r+1:i=r}return n}function Kt(s,e,t){const n=Uc(s,e)-1;if(n<0)return!1;const i=n*4;if(i+4>=s.length)return t.x=s[i+1],t.y=s[i+2],t.z=s[i+3],!0;const r=(e-s[i])/Math.max(1e-6,s[i+4]-s[i]);return t.x=s[i+1]+(s[i+5]-s[i+1])*r,t.y=s[i+2]+(s[i+6]-s[i+2])*r,t.z=s[i+3]+(s[i+7]-s[i+3])*r,!0}const yo={x:0,y:0,z:0},Mo={x:0,y:0,z:0};function wl(s,e,t=0){if(!Kt(s,e,Mo))return t;for(let i=1;i<=24&&Kt(s,e-i,yo);i*=2){const r=Mo.x-yo.x,a=Mo.z-yo.z;if(r*r+a*a>4)return Math.atan2(r,a)}const n=Uc(s,e)-1;for(let i=n;i>0;i--){const r=(i-1)*4,a=i*4,o=s[a+1]-s[r+1],c=s[a+3]-s[r+3];if(o*o+c*c>4&&o*o+c*c<1600)return Math.atan2(o,c)}return t}function Ga(s,e){if(e<s.born)return{phase:"absent",carrier:0};if(s.death!==null&&e>=s.death){const t=Math.min(s.end??1/0,s.death+um);return{phase:e<t&&!s.foot?"wreck":"absent",carrier:0}}if(s.end!==null&&e>=s.end)return{phase:"absent",carrier:0};for(const[t,n,i]of s.carried)if(e>=t&&e<n)return{phase:"carried",carrier:i};return{phase:"alive",carrier:0}}function fm(s,e){let t=-1/0;for(const n of s.breaks)if(n<=e)t=n;else break;return t}function Vi(s,e,t){let n=0,i=s.length;for(;n<i;){const r=n+i>>1;t(s[r])<e?n=r+1:i=r}return n}const pm=9.81;function Jd(s,e,t,n){const i=s.ammo.get(e.ammo),r=s.byId.get(e.shooter);if(!i||!r)return null;const a={x:0,y:0,z:0},o={x:0,y:0,z:0};if(!t(r,e.t,a))return null;r.air||(a.y+=2.5);const c=e.target?s.byId.get(e.target):void 0;let l=1;const u=()=>{const f=Math.hypot(o.x-a.x,o.z-a.z),p=Math.max(i.speed,80);switch(i.kind){case"indirect":return Math.min(60,Math.max(4,f/(p*(i.trajectory===40?.9:i.trajectory===30?.45:.55))));case"bomb":return Math.min(60,Math.max(3,Math.sqrt(2*Math.max(0,a.y-o.y)/pm),f/220));default:return Math.min(20,Math.max(.05,Math.hypot(f,o.y-a.y)/p))}};if(c){if(!t(c,e.t,o))return null;l=u(),t(c,Math.min(e.t+l,c.death??1/0),o),l=u()}else if(e.point)o.x=e.point.x,o.z=e.point.z,o.y=n(o.x,o.z),l=u();else return null;c&&!c.air&&(o.y+=1.2);const h=Math.hypot(o.x-a.x,o.z-a.z),d=i.kind!=="indirect"?0:h*(i.trajectory===30?.5:i.trajectory===40?.16:.3);return{kind:i.kind,from:a,to:o,duration:l,apex:d,drop:i.kind==="bomb",aoe:i.aoe}}function Aa(s,e,t){const n=Math.min(Math.max(e,0),1);return t.x=s.from.x+(s.to.x-s.from.x)*n,t.z=s.from.z+(s.to.z-s.from.z)*n,t.y=s.drop?s.from.y+(s.to.y-s.from.y)*n*n:s.from.y+(s.to.y-s.from.y)*n+s.apex*4*n*(1-n),t}const Ic="187",mm=0,Au=1,gm=2,Ra=1,_m=2,ir=3,Ei=0,cn=1,dn=2,Hi=0,ur=1,Wi=2,Ru=3,Cu=4,vm=5,gs=100,xm=101,bm=102,Sm=103,ym=104,Mm=200,wm=201,Tm=202,Em=203,jd=204,Qd=205,Am=206,Rm=207,Cm=208,Lm=209,Pm=210,Um=211,Im=212,Dm=213,Nm=214,Tl=0,El=1,Al=2,Ts=3,Rl=4,Cl=5,Ll=6,Pl=7,ef=0,Om=1,Fm=2,ri=0,Dc=1,Nc=2,Oc=3,Fc=4,Bc=5,kc=6,zc=7,Lu="attached",Bm="detached",tf=300,Es=301,br=302,wo=303,To=304,As=1e3,Hn=1001,Ha=1002,zt=1003,nf=1004,sr=1005,qt=1006,Ca=1007,Cn=1008,fn=1009,sf=1010,rf=1011,Sr=1012,Gc=1013,Kn=1014,Sn=1015,In=1016,ao=1017,Hc=1018,Rs=1020,af=35902,of=35899,lf=1021,cf=1022,mn=1023,Ai=1026,Mi=1027,Vc=1028,Wc=1029,Xi=1030,Xc=1031,Kc=1033,La=33776,Pa=33777,Ua=33778,Ia=33779,Ul=35840,Il=35841,Dl=35842,Nl=35843,Ol=36196,Fl=37492,Bl=37496,kl=37488,zl=37489,Va=37490,Gl=37491,Hl=37808,Vl=37809,Wl=37810,Xl=37811,Kl=37812,ql=37813,Yl=37814,Zl=37815,$l=37816,Jl=37817,jl=37818,Ql=37819,ec=37820,tc=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,Wa=36285,oc=36286,yr=2300,Mr=2301,Eo=2302,Pu=2303,Uu=2400,Iu=2401,Du=2402,km=2500,zm=0,uf=1,lc=2,Gm=3200,cc=0,Hm=1,Si="",kt="srgb",_n="srgb-linear",Xa="linear",ft="srgb",Ao=7680,Vm=7681,Wm=517,hf=519,Xm=512,Km=513,qm=514,df=515,Ym=516,Zm=517,ff=518,pf=519,mf=35044,Dt=35048,Nu="300 es",Ln=2e3,wr=2001;function $m(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Jm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jm(){const s=Tr("canvas");return s.style.display="block",s}const Ou={};function Ka(...s){const e="THREE."+s.shift();console.log(e,...s)}function gf(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function De(...s){s=gf(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function He(...s){s=gf(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ss(...s){const e=s.join(" ");e in Ou||(Ou[e]=!0,De(...s))}function Qm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const eg={[Tl]:Tl,[Al]:Ll,[Rl]:Rl,[Ts]:Cl,[El]:El,[Ll]:Al,[Pl]:Pl,[Cl]:Ts};class Ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fu=1234567;const hr=Math.PI/180,Cs=180/Math.PI;function Dn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Ke(s,e,t){return Math.max(e,Math.min(t,s))}function qc(s,e){return(s%e+e)%e}function tg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ng(s,e,t){return s!==e?(t-s)/(e-s):0}function dr(s,e,t){return(1-t)*s+t*e}function ig(s,e,t,n){return dr(s,e,1-Math.exp(-t*n))}function sg(s,e=1){return e-Math.abs(qc(s,e*2)-e)}function rg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ag(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function og(s,e){return s+Math.floor(Math.random()*(e-s+1))}function lg(s,e){return s+Math.random()*(e-s)}function cg(s){return s*(.5-Math.random())}function ug(s){s!==void 0&&(Fu=s);let e=Fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hg(s){return s*hr}function dg(s){return s*Cs}function fg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function pg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _f(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function mg(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*u,c*h,c*d,o*l);break;case"YZY":s.set(c*d,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*d,o*u,o*l);break;case"XZX":s.set(o*u,c*p,c*f,o*l);break;case"YXY":s.set(c*f,o*u,c*p,o*l);break;case"ZYZ":s.set(c*p,c*f,o*u,o*l);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yc(s,e){if(e.constructor===Float32Array)return s;const t=oo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Zc(s,e){if(e.constructor===Float32Array)return s;const t=oo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const gg={DEG2RAD:hr,RAD2DEG:Cs,generateUUID:Dn,clamp:Ke,euclideanModulo:qc,mapLinear:tg,inverseLerp:ng,lerp:dr,damp:ig,pingpong:sg,smoothstep:rg,smootherstep:ag,randInt:og,randFloat:lg,randFloatSpread:cg,seededRandom:ug,degToRad:hg,radToDeg:dg,isPowerOfTwo:fg,ceilPowerOfTwo:pg,floorPowerOfTwo:_f,setQuaternionFromProperEuler:mg,normalize:Zc,denormalize:Yc};class ae{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(h!==_||c!==d||l!==f||u!==p){let m=c*d+l*f+u*p+h*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){const y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,c=c*g+d*o,l=l*g+f*o,u=u*g+p*o,h=h*g+_*o}else{c=c*g+d*o,l=l*g+f*o,u=u*g+p*o,h=h*g+_*o;const y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-o*f,e[t+2]=l*p+u*f+o*d-c*h,e[t+3]=u*p-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),u=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ro=new P,Bu=new yn;class Ze{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],y=i[1],b=i[4],x=i[7],w=i[2],M=i[5],v=i[8];return r[0]=a*_+o*y+c*w,r[3]=a*m+o*b+c*M,r[6]=a*g+o*x+c*v,r[1]=l*_+u*y+h*w,r[4]=l*m+u*b+h*M,r[7]=l*g+u*x+h*v,r[2]=d*_+f*y+p*w,r[5]=d*m+f*b+p*M,r[8]=d*g+f*x+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,p=t*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=h*_,e[1]=(i*l-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Co.makeScale(e,t)),this}rotate(e){return Ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Co.makeRotation(-e)),this}translate(e,t){return Ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Co=new Ze,ku=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _g(){const s={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Si?Xa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_n]:{primaries:e,whitePoint:n,transfer:Xa,toXYZ:ku,fromXYZ:zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:ku,fromXYZ:zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),s}const nt=_g();function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ji;class vg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=Tr("canvas")),ji.width=e.width,ji.height=e.height;const i=ji.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Tr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xg=0;class $c{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Lo(i[a].image)):r.push(Lo(i[a]))}else r=Lo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Lo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?vg.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let bg=0;const Po=new P;class Yt extends Ji{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Hn,i=Hn,r=qt,a=Cn,o=mn,c=fn,l=Yt.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Dn(),this.name="",this.source=new $c(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=tf;Yt.DEFAULT_ANISOTROPY=1;class St{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,x=(f+1)/2,w=(g+1)/2,M=(u+d)/4,v=(h+_)/4,S=(p+m)/4;return b>x&&b>w?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=v/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=M/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=v/r,i=S/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sg extends Ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new $c(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Sg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class vf extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yg extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ve{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,c,l,u,h,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,u,h,d,f,p,_,m)}set(e,t,n,i,r,a,o,c,l,u,h,d,f,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ve().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),a=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,f=a*h,p=o*u,_=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,p=l*u,_=l*h;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,p=l*u,_=l*h;t[0]=d-_*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*u,f=a*h,p=o*u,_=o*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,p=o*c,_=o*l;t[0]=c*u,t[4]=_-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*c,f=a*l,p=o*c,_=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mg,e,wg)}lookAt(e,t,n){const i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),hi.crossVectors(n,un),hi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),hi.crossVectors(n,un)),hi.normalize(),Vr.crossVectors(un,hi),i[0]=hi.x,i[4]=Vr.x,i[8]=un.x,i[1]=hi.y,i[5]=Vr.y,i[9]=un.y,i[2]=hi.z,i[6]=Vr.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],b=n[7],x=n[11],w=n[15],M=i[0],v=i[4],S=i[8],U=i[12],A=i[1],C=i[5],D=i[9],F=i[13],L=i[2],B=i[6],W=i[10],k=i[14],ee=i[3],K=i[7],J=i[11],te=i[15];return r[0]=a*M+o*A+c*L+l*ee,r[4]=a*v+o*C+c*B+l*K,r[8]=a*S+o*D+c*W+l*J,r[12]=a*U+o*F+c*k+l*te,r[1]=u*M+h*A+d*L+f*ee,r[5]=u*v+h*C+d*B+f*K,r[9]=u*S+h*D+d*W+f*J,r[13]=u*U+h*F+d*k+f*te,r[2]=p*M+_*A+m*L+g*ee,r[6]=p*v+_*C+m*B+g*K,r[10]=p*S+_*D+m*W+g*J,r[14]=p*U+_*F+m*k+g*te,r[3]=y*M+b*A+x*L+w*ee,r[7]=y*v+b*C+x*B+w*K,r[11]=y*S+b*D+x*W+w*J,r[15]=y*U+b*F+x*k+w*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],y=c*f-l*d,b=o*f-l*h,x=o*d-c*h,w=a*f-l*u,M=a*d-c*u,v=a*h-o*u;return t*(_*y-m*b+g*x)-n*(p*y-m*w+g*M)+i*(p*b-_*w+g*v)-r*(p*x-_*M+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+i*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],y=t*o-n*a,b=t*c-i*a,x=t*l-r*a,w=n*c-i*o,M=n*l-r*o,v=i*l-r*c,S=u*_-h*p,U=u*m-d*p,A=u*g-f*p,C=h*m-d*_,D=h*g-f*_,F=d*g-f*m,L=y*F-b*D+x*C+w*A-M*U+v*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/L;return e[0]=(o*F-c*D+l*C)*B,e[1]=(i*D-n*F-r*C)*B,e[2]=(_*v-m*M+g*w)*B,e[3]=(d*M-h*v-f*w)*B,e[4]=(c*A-a*F-l*U)*B,e[5]=(t*F-i*A+r*U)*B,e[6]=(m*x-p*v-g*b)*B,e[7]=(u*v-d*x+f*b)*B,e[8]=(a*D-o*A+l*S)*B,e[9]=(n*A-t*D-r*S)*B,e[10]=(p*M-_*x+g*y)*B,e[11]=(h*x-u*M-f*y)*B,e[12]=(o*U-a*C-c*S)*B,e[13]=(t*C-n*U+i*S)*B,e[14]=(_*b-p*w-m*y)*B,e[15]=(u*w-h*b+d*y)*B,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,p=r*h,_=a*u,m=a*h,g=o*h,y=c*l,b=c*u,x=c*h,w=n.x,M=n.y,v=n.z;return i[0]=(1-(_+g))*w,i[1]=(f+x)*w,i[2]=(p-b)*w,i[3]=0,i[4]=(f-x)*M,i[5]=(1-(d+g))*M,i[6]=(m+y)*M,i[7]=0,i[8]=(p+b)*v,i[9]=(m-y)*v,i[10]=(1-(d+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Qi.set(i[0],i[1],i[2]).length();const o=Qi.set(i[4],i[5],i[6]).length(),c=Qi.set(i[8],i[9],i[10]).length();r<0&&(a=-a),wn.copy(this);const l=1/a,u=1/o,h=1/c;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=Ln,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Ln)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===wr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Ln,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i);let p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Ln)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===wr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Qi=new P,wn=new Ve,Mg=new P(0,0,0),wg=new P(1,1,1),hi=new P,Vr=new P,un=new P,Gu=new Ve,Hu=new yn;class Ri{constructor(e=0,t=0,n=0,i=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class Jc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tg=0;const Vu=new P,es=new yn,Jn=new Ve,Wr=new P,Hs=new P,Eg=new P,Ag=new yn,Wu=new P(1,0,0),Xu=new P(0,1,0),Ku=new P(0,0,1),qu={type:"added"},Rg={type:"removed"},ts={type:"childadded",child:null},Uo={type:"childremoved",child:null};class Lt extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new P,t=new Ri,n=new yn,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ze}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Wu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(Ku,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(Ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Hs,Wr,this.up):Jn.lookAt(Wr,Hs,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),es.setFromRotationMatrix(Jn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qu),ts.child=e,this.dispatchEvent(ts),ts.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rg),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qu),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,Eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Lt.DEFAULT_UP=new P(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pn extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cg={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function Do(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=qc(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Do(a,r,e+1/3),this.g=Do(a,r,e),this.b=Do(a,r,e-1/3)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return nt.workingToColorSpace(Qt.copy(this),e),Math.round(Ke(Qt.r*255,0,255))*65536+Math.round(Ke(Qt.g*255,0,255))*256+Math.round(Ke(Qt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Qt.copy(this),t);const n=Qt.r,i=Qt.g,r=Qt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=kt){nt.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,n=Qt.g,i=Qt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Xr);const n=dr(di.h,Xr.h,t),i=dr(di.s,Xr.s,t),r=dr(di.l,Xr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new Me;Me.NAMES=xf;class Lg extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Tn=new P,jn=new P,No=new P,Qn=new P,ns=new P,is=new P,Yu=new P,Oo=new P,Fo=new P,Bo=new P,ko=new St,zo=new St,Go=new St;class Rn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Tn.subVectors(e,t),i.cross(Tn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Tn.subVectors(i,t),jn.subVectors(n,t),No.subVectors(e,t);const a=Tn.dot(Tn),o=Tn.dot(jn),c=Tn.dot(No),l=jn.dot(jn),u=jn.dot(No),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,p=(a*u-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return ko.setScalar(0),zo.setScalar(0),Go.setScalar(0),ko.fromBufferAttribute(e,t),zo.fromBufferAttribute(e,n),Go.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(zo,r.y),a.addScaledVector(Go,r.z),a}static isFrontFacing(e,t,n,i){return Tn.subVectors(n,t),jn.subVectors(e,t),Tn.cross(jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Tn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;ns.subVectors(i,n),is.subVectors(r,n),Oo.subVectors(e,n);const c=ns.dot(Oo),l=is.dot(Oo);if(c<=0&&l<=0)return t.copy(n);Fo.subVectors(e,i);const u=ns.dot(Fo),h=is.dot(Fo);if(u>=0&&h<=u)return t.copy(i);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(ns,a);Bo.subVectors(e,r);const f=ns.dot(Bo),p=is.dot(Bo);if(p>=0&&f<=p)return t.copy(r);const _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(is,o);const m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Yu.subVectors(r,i),o=(h-u)/(h-u+(f-p)),t.copy(i).addScaledVector(Yu,o);const g=1/(m+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Nn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),qr.subVectors(this.max,Vs),ss.subVectors(e.a,Vs),rs.subVectors(e.b,Vs),as.subVectors(e.c,Vs),fi.subVectors(rs,ss),pi.subVectors(as,rs),Ui.subVectors(ss,as);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ui.z,Ui.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ui.z,0,-Ui.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ui.y,Ui.x,0];return!Ho(t,ss,rs,as,qr)||(t=[1,0,0,0,1,0,0,0,1],!Ho(t,ss,rs,as,qr))?!1:(Yr.crossVectors(fi,pi),t=[Yr.x,Yr.y,Yr.z],Ho(t,ss,rs,as,qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ei=[new P,new P,new P,new P,new P,new P,new P,new P],En=new P,Kr=new Nn,ss=new P,rs=new P,as=new P,fi=new P,pi=new P,Ui=new P,Vs=new P,qr=new P,Yr=new P,Ii=new P;function Ho(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ii.fromArray(s,r);const o=i.x*Math.abs(Ii.x)+i.y*Math.abs(Ii.y)+i.z*Math.abs(Ii.z),c=e.dot(Ii),l=t.dot(Ii),u=n.dot(Ii);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Ft=new P,Zr=new ae;let Pg=0;class It extends Ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mf,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?oo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zr.fromBufferAttribute(this,t),Zr.applyMatrix3(e),this.setXY(t,Zr.x,Zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zc(e,this.array)}}class bf extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Sf extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Ug=new Nn,Ws=new P,Vo=new P;class Yn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ug.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);const t=Ws.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ws,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(Vo)),this.expandByPoint(Ws.copy(e.center).sub(Vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ig=0;const vn=new Ve,Wo=new Lt,os=new P,hn=new Nn,Xs=new Nn,Xt=new P;class Et extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($m(e)?Sf:bf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Wo.lookAt(e),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(hn.min,Xs.min),hn.expandByPoint(Xt),Xt.addVectors(hn.max,Xs.max),hn.expandByPoint(Xt)):(hn.expandByPoint(Xs.min),hn.expandByPoint(Xs.max))}hn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Xt.fromBufferAttribute(o,l),c&&(os.fromBufferAttribute(e,l),Xt.add(os)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new P,c[U]=new P;const u=new P,h=new P,d=new P,f=new ae,p=new ae,_=new ae,m=new P,g=new P;function y(U,A,C){l[U]=l[A]=l[C]=1,u.fromBufferAttribute(n,U),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,C),h.sub(u),d.sub(u),p.sub(f),_.sub(f);const D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(D),o[U].add(m),o[A].add(m),o[C].add(m),c[U].add(g),c[A].add(g),c[C].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,A=b.length;U<A;++U){const C=b[U],D=C.start,F=C.count;for(let L=D,B=D+F;L<B;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const x=new P,w=new P,M=new P,v=new P;function S(U){M.fromBufferAttribute(i,U),v.copy(M);const A=o[U];x.copy(A),x.sub(M.multiplyScalar(M.dot(A))).normalize(),w.crossVectors(v,A);const D=w.dot(c[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,D)}for(let U=0,A=n.count;U<A;++U)l[U]&&S(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,a=new P,o=new P,c=new P,l=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,p=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let g=0;g<u;g++)d[p++]=l[f++]}return new It(d,u,h)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mf,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Zu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Zu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Zu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Dn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const sn=new P;class Er{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?oo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Er(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zc(e,this.data.array)}}const Xo=new P,Dg=new P,Ng=new Ze;class ii{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Xo.subVectors(n,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Xo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ng.getNormalMatrix(e),i=this.coplanarPoint(Xo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Og=0;class Wn extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=ur,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jd,this.blendDst=Qd,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ti=new P,Ko=new P,$r=new P,Jr=new P;class Nr{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ko.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Ko);const r=e.distanceTo(t)*.5,a=-this.direction.dot($r),o=Jr.dot(this.direction),c=-Jr.dot($r),l=Jr.lengthSq(),u=Math.abs(1-a*a);let h,d,f,p;if(u>0)if(h=a*c-o,d=a*o-c,p=r*u,h>=0)if(d>=-p)if(d<=p){const _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ko).addScaledVector($r,d),f}intersectSphere(e,t){if(e.radius<0)return null;ti.subVectors(e.center,this.origin);const n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,i,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,y=n.y-a.y,b=n.z-a.z,x=Math.abs(c),w=Math.abs(l),M=Math.abs(u);let v,S,U,A,C,D,F,L,B,W,k,ee;if(x>=w&&x>=M?(U=c,D=h,B=p,ee=g,c>=0?(v=l,S=u,A=d,C=f,F=_,L=m,W=y,k=b):(v=u,S=l,A=f,C=d,F=m,L=_,W=b,k=y)):w>=M?(U=l,D=d,B=_,ee=y,l>=0?(v=u,S=c,A=f,C=h,F=m,L=p,W=b,k=g):(v=c,S=u,A=h,C=f,F=p,L=m,W=g,k=b)):(U=u,D=f,B=m,ee=b,u>=0?(v=c,S=l,A=h,C=d,F=p,L=_,W=g,k=y):(v=l,S=c,A=d,C=h,F=_,L=p,W=y,k=g)),U===0)return null;const K=v/U,J=S/U,te=1/U,Ee=A-K*D,Fe=C-J*D,z=F-K*B,se=L-J*B,Te=W-K*ee,Ne=k-J*ee,be=Te*se-Ne*z,ke=Ee*Ne-Fe*Te,Mt=z*Fe-se*Ee;if(i){if(be<0||ke<0||Mt<0)return null}else if((be<0||ke<0||Mt<0)&&(be>0||ke>0||Mt>0))return null;const Ge=be+ke+Mt;if(Ge===0)return null;const Qe=te*(be*D+ke*B+Mt*ee);return(Ge>0?Qe<0:Qe>0)?null:this.at(Qe/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vs extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $u=new Ve,Di=new Nr,jr=new Yn,Ju=new P,Qr=new P,ea=new P,ta=new P,qo=new P,na=new P,ju=new P,ia=new P;class wt extends Lt{constructor(e=new Et,t=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(qo.fromBufferAttribute(h,e),a?na.addScaledVector(qo,u):na.addScaledVector(qo.sub(t),u))}t.add(na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(jr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(jr,Ju)===null||Di.origin.distanceToSquared(Ju)>(e.far-e.near)**2))&&($u.copy(r).invert(),Di.copy(e.ray).applyMatrix4($u),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,w=b;x<w;x+=3){const M=o.getX(x),v=o.getX(x+1),S=o.getX(x+2);i=sa(this,g,e,n,l,u,h,M,v,S),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const y=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);i=sa(this,a,e,n,l,u,h,y,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,w=b;x<w;x+=3){const M=x,v=x+1,S=x+2;i=sa(this,g,e,n,l,u,h,M,v,S),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const y=m,b=m+1,x=m+2;i=sa(this,a,e,n,l,u,h,y,b,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Fg(s,e,t,n,i,r,a,o){let c;if(e.side===cn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Ei,o),c===null)return null;ia.copy(o),ia.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(ia);return l<t.near||l>t.far?null:{distance:l,point:ia.clone(),object:s}}function sa(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Qr),s.getVertexPosition(c,ea),s.getVertexPosition(l,ta);const u=Fg(s,e,t,n,Qr,ea,ta,ju);if(u){const h=new P;Rn.getBarycoord(ju,Qr,ea,ta,h),i&&(u.uv=Rn.getInterpolatedAttribute(i,o,c,l,h,new ae)),r&&(u.uv1=Rn.getInterpolatedAttribute(r,o,c,l,h,new ae)),a&&(u.normal=Rn.getInterpolatedAttribute(a,o,c,l,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new P,materialIndex:0};Rn.getNormal(Qr,ea,ta,d.normal),u.face=d,u.barycoord=h}return u}const Ks=new St,Qu=new St,eh=new St,Bg=new St,th=new Ve,ra=new P,Yo=new Yn,nh=new Ve,Zo=new Nr;class kg extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ra),this.boundingBox.expandByPoint(ra)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ra),this.boundingSphere.expandByPoint(ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),e.ray.intersectsSphere(Yo)!==!1&&(nh.copy(i).invert(),Zo.copy(e.ray).applyMatrix4(nh),!(this.boundingBox!==null&&Zo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Qu.fromBufferAttribute(i.attributes.skinIndex,e),eh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ks.copy(t),t.set(0,0,0,0)):(Ks.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ks.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=eh.getComponent(r);if(a!==0){const o=Qu.getComponent(r);th.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Bg.copy(Ks).applyMatrix4(th),a)}}return t.isVector4&&(t.w=Ks.w),t.applyMatrix4(this.bindMatrixInverse)}}class Mf extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Or extends Yt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=zt,u=zt,h,d){super(null,a,o,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ih=new Ve,zg=new Ve;class jc{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:zg;ih.multiplyMatrices(o,t[r]),ih.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new jc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Or(t,e,e,mn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(De("Skeleton: No bone found with UUID:",r),a=new Mf),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class pn extends It{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ls=new Ve,sh=new Ve,aa=[],rh=new Nn,Gg=new Ve,qs=new wt,Ys=new Yn;class Xn extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),rh.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(rh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Ys.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ls),sh.multiplyMatrices(n,ls),qs.matrixWorld=sh,qs.raycast(e,aa);for(let a=0,o=aa.length;a<o;a++){const c=aa[a];c.instanceId=r,c.object=this,t.push(c)}aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(i*this.count),i,this.count,Vc,Sn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ni=new Yn,Hg=new ae(.5,.5),oa=new P;class Ar{constructor(e=new ii,t=new ii,n=new ii,i=new ii,r=new ii,a=new ii){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],b=r[13],x=r[14],w=r[15];if(i[0].setComponents(l-a,f-u,g-p,w-y).normalize(),i[1].setComponents(l+a,f+u,g+p,w+y).normalize(),i[2].setComponents(l+o,f+h,g+_,w+b).normalize(),i[3].setComponents(l-o,f-h,g-_,w-b).normalize(),n)i[4].setComponents(c,d,m,x).normalize(),i[5].setComponents(l-c,f-d,g-m,w-x).normalize();else if(i[4].setComponents(l-c,f-d,g-m,w-x).normalize(),t===Ln)i[5].setComponents(l+c,f+d,g+m,w+x).normalize();else if(t===wr)i[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);const t=Hg.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(oa.x=i.normal.x>0?e.max.x:e.min.x,oa.y=i.normal.y>0?e.max.y:e.min.y,oa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ah=new Ve;class Qc{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ar),n[i].setFromProjectionMatrix(ah,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ar),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Qc().copy(this)}}class lo extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qa=new P,Ya=new P,oh=new Ve,Zs=new Nr,la=new Yn,$o=new P,lh=new P;class Ls extends Lt{constructor(e=new Et,t=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)qa.fromBufferAttribute(t,i-1),Ya.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=qa.distanceTo(Ya);e.setAttribute("lineDistance",new gt(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(i),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;oh.copy(i).invert(),Zs.copy(e.ray).applyMatrix4(oh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=l){const g=u.getX(_),y=u.getX(_+1),b=ca(this,e,Zs,c,g,y,_);b&&t.push(b)}if(this.isLineLoop){const _=u.getX(p-1),m=u.getX(f),g=ca(this,e,Zs,c,_,m,p-1);g&&t.push(g)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=l){const g=ca(this,e,Zs,c,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=ca(this,e,Zs,c,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ca(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(qa.fromBufferAttribute(o,i),Ya.fromBufferAttribute(o,r),t.distanceSqToSegment(qa,Ya,$o,lh)>n)return;$o.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo($o);if(!(l<e.near||l>e.far))return{distance:l,point:lh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const ch=new P,uh=new P;class wf extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ch.fromBufferAttribute(t,i),uh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ch.distanceTo(uh);e.setAttribute("lineDistance",new gt(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vg extends Ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Tf extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const hh=new Ve,uc=new Nr,ua=new Yn,ha=new P;class Ef extends Lt{constructor(e=new Et,t=new Tf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(i),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;hh.copy(i).invert(),uc.copy(e.ray).applyMatrix4(hh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,_=f;p<_;p++){const m=l.getX(p);ha.fromBufferAttribute(h,m),dh(ha,m,c,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,_=f;p<_;p++)ha.fromBufferAttribute(h,p),dh(ha,p,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function dh(s,e,t,n,i,r,a){const o=uc.distanceSqToPoint(s);if(o<t){const c=new P;uc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Af extends Yt{constructor(e=[],t=Es,n,i,r,a,o,c,l,u){super(e,t,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ps extends Yt{constructor(e,t,n=Kn,i,r,a,o=zt,c=zt,l,u=Ai,h=1){if(u!==Ai&&u!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $c(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Rf extends Ps{constructor(e,t=Kn,n=Es,i,r,a=zt,o=zt,c,l=Ai){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Cf extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class li extends Et{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function p(_,m,g,y,b,x,w,M,v,S,U){const A=x/v,C=w/S,D=x/2,F=w/2,L=M/2,B=v+1,W=S+1;let k=0,ee=0;const K=new P;for(let J=0;J<W;J++){const te=J*C-F;for(let Ee=0;Ee<B;Ee++){const Fe=Ee*A-D;K[_]=Fe*y,K[m]=te*b,K[g]=L,l.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[g]=M>0?1:-1,u.push(K.x,K.y,K.z),h.push(Ee/v),h.push(1-J/S),k+=1}}for(let J=0;J<S;J++)for(let te=0;te<v;te++){const Ee=d+te+B*J,Fe=d+te+B*(J+1),z=d+(te+1)+B*(J+1),se=d+(te+1)+B*J;c.push(Ee,Fe,se),c.push(Fe,z,se),ee+=6}o.addGroup(f,ee,U),f+=ee,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ki extends Et{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],f=[];let p=0;const _=[],m=n/2;let g=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function y(){const x=new P,w=new P;let M=0;const v=(t-e)/n;for(let S=0;S<=r;S++){const U=[],A=S/r,C=A*(t-e)+e;for(let D=0;D<=i;D++){const F=D/i,L=F*c+o,B=Math.sin(L),W=Math.cos(L);w.x=C*B,w.y=-A*n+m,w.z=C*W,h.push(w.x,w.y,w.z),x.set(B,v,W).normalize(),d.push(x.x,x.y,x.z),f.push(F,1-A),U.push(p++)}_.push(U)}for(let S=0;S<i;S++)for(let U=0;U<r;U++){const A=_[U][S],C=_[U+1][S],D=_[U+1][S+1],F=_[U][S+1];(e>0||U!==0)&&(u.push(A,C,F),M+=3),(t>0||U!==r-1)&&(u.push(C,D,F),M+=3)}l.addGroup(g,M,0),g+=M}function b(x){const w=p,M=new ae,v=new P;let S=0;const U=x===!0?e:t,A=x===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;const C=p;for(let D=0;D<=i;D++){const L=D/i*c+o,B=Math.cos(L),W=Math.sin(L);v.x=U*W,v.y=m*A,v.z=U*B,h.push(v.x,v.y,v.z),d.push(0,A,0),M.x=B*.5+.5,M.y=W*.5*A+.5,f.push(M.x,M.y),p++}for(let D=0;D<i;D++){const F=w+D,L=C+D;x===!0?u.push(L,L+1,F):u.push(L+1,L,F),S+=3}l.addGroup(g,S,x===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class co extends Ki{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new co(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(a-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new ae:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new P,i=[],r=[],a=[],o=new P,c=new Ve;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Ke(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ke(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class eu extends Zn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ae){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Wg extends eu{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function tu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const fh=new P,ph=new P,Jo=new tu,jo=new tu,Qo=new tu;class Xg extends Zn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(ph.subVectors(i[0],i[1]).add(i[0]),l=ph);const h=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(fh.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=fh),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Jo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,_,m),jo.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,_,m),Qo.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),jo.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Qo.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Jo.calc(c),jo.calc(c),Qo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function mh(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Kg(s,e){const t=1-s;return t*t*e}function qg(s,e){return 2*(1-s)*s*e}function Yg(s,e){return s*s*e}function fr(s,e,t,n){return Kg(s,e)+qg(s,t)+Yg(s,n)}function Zg(s,e){const t=1-s;return t*t*t*e}function $g(s,e){const t=1-s;return 3*t*t*s*e}function Jg(s,e){return 3*(1-s)*s*s*e}function jg(s,e){return s*s*s*e}function pr(s,e,t,n,i){return Zg(s,e)+$g(s,t)+Jg(s,n)+jg(s,i)}class Lf extends Zn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,i.x,r.x,a.x,o.x),pr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qg extends Zn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,i.x,r.x,a.x,o.x),pr(e,i.y,r.y,a.y,o.y),pr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Pf extends Zn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e0 extends Zn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uf extends Zn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(fr(e,i.x,r.x,a.x),fr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class t0 extends Zn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(fr(e,i.x,r.x,a.x),fr(e,i.y,r.y,a.y),fr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],u=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(mh(o,c.x,l.x,u.x,h.x),mh(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var hc=Object.freeze({__proto__:null,ArcCurve:Wg,CatmullRomCurve3:Xg,CubicBezierCurve:Lf,CubicBezierCurve3:Qg,EllipseCurve:eu,LineCurve:Pf,LineCurve3:e0,QuadraticBezierCurve:Uf,QuadraticBezierCurve3:t0,SplineCurve:If});class n0 extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new hc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class gh extends n0{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Pf(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Uf(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new Lf(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new If(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){const l=new eu(e,t,n,i,r,a,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class uo extends gh{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new gh().fromJSON(i))}return this}}function i0(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Df(s,0,i,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=l0(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let u=o,h=c;for(let d=t;d<i;d+=t){const f=s[d],p=s[d+1];f<o&&(o=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return Rr(r,a,t,o,c,l,0),a}function Df(s,e,t,n,i){let r;if(i===x0(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=_h(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=_h(a/n|0,s[a],s[a+1],r);return r&&Us(r,r.next)&&(Lr(r),r=r.next),r}function qi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Us(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Lr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rr(s,e,t,n,i,r,a){if(!s)return;!a&&r&&f0(s,n,i,r);let o=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?r0(s,n,i,r):s0(s)){e.push(c.i,s.i,l.i),Lr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=a0(qi(s),e),Rr(s,e,t,n,i,r,2)):a===2&&o0(s,e,t,n,i,r):Rr(qi(s),e,t,n,i,r,1);break}}}function s0(s){const e=s.prev,t=s,n=s.next;if(Ct(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(i,r,a),h=Math.min(o,c,l),d=Math.max(i,r,a),f=Math.max(o,c,l);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&rr(i,o,r,c,a,l,p.x,p.y)&&Ct(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function r0(s,e,t,n){const i=s.prev,r=s,a=s.next;if(Ct(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,u=i.y,h=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(u,h,d),_=Math.max(o,c,l),m=Math.max(u,h,d),g=dc(f,p,e,t,n),y=dc(_,m,e,t,n);let b=s.prevZ,x=s.nextZ;for(;b&&b.z>=g&&x&&x.z<=y;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&rr(o,u,c,h,l,d,b.x,b.y)&&Ct(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==a&&rr(o,u,c,h,l,d,x.x,x.y)&&Ct(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&rr(o,u,c,h,l,d,b.x,b.y)&&Ct(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==a&&rr(o,u,c,h,l,d,x.x,x.y)&&Ct(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function a0(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Us(n,i)&&Of(n,t,t.next,i)&&Cr(n,i)&&Cr(i,n)&&(e.push(n.i,t.i,i.i),Lr(t),Lr(t.next),t=s=i),t=t.next}while(t!==s);return qi(t)}function o0(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&g0(a,o)){let c=Ff(a,o);a=qi(a,a.next),c=qi(c,c.next),Rr(a,e,t,n,i,r,0),Rr(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function l0(s,e,t,n){const i=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=Df(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(m0(l))}i.sort(c0);for(let r=0;r<i.length;r++)t=u0(i[r],t);return t}function c0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function u0(s,e){const t=h0(s,e);if(!t)return e;const n=Ff(t,s);return qi(n,n.next),qi(t,t.next)}function h0(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,a;if(Us(s,t))return t;do{if(Us(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Nf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);Cr(t,s)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&d0(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function d0(s,e){return Ct(s.prev,s,e.prev)<0&&Ct(e.next,s,s.next)<0}function f0(s,e,t,n){let i=s;do i.z===0&&(i.z=dc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,p0(i)}function p0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function dc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function m0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Nf(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function rr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Nf(s,e,t,n,i,r,a,o)}function g0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!_0(s,e)&&(Cr(s,e)&&Cr(e,s)&&v0(s,e)&&(Ct(s.prev,s,e.prev)||Ct(s,e.prev,e))||Us(s,e)&&Ct(s.prev,s,s.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Us(s,e){return s.x===e.x&&s.y===e.y}function Of(s,e,t,n){const i=fa(Ct(s,e,t)),r=fa(Ct(s,e,n)),a=fa(Ct(t,n,s)),o=fa(Ct(t,n,e));return!!(i!==r&&a!==o||i===0&&da(s,t,e)||r===0&&da(s,n,e)||a===0&&da(t,s,n)||o===0&&da(t,e,n))}function da(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function fa(s){return s>0?1:s<0?-1:0}function _0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Of(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Cr(s,e){return Ct(s.prev,s,s.next)<0?Ct(s,e,s.next)>=0&&Ct(s,s.prev,e)>=0:Ct(s,e,s.prev)<0||Ct(s,s.next,e)<0}function v0(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Ff(s,e){const t=fc(s.i,s.x,s.y),n=fc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _h(s,e,t,n){const i=fc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Lr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function fc(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function x0(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class b0{static triangulate(e,t,n=2){return i0(e,t,n)}}class xs{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return xs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];vh(e),xh(n,e);let a=e.length;t.forEach(vh);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,xh(n,t[c]);const o=b0.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function vh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function xh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Fr extends Et{constructor(e=new uo([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new gt(i,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:S0;let b,x=!1,w,M,v,S;if(g){b=g.getSpacedPoints(u),x=!0,d=!1;const Q=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,Q),M=new P,v=new P,S=new P}d||(m=0,f=0,p=0,_=0);const U=o.extractPoints(l);let A=U.shape;const C=U.holes;if(!xs.isClockWise(A)){A=A.reverse();for(let Q=0,ue=C.length;Q<ue;Q++){const oe=C[Q];xs.isClockWise(oe)&&(C[Q]=oe.reverse())}}function F(Q){const oe=10000000000000001e-36;let Ae=Q[0];for(let _e=1;_e<=Q.length;_e++){const Ye=_e%Q.length,Ie=Q[Ye],st=Ie.x-Ae.x,at=Ie.y-Ae.y,ut=st*st+at*at,O=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(Ae.x),Math.abs(Ae.y)),Nt=oe*O*O;if(ut<=Nt){Q.splice(Ye,1),_e--;continue}Ae=Ie}}F(A),C.forEach(F);const L=C.length,B=A;for(let Q=0;Q<L;Q++){const ue=C[Q];A=A.concat(ue)}function W(Q,ue,oe){return ue||He("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ue,oe)}const k=A.length;function ee(Q,ue,oe){let Ae,_e,Ye;const Ie=Q.x-ue.x,st=Q.y-ue.y,at=oe.x-Q.x,ut=oe.y-Q.y,O=Ie*Ie+st*st,Nt=Ie*ut-st*at;if(Math.abs(Nt)>Number.EPSILON){const tt=Math.sqrt(O),vt=Math.sqrt(at*at+ut*ut),pe=ue.x-st/tt,Ut=ue.y+Ie/tt,ze=oe.x-ut/vt,We=oe.y+at/vt,R=((ze-pe)*ut-(We-Ut)*at)/(Ie*ut-st*at);Ae=pe+Ie*R-Q.x,_e=Ut+st*R-Q.y;const T=Ae*Ae+_e*_e;if(T<=2)return new ae(Ae,_e);Ye=Math.sqrt(T/2)}else{let tt=!1;Ie>Number.EPSILON?at>Number.EPSILON&&(tt=!0):Ie<-Number.EPSILON?at<-Number.EPSILON&&(tt=!0):Math.sign(st)===Math.sign(ut)&&(tt=!0),tt?(Ae=-st,_e=Ie,Ye=Math.sqrt(O)):(Ae=Ie,_e=st,Ye=Math.sqrt(O/2))}return new ae(Ae/Ye,_e/Ye)}const K=[];for(let Q=0,ue=B.length,oe=ue-1,Ae=Q+1;Q<ue;Q++,oe++,Ae++)oe===ue&&(oe=0),Ae===ue&&(Ae=0),K[Q]=ee(B[Q],B[oe],B[Ae]);const J=[];let te,Ee=K.concat();for(let Q=0,ue=L;Q<ue;Q++){const oe=C[Q];te=[];for(let Ae=0,_e=oe.length,Ye=_e-1,Ie=Ae+1;Ae<_e;Ae++,Ye++,Ie++)Ye===_e&&(Ye=0),Ie===_e&&(Ie=0),te[Ae]=ee(oe[Ae],oe[Ye],oe[Ie]);J.push(te),Ee=Ee.concat(te)}let Fe;if(m===0)Fe=xs.triangulateShape(B,C);else{const Q=[],ue=[];for(let oe=0;oe<m;oe++){const Ae=oe/m,_e=f*Math.cos(Ae*Math.PI/2),Ye=p*Math.sin(Ae*Math.PI/2)+_;for(let Ie=0,st=B.length;Ie<st;Ie++){const at=W(B[Ie],K[Ie],Ye);ke(at.x,at.y,-_e),Ae===0&&Q.push(at)}for(let Ie=0,st=L;Ie<st;Ie++){const at=C[Ie];te=J[Ie];const ut=[];for(let O=0,Nt=at.length;O<Nt;O++){const tt=W(at[O],te[O],Ye);ke(tt.x,tt.y,-_e),Ae===0&&ut.push(tt)}Ae===0&&ue.push(ut)}}Fe=xs.triangulateShape(Q,ue)}const z=Fe.length,se=p+_;for(let Q=0;Q<k;Q++){const ue=d?W(A[Q],Ee[Q],se):A[Q];x?(v.copy(w.normals[0]).multiplyScalar(ue.x),M.copy(w.binormals[0]).multiplyScalar(ue.y),S.copy(b[0]).add(v).add(M),ke(S.x,S.y,S.z)):ke(ue.x,ue.y,0)}for(let Q=1;Q<=u;Q++)for(let ue=0;ue<k;ue++){const oe=d?W(A[ue],Ee[ue],se):A[ue];x?(v.copy(w.normals[Q]).multiplyScalar(oe.x),M.copy(w.binormals[Q]).multiplyScalar(oe.y),S.copy(b[Q]).add(v).add(M),ke(S.x,S.y,S.z)):ke(oe.x,oe.y,h/u*Q)}for(let Q=m-1;Q>=0;Q--){const ue=Q/m,oe=f*Math.cos(ue*Math.PI/2),Ae=p*Math.sin(ue*Math.PI/2)+_;for(let _e=0,Ye=B.length;_e<Ye;_e++){const Ie=W(B[_e],K[_e],Ae);ke(Ie.x,Ie.y,h+oe)}for(let _e=0,Ye=C.length;_e<Ye;_e++){const Ie=C[_e];te=J[_e];for(let st=0,at=Ie.length;st<at;st++){const ut=W(Ie[st],te[st],Ae);x?ke(ut.x,ut.y+b[u-1].y,b[u-1].x+oe):ke(ut.x,ut.y,h+oe)}}}Te(),Ne();function Te(){const Q=i.length/3;if(d){let ue=0,oe=k*ue;for(let Ae=0;Ae<z;Ae++){const _e=Fe[Ae];Mt(_e[2]+oe,_e[1]+oe,_e[0]+oe)}ue=u+m*2,oe=k*ue;for(let Ae=0;Ae<z;Ae++){const _e=Fe[Ae];Mt(_e[0]+oe,_e[1]+oe,_e[2]+oe)}}else{for(let ue=0;ue<z;ue++){const oe=Fe[ue];Mt(oe[2],oe[1],oe[0])}for(let ue=0;ue<z;ue++){const oe=Fe[ue];Mt(oe[0]+k*u,oe[1]+k*u,oe[2]+k*u)}}n.addGroup(Q,i.length/3-Q,0)}function Ne(){const Q=i.length/3;let ue=0;be(B,ue),ue+=B.length;for(let oe=0,Ae=C.length;oe<Ae;oe++){const _e=C[oe];be(_e,ue),ue+=_e.length}n.addGroup(Q,i.length/3-Q,1)}function be(Q,ue){let oe=Q.length;for(;--oe>=0;){const Ae=oe;let _e=oe-1;_e<0&&(_e=Q.length-1);for(let Ye=0,Ie=u+m*2;Ye<Ie;Ye++){const st=k*Ye,at=k*(Ye+1),ut=ue+Ae+st,O=ue+_e+st,Nt=ue+_e+at,tt=ue+Ae+at;Ge(ut,O,Nt,tt)}}}function ke(Q,ue,oe){c.push(Q),c.push(ue),c.push(oe)}function Mt(Q,ue,oe){Qe(Q),Qe(ue),Qe(oe);const Ae=i.length/3,_e=y.generateTopUV(n,i,Ae-3,Ae-2,Ae-1);it(_e[0]),it(_e[1]),it(_e[2])}function Ge(Q,ue,oe,Ae){Qe(Q),Qe(ue),Qe(Ae),Qe(ue),Qe(oe),Qe(Ae);const _e=i.length/3,Ye=y.generateSideWallUV(n,i,_e-6,_e-3,_e-2,_e-1);it(Ye[0]),it(Ye[1]),it(Ye[3]),it(Ye[1]),it(Ye[2]),it(Ye[3])}function Qe(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function it(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return y0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new hc[i.type]().fromJSON(i)),new Fr(n,e.options)}}const S0={generateTopUV:function(s,e,t,n,i){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new ae(r,a),new ae(o,c),new ae(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ae(a,1-c),new ae(l,1-h),new ae(d,1-p),new ae(_,1-g)]:[new ae(o,1-c),new ae(u,1-h),new ae(f,1-p),new ae(m,1-g)]}};function y0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class qn extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=e/o,d=t/c,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){const y=g*d-a;for(let b=0;b<l;b++){const x=b*h-r;p.push(x,-y,0),_.push(0,0,1),m.push(b/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){const b=y+l*g,x=y+l*(g+1),w=y+1+l*(g+1),M=y+1+l*g;f.push(b,x,M),f.push(x,w,M)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class rw extends Et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,i=new P,r=new P;if(e.index!==null){const a=e.attributes.position,o=e.index;let c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){const h=c[l],d=h.start,f=h.count;for(let p=d,_=d+f;p<_;p+=3)for(let m=0;m<3;m++){const g=o.getX(p+m),y=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,y),bh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{const a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){const u=3*o+l,h=3*o+(l+1)%3;i.fromBufferAttribute(a,u),r.fromBufferAttribute(a,h),bh(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new gt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function bh(s,e,t){const n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}function Is(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Sh(i))i.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Sh(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function rn(s){const e={};for(let t=0;t<s.length;t++){const n=Is(s[t]);for(const i in n)e[i]=n[i]}return e}function Sh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function M0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Bf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const nu={clone:Is,merge:rn};var w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yt extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=T0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=M0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new St().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class kf extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class iu extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class On extends iu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class E0 extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class A0 extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function bi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ar(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function R0(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function C0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class Os{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class L0 extends Os{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uu,endingEnd:Uu}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Iu:r=e,o=2*t-n;break;case Du:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Iu:a=e,c=2*n-t;break;case Du:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*_+.5*p,x=f*m-f*_;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+y*a[l+w]+b*a[c+w]+x*a[h+w];return r}}class P0 extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}}class U0 extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class I0 extends Os{interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const p=(n-t)/(i-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*p;return r}const d=o*2,f=e-1;for(let p=0;p!==o;++p){const _=a[l+p],m=a[c+p],g=f*d+p*2,y=h[g],b=h[g+1],x=e*d+p*2,w=u[x],M=u[x+1],v=N0(n,t,y,w,i);r[p]=zf(v,_,b,M,m)}return r}}function zf(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function D0(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function N0(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){const o=zf(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;const c=D0(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class Fn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bi(t,this.TimeBufferType),this.values=bi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bi(e.times,Array),values:bi(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ar(e.settings)&&(n.settings={inTangents:bi(e.settings.inTangents,Array),outTangents:bi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new U0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new P0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new L0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new I0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case Mr:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case Pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ar(this.settings)&&(Mh(this.settings.inTangents,e),Mh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ar(this.settings)&&(wh(this.settings.inTangents,e),wh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){He("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){He("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Jm(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Eo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(i)c=!0;else{const h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){const _=t[h+p];if(_!==t[d+p]||_!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ar(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Mh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function wh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Mr;class Fs extends Fn{constructor(e,t,n){super(e,t,n)}}Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=yr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class Gf extends Fn{constructor(e,t,n,i){super(e,t,n,i)}}Gf.prototype.ValueTypeName="color";class Pr extends Fn{constructor(e,t,n,i){super(e,t,n,i)}}Pr.prototype.ValueTypeName="number";class O0 extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let u=l+o;l!==u;l+=4)yn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Ur extends Fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new O0(this.times,this.values,this.getValueSize(),e)}}Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;class Bs extends Fn{constructor(e,t,n){super(e,t,n)}}Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=yr;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Za extends Fn{constructor(e,t,n,i){super(e,t,n,i)}}Za.prototype.ValueTypeName="vector";class F0{constructor(e="",t=-1,n=[],i=km){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(k0(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Fn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=R0(c);c=yh(c,1,u),l=yh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Pr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function B0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pr;case"vector":case"vector2":case"vector3":case"vector4":return Za;case"color":return Gf;case"quaternion":return Ur;case"bool":case"boolean":return Fs;case"string":return Bs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function k0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=B0(s.type);if(s.times===void 0){const n=[],i=[];C0(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ar(s.settings)&&(t.settings={inTangents:bi(s.settings.inTangents,Float32Array),outTangents:bi(s.settings.outTangents,Float32Array)}),t}const si={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Th(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Th(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Th(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class z0{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const G0=new z0;class ks{constructor(e){this.manager=e!==void 0?e:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ks.DEFAULT_MATERIAL_NAME="__DEFAULT";const ni={};class H0 extends Error{constructor(e,t){super(e),this.response=t}}class Hf extends ks{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=si.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ni[e]!==void 0){ni[e].push({onLoad:t,onProgress:n,onError:i});return}ni[e]=[],ni[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=ni[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let _=0;const m=new ReadableStream({start(g){y();function y(){h.read().then(({done:b,value:x})=>{if(b)g.close();else{_+=x.byteLength;const w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let M=0,v=u.length;M<v;M++){const S=u[M];S.onProgress&&S.onProgress(w)}g.enqueue(x),y()}},b=>{g.error(b)})}}});return new Response(m)}else throw new H0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{si.add(`file:${e}`,l);const u=ni[e];delete ni[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=ni[e];if(u===void 0)throw this.manager.itemError(e),l;delete ni[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const cs=new WeakMap;class V0 extends ks{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=cs.get(a);h===void 0&&(h=[],cs.set(a,h)),h.push({onLoad:t,onError:i})}return a}const o=Tr("img");function c(){u(),t&&t(this);const h=cs.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}cs.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),si.remove(`image:${e}`);const d=cs.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(h)}cs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),si.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Vf extends ks{constructor(e){super(e)}load(e,t,n,i){const r=new Yt,a=new V0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class su extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const el=new Ve,Eh=new P,Ah=new P;class ru{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eh),Ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ah),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===wr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const pa=new P,ma=new yn,Bn=new P;class Wf extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(pa,ma,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mi=new P,Rh=new ae,Ch=new ae;class tn extends Wf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Rh,Ch),t.subVectors(Ch,Rh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class W0 extends ru{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Cs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class X0 extends su{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new W0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class K0 extends ru{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}}class q0 extends su{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new K0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Br extends Wf{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Y0 extends ru{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Z0 extends su{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Y0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class mr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class $0 extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const tl=new WeakMap;class J0 extends ks{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=si.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{tl.has(a)===!0?(i&&i(tl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return si.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),tl.set(c,l),si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});si.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const us=-90,hs=1;class pc extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new tn(us,hs,e,t);i.layers=this.layers,this.add(i);const r=new tn(us,hs,e,t);r.layers=this.layers,this.add(r);const a=new tn(us,hs,e,t);a.layers=this.layers,this.add(a);const o=new tn(us,hs,e,t);o.layers=this.layers,this.add(o);const c=new tn(us,hs,e,t);c.layers=this.layers,this.add(c);const l=new tn(us,hs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class j0 extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Q0{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=e_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function e_(){this._document.hidden===!1&&this.reset()}const au="\\[\\]\\.:\\/",t_=new RegExp("["+au+"]","g"),ou="[^"+au+"]",n_="[^"+au.replace("\\.","")+"]",i_=/((?:WC+[\/:])*)/.source.replace("WC",ou),s_=/(WCOD+)?/.source.replace("WCOD",n_),r_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),a_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),o_=new RegExp("^"+i_+s_+r_+a_+"$"),l_=["material","materials","bones","map"];class c_{constructor(e,t,n){const i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,n):new mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t_,"")}static parseTrackName(e){const t=o_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);l_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=c_;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class u_ extends yf{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const Lh=new Ve;class Xf{constructor(e,t,n=0,i=1/0){this.ray=new Nr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Jc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lh),this}intersectObject(e,t=!0,n=[]){return mc(e,this,n,t),n.sort(Ph),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)mc(e[i],this,n,t);return n.sort(Ph),n}}function Ph(s,e){return s.distance-e.distance}function mc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)mc(r[a],e,t,!0)}}const Uh=new P,ga=new P,ds=new P,fs=new P,nl=new P,h_=new P,d_=new P;class aw{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Uh.subVectors(e,this.start),ga.subVectors(this.end,this.start);const n=ga.dot(ga);if(n===0)return 0;let r=ga.dot(Uh)/n;return t&&(r=Ke(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=h_,n=d_){const i=10000000000000001e-32;let r,a;const o=this.start,c=e.start,l=this.end,u=e.end;ds.subVectors(l,o),fs.subVectors(u,c),nl.subVectors(o,c);const h=ds.dot(ds),d=fs.dot(fs),f=fs.dot(nl);if(h<=i&&d<=i)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(h<=i)r=0,a=f/d,a=Ke(a,0,1);else{const p=ds.dot(nl);if(d<=i)a=0,r=Ke(-p/h,0,1);else{const _=ds.dot(fs),m=h*d-_*_;m!==0?r=Ke((_*f-p*d)/m,0,1):r=0,a=(_*r+f)/d,a<0?(a=0,r=Ke(-p/h,0,1)):a>1&&(a=1,r=Ke((_-p)/h,0,1))}}return t.copy(o).addScaledVector(ds,r),n.copy(c).addScaledVector(fs,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Ih(s,e,t,n){const i=f_(n);switch(t){case lf:return s*e;case Vc:return s*e/i.components*i.byteLength;case Wc:return s*e/i.components*i.byteLength;case Xi:return s*e*2/i.components*i.byteLength;case Xc:return s*e*2/i.components*i.byteLength;case cf:return s*e*3/i.components*i.byteLength;case mn:return s*e*4/i.components*i.byteLength;case Kc:return s*e*4/i.components*i.byteLength;case La:case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Il:case Nl:return Math.max(s,16)*Math.max(e,8)/4;case Ul:case Dl:return Math.max(s,8)*Math.max(e,8)/2;case Ol:case Fl:case kl:case zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Bl:case Va:case Gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case sc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case rc:case ac:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wa:case oc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f_(s){switch(s){case fn:case sf:return{byteLength:1,components:1};case Sr:case rf:case In:return{byteLength:2,components:1};case ao:case Hc:return{byteLength:2,components:4};case Kn:case Gc:case Sn:return{byteLength:4,components:1};case af:case of:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ic}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ic);function Kf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function p_(s){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){const p=h[d],_=h[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){const _=h[f];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var m_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,__=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,w_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,R_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,C_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,B_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,k_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W_="gl_FragColor = linearToOutputTexel( gl_FragColor );",X_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,J_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,av=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ev=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Pv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Bv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$v=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ax=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Px=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ux=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ix=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ox=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,kx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:m_,alphahash_pars_fragment:g_,alphamap_fragment:__,alphamap_pars_fragment:v_,alphatest_fragment:x_,alphatest_pars_fragment:b_,aomap_fragment:S_,aomap_pars_fragment:y_,batching_pars_vertex:M_,batching_vertex:w_,begin_vertex:T_,beginnormal_vertex:E_,bsdfs:A_,iridescence_fragment:R_,bumpmap_pars_fragment:C_,clipping_planes_fragment:L_,clipping_planes_pars_fragment:P_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:I_,color_fragment:D_,color_pars_fragment:N_,color_pars_vertex:O_,color_vertex:F_,common:B_,defaultnormal_vertex:k_,displacementmap_pars_vertex:z_,displacementmap_vertex:G_,emissivemap_fragment:H_,emissivemap_pars_fragment:V_,colorspace_fragment:W_,colorspace_pars_fragment:X_,envmap_fragment:K_,envmap_common_pars_fragment:q_,envmap_pars_fragment:Y_,envmap_pars_vertex:Z_,envmap_physical_pars_fragment:av,envmap_vertex:$_,fog_vertex:J_,fog_pars_vertex:j_,fog_fragment:Q_,fog_pars_fragment:ev,gradientmap_pars_fragment:tv,lightmap_pars_fragment:nv,lights_lambert_fragment:iv,lights_lambert_pars_fragment:sv,lights_pars_begin:rv,lights_toon_fragment:ov,lights_toon_pars_fragment:lv,lights_phong_fragment:cv,lights_phong_pars_fragment:uv,lights_physical_fragment:hv,lights_physical_pars_fragment:dv,lights_fragment_begin:fv,lights_fragment_maps:pv,lights_fragment_end:mv,lightprobes_pars_fragment:gv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:vv,logdepthbuf_pars_vertex:xv,logdepthbuf_vertex:bv,map_fragment:Sv,map_pars_fragment:yv,map_particle_fragment:Mv,map_particle_pars_fragment:wv,metalnessmap_fragment:Tv,metalnessmap_pars_fragment:Ev,morphinstance_vertex:Av,morphcolor_vertex:Rv,morphnormal_vertex:Cv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Pv,normal_fragment_begin:Uv,normal_fragment_maps:Iv,normal_pars_fragment:Dv,normal_pars_vertex:Nv,normal_vertex:Ov,normalmap_pars_fragment:Fv,clearcoat_normal_fragment_begin:Bv,clearcoat_normal_fragment_maps:kv,clearcoat_pars_fragment:zv,iridescence_pars_fragment:Gv,opaque_fragment:Hv,packing:Vv,premultiplied_alpha_fragment:Wv,project_vertex:Xv,dithering_fragment:Kv,dithering_pars_fragment:qv,roughnessmap_fragment:Yv,roughnessmap_pars_fragment:Zv,shadowmap_pars_fragment:$v,shadowmap_pars_vertex:Jv,shadowmap_vertex:jv,shadowmask_pars_fragment:Qv,skinbase_vertex:ex,skinning_pars_vertex:tx,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ax,tonemapping_pars_fragment:ox,transmission_fragment:lx,transmission_pars_fragment:cx,uv_pars_fragment:ux,uv_pars_vertex:hx,uv_vertex:dx,worldpos_vertex:fx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:_x,cube_vert:vx,cube_frag:xx,depth_vert:bx,depth_frag:Sx,distance_vert:yx,distance_frag:Mx,equirect_vert:wx,equirect_frag:Tx,linedashed_vert:Ex,linedashed_frag:Ax,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Lx,meshlambert_frag:Px,meshmatcap_vert:Ux,meshmatcap_frag:Ix,meshnormal_vert:Dx,meshnormal_frag:Nx,meshphong_vert:Ox,meshphong_frag:Fx,meshphysical_vert:Bx,meshphysical_frag:kx,meshtoon_vert:zx,meshtoon_frag:Gx,points_vert:Hx,points_frag:Vx,shadow_vert:Wx,shadow_frag:Xx,sprite_vert:Kx,sprite_frag:qx},ye={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Gn={basic:{uniforms:rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:rn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:rn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Me(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:rn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:rn([ye.points,ye.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:rn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:rn([ye.common,ye.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:rn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:rn([ye.sprite,ye.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:rn([ye.common,ye.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:rn([ye.lights,ye.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Gn.physical={uniforms:rn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const _a={r:0,b:0,g:0},Yx=new Ve,qf=new Ze;qf.set(-1,0,0,0,1,0,0,0,1);function Zx(s,e,t,n,i,r){const a=new Me(0);let o=i===!0?0:1,c,l,u=null,h=0,d=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){const x=y.backgroundBlurriness>0;b=e.get(b,x)}return b}function p(y){let b=!1;const x=f(y);x===null?m(a,o):x&&x.isColor&&(m(x,1),b=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(y,b){const x=f(b);x&&x.isCubeTexture?(l===void 0&&(l=new wt(new li(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:Is(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qf),l.material.toneMapped=nt.getTransfer(x.colorSpace)!==ft,(u!==x||h!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new wt(new qn(2,2),new yt({name:"BackgroundMaterial",uniforms:Is(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,b){y.getRGB(_a,Bf(s)),t.buffers.color.setClear(_a.r,_a.g,_a.b,b,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:_,dispose:g}}function $x(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(C,D,F,L,B){let W=!1;const k=h(C,L,F,D);r!==k&&(r=k,l(r.object)),W=f(C,L,F,B),W&&p(C,L,F,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(C,D,F,L),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(C){return s.bindVertexArray(C)}function u(C){return s.deleteVertexArray(C)}function h(C,D,F,L){const B=L.wireframe===!0;let W=n[D.id];W===void 0&&(W={},n[D.id]=W);const k=C.isInstancedMesh===!0?C.id:0;let ee=W[k];ee===void 0&&(ee={},W[k]=ee);let K=ee[F.id];K===void 0&&(K={},ee[F.id]=K);let J=K[B];return J===void 0&&(J=d(c()),K[B]=J),J}function d(C){const D=[],F=[],L=[];for(let B=0;B<t;B++)D[B]=0,F[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:L,object:C,attributes:{},index:null}}function f(C,D,F,L){const B=r.attributes,W=D.attributes;let k=0;const ee=F.getAttributes();for(const K in ee)if(ee[K].location>=0){const te=B[K];let Ee=W[K];if(Ee===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Ee=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Ee=C.instanceColor)),te===void 0||te.attribute!==Ee||Ee&&te.data!==Ee.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function p(C,D,F,L){const B={},W=D.attributes;let k=0;const ee=F.getAttributes();for(const K in ee)if(ee[K].location>=0){let te=W[K];te===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(te=C.instanceColor));const Ee={};Ee.attribute=te,te&&te.data&&(Ee.data=te.data),B[K]=Ee,k++}r.attributes=B,r.attributesNum=k,r.index=L}function _(){const C=r.newAttributes;for(let D=0,F=C.length;D<F;D++)C[D]=0}function m(C){g(C,0)}function g(C,D){const F=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;F[C]=1,L[C]===0&&(s.enableVertexAttribArray(C),L[C]=1),B[C]!==D&&(s.vertexAttribDivisor(C,D),B[C]=D)}function y(){const C=r.newAttributes,D=r.enabledAttributes;for(let F=0,L=D.length;F<L;F++)D[F]!==C[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function b(C,D,F,L,B,W,k){k===!0?s.vertexAttribIPointer(C,D,F,B,W):s.vertexAttribPointer(C,D,F,L,B,W)}function x(C,D,F,L){_();const B=L.attributes,W=F.getAttributes(),k=D.defaultAttributeValues;for(const ee in W){const K=W[ee];if(K.location>=0){let J=B[ee];if(J===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){const te=J.normalized,Ee=J.itemSize,Fe=e.get(J);if(Fe===void 0)continue;const z=Fe.buffer,se=Fe.type,Te=Fe.bytesPerElement,Ne=se===s.INT||se===s.UNSIGNED_INT||J.gpuType===Gc;if(J.isInterleavedBufferAttribute){const be=J.data,ke=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Mt=J.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ge=0;Ge<K.locationSize;Ge++)g(K.location+Ge,be.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ge=0;Ge<K.locationSize;Ge++)m(K.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,z);for(let Ge=0;Ge<K.locationSize;Ge++)b(K.location+Ge,Ee/K.locationSize,se,te,ke*Te,(Mt+Ee/K.locationSize*Ge)*Te,Ne)}else{if(J.isInstancedBufferAttribute){for(let be=0;be<K.locationSize;be++)g(K.location+be,J.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let be=0;be<K.locationSize;be++)m(K.location+be);s.bindBuffer(s.ARRAY_BUFFER,z);for(let be=0;be<K.locationSize;be++)b(K.location+be,Ee/K.locationSize,se,te,Ee*Te,Ee/K.locationSize*be*Te,Ne)}}else if(k!==void 0){const te=k[ee];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(K.location,te);break;case 3:s.vertexAttrib3fv(K.location,te);break;case 4:s.vertexAttrib4fv(K.location,te);break;default:s.vertexAttrib1fv(K.location,te)}}}}y()}function w(){U();for(const C in n){const D=n[C];for(const F in D){const L=D[F];for(const B in L){const W=L[B];for(const k in W)u(W[k].object),delete W[k];delete L[B]}}delete n[C]}}function M(C){if(n[C.id]===void 0)return;const D=n[C.id];for(const F in D){const L=D[F];for(const B in L){const W=L[B];for(const k in W)u(W[k].object),delete W[k];delete L[B]}}delete n[C.id]}function v(C){for(const D in n){const F=n[D];for(const L in F){const B=F[L];if(B[C.id]===void 0)continue;const W=B[C.id];for(const k in W)u(W[k].object),delete W[k];delete B[C.id]}}}function S(C){for(const D in n){const F=n[D],L=C.isInstancedMesh===!0?C.id:0,B=F[L];if(B!==void 0){for(const W in B){const k=B[W];for(const ee in k)u(k[ee].object),delete k[ee];delete B[W]}delete F[L],Object.keys(F).length===0&&delete n[D]}}}function U(){A(),a=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Jx(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(s.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==mn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==fn&&v!==Sn&&!S&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(De("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:w,samples:M}}function Qx(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new ii,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=s.get(h);if(!i||p===null||p.length===0||r&&!m)r?u(null):l();else{const y=r?0:n,b=y*4;let x=g.clippingState||null;c.value=x,x=u(p,d,b,f);for(let w=0;w!==b;++w)x[w]=t[w];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,p!==!0||m===null){const g=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,x=f;b!==_;++b,x+=4)a.copy(h[b]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class lu extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Af(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new li(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Hi});r.uniforms.tEquirect.value=t;const a=new wt(i,r),o=t.minFilter;return t.minFilter===Cn&&(t.minFilter=qt),new pc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const Dh=256,eb=3,tb=20,Yf=256,Zf=16,nb=3,ib=new P,sb=new Me;class $a{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pc(1,10,null),this._boxMesh=new wt(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=ib}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(sb));const m=new pc(n,i,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dh,_f(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===br?this._setSize(e.image.length===0?Dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Nh(e,!1,!1),n=Math.log2(e)-eb;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Es||e.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Oh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rb(),this._integrationMaterial=ab());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zf);for(let a=0;a<=n;a++){const o=$a.lodToRoughness(a,n);if(a>n-nb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Yf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ob());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function Nh(s,e,t){return new lu(s,{minFilter:Cn,generateMipmaps:e,type:In,colorSpace:_n,depthBuffer:t})}function kr(s,e,t){return new yt({name:s,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:cn,blending:Hi,depthTest:!1,depthWrite:!1})}function rb(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ab(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ob(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Oh(){return kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fh(){return kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lb(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===wo||f===To)if(e.has(d)){const p=e.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const _=new lu(p.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===wo||f===To,_=f===Es||f===br;if(p||_){let m=t.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new $a(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const y=d.image;return p&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new $a(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===wo?d.mapping=Es:f===To&&(d.mapping=br),d}function c(d){let f=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function cb(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ss("WebGLRenderer: "+n+" extension not supported."),i}}}function ub(s,e,t,n){const i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);const _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){const _=p.attributes;for(const m in _)e.update(_[m],s.ARRAY_BUFFER)}function h(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=_!==null?_.array.length:m.array.length/3-1,b=m.count>=65535?Sf:bf,x=new b(Math.ceil(y/3)*6,1),w=x.array;if(_!==null){const v=_.array;g=_.version;for(let S=0,U=0;S<y;S+=3){const A=v[S+0],C=v[S+1],D=v[S+2];w[U++]=A,w[U++]=C,w[U++]=C,w[U++]=D,w[U++]=D,w[U++]=A}}else{g=m.version;for(let v=0,S=0;v<y;v+=3){const U=v+0,A=v+1,C=v+2;w[S++]=U,w[S++]=A,w[S++]=A,w[S++]=C,w[S++]=C,w[S++]=U}}x.version=g;const M=r.get(p);M&&e.remove(M),r.set(p,x)}function d(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(const p in i){const _=i[p].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function hb(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){s.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function db(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function fb(s,e,t){const n=new WeakMap,i=new St;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let U=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let x=o.attributes.position.count*b,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const M=new Float32Array(x*w*4*h),v=new vf(M,x,w,h);v.type=Sn,v.needsUpdate=!0;const S=b*4;for(let A=0;A<h;A++){const C=m[A],D=g[A],F=y[A],L=x*w*4*A;for(let B=0;B<C.count;B++){const W=B*S;f===!0&&(i.fromBufferAttribute(C,B),M[L+W+0]=i.x,M[L+W+1]=i.y,M[L+W+2]=i.z,M[L+W+3]=0),p===!0&&(i.fromBufferAttribute(D,B),M[L+W+4]=i.x,M[L+W+5]=i.y,M[L+W+6]=i.z,M[L+W+7]=0),_===!0&&(i.fromBufferAttribute(F,B),M[L+W+8]=i.x,M[L+W+9]=i.y,M[L+W+10]=i.z,M[L+W+11]=F.itemSize===4?i.w:1)}}d={count:h,texture:v,size:new ae(x,w)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function pb(s,e,t,n,i){let r=new WeakMap;function a(l){const u=i.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const mb={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Bc]:"CUSTOM_TONE_MAPPING"};function gb(s,e,t,n,i,r){const a=new Un(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new Et;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));const h=new kf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new wt(u,h),f=new Br(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,y=null,b=[],x=!1;this.setSize=function(w,M){a.setSize(w,M),o!==null&&o.setSize(w,M),c!==null&&c.setSize(w,M);for(let v=0;v<b.length;v++){const S=b[v];S.setSize&&S.setSize(w,M)}},this.setEffects=function(w){b=w,x=b.length>0&&b[0].isRenderPass===!0;const M=a.width,v=a.height;b.length>0&&o===null&&(o=new Un(M,v,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new Un(M,v,{type:In,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&b.some(U=>U.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Ps(M,v),r===!0&&(l.format=Mi,l.type=Rs)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let U=0;U<b.length;U++){const A=b[U];A.setSize&&A.setSize(M,v),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(w,M){if(m||w.toneMapping===ri&&b.length===0)return!1;if(y=M,M!==null){const v=M.width,S=M.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return x===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=ri,!0},this.hasRenderPass=function(){return x},this.end=function(w,M){w.toneMapping=g,m=!0;let v=a,S=o;for(let U=0;U<b.length;U++){const A=b[U];A.enabled!==!1&&(A.render(w,S,v,M),A.needsSwap!==!1&&(v=S,S=S===o?c:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,h.defines={},nt.getTransfer(p)===ft&&(h.defines.SRGB_TRANSFER="");const U=mb[_];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(y),w.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const $f=new Yt,Jf=new Ps(1,1),jf=new Rf(1),Qf=new vf,ep=new yg,tp=new Af,Bh=[],kh=[],zh=new Float32Array(16),Gh=new Float32Array(9),Hh=new Float32Array(4);function zs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Bh[i];if(r===void 0&&(r=new Float32Array(i),Bh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ho(s,e){let t=kh[e];t===void 0&&(t=new Int32Array(e),kh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function _b(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function vb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function xb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function bb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function Sb(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Hh.set(n),s.uniformMatrix2fv(this.addr,!1,Hh),Ht(t,n)}}function yb(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;Gh.set(n),s.uniformMatrix3fv(this.addr,!1,Gh),Ht(t,n)}}function Mb(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;zh.set(n),s.uniformMatrix4fv(this.addr,!1,zh),Ht(t,n)}}function wb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Tb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function Eb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function Ab(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function Rb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Cb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function Lb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function Pb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function fo(s){return s.version===0&&(s.compareFunction=pf,s.needsUpdate=!0),s}function Ub(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=fo(Jf):r=$f,t.setTexture2D(e||r,i)}function Ib(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ep,i)}function Db(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=fo(jf):r=tp,t.setTextureCube(e||r,i)}function Nb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Qf,i)}function Ob(s){switch(s){case 5126:return _b;case 35664:return vb;case 35665:return xb;case 35666:return bb;case 35674:return Sb;case 35675:return yb;case 35676:return Mb;case 5124:case 35670:return wb;case 35667:case 35671:return Tb;case 35668:case 35672:return Eb;case 35669:case 35673:return Ab;case 5125:return Rb;case 36294:return Cb;case 36295:return Lb;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ub;case 35679:case 36299:case 36307:return Ib;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Nb}}function Fb(s,e){s.uniform1fv(this.addr,e)}function Bb(s,e){const t=zs(e,this.size,2);s.uniform2fv(this.addr,t)}function kb(s,e){const t=zs(e,this.size,3);s.uniform3fv(this.addr,t)}function zb(s,e){const t=zs(e,this.size,4);s.uniform4fv(this.addr,t)}function Gb(s,e){const t=zs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Hb(s,e){const t=zs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Vb(s,e){const t=zs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Wb(s,e){s.uniform1iv(this.addr,e)}function Xb(s,e){s.uniform2iv(this.addr,e)}function Kb(s,e){s.uniform3iv(this.addr,e)}function qb(s,e){s.uniform4iv(this.addr,e)}function Yb(s,e){s.uniform1uiv(this.addr,e)}function Zb(s,e){s.uniform2uiv(this.addr,e)}function $b(s,e){s.uniform3uiv(this.addr,e)}function Jb(s,e){s.uniform4uiv(this.addr,e)}function jb(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=fo(Jf):a=$f;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Qb(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ep,r[a])}function eS(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=fo(jf):a=tp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function tS(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Qf,r[a])}function nS(s){switch(s){case 5126:return Fb;case 35664:return Bb;case 35665:return kb;case 35666:return zb;case 35674:return Gb;case 35675:return Hb;case 35676:return Vb;case 5124:case 35670:return Wb;case 35667:case 35671:return Xb;case 35668:case 35672:return Kb;case 35669:case 35673:return qb;case 5125:return Yb;case 36294:return Zb;case 36295:return $b;case 36296:return Jb;case 35678:case 36198:case 36298:case 36306:case 35682:return jb;case 35679:case 36299:case 36307:return Qb;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return tS}}class iS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ob(t.type)}}class sS{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nS(t.type)}}class rS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const il=/(\w+)(\])?(\[|\.)?/g;function Vh(s,e){s.seq.push(e),s.map[e.id]=e}function aS(s,e,t){const n=s.name,i=n.length;for(il.lastIndex=0;;){const r=il.exec(n),a=il.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Vh(t,l===void 0?new iS(o,s,e):new sS(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new rS(o),Vh(t,h)),t=h}}}class Da{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);aS(o,c,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Wh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const oS=37297;let lS=0;function cS(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Xh=new Ze;function uS(s){nt._getMatrix(Xh,nt.workingColorSpace,s);const e=`mat3( ${Xh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(s)){case Xa:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Kh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+cS(s.getShaderSource(e),o)}else return r}function hS(s,e){const t=uS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const dS={[Dc]:"Linear",[Nc]:"Reinhard",[Oc]:"Cineon",[Fc]:"ACESFilmic",[kc]:"AgX",[zc]:"Neutral",[Bc]:"Custom"};function fS(s,e){const t=dS[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const va=new P;function pS(){nt.getLuminanceCoefficients(va);const s=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function gS(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _S(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function or(s){return s!==""}function qh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vS=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(s){return s.replace(vS,xS)}function xS(s,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gc(t)}const bS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(s){return s.replace(bS,SS)}function SS(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $h(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const yS={[Ra]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function MS(s){return yS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const wS={[br]:"ENVMAP_MODE_REFRACTION"};function TS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":wS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ES={[ef]:"ENVMAP_BLENDING_MULTIPLY",[Om]:"ENVMAP_BLENDING_MIX",[Fm]:"ENVMAP_BLENDING_ADD"};function AS(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ES[s.combine]||"ENVMAP_BLENDING_NONE"}function RS(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=MS(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=TS(t),h=AS(t),d=mS(t),f=gS(r),p=i.createProgram();let _,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(or).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(or).join(`
`),m.length>0&&(m+=`
`)):(_=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),m=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?je.tonemapping_pars_fragment:"",t.toneMapping!==ri?fS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,hS("linearToOutputTexel",t.outputColorSpace),pS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=gc(a),a=qh(a,t),a=Yh(a,t),o=gc(o),o=qh(o,t),o=Yh(o,t),a=Zh(a),o=Zh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+_+a,b=g+m+o,x=Wh(i,i.VERTEX_SHADER,y),w=Wh(i,i.FRAGMENT_SHADER,b);i.attachShader(p,x),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function M(A){if(s.debug.checkShaderErrors){const C=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(x)||"",F=i.getShaderInfoLog(w)||"",L=C.trim(),B=D.trim(),W=F.trim();let k=!0,ee=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,x,w);else{const K=Kh(i,x,"vertex"),J=Kh(i,w,"fragment");He("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+K+`
`+J)}else L!==""?De("WebGLProgram: Program Info Log:",L):(B===""||W==="")&&(ee=!1);ee&&(A.diagnostics={runnable:k,programLog:L,vertexShader:{log:B,prefix:_},fragmentShader:{log:W,prefix:m}})}i.deleteShader(x),i.deleteShader(w),v=new Da(i,p),S=_S(i,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(p,oS)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=w,this}let CS=0;class LS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new PS(e),t.set(e,n)),n}}class PS{constructor(e){this.id=CS++,this.code=e,this.usedTimes=0}}function US(s){return s===Xi||s===Va||s===Wa}function IS(s,e,t,n,i,r){const a=new Jc,o=new LS,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,U,A,C,D){const F=A.fog,L=C.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||B,W),ee=d[v.type];let K=n.precision;v.precision!==null&&(K=n.getMaxPrecision(v.precision),K!==v.precision&&De("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));const J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=J!==void 0?J.length:0;let Ee=0;L.morphAttributes.position!==void 0&&(Ee=1),L.morphAttributes.normal!==void 0&&(Ee=2),L.morphAttributes.color!==void 0&&(Ee=3);let Fe,z,se,Te;if(ee){const Se=Gn[ee];Fe=Se.vertexShader,z=Se.fragmentShader}else{Fe=v.vertexShader,z=v.fragmentShader;const Se=o.getVertexShaderStage(v),pt=o.getFragmentShaderStage(v);o.update(v,Se,pt),se=Se.id,Te=pt.id}const Ne=s.getRenderTarget(),be=s.state.buffers.depth.getReversed(),ke=C.isInstancedMesh===!0,Mt=C.isBatchedMesh===!0,Ge=!!v.map,Qe=!!v.matcap,it=!!k,Q=it&&k.isPMREMTexture===!0,ue=!!v.aoMap,oe=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,Ye=!!v.displacementMap,Ie=!!v.emissiveMap,st=!!v.metalnessMap,at=!!v.roughnessMap,ut=v.anisotropy>0,O=v.clearcoat>0,Nt=v.diffuseRoughness>0,tt=v.dispersion>0,vt=v.retroreflectivity>0,pe=v.iridescence>0,Ut=v.sheen>0,ze=v.transmission>0,We=ut&&!!v.anisotropyMap,R=O&&!!v.clearcoatMap,T=O&&!!v.clearcoatNormalMap,H=O&&!!v.clearcoatRoughnessMap,ne=Nt&&!!v.diffuseRoughnessMap,j=pe&&!!v.iridescenceMap,le=pe&&!!v.iridescenceThicknessMap,me=Ut&&!!v.sheenColorMap,Y=Ut&&!!v.sheenRoughnessMap,Z=!!v.specularMap,he=!!v.specularColorMap,I=!!v.specularIntensityMap,$=ze&&!!v.transmissionMap,q=ze&&!!v.thicknessMap,de=!!v.gradientMap,re=!!v.alphaMap,ce=v.alphaTest>0,Oe=!!v.alphaHash,Je=!!v.extensions;let ie=ri;v.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ie=s.toneMapping);const Be=Q?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,$e={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:z,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:Te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:Mt,batchingColor:Mt&&C._colorsTexture!==null,instancing:ke,instancingColor:ke&&C.instanceColor!==null,instancingMorph:ke&&C.morphTexture!==null,outputColorSpace:Ne===null?s.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ge,matcap:Qe,envMap:it,envMapMode:it&&k.mapping,envMapPMREM:Q,envMapMaxLod:Q?Be.length-1:null,envMapSize:Q?Be[0].width:null,aoMap:ue,lightMap:oe,bumpMap:Ae,normalMap:_e,displacementMap:Ye,emissiveMap:Ie,normalMapObjectSpace:_e&&v.normalMapType===Hm,normalMapTangentSpace:_e&&v.normalMapType===cc,packedNormalMap:_e&&v.normalMapType===cc&&US(v.normalMap.format),metalnessMap:st,roughnessMap:at,anisotropy:ut,anisotropyMap:We,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:Nt,diffuseRoughnessMap:ne,dispersion:tt,retroreflection:vt,iridescence:pe,iridescenceMap:j,iridescenceThicknessMap:le,sheen:Ut,sheenColorMap:me,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:he,specularIntensityMap:I,transmission:ze,transmissionMap:$,thicknessMap:q,gradientMap:de,opaque:v.transparent===!1&&v.blending===ur&&v.alphaToCoverage===!1,alphaMap:re,alphaTest:ce,alphaHash:Oe,combine:v.combine,mapUv:Ge&&f(v.map.channel),aoMapUv:ue&&f(v.aoMap.channel),lightMapUv:oe&&f(v.lightMap.channel),bumpMapUv:Ae&&f(v.bumpMap.channel),normalMapUv:_e&&f(v.normalMap.channel),displacementMapUv:Ye&&f(v.displacementMap.channel),emissiveMapUv:Ie&&f(v.emissiveMap.channel),metalnessMapUv:st&&f(v.metalnessMap.channel),roughnessMapUv:at&&f(v.roughnessMap.channel),anisotropyMapUv:We&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:he&&f(v.specularColorMap.channel),specularIntensityMapUv:I&&f(v.specularIntensityMap.channel),transmissionMapUv:$&&f(v.transmissionMap.channel),thicknessMapUv:q&&f(v.thicknessMap.channel),alphaMapUv:re&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_e||ut),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Ge||re),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ge&&v.map.isVideoTexture===!0&&nt.getTransfer(v.map.colorSpace)===ft,decodeVideoTextureEmissive:Ie&&v.emissiveMap.isVideoTexture===!0&&nt.getTransfer(v.emissiveMap.colorSpace)===ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dn,flipSided:v.side===cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&v.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function _(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const U in v.defines)S.push(U),S.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){const S=d[v.type];let U;if(S){const A=Gn[S];U=nu.clone(A.uniforms)}else U=v.uniforms;return U}function b(v,S){let U=u.get(S);return U!==void 0?++U.usedTimes:(U=new RS(s,S,v,i),l.push(U),u.set(S,U)),U}function x(v){if(--v.usedTimes===0){const S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:w,programs:l,dispose:M}}function DS(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function NS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Jh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function jh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,g){let y=s[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},s[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function c(d,f,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);const b=o(d,f,p,_,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function l(d,f,p,_,m,g){const y=o(d,f,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||NS),n.length>1&&n.sort(f||Jh),i.length>1&&i.sort(f||Jh)}function h(){for(let d=e,f=s.length;d<f;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:h,sort:u}}function OS(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new jh,s.set(n,[a])):i>=r.length?(a=new jh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function FS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Me};break;case"SpotLight":t={position:new P,direction:new P,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function BS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let kS=0;function zS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function GS(s){const e=new FS,t=BS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,r=new Ve,a=new Ve;function o(l){let u=0,h=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,y=0,b=0,x=0,w=0,M=0,v=0,S=0,U=0,A=0;l.sort(zS);for(let D=0,F=l.length;D<F;D++){const L=l[D],B=L.color,W=L.intensity,k=L.distance;let ee=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Xi?ee=L.shadow.map.texture:ee=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*W,h+=B.g*W,d+=B.b*W;else if(L.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(L.sh.coefficients[K],W);A++}else if(L.isSunLight){const K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,te=t.get(L);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=ee;const Ee=J.getViewportCount();for(let Fe=0;Fe<Ee;Fe++)n.sunShadowMatrix[_+Fe]=J.getMatrix(Fe),n.sunShadowCascade[_+Fe]=J._cascadeData[Fe];_+=Ee,p++}n.sun[f]=K,f++}else if(L.isDirectionalLight){const K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,te=t.get(L);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=K,m++}else if(L.isSpotLight){const K=e.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(B).multiplyScalar(W),K.distance=k,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[y]=K;const J=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,J.updateMatrices(L),L.castShadow&&U++),n.spotLightMatrix[y]=J.matrix,L.castShadow){const te=t.get(L);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.spotShadow[y]=te,n.spotShadowMap[y]=ee,v++}y++}else if(L.isRectAreaLight){const K=e.get(L);K.color.copy(B).multiplyScalar(W),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=K,b++}else if(L.isPointLight){const K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){const J=L.shadow,te=t.get(L);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=K,g++}else if(L.isHemisphereLight){const K=e.get(L);K.skyColor.copy(L.color).multiplyScalar(W),K.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[x]=K,x++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==b||C.hemiLength!==x||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==S||C.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=A,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=b,C.hemiLength=x,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=S,C.numLightProbes=A,n.version=kS++)}function c(l,u){let h=0,d=0,f=0,p=0,_=0,m=0;const g=u.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){const x=l[y];if(x.isSunLight){const w=n.sun[h];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),h++}else if(x.isDirectionalLight){const w=n.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(x.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Qh(s){const e=new GS(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),i.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function HS(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Qh(s),e.set(i,[o])):r>=a.length?(o=new Qh(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const VS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,XS=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],KS=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],ed=new Ve,$s=new P,sl=new P;function qS(s,e,t){let n=new Ar;const i=new ae,r=new ae,a=new St,o=new E0,c=new A0,l={},u=t.maxTextureSize,h={[Ei]:cn,[cn]:Ei,[dn]:dn},d=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:VS,fragmentShader:WS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Et;p.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new wt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let g=this.type;this.render=function(M,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===_m&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ra);const U=s.getRenderTarget(),A=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Hi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=g!==this.type;F&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=M.length;L<B;L++){const W=M[L],k=W.shadow;if(k===void 0){De("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const ee=k.getFrameExtents();i.multiply(ee),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ee.x),i.x=r.x*ee.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ee.y),i.y=r.y*ee.y,k.mapSize.y=r.y));const K=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ir){if(W.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Un(i.x,i.y,{format:Xi,type:In,minFilter:qt,magFilter:qt,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new Ps(i.x,i.y,Sn),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=Ai,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=zt,k.map.depthTexture.magFilter=zt}else W.isPointLight?(k.map=new lu(i.x),k.map.depthTexture=new Rf(i.x,Kn)):(k.map=new Un(i.x,i.y),k.map.depthTexture=new Ps(i.x,i.y,Kn)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=Ai,this.type===Ra?(k.map.depthTexture.compareFunction=K?ff:df,k.map.depthTexture.minFilter=qt,k.map.depthTexture.magFilter=qt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=zt,k.map.depthTexture.magFilter=zt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);const J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,S);const te=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let Ee=0;Ee<J;Ee++){const Fe=k.getCamera(Ee);if(W.isPointLight){const z=k.camera,se=k.matrix,Te=W.distance||z.far;Te!==z.far&&(z.far=Te,z.updateProjectionMatrix()),$s.setFromMatrixPosition(W.matrixWorld),z.position.copy($s),sl.copy(z.position),sl.add(XS[Ee]),z.up.copy(KS[Ee]),z.lookAt(sl),z.updateMatrixWorld(),se.makeTranslation(-$s.x,-$s.y,-$s.z),ed.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ed,z.coordinateSystem,z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,Ee),s.clear();else{Ee===0&&(s.setRenderTarget(k.map),s.clear());const z=k.getViewport(Ee);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),D.viewport(a)}n=k.getFrustum(Ee),x(v,S,Fe,W,te,this.type)}k.isPointLightShadow!==!0&&this.type===ir&&y(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(U,A,C)};function y(M,v){const S=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Un(i.x,i.y,{format:Xi,type:In}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(v,null,S,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(v,null,S,f,_,null)}function b(M,v,S,U){let A=null;const C=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)A=C;else if(A=S.isPointLight===!0?c:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const D=A.uuid,F=v.uuid;let L=l[D];L===void 0&&(L={},l[D]=L);let B=L[F];B===void 0&&(B=A.clone(),L[F]=B,v.addEventListener("dispose",w)),A=B}if(A.visible=v.visible,A.wireframe=v.wireframe,U===ir?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:h[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=s.properties.get(A);D.light=S}return A}function x(M,v,S,U,A,C){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===ir)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const L=e.update(M),B=M.material;if(Array.isArray(B)){const W=L.groups;for(let k=0,ee=W.length;k<ee;k++){const K=W[k],J=B[K.materialIndex];if(J&&J.visible){const te=b(M,J,U,C);M.onBeforeShadow(s,M,v,S,L,te,K),s.renderBufferDirect(S,null,L,te,M,K),M.onAfterShadow(s,M,v,S,L,te,K)}}}else if(B.visible){const W=b(M,B,U,C);M.onBeforeShadow(s,M,v,S,L,W,null),s.renderBufferDirect(S,null,L,W,M,null),M.onAfterShadow(s,M,v,S,L,W,null)}}const F=M.children;for(let L=0,B=F.length;L<B;L++)x(F[L],v,S,U,A,C)}function w(M){M.target.removeEventListener("dispose",w);for(const S in l){const U=l[S],A=M.target.uuid;A in U&&(U[A].dispose(),delete U[A])}}}function YS(s,e){function t(){let I=!1;const $=new St;let q=null;const de=new St(0,0,0,0);return{setMask:function(re){q!==re&&!I&&(s.colorMask(re,re,re,re),q=re)},setLocked:function(re){I=re},setClear:function(re,ce,Oe,Je,ie){ie===!0&&(re*=Je,ce*=Je,Oe*=Je),$.set(re,ce,Oe,Je),de.equals($)===!1&&(s.clearColor(re,ce,Oe,Je),de.copy($))},reset:function(){I=!1,q=null,de.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,q=null,de=null,re=null;return{setReversed:function(ce){if($!==ce){const Oe=e.get("EXT_clip_control");ce?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),$=ce;const Je=re;re=null,this.setClear(Je)}},getReversed:function(){return $},setTest:function(ce){ce?be(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(ce){q!==ce&&!I&&(s.depthMask(ce),q=ce)},setFunc:function(ce){if($&&(ce=eg[ce]),de!==ce){switch(ce){case Tl:s.depthFunc(s.NEVER);break;case El:s.depthFunc(s.ALWAYS);break;case Al:s.depthFunc(s.LESS);break;case Ts:s.depthFunc(s.LEQUAL);break;case Rl:s.depthFunc(s.EQUAL);break;case Cl:s.depthFunc(s.GEQUAL);break;case Ll:s.depthFunc(s.GREATER);break;case Pl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=ce}},setLocked:function(ce){I=ce},setClear:function(ce){re!==ce&&(re=ce,$&&(ce=1-ce),s.clearDepth(ce))},reset:function(){I=!1,q=null,de=null,re=null,$=!1}}}function i(){let I=!1,$=null,q=null,de=null,re=null,ce=null,Oe=null,Je=null,ie=null;return{setTest:function(Be){I||(Be?be(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(Be){$!==Be&&!I&&(s.stencilMask(Be),$=Be)},setFunc:function(Be,$e,Se){(q!==Be||de!==$e||re!==Se)&&(s.stencilFunc(Be,$e,Se),q=Be,de=$e,re=Se)},setOp:function(Be,$e,Se){(ce!==Be||Oe!==$e||Je!==Se)&&(s.stencilOp(Be,$e,Se),ce=Be,Oe=$e,Je=Se)},setLocked:function(Be){I=Be},setClear:function(Be){ie!==Be&&(s.clearStencil(Be),ie=Be)},reset:function(){I=!1,$=null,q=null,de=null,re=null,ce=null,Oe=null,Je=null,ie=null}}}const r=new t,a=new n,o=new i;let c={};const l=new WeakMap;let u={},h={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,b=null,x=null,w=null,M=null,v=null,S=new Me(0,0,0),U=0,A=!1,C=null,D=null,F=null,L=null,B=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ee=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=ee>=1):K.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=ee>=2);let J=null,te={};const Ee=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),z=new St().fromArray(Ee),se=new St().fromArray(Fe);function Te(I,$,q,de){const re=new Uint8Array(4),ce=s.createTexture();s.bindTexture(I,ce),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<q;Oe++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,re):s.texImage2D($+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,re);return ce}const Ne={};Ne[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),Ne[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ne[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(s.DEPTH_TEST),a.setFunc(Ts),Ae(!1),_e(Au),be(s.CULL_FACE),ue(Hi);function be(I){u[I]!==!0&&(s.enable(I),u[I]=!0)}function ke(I){u[I]!==!1&&(s.disable(I),u[I]=!1)}function Mt(I,$){return d[I]!==$?(s.bindFramebuffer(I,$),d[I]=$,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=$),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=$),!0):!1}function Ge(I,$){let q=p,de=!1;if(I){q=f.get($),q===void 0&&(q=[],f.set($,q));const re=I.textures;if(q.length!==re.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ce=0,Oe=re.length;ce<Oe;ce++)q[ce]=s.COLOR_ATTACHMENT0+ce;q.length=re.length,de=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,de=!0);de&&s.drawBuffers(q)}function Qe(I){return _!==I?(s.useProgram(I),_=I,!0):!1}const it={[gs]:s.FUNC_ADD,[xm]:s.FUNC_SUBTRACT,[bm]:s.FUNC_REVERSE_SUBTRACT};it[Sm]=s.MIN,it[ym]=s.MAX;const Q={[Mm]:s.ZERO,[wm]:s.ONE,[Tm]:s.SRC_COLOR,[jd]:s.SRC_ALPHA,[Pm]:s.SRC_ALPHA_SATURATE,[Cm]:s.DST_COLOR,[Am]:s.DST_ALPHA,[Em]:s.ONE_MINUS_SRC_COLOR,[Qd]:s.ONE_MINUS_SRC_ALPHA,[Lm]:s.ONE_MINUS_DST_COLOR,[Rm]:s.ONE_MINUS_DST_ALPHA,[Um]:s.CONSTANT_COLOR,[Im]:s.ONE_MINUS_CONSTANT_COLOR,[Dm]:s.CONSTANT_ALPHA,[Nm]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(I,$,q,de,re,ce,Oe,Je,ie,Be){if(I===Hi){m===!0&&(ke(s.BLEND),m=!1);return}if(m===!1&&(be(s.BLEND),m=!0),I!==vm){if(I!==g||Be!==A){if((y!==gs||w!==gs)&&(s.blendEquation(s.FUNC_ADD),y=gs,w=gs),Be)switch(I){case ur:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wi:s.blendFunc(s.ONE,s.ONE);break;case Ru:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:He("WebGLState: Invalid blending: ",I);break}else switch(I){case ur:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ru:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",I);break}b=null,x=null,M=null,v=null,S.set(0,0,0),U=0,g=I,A=Be}return}re=re||$,ce=ce||q,Oe=Oe||de,($!==y||re!==w)&&(s.blendEquationSeparate(it[$],it[re]),y=$,w=re),(q!==b||de!==x||ce!==M||Oe!==v)&&(s.blendFuncSeparate(Q[q],Q[de],Q[ce],Q[Oe]),b=q,x=de,M=ce,v=Oe),(Je.equals(S)===!1||ie!==U)&&(s.blendColor(Je.r,Je.g,Je.b,ie),S.copy(Je),U=ie),g=I,A=!1}function oe(I,$){I.side===dn?ke(s.CULL_FACE):be(s.CULL_FACE);let q=I.side===cn;$&&(q=!q),Ae(q),I.blending===ur&&I.transparent===!1?ue(Hi):ue(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const de=I.stencilWrite;o.setTest(de),de&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ie(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?be(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(I){C!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),C=I)}function _e(I){I!==mm?(be(s.CULL_FACE),I!==D&&(I===Au?s.cullFace(s.BACK):I===gm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),D=I}function Ye(I){I!==F&&(k&&s.lineWidth(I),F=I)}function Ie(I,$,q){I?(be(s.POLYGON_OFFSET_FILL),(L!==$||B!==q)&&(L=$,B=q,a.getReversed()&&($=-$,q=-q),s.polygonOffset($,q))):ke(s.POLYGON_OFFSET_FILL)}function st(I){I?be(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function at(I){I===void 0&&(I=s.TEXTURE0+W-1),J!==I&&(s.activeTexture(I),J=I)}function ut(I,$,q){q===void 0&&(J===null?q=s.TEXTURE0+W-1:q=J);let de=te[q];de===void 0&&(de={type:void 0,texture:void 0},te[q]=de),(de.type!==I||de.texture!==$)&&(J!==q&&(s.activeTexture(q),J=q),s.bindTexture(I,$||Ne[I]),de.type=I,de.texture=$)}function O(){const I=te[J];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Nt(){try{s.compressedTexImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function tt(){try{s.compressedTexImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function vt(){try{s.texSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function pe(){try{s.texSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function ze(){try{s.compressedTexSubImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function We(){try{s.texStorage2D(...arguments)}catch(I){He("WebGLState:",I)}}function R(){try{s.texStorage3D(...arguments)}catch(I){He("WebGLState:",I)}}function T(){try{s.texImage2D(...arguments)}catch(I){He("WebGLState:",I)}}function H(){try{s.texImage3D(...arguments)}catch(I){He("WebGLState:",I)}}function ne(I){return h[I]!==void 0?h[I]:s.getParameter(I)}function j(I,$){h[I]!==$&&(s.pixelStorei(I,$),h[I]=$)}function le(I){z.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),z.copy(I))}function me(I){se.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),se.copy(I))}function Y(I,$){let q=l.get($);q===void 0&&(q=new WeakMap,l.set($,q));let de=q.get(I);de===void 0&&(de=s.getUniformBlockIndex($,I.name),s.uniformBlockBinding($,de,de),q.set(I,de))}function Z(I,$,q){const re=l.get($).get(I);c[re]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,re,q),c[re]=q)}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,te={},d={},c={},f=new WeakMap,p=[],_=null,m=!1,g=null,y=null,b=null,x=null,w=null,M=null,v=null,S=new Me(0,0,0),U=0,A=!1,C=null,D=null,F=null,L=null,B=null,z.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:ke,bindFramebuffer:Mt,drawBuffers:Ge,useProgram:Qe,setBlending:ue,setMaterial:oe,setFlipSided:Ae,setCullFace:_e,setLineWidth:Ye,setPolygonOffset:Ie,setScissorTest:st,activeTexture:at,bindTexture:ut,unbindTexture:O,compressedTexImage2D:Nt,compressedTexImage3D:tt,texImage2D:T,texImage3D:H,pixelStorei:j,getParameter:ne,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:We,texStorage3D:R,texSubImage2D:vt,texSubImage3D:pe,compressedTexSubImage2D:Ut,compressedTexSubImage3D:ze,scissor:le,viewport:me,reset:he}}function ZS(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,u=new WeakMap,h=new Set;let d;const f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):Tr("canvas")}function y(R,T,H){let ne=1;const j=We(R);if((j.width>H||j.height>H)&&(ne=H/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const le=Math.floor(ne*j.width),me=Math.floor(ne*j.height);d===void 0&&(d=g(le,me));const Y=T?g(le,me):d;return Y.width=le,Y.height=me,Y.getContext("2d").drawImage(R,0,0,le,me),De("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+me+")."),Y}else return"data"in R&&De("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function b(R){return R.generateMipmaps}function x(R){s.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,T,H,ne,j,le=!1){if(R!==null){if(s[R]!==void 0)return s[R];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;ne&&(me=e.get("EXT_texture_norm16"),me||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===s.RED&&(H===s.FLOAT&&(Y=s.R32F),H===s.HALF_FLOAT&&(Y=s.R16F),H===s.UNSIGNED_BYTE&&(Y=s.R8),H===s.UNSIGNED_SHORT&&me&&(Y=me.R16_EXT),H===s.SHORT&&me&&(Y=me.R16_SNORM_EXT)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.R8UI),H===s.UNSIGNED_SHORT&&(Y=s.R16UI),H===s.UNSIGNED_INT&&(Y=s.R32UI),H===s.BYTE&&(Y=s.R8I),H===s.SHORT&&(Y=s.R16I),H===s.INT&&(Y=s.R32I)),T===s.RG&&(H===s.FLOAT&&(Y=s.RG32F),H===s.HALF_FLOAT&&(Y=s.RG16F),H===s.UNSIGNED_BYTE&&(Y=s.RG8),H===s.UNSIGNED_SHORT&&me&&(Y=me.RG16_EXT),H===s.SHORT&&me&&(Y=me.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RG8UI),H===s.UNSIGNED_SHORT&&(Y=s.RG16UI),H===s.UNSIGNED_INT&&(Y=s.RG32UI),H===s.BYTE&&(Y=s.RG8I),H===s.SHORT&&(Y=s.RG16I),H===s.INT&&(Y=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),H===s.UNSIGNED_INT&&(Y=s.RGB32UI),H===s.BYTE&&(Y=s.RGB8I),H===s.SHORT&&(Y=s.RGB16I),H===s.INT&&(Y=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),H===s.UNSIGNED_INT&&(Y=s.RGBA32UI),H===s.BYTE&&(Y=s.RGBA8I),H===s.SHORT&&(Y=s.RGBA16I),H===s.INT&&(Y=s.RGBA32I)),T===s.RGB&&(H===s.UNSIGNED_SHORT&&me&&(Y=me.RGB16_EXT),H===s.SHORT&&me&&(Y=me.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),T===s.RGBA){const Z=le?Xa:nt.getTransfer(j);H===s.FLOAT&&(Y=s.RGBA32F),H===s.HALF_FLOAT&&(Y=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Y=Z===ft?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&me&&(Y=me.RGBA16_EXT),H===s.SHORT&&me&&(Y=me.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(R,T){let H;return R?T===null||T===Kn||T===Rs?H=s.DEPTH24_STENCIL8:T===Sn?H=s.DEPTH32F_STENCIL8:T===Sr&&(H=s.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kn||T===Rs?H=s.DEPTH_COMPONENT24:T===Sn?H=s.DEPTH_COMPONENT32F:T===Sr&&(H=s.DEPTH_COMPONENT16),H}function S(R,T){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==zt&&R.minFilter!==qt?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function U(R){const T=new WeakRef(R);n.get(R).__ref=T,p.add(T),_.register(R,T,T)}function A(R){const T=n.get(R).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function C(R){F(R.target)}function D(R){L(R.target)}function F(R){R.removeEventListener("dispose",C),A(R),W(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function L(R){R.removeEventListener("dispose",D),A(R),ee(R)}function B(){for(const R of p){const T=R.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):F(T))}p.clear(),h.clear()}function W(R){const T=n.get(R);if(T.__webglInit===void 0)return;const H=R.source,ne=f.get(H);if(ne){const j=ne[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(R),Object.keys(ne).length===0&&f.delete(H)}n.remove(R)}function k(R){const T=n.get(R);s.deleteTexture(T.__webglTexture);const H=R.source,ne=f.get(H);delete ne[T.__cacheKey],a.memory.textures--}function ee(R){const T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();const H=R.depthTexture;if(H&&H.renderTarget===R&&F(H),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let le=0;le<T.__webglFramebuffer[j].length;le++)s.deleteFramebuffer(T.__webglFramebuffer[j][le]);else s.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)s.deleteFramebuffer(T.__webglFramebuffer[j]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ne=R.textures;for(let j=0,le=ne.length;j<le;j++){const me=n.get(ne[j]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ne[j])}n.remove(R)}let K=0;function J(){K=0}function te(){return K}function Ee(R){K=R}function Fe(){const R=K;return R>=i.maxTextures&&De("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),K+=1,R}function z(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function se(R,T){const H=n.get(R);if(R.isVideoTexture&&Ut(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const ne=R.image;if(ne===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(H,R,T);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function Te(R,T){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){oe(H,R,T);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function Ne(R,T){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){oe(H,R,T);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function be(R,T){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Ae(H,R,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}const ke={[As]:s.REPEAT,[Hn]:s.CLAMP_TO_EDGE,[Ha]:s.MIRRORED_REPEAT},Mt={[zt]:s.NEAREST,[nf]:s.NEAREST_MIPMAP_NEAREST,[sr]:s.NEAREST_MIPMAP_LINEAR,[qt]:s.LINEAR,[Ca]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},Ge={[Xm]:s.NEVER,[pf]:s.ALWAYS,[Km]:s.LESS,[df]:s.LEQUAL,[qm]:s.EQUAL,[ff]:s.GEQUAL,[Ym]:s.GREATER,[Zm]:s.NOTEQUAL};function Qe(R,T){if(T.type===Sn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===qt||T.magFilter===Ca||T.magFilter===sr||T.magFilter===Cn||T.minFilter===qt||T.minFilter===Ca||T.minFilter===sr||T.minFilter===Cn)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ke[T.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ke[T.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ke[T.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Mt[T.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Mt[T.minFilter]),T.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zt||T.minFilter!==sr&&T.minFilter!==Cn||T.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function it(R,T){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",C),U(T));const ne=T.source;let j=f.get(ne);j===void 0&&(j={},f.set(ne,j));const le=z(T);if(le!==R.__cacheKey){j[le]===void 0&&(j[le]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[le].usedTimes++;const me=j[R.__cacheKey];me!==void 0&&(j[R.__cacheKey].usedTimes--,me.usedTimes===0&&k(T)),R.__cacheKey=le,R.__webglTexture=j[le].texture}return H}function Q(R,T,H){return Math.floor(Math.floor(R/H)/T)}function ue(R,T,H,ne){const le=R.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,ne,T.data);else{le.sort((I,$)=>I.start-$.start);let me=0;for(let I=1;I<le.length;I++){const $=le[me],q=le[I],de=$.start+$.count,re=Q(q.start,T.width,4),ce=Q($.start,T.width,4);q.start<=de+1&&re===ce&&Q(q.start+q.count-1,T.width,4)===re?$.count=Math.max($.count,q.start+q.count-$.start):(++me,le[me]=q)}le.length=me+1;const Y=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),he=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let I=0,$=le.length;I<$;I++){const q=le[I],de=Math.floor(q.start/4),re=Math.ceil(q.count/4),ce=de%T.width,Oe=Math.floor(de/T.width),Je=re,ie=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(s.TEXTURE_2D,0,ce,Oe,Je,ie,H,ne,T.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Y),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,he)}}function oe(R,T,H){let ne=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=s.TEXTURE_3D);const j=it(R,T),le=T.source;t.bindTexture(ne,R.__webglTexture,s.TEXTURE0+H);const me=n.get(le);if(le.version!==me.__version||j===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ie=nt.getPrimaries(nt.workingColorSpace),Be=T.colorSpace===Si?null:nt.getPrimaries(T.colorSpace),$e=T.colorSpace===Si||ie===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=y(T.image,!1,i.maxTextureSize);Z=ze(T,Z);const he=r.convert(T.format,T.colorSpace),I=r.convert(T.type);let $=M(T.internalFormat,he,I,T.normalized,T.colorSpace,T.isVideoTexture);Qe(ne,T);let q;const de=T.mipmaps,re=T.isVideoTexture!==!0,ce=me.__version===void 0||j===!0,Oe=le.dataReady,Je=S(T,Z);if(T.isDepthTexture)$=v(T.format===Mi,T.type),ce&&(re?t.texStorage2D(s.TEXTURE_2D,1,$,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,$,Z.width,Z.height,0,he,I,null));else if(T.isDataTexture)if(de.length>0){re&&ce&&t.texStorage2D(s.TEXTURE_2D,Je,$,de[0].width,de[0].height);for(let ie=0,Be=de.length;ie<Be;ie++)q=de[ie],re?Oe&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,q.width,q.height,he,I,q.data):t.texImage2D(s.TEXTURE_2D,ie,$,q.width,q.height,0,he,I,q.data);T.generateMipmaps=!1}else re?(ce&&t.texStorage2D(s.TEXTURE_2D,Je,$,Z.width,Z.height),Oe&&ue(T,Z,he,I)):t.texImage2D(s.TEXTURE_2D,0,$,Z.width,Z.height,0,he,I,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){re&&ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,$,de[0].width,de[0].height,Z.depth);for(let ie=0,Be=de.length;ie<Be;ie++)if(q=de[ie],T.format!==mn)if(he!==null)if(re){if(Oe)if(T.layerUpdates.size>0){const $e=Ih(q.width,q.height,T.format,T.type);for(const Se of T.layerUpdates){const pt=q.data.subarray(Se*$e/q.data.BYTES_PER_ELEMENT,(Se+1)*$e/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,Se,q.width,q.height,1,he,pt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,Z.depth,he,q.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ie,$,q.width,q.height,Z.depth,0,q.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Oe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,Z.depth,he,I,q.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ie,$,q.width,q.height,Z.depth,0,he,I,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{re&&ce&&t.texStorage2D(s.TEXTURE_2D,Je,$,de[0].width,de[0].height);for(let ie=0,Be=de.length;ie<Be;ie++)q=de[ie],T.format!==mn?he!==null?re?Oe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ie,0,0,q.width,q.height,he,q.data):t.compressedTexImage2D(s.TEXTURE_2D,ie,$,q.width,q.height,0,q.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Oe&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,q.width,q.height,he,I,q.data):t.texImage2D(s.TEXTURE_2D,ie,$,q.width,q.height,0,he,I,q.data)}else if(T.isDataArrayTexture)if(re){if(ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,$,Z.width,Z.height,Z.depth),Oe)if(T.layerUpdates.size>0){const ie=Ih(Z.width,Z.height,T.format,T.type);for(const Be of T.layerUpdates){const $e=Z.data.subarray(Be*ie/Z.data.BYTES_PER_ELEMENT,(Be+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Be,Z.width,Z.height,1,he,I,$e)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,he,I,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,he,I,Z.data);else if(T.isData3DTexture)re?(ce&&t.texStorage3D(s.TEXTURE_3D,Je,$,Z.width,Z.height,Z.depth),Oe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,he,I,Z.data)):t.texImage3D(s.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,he,I,Z.data);else if(T.isFramebufferTexture){if(ce)if(re)t.texStorage2D(s.TEXTURE_2D,Je,$,Z.width,Z.height);else{let ie=Z.width,Be=Z.height;for(let $e=0;$e<Je;$e++)t.texImage2D(s.TEXTURE_2D,$e,$,ie,Be,0,he,I,null),ie>>=1,Be>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const ie=s.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),Z.parentNode!==ie){ie.appendChild(Z),h.add(T),ie.onpaint=Be=>{const $e=Be.changedElements;for(const Se of h)$e.includes(Se.image)&&(Se.needsUpdate=!0)},ie.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{const $e=s.RGBA,Se=s.RGBA,pt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,$e,Se,pt,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(de.length>0){if(re&&ce){const ie=We(de[0]);t.texStorage2D(s.TEXTURE_2D,Je,$,ie.width,ie.height)}for(let ie=0,Be=de.length;ie<Be;ie++)q=de[ie],re?Oe&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,he,I,q):t.texImage2D(s.TEXTURE_2D,ie,$,he,I,q);T.generateMipmaps=!1}else if(re){if(ce){const ie=We(Z);t.texStorage2D(s.TEXTURE_2D,Je,$,ie.width,ie.height)}Oe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he,I,Z)}else t.texImage2D(s.TEXTURE_2D,0,$,he,I,Z);b(T)&&T.mipmapsAutoUpdate===!0&&x(ne),me.__version=le.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ae(R,T,H){if(T.image.length!==6)return;const ne=it(R,T),j=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);const le=n.get(j);if(j.version!==le.__version||ne===!0){t.activeTexture(s.TEXTURE0+H);const me=nt.getPrimaries(nt.workingColorSpace),Y=T.colorSpace===Si?null:nt.getPrimaries(T.colorSpace),Z=T.colorSpace===Si||me===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const he=T.isCompressedTexture||T.image[0].isCompressedTexture,I=T.image[0]&&T.image[0].isDataTexture,$=[];for(let Se=0;Se<6;Se++)!he&&!I?$[Se]=y(T.image[Se],!0,i.maxCubemapSize):$[Se]=I?T.image[Se].image:T.image[Se],$[Se]=ze(T,$[Se]);const q=$[0],de=r.convert(T.format,T.colorSpace),re=r.convert(T.type);let ce=M(T.internalFormat,de,re,T.normalized,T.colorSpace);const Oe=T.isVideoTexture!==!0,Je=le.__version===void 0||ne===!0,ie=j.dataReady;let Be=S(T,q);Qe(s.TEXTURE_CUBE_MAP,T);let $e;if(T.isDepthTexture){if(ce=v(T.format===Mi,T.type),Je)if(Oe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ce,q.width,q.height);else for(let Se=0;Se<6;Se++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ce,q.width,q.height,0,de,re,null)}else if(he){Oe&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Be,ce,q.width,q.height);for(let Se=0;Se<6;Se++){$e=$[Se].mipmaps;for(let pt=0;pt<$e.length;pt++){const Vt=$e[pt];T.format!==mn?de!==null?Oe?ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,0,0,Vt.width,Vt.height,de,Vt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,ce,Vt.width,Vt.height,0,Vt.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,0,0,Vt.width,Vt.height,de,re,Vt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt,ce,Vt.width,Vt.height,0,de,re,Vt.data)}}}else{if($e=T.mipmaps,Oe&&Je){$e.length>0&&Be++;const Se=We($[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Be,ce,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(I){Oe?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,$[Se].width,$[Se].height,de,re,$[Se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ce,$[Se].width,$[Se].height,0,de,re,$[Se].data);for(let pt=0;pt<$e.length;pt++){const ci=$e[pt].image[Se].image;Oe?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,0,0,ci.width,ci.height,de,re,ci.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,ce,ci.width,ci.height,0,de,re,ci.data)}}else{Oe?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,de,re,$[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ce,de,re,$[Se]);for(let pt=0;pt<$e.length;pt++){const Vt=$e[pt];Oe?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,0,0,de,re,Vt.image[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,pt+1,ce,de,re,Vt.image[Se])}}}b(T)&&T.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),le.__version=j.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function _e(R,T,H,ne,j,le){const me=r.convert(H.format,H.colorSpace),Y=r.convert(H.type),Z=M(H.internalFormat,me,Y,H.normalized,H.colorSpace),he=n.get(T),I=n.get(H);if(I.__renderTarget=T,!he.__hasExternalTextures){const $=Math.max(1,T.width>>le),q=Math.max(1,T.height>>le);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,le,Z,$,q,T.depth,0,me,Y,null):t.texImage2D(j,le,Z,$,q,0,me,Y,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),pe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,j,I.__webglTexture,0,vt(T)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,j,I.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(R,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),T.depthBuffer){const ne=T.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,le=v(T.stencilBuffer,j),me=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(T),le,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(T),le,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,le,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,R)}else{const ne=T.textures;for(let j=0;j<ne.length;j++){const le=ne[j],me=r.convert(le.format,le.colorSpace),Y=r.convert(le.type),Z=M(le.internalFormat,me,Y,le.normalized,le.colorSpace);pe(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(T),Z,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(T),Z,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Z,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(R,T,H){const ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(T.depthTexture);j.__renderTarget=T;const le=ne?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||le.width!==T.width||le.height!==T.height)&&(le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0),ne?be(T.depthTexture,0):se(T.depthTexture,0);const me=j.__webglTexture,Y=vt(T),Z=ne?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,he=T.depthTexture.format===Mi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ai)pe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,Z,me,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,he,Z,me,0);else if(T.depthTexture.format===Mi)pe(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,Z,me,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,he,Z,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(R){const T=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const ne=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){const j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=ne}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let ne=0;ne<6;ne++)Ie(T.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?Ie(T.__webglFramebuffer[0],R,0):Ie(T.__webglFramebuffer,R,0);else if(H){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=s.createRenderbuffer(),Ye(T.__webglDepthbuffer[ne],R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,le)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ye(T.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function at(R,T,H){const ne=n.get(R);T!==void 0&&_e(ne.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&st(R)}function ut(R){const T=R.texture,H=n.get(R),ne=n.get(T);R.addEventListener("dispose",D),U(R);const j=R.textures,le=R.isWebGLCubeRenderTarget===!0,me=j.length>1;if(me||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=T.version,a.memory.textures++),le){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let Z=0;Z<T.mipmaps.length;Z++)H.__webglFramebuffer[Y][Z]=s.createFramebuffer()}else H.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)H.__webglFramebuffer[Y]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(me)for(let Y=0,Z=j.length;Y<Z;Y++){const he=n.get(j[Y]);he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&pe(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){const Z=j[Y];H.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);const he=r.convert(Z.format,Z.colorSpace),I=r.convert(Z.type),$=M(Z.internalFormat,he,I,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),q=vt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,$,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ye(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),Qe(s.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)_e(H.__webglFramebuffer[Y][Z],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else _e(H.__webglFramebuffer[Y],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(T)?x(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Y=0,Z=j.length;Y<Z;Y++){const he=j[Y],I=n.get(he);let $=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,I.__webglTexture),Qe($,he),_e(H.__webglFramebuffer,R,he,s.COLOR_ATTACHMENT0+Y,$,0),b(he)&&x($)}t.unbindTexture()}else{let Y=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Y,ne.__webglTexture),Qe(Y,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)_e(H.__webglFramebuffer[Z],R,T,s.COLOR_ATTACHMENT0,Y,Z);else _e(H.__webglFramebuffer,R,T,s.COLOR_ATTACHMENT0,Y,0);b(T)?x(Y):T.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&st(R)}function O(R){const T=R.textures;for(let H=0,ne=T.length;H<ne;H++){const j=T[H];if(b(j)&&j.mipmapsAutoUpdate===!0){const le=w(R),me=n.get(j).__webglTexture;t.bindTexture(le,me),x(le),t.unbindTexture()}}}const Nt=[];function tt(R){if(R.samples>0){if(pe(R)===!1){const T=R.textures,H=R.width,ne=R.height;let j=s.COLOR_BUFFER_BIT;const le=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=n.get(R),Y=T.length>1;if(Y)for(let he=0;he<T.length;he++)t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let he=0;he<T.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,me.__webglColorRenderbuffer[he]);const I=n.get(T[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,H,ne,0,0,H,ne,j,s.NEAREST),c===!0&&(Nt.length=0,Nt.push(s.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Nt.push(le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let he=0;he<T.length;he++){t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,me.__webglColorRenderbuffer[he]);const I=n.get(T[he]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,I,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const T=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function vt(R){return Math.min(i.maxSamples,R.samples)}function pe(R){const T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(R){const T=a.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function ze(R,T){const H=R.colorSpace,ne=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==_n&&H!==Si&&(nt.getTransfer(H)===ft?(ne!==mn||j!==fn)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",H)),T}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Fe,this.resetTextureUnits=J,this.getTextureUnits=te,this.setTextureUnits=Ee,this.setTexture2D=se,this.setTexture2DArray=Te,this.setTexture3D=Ne,this.setTextureCube=be,this.rebindTextures=at,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=pe,this.dispose=B}function $S(s,e){function t(n,i=Si){let r;const a=nt.getTransfer(i);if(n===fn)return s.UNSIGNED_BYTE;if(n===ao)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===af)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===of)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===sf)return s.BYTE;if(n===rf)return s.SHORT;if(n===Sr)return s.UNSIGNED_SHORT;if(n===Gc)return s.INT;if(n===Kn)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===lf)return s.ALPHA;if(n===cf)return s.RGB;if(n===mn)return s.RGBA;if(n===Ai)return s.DEPTH_COMPONENT;if(n===Mi)return s.DEPTH_STENCIL;if(n===Vc)return s.RED;if(n===Wc)return s.RED_INTEGER;if(n===Xi)return s.RG;if(n===Xc)return s.RG_INTEGER;if(n===Kc)return s.RGBA_INTEGER;if(n===La||n===Pa||n===Ua||n===Ia)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Il||n===Dl||n===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Fl||n===Bl||n===kl||n===zl||n===Va||n===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Fl)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return r.COMPRESSED_R11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Vl||n===Wl||n===Xl||n===Kl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===jl||n===Ql||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ac||n===Wa||n===oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const JS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class QS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Cf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new yt({vertexShader:JS,fragmentShader:jS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ey extends Ji{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",m=new QS,g={},y=t.getContextAttributes();let b=null,x=null;const w=[],M=[],v=new ae;let S=null,U=null;const A=new tn;A.viewport=new St;const C=new tn;C.viewport=new St;const D=[A,C],F=new j0;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let se=w[z];return se===void 0&&(se=new Io,w[z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(z){let se=w[z];return se===void 0&&(se=new Io,w[z]=se),se.getGripSpace()},this.getHand=function(z){let se=w[z];return se===void 0&&(se=new Io,w[z]=se),se.getHandSpace()};function W(z){const se=M.indexOf(z.inputSource);if(se===-1)return;const Te=w[se];Te!==void 0&&(Te.update(z.inputSource,z.frame,l||a),Te.dispatchEvent({type:z.type,data:z.inputSource}))}function k(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",ee);for(let z=0;z<w.length;z++){const se=M[z];se!==null&&(M[z]=null,w[z].disconnect(se))}L=null,B=null,m.reset();for(const z in g)delete g[z];if(e.setRenderTarget(b),f=null,d=null,h=null,i=null,x=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),U!==null){const z=U.camera;z.fov=U.fov,z.zoom=U.zoom,z.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",k),i.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Ne=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?Mi:Ai,Ne=y.stencil?Rs:Kn);const ke={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ke),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Un(d.textureWidth,d.textureHeight,{format:mn,type:fn,depthTexture:new Ps(d.textureWidth,d.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Un(f.framebufferWidth,f.framebufferHeight,{format:mn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(z){for(let se=0;se<z.removed.length;se++){const Te=z.removed[se],Ne=M.indexOf(Te);Ne>=0&&(M[Ne]=null,w[Ne].disconnect(Te))}for(let se=0;se<z.added.length;se++){const Te=z.added[se];let Ne=M.indexOf(Te);if(Ne===-1){for(let ke=0;ke<w.length;ke++)if(ke>=M.length){M.push(Te),Ne=ke;break}else if(M[ke]===null){M[ke]=Te,Ne=ke;break}if(Ne===-1)break}const be=w[Ne];be&&be.connect(Te)}}function K(z,se){se===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(se.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let se=z.near,Te=z.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),F.near=C.near=A.near=se,F.far=C.far=A.far=Te,(L!==F.near||B!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,B=F.far),F.layers.mask=z.layers.mask|6,A.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;const Ne=z.parent,be=F.cameras;K(F,Ne);for(let ke=0;ke<be.length;ke++)K(be[ke],Ne);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),U===null&&z.isPerspectiveCamera&&(U={camera:z,fov:z.fov,zoom:z.zoom}),J(z,F,Ne)};function J(z,se,Te){Te===null?z.matrix.copy(se.matrixWorld):(z.matrix.copy(Te.matrixWorld),z.matrix.invert(),z.matrix.multiply(se.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(se.projectionMatrix),z.projectionMatrixInverse.copy(se.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Cs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(z){return g[z]};let te=null;function Ee(z,se){if(u=se.getViewerPose(l||a),p=se,u!==null){const Te=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ne=!1;Te.length!==F.cameras.length&&(F.cameras.length=0,Ne=!0);for(let Ge=0;Ge<Te.length;Ge++){const Qe=Te[Ge];let it=null;if(f!==null)it=f.getViewport(Qe);else{const ue=h.getViewSubImage(d,Qe);it=ue.viewport,Ge===0&&(e.setRenderTargetTextures(x,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(x))}let Q=D[Ge];Q===void 0&&(Q=new tn,Q.layers.enable(Ge),Q.viewport=new St,D[Ge]=Q),Q.matrix.fromArray(Qe.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Qe.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(it.x,it.y,it.width,it.height),Ge===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ne===!0&&F.cameras.push(Q)}const be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Ge=h.getDepthInformation(Te[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,i.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ge=0;Ge<Te.length;Ge++){const Qe=Te[Ge].camera;if(Qe){let it=g[Qe];it||(it=new Cf,g[Qe]=it);const Q=h.getCameraImage(Qe);it.sourceTexture=Q}}}}for(let Te=0;Te<w.length;Te++){const Ne=M[Te],be=w[Te];Ne!==null&&be!==void 0&&be.update(Ne,se,l||a)}te&&te(z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}const Fe=new Kf;Fe.setAnimationLoop(Ee),this.setAnimationLoop=function(z){te=z},this.dispose=function(){}}}const ty=new Ve,np=new Ze;np.set(-1,0,0,0,1,0,0,0,1);function ny(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Bf(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,b,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,y,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),b=y.envMap,x=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(np),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function iy(s,e,t,n){let i={},r={};function a(y,b){const x=b.program;n.uniformBlockBinding(y,x,i[y.id])}function o(y,b){let x=i[y.id];x===void 0&&(p(y),x=c(y),i[y.id]=x,y.addEventListener("dispose",m));const w=b.program;n.updateUBOMapping(y,w);const M=e.render.frame;r[y.id]!==M&&(l(y),r[y.id]=M)}function c(y){const b=s.createBuffer(),x=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,x,w),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function l(y){const b=i[y.id],x=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,v=x.length;M<v;M++){const S=x[M];if(Array.isArray(S))for(let U=0,A=S.length;U<A;U++)u(S[U],M,U,w);else u(S,M,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,b,x,w){if(d(y,b,x,w)===!0){const M=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let U=0;U<v.length;U++){const A=v[U],C=_(A,!0);h(A,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,y.__data)}}function h(y,b,x){typeof y=="number"||typeof y=="boolean"?b[x]=y:y.isMatrix3?(b[x]=y.elements[0],b[x+1]=y.elements[1],b[x+2]=y.elements[2],b[x+3]=0,b[x+4]=y.elements[3],b[x+5]=y.elements[4],b[x+6]=y.elements[5],b[x+7]=0,b[x+8]=y.elements[6],b[x+9]=y.elements[7],b[x+10]=y.elements[8],b[x+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-x),x):y.toArray(b,x)}function d(y,b,x,w){const M=y.value,v=b+"_"+x;if(Array.isArray(M)){w[v]===void 0&&(w[v]=[]);const S=w[v];let U=!1;for(let A=0;A<M.length;A++)f(M[A],S,A)===!0&&(U=!0);return U}return f(M,w,v)}function f(y,b,x){if(b[x]===void 0)return typeof y=="number"||typeof y=="boolean"?b[x]=y:ArrayBuffer.isView(y)?b[x]=y.slice():b[x]=y.clone(),!0;{const w=b[x];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){const b=y.uniforms;let x=0;const w=16;for(let v=0,S=b.length;v<S;v++){const U=Array.isArray(b[v])?b[v]:[b[v]];for(let A=0,C=U.length;A<C;A++){const D=U[A],F=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(b[v])||Array.isArray(D.value);let B=x;for(let k=0,ee=F.length;k<ee;k++){const K=F[k],J=_(K,L),te=x%w,Ee=te%J.boundary,Fe=te+Ee;x+=Ee,Fe!==0&&w-Fe<J.storage&&(x+=w-Fe),k===0&&(B=x),x+=J.storage}const W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((x-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}const M=x%w;return M>0&&(x+=w-M),y.__size=x,y.__cache={},this}function _(y,b){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):De("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(y){const b=y.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(const y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:g}}const sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function ry(){return kn===null&&(kn=new Or(sy,16,16,Xi,In),kn.name="DFG_LUT",kn.minFilter=qt,kn.magFilter=qt,kn.wrapS=Hn,kn.wrapT=Hn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class ay{constructor(e={}){const{canvas:t=jm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=f,m=new Set([Kc,Xc,Wc]),g=new Set([fn,Kn,Sr,Rs,ao,Hc]),y=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let w=null,M=null;const v=[],S=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let C=!1,D=null,F=null,L=null,B=null;this._outputColorSpace=kt;let W=0,k=0,ee=null,K=-1,J=null;const te=new St,Ee=new St;let Fe=null;const z=new Me(0);let se=0,Te=t.width,Ne=t.height,be=1,ke=null,Mt=null;const Ge=new St(0,0,Te,Ne),Qe=new St(0,0,Te,Ne);let it=!1;const Q=new Ar,ue=new Qc;let oe=!1,Ae=!1;const _e=new Ve,Ye=new P,Ie=new St,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function ut(){return ee===null?be:1}let O=n;function Nt(E,N){return t.getContext(E,N)}let tt,vt,pe,Ut,ze,We,R,T,H,ne,j,le,me,Y,Z,he,I,$,q,de,re,ce,Oe;try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ic}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Se,!1),O===null){const N="webgl2";if(O=Nt(N,E),O===null)throw Nt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(E){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),He("WebGLRenderer: "+E.message),E}function Je(){tt=new cb(O),tt.init(),re=new $S(O,tt),vt=new jx(O,tt,e,re),pe=new YS(O,tt),vt.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),F=O.createFramebuffer(),L=O.createFramebuffer(),B=O.createFramebuffer(),Ut=new db(O),ze=new DS,We=new ZS(O,tt,pe,ze,vt,re,Ut),R=new lb(A),T=new p_(O),ce=new $x(O,T),H=new ub(O,T,Ut,ce),ne=new pb(O,H,T,ce,Ut),$=new fb(O,vt,We),Z=new Qx(ze),j=new IS(A,R,tt,vt,ce,Z),le=new ny(A,ze),me=new OS,Y=new HS(tt),I=new Zx(A,R,pe,ne,p,c),he=new qS(A,ne,vt),Oe=new iy(O,Ut,vt,pe),q=new Jx(O,tt,Ut),de=new hb(O,tt,Ut),Ut.programs=j.programs,A.capabilities=vt,A.extensions=tt,A.properties=ze,A.renderLists=me,A.shadowMap=he,A.state=pe,A.info=Ut}_!==fn&&(U=new gb(_,t.width,t.height,o,i,r));const ie=new ey(A,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(E){E!==void 0&&(be=E,this.setSize(Te,Ne,!1))},this.getSize=function(E){return E.set(Te,Ne)},this.setSize=function(E,N,X=!0){if(ie.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=E,Ne=N,t.width=Math.floor(E*be),t.height=Math.floor(N*be),X===!0&&(t.style.width=E+"px",t.style.height=N+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(Te*be,Ne*be).floor()},this.setDrawingBufferSize=function(E,N,X){Te=E,Ne=N,be=X,t.width=Math.floor(E*X),t.height=Math.floor(N*X),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(_===fn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(te)},this.getViewport=function(E){return E.copy(Ge)},this.setViewport=function(E,N,X,G){E.isVector4?Ge.set(E.x,E.y,E.z,E.w):Ge.set(E,N,X,G),pe.viewport(te.copy(Ge).multiplyScalar(ut()).round())},this.getScissor=function(E){return E.copy(Qe)},this.setScissor=function(E,N,X,G){E.isVector4?Qe.set(E.x,E.y,E.z,E.w):Qe.set(E,N,X,G),pe.scissor(Ee.copy(Qe).multiplyScalar(ut()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(E){pe.setScissorTest(it=E)},this.setOpaqueSort=function(E){ke=E},this.setTransparentSort=function(E){Mt=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,X=!0){let G=0;if(E){let V=!1;if(ee!==null){const ge=ee.texture.format;V=m.has(ge)}if(V){const ge=ee.texture.type,Re=g.has(ge),fe=I.getClearColor(),we=I.getClearAlpha(),Pe=fe.r,qe=fe.g,ot=fe.b;Re?(y[0]=Pe,y[1]=qe,y[2]=ot,y[3]=we,O.clearBufferuiv(O.COLOR,0,y)):(b[0]=Pe,b[1]=qe,b[2]=ot,b[3]=we,O.clearBufferiv(O.COLOR,0,b))}else G|=O.COLOR_BUFFER_BIT}N&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),I.dispose(),me.dispose(),Y.dispose(),We.dispose(),ze.dispose(),R.dispose(),ne.dispose(),H.dispose(),ce.dispose(),Oe.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",du),ie.removeEventListener("sessionend",fu),Ci.stop()};function Be(E){E.preventDefault(),Ka("WebGLRenderer: Context Lost."),C=!0}function $e(){Ka("WebGLRenderer: Context Restored."),C=!1;const E=Ut.autoReset,N=he.enabled,X=he.autoUpdate,G=he.needsUpdate,V=he.type;Je(),Ut.autoReset=E,he.enabled=N,he.autoUpdate=X,he.needsUpdate=G,he.type=V}function Se(E){He("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pt(E){const N=E.target;N.removeEventListener("dispose",pt),Vt(N)}function Vt(E){ci(E),ze.remove(E)}function ci(E){const N=ze.get(E).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,X,G,V,ge){N===null&&(N=st);const Re=V.isMesh&&V.matrixWorld.determinantAffine()<0,fe=Hp(E,N,X,G,V);pe.setMaterial(G,Re);let we=X.index,Pe=1;if(G.wireframe===!0){if(we=H.getWireframeAttribute(X),we===void 0)return;Pe=2}const qe=X.drawRange,ot=X.attributes.position;let Ce=qe.start*Pe,lt=(qe.start+qe.count)*Pe;ge!==null&&(Ce=Math.max(Ce,ge.start*Pe),lt=Math.min(lt,(ge.start+ge.count)*Pe)),we!==null?(Ce=Math.max(Ce,0),lt=Math.min(lt,we.count)):ot!=null&&(Ce=Math.max(Ce,0),lt=Math.min(lt,ot.count));const Ot=lt-Ce;if(Ot<0||Ot===1/0)return;ce.setup(V,G,fe,X,we);let bt,xt=q;if(we!==null&&(bt=T.get(we),xt=de,xt.setIndex(bt)),V.isMesh)G.wireframe===!0?(pe.setLineWidth(G.wireframeLinewidth*ut()),xt.setMode(O.LINES)):xt.setMode(O.TRIANGLES);else if(V.isLine){let $t=G.linewidth;$t===void 0&&($t=1),pe.setLineWidth($t*ut()),V.isLineSegments?xt.setMode(O.LINES):V.isLineLoop?xt.setMode(O.LINE_LOOP):xt.setMode(O.LINE_STRIP)}else V.isPoints?xt.setMode(O.POINTS):V.isSprite&&xt.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))xt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const $t=V._multiDrawStarts,Le=V._multiDrawCounts,nn=V._multiDrawCount,dt=we?T.get(we).bytesPerElement:1,Li=ze.get(G).currentProgram.getUniforms();for(let Jt=0;Jt<nn;Jt++)Li.setValue(O,"_gl_DrawID",Jt),xt.render($t[Jt]/dt,Le[Jt])}else if(V.isInstancedMesh)xt.renderInstances(Ce,Ot,V.count);else if(X.isInstancedBufferGeometry){const $t=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,$t);xt.renderInstances(Ce,Ot,Le)}else xt.render(Ce,Ot)};function hu(E,N,X,G){D!==null&&E.isNodeMaterial&&D.setObject(G,E),oe===!0&&Z.setState(E,X,!1),E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,Gs(E,N,G),E.side=Ei,E.needsUpdate=!0,Gs(E,N,G),E.side=dn):Gs(E,N,G)}this.compile=function(E,N,X=null){X===null&&(X=E),D!==null&&D.renderStart(E,N,X),M=Y.get(X),M.init(N),S.push(M),X.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),E!==X&&E.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Ae=this.localClippingEnabled,oe=Z.init(this.clippingPlanes,Ae),oe===!0&&Z.setGlobalState(this.clippingPlanes,N),D!==null&&he.render(M.state.shadowsArray,X,N);const G=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ge=V.material;if(ge)if(Array.isArray(ge))for(let Re=0;Re<ge.length;Re++){const fe=ge[Re];hu(fe,X,N,V),G.add(fe)}else hu(ge,X,N,V),G.add(ge)}),M=S.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(E,N,X=null){const G=this.compile(E,N,X);return new Promise(V=>{function ge(){if(G.forEach(function(Re){const we=ze.get(Re).currentProgram;(we===void 0||we.isReady())&&G.delete(Re)}),G.size===0){V(E);return}setTimeout(ge,10)}tt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let _o=null;function zp(E){_o&&_o(E)}function du(){Ci.stop()}function fu(){Ci.start()}const Ci=new Kf;Ci.setAnimationLoop(zp),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(E){_o=E,ie.setAnimationLoop(E),E===null?Ci.stop():Ci.start()},ie.addEventListener("sessionstart",du),ie.addEventListener("sessionend",fu),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(E,N);const X=ie.enabled===!0&&ie.isPresenting===!0,G=U!==null&&(ee===null||X)&&U.begin(A,ee);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,N,ee),M=Y.get(E,S.length),M.init(N),M.state.textureUnits=We.getTextureUnits(),S.push(M),_e.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ue.setFromArrayCamera(N):Q.setFromProjectionMatrix(_e,Ln,N.reversedDepth),Ae=this.localClippingEnabled,oe=Z.init(this.clippingPlanes,Ae),w=me.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Re=A.xr.getDepthSensingMesh();Re!==null&&vo(Re,N,-1/0,A.sortObjects)}vo(E,N,0,A.sortObjects),w.finish(),D!==null&&D.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(ke,Mt),at=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,at&&I.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Z.beginShadows();const V=M.state.shadowsArray;if(he.render(V,E,N),oe===!0&&Z.endShadows(),(G&&U.hasRenderPass())===!1){const Re=w.opaque,fe=w.transmissive;if(M.setupLights(),N.isArrayCamera){const we=N.cameras;if(fe.length>0)for(let Pe=0,qe=we.length;Pe<qe;Pe++){const ot=we[Pe];mu(Re,fe,E,ot)}at&&I.render(E);for(let Pe=0,qe=we.length;Pe<qe;Pe++){const ot=we[Pe];pu(w,E,ot,ot.viewport)}}else fe.length>0&&mu(Re,fe,E,N),at&&I.render(E),pu(w,E,N)}ee!==null&&k===0&&(We.updateMultisampleRenderTarget(ee),We.updateRenderTargetMipmap(ee)),G&&U.end(A),E.isScene===!0&&E.onAfterRender(A,E,N),ce.resetDefaultState(),K=-1,J=null,S.pop(),S.length>0?(M=S[S.length-1],We.setTextureUnits(M.state.textureUnits),oe===!0&&Z.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,D!==null&&D.renderEnd()};function vo(E,N,X,G){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){const Re=N.isArrayCamera?ue:Q;if(!E.frustumCulled||E.intersectsFrustum(Re)){G&&Ie.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_e);const fe=ne.update(E),we=E.material;we.visible&&w.push(E,fe,we,X,Ie.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){const Re=N.isArrayCamera?ue:Q;if(!E.frustumCulled||E.intersectsFrustum(Re)){const fe=ne.update(E),we=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ie.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ie.copy(fe.boundingSphere.center)),Ie.applyMatrix4(E.matrixWorld).applyMatrix4(_e)),Array.isArray(we)){const Pe=fe.groups;for(let qe=0,ot=Pe.length;qe<ot;qe++){const Ce=Pe[qe],lt=we[Ce.materialIndex];lt&&lt.visible&&w.push(E,fe,lt,X,Ie.z,Ce,N)}}else we.visible&&w.push(E,fe,we,X,Ie.z,null,N)}}}const ge=E.children;for(let Re=0,fe=ge.length;Re<fe;Re++)vo(ge[Re],N,X,G)}function pu(E,N,X,G){const{opaque:V,transmissive:ge,transparent:Re}=E;M.setupLightsView(X),oe===!0&&Z.setGlobalState(A.clippingPlanes,X),G&&pe.viewport(te.copy(G)),V.length>0&&Gr(V,N,X),ge.length>0&&Gr(ge,N,X),Re.length>0&&Gr(Re,N,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function mu(E,N,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){const Ce=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new Un(1,1,{generateMipmaps:!0,type:Ce?In:fn,minFilter:Cn,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const ge=M.state.transmissionRenderTarget[G.id],Re=G.viewport||te;ge.setSize(Re.z*A.transmissionResolutionScale,Re.w*A.transmissionResolutionScale);const fe=A.getRenderTarget(),we=A.getActiveCubeFace(),Pe=A.getActiveMipmapLevel();A.setRenderTarget(ge),A.getClearColor(z),se=A.getClearAlpha(),se<1&&A.setClearColor(16777215,.5),A.clear(),at&&I.render(X);const qe=A.toneMapping;A.toneMapping=ri;const ot=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),oe===!0&&Z.setGlobalState(A.clippingPlanes,G),Gr(E,X,G),We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let lt=0,Ot=N.length;lt<Ot;lt++){const bt=N[lt],{object:xt,geometry:$t,material:Le,group:nn}=bt;if(Le.side===dn&&xt.layers.test(G.layers)){const dt=Le.side;Le.side=cn,Le.needsUpdate=!0,gu(xt,X,G,$t,Le,nn),Le.side=dt,Le.needsUpdate=!0,Ce=!0}}Ce===!0&&(We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge))}A.setRenderTarget(fe,we,Pe),A.setClearColor(z,se),ot!==void 0&&(G.viewport=ot),A.toneMapping=qe}function Gr(E,N,X){const G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,ge=E.length;V<ge;V++){const Re=E[V],{object:fe,geometry:we,group:Pe}=Re;let qe=Re.material;qe.allowOverride===!0&&G!==null&&(qe=G),fe.layers.test(X.layers)&&gu(fe,N,X,we,qe,Pe)}}function gu(E,N,X,G,V,ge){D!==null&&V.isNodeMaterial&&D.setObject(E,V),E.onBeforeRender(A,N,X,G,V,ge),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(A,N,X,G,E,ge),V.transparent===!0&&V.side===dn&&V.forceSinglePass===!1?(V.side=cn,V.needsUpdate=!0,A.renderBufferDirect(X,N,G,V,E,ge),V.side=Ei,V.needsUpdate=!0,A.renderBufferDirect(X,N,G,V,E,ge),V.side=dn):A.renderBufferDirect(X,N,G,V,E,ge),E.onAfterRender(A,N,X,G,V,ge)}function _u(E){let N=0;for(const X of E)X.texture!==null&&N++;return N}function Gs(E,N,X){N.isScene!==!0&&(N=st);const G=ze.get(E),V=M.state.lights,ge=M.state.shadowsArray,Re=V.state.version,fe=j.getParameters(E,V.state,ge,N,X,M.state.lightProbeGridArray),we=j.getProgramCacheKey(fe);let Pe=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;const qe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=R.get(E.envMap||G.environment,qe),G.envMapRotation=G.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",pt),Pe=new Map,G.programs=Pe,G.programVariants=new Map);let ot=Pe.get(we);if(ot!==void 0){if(G.currentProgram===ot&&G.lightsStateVersion===Re)return xu(E,fe),ot}else fe.uniforms=j.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,X,fe),E.onBeforeCompile(fe,A),ot=j.acquireProgram(fe,we),Pe.set(we,ot),G.uniforms=fe.uniforms;const Ce=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=Z.uniform),xu(E,fe),G.needsLights=Wp(E),G.lightsStateVersion=Re,G.needsLights&&(Ce.ambientLightColor.value=V.state.ambient,Ce.lightProbe.value=V.state.probe,Ce.sunLights.value=V.state.sun,Ce.sunLightShadows.value=V.state.sunShadow,Ce.directionalLights.value=V.state.directional,Ce.directionalLightShadows.value=V.state.directionalShadow,Ce.spotLights.value=V.state.spot,Ce.spotLightShadows.value=V.state.spotShadow,Ce.rectAreaLights.value=V.state.rectArea,Ce.ltc_1.value=V.state.rectAreaLTC1,Ce.ltc_2.value=V.state.rectAreaLTC2,Ce.pointLights.value=V.state.point,Ce.pointLightShadows.value=V.state.pointShadow,Ce.hemisphereLights.value=V.state.hemi,Ce.sunShadowMatrix.value=V.state.sunShadowMatrix,Ce.sunShadowCascade.value=V.state.sunShadowCascade,Ce.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ce.spotLightMatrix.value=V.state.spotLightMatrix,Ce.spotLightMap.value=V.state.spotLightMap,Ce.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=_u(M.state.lightProbeGridArray),G.currentProgram=ot,G.uniformsList=null,ot}function Gp(E,N,X,G,V){const ge=ze.get(E),Re=ge.currentProgram.id+","+G+","+V;let fe=ge.programVariants.get(Re);return fe===void 0?(fe=Gs(E,N,X),ge.programVariants.set(Re,fe)):(ge.currentProgram=fe,ge.uniformsList=null,ge.outputColorSpace=G,ge.toneMapping=V),fe}function vu(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=Da.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function xu(E,N){const X=ze.get(E);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Hp(E,N,X,G,V){N.isScene!==!0&&(N=st),We.resetTextureUnits();const ge=N.fog,Re=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,fe=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:nt.workingColorSpace,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pe=R.get(G.envMap||Re,we),qe=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ot=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ce=!!X.morphAttributes.position,lt=!!X.morphAttributes.normal,Ot=!!X.morphAttributes.color;let bt=ri;G.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(bt=A.toneMapping);const xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,$t=xt!==void 0?xt.length:0,Le=ze.get(G),nn=M.state.lights;if(oe===!0&&(Ae===!0||E!==J)){const At=E===J&&G.id===K;Z.setState(G,E,At)}let dt=!1,Li=!1;G.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==nn.state.version||V.isBatchedMesh&&Le.batching===!1||!V.isBatchedMesh&&Le.batching===!0||V.isBatchedMesh&&Le.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Le.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Le.instancing===!1||!V.isInstancedMesh&&Le.instancing===!0||V.isSkinnedMesh&&Le.skinning===!1||!V.isSkinnedMesh&&Le.skinning===!0||V.isInstancedMesh&&Le.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Le.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Le.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Le.instancingMorph===!1&&V.morphTexture!==null||Le.envMap!==Pe||G.fog===!0&&Le.fog!==ge||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Z.numPlanes||Le.numIntersection!==Z.numIntersection)||Le.vertexAlphas!==qe||Le.vertexTangents!==ot||Le.morphTargets!==Ce||Le.morphNormals!==lt||Le.morphColors!==Ot||Le.morphTargetsCount!==$t||Le.numLightProbeGrids!==_u(M.state.lightProbeGridArray)?dt=!0:(Le.outputColorSpace!==fe||Le.toneMapping!==bt)&&(Li=!0):(dt=!0,Le.__version=G.version);let Jt=Le.currentProgram;(dt===!0||Li===!0)&&(Jt=Li===!0?Gp(G,N,V,fe,bt):Gs(G,N,V),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Jt,Le));let Hr=!1,ui=!1,Pi=!1;const ct=Jt.getUniforms(),Zt=Le.uniforms;if(pe.useProgram(Jt.program)&&(Hr=!0,ui=!0,Pi=!0),G.id!==K&&(K=G.id,ui=!0),Hr||J!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ct.setValue(O,"projectionMatrix",E.projectionMatrix),ct.setValue(O,"viewMatrix",E.matrixWorldInverse);const Wt=ct.map.cameraPosition;Wt!==void 0&&Wt.setValue(O,Ye.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&ct.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ct.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,ui=!0,Pi=!0)}if(Le.needsLights&&(nn.state.sunShadowMap.length>0&&ct.setValue(O,"sunShadowMap",nn.state.sunShadowMap,We),nn.state.directionalShadowMap.length>0&&ct.setValue(O,"directionalShadowMap",nn.state.directionalShadowMap,We),nn.state.spotShadowMap.length>0&&ct.setValue(O,"spotShadowMap",nn.state.spotShadowMap,We),nn.state.pointShadowMap.length>0&&ct.setValue(O,"pointShadowMap",nn.state.pointShadowMap,We)),V.isSkinnedMesh){ct.setOptional(O,V,"bindMatrix"),ct.setOptional(O,V,"bindMatrixInverse");const At=V.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),ct.setValue(O,"boneTexture",At.boneTexture,We))}V.isBatchedMesh&&(ct.setOptional(O,V,"batchingTexture"),ct.setValue(O,"batchingTexture",V._matricesTexture,We),ct.setOptional(O,V,"batchingIdTexture"),ct.setValue(O,"batchingIdTexture",V._indirectTexture,We),ct.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&ct.setValue(O,"batchingColorTexture",V._colorsTexture,We));const Mn=X.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&$.update(V,X,Jt),(ui||Le.receiveShadow!==V.receiveShadow)&&(Le.receiveShadow=V.receiveShadow,ct.setValue(O,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Zt.envMapIntensity.value=N.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=ry()),ui){if(ct.setValue(O,"toneMappingExposure",A.toneMappingExposure),Le.needsLights&&Vp(Zt,Pi),ge&&G.fog===!0&&le.refreshFogUniforms(Zt,ge),le.refreshMaterialUniforms(Zt,G,be,Ne,M.state.transmissionRenderTarget[E.id]),Le.needsLights&&Le.numLightProbeGrids>0){const At=x;let Wt=0;for(const $n of M.state.lightProbeGridArray)$n.texture!==null&&(At.textures[Wt]=$n.texture,At.min[Wt]=$n.boundingBox.min,At.max[Wt]=$n.boundingBox.max,At.resolution[Wt]=$n.resolution,Wt++);for(const $n in At)At[$n].length=Wt;Zt.probesSH.value=At.textures,Zt.probesMin.value=At.min,Zt.probesMax.value=At.max,Zt.probesResolution.value=At.resolution}Da.upload(O,vu(Le),Zt,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Da.upload(O,vu(Le),Zt,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ct.setValue(O,"center",V.center),ct.setValue(O,"modelViewMatrix",V.modelViewMatrix),ct.setValue(O,"normalMatrix",V.normalMatrix),ct.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const At=G.uniformsGroups;for(let Wt=0,$n=At.length;Wt<$n;Wt++){const Su=At[Wt];Oe.update(Su,Jt),Oe.bind(Su,Jt)}}return Jt}function Vp(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Wp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(E,N,X){const G=ze.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ze.get(E.texture).__webglTexture=N,ze.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const X=ze.get(E);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,X=0){ee=E,W=N,k=X;let G=null,V=!1,ge=!1;if(E){const fe=ze.get(E);if(fe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,fe.__webglFramebuffer),te.copy(E.viewport),Ee.copy(E.scissor),Fe=E.scissorTest,pe.viewport(te),pe.scissor(Ee),pe.setScissorTest(Fe),K=-1;return}else if(fe.__webglFramebuffer===void 0)We.setupRenderTarget(E);else if(fe.__hasExternalTextures)We.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const qe=E.depthTexture;if(fe.__boundDepthTexture!==qe){if(qe!==null&&ze.has(qe)&&(E.width!==qe.image.width||E.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(E)}}const we=E.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ge=!0);const Pe=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pe[N])?G=Pe[N][X]:G=Pe[N],V=!0):E.samples>0&&We.useMultisampledRTT(E)===!1?G=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?G=Pe[X]:G=Pe,te.copy(E.viewport),Ee.copy(E.scissor),Fe=E.scissorTest}else te.copy(Ge).multiplyScalar(be).floor(),Ee.copy(Qe).multiplyScalar(be).floor(),Fe=it;if(X!==0&&(G=F),pe.bindFramebuffer(O.FRAMEBUFFER,G)&&pe.drawBuffers(E,G),pe.viewport(te),pe.scissor(Ee),pe.setScissorTest(Fe),V){const fe=ze.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,fe.__webglTexture,X)}else if(ge){const fe=N;for(let we=0;we<E.textures.length;we++){const Pe=ze.get(E.textures[we]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+we,Pe.__webglTexture,X,fe)}}else if(E!==null&&X!==0){const fe=ze.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fe.__webglTexture,X)}K=-1};function bu(E){const N=ze.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=vt.textureFormatReadable(E.format),N.__typeReadable=vt.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,X,G,V,ge,Re,fe=0){if(!(E&&E.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re],Array.isArray(we)&&(we=we[0])),we){pe.bindFramebuffer(O.FRAMEBUFFER,we);try{const Pe=E.textures[fe],qe=Pe.format,ot=Pe.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);const Ce=bu(Pe);if(Ce.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-G&&X>=0&&X<=E.height-V&&O.readPixels(N,X,G,V,re.convert(qe),re.convert(ot),ge)}finally{const Pe=ee!==null?ze.get(ee).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,N,X,G,V,ge,Re,fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re],Array.isArray(we)&&(we=we[0])),we)if(N>=0&&N<=E.width-G&&X>=0&&X<=E.height-V){pe.bindFramebuffer(O.FRAMEBUFFER,we);const Pe=E.textures[fe],qe=Pe.format,ot=Pe.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);const Ce=bu(Pe);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.bufferData(O.PIXEL_PACK_BUFFER,ge.byteLength,O.STREAM_READ),O.readPixels(N,X,G,V,re.convert(qe),re.convert(ot),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Ot=ee!==null?ze.get(ee).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,Ot);const bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qm(O,bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,lt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ge),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(lt),O.deleteSync(bt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,X=0){const G=Math.pow(2,-X),V=Math.floor(E.image.width*G),ge=Math.floor(E.image.height*G),Re=N!==null?N.x:0,fe=N!==null?N.y:0;We.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Re,fe,V,ge),pe.unbindTexture()},this.copyTextureToTexture=function(E,N,X=null,G=null,V=0,ge=0){let Re,fe,we,Pe,qe,ot,Ce,lt,Ot;const bt=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(X!==null)Re=X.max.x-X.min.x,fe=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,Pe=X.min.x,qe=X.min.y,ot=X.isBox3?X.min.z:0;else{const ct=Math.pow(2,-V);Re=Math.floor(bt.width*ct),fe=Math.floor(bt.height*ct),E.isDataArrayTexture?we=bt.depth:E.isData3DTexture?we=Math.floor(bt.depth*ct):we=1,Pe=0,qe=0,ot=0}G!==null?(Ce=G.x,lt=G.y,Ot=G.z):(Ce=0,lt=0,Ot=0);const xt=re.convert(N.format),$t=re.convert(N.type);let Le;N.isData3DTexture?(We.setTexture3D(N,0),Le=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(We.setTexture2DArray(N,0),Le=O.TEXTURE_2D_ARRAY):(We.setTexture2D(N,0),Le=O.TEXTURE_2D),pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const nn=pe.getParameter(O.UNPACK_ROW_LENGTH),dt=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),Li=pe.getParameter(O.UNPACK_SKIP_PIXELS),Jt=pe.getParameter(O.UNPACK_SKIP_ROWS),Hr=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Pe),pe.pixelStorei(O.UNPACK_SKIP_ROWS,qe),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,ot);const ui=E.isDataArrayTexture||E.isData3DTexture,Pi=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const ct=ze.get(E),Zt=ze.get(N),Mn=ze.get(ct.__renderTarget),At=ze.get(Zt.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,Mn.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Wt=0;Wt<we;Wt++)ui&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,V,ot+Wt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(N).__webglTexture,ge,Ot+Wt)),O.blitFramebuffer(Pe,qe,Pe+Re,qe+fe,Ce,lt,Ce+Re,lt+fe,O.DEPTH_BUFFER_BIT,O.NEAREST);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||ze.has(E)){const ct=ze.get(E),Zt=ze.get(N);pe.bindFramebuffer(O.READ_FRAMEBUFFER,L),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Mn=0;Mn<we;Mn++)ui?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ct.__webglTexture,V,ot+Mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ct.__webglTexture,V),Pi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.__webglTexture,ge,Ot+Mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Zt.__webglTexture,ge),V!==0?O.blitFramebuffer(Pe,qe,Pe+Re,qe+fe,Ce,lt,Ce+Re,lt+fe,O.COLOR_BUFFER_BIT,O.NEAREST):Pi?O.copyTexSubImage3D(Le,ge,Ce,lt,Ot+Mn,Pe,qe,Re,fe):O.copyTexSubImage2D(Le,ge,Ce,lt,Pe,qe,Re,fe);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Pi?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Le,ge,Ce,lt,Ot,Re,fe,we,xt,$t,bt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Le,ge,Ce,lt,Ot,Re,fe,we,xt,bt.data):O.texSubImage3D(Le,ge,Ce,lt,Ot,Re,fe,we,xt,$t,bt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ge,Ce,lt,Re,fe,xt,$t,bt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ge,Ce,lt,bt.width,bt.height,xt,bt.data):O.texSubImage2D(O.TEXTURE_2D,ge,Ce,lt,Re,fe,xt,$t,bt);pe.pixelStorei(O.UNPACK_ROW_LENGTH,nn),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Li),pe.pixelStorei(O.UNPACK_SKIP_ROWS,Jt),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,Hr),ge===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Le),pe.unbindTexture()},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&We.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?We.setTextureCube(E,0):E.isData3DTexture?We.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?We.setTexture2DArray(E,0):We.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){W=0,k=0,ee=null,pe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}function _c(s){const e={alpha:[s.players.self,...s.players.allies],bravo:s.players.enemies};return{teams:{alpha:e.alpha[0],bravo:e.bravo[0]},stylesFor(t){const n=new Map;for(const i of["alpha","bravo"]){const r=t.filter(c=>c.team===i).sort((c,l)=>c.id-l.id),a=e[i],o=Math.ceil(r.length/a.length);r.forEach(({id:c},l)=>{const u=l%a.length;let h=a[u];if(l>=a.length){const d=a[(u+1)%a.length],f=Math.floor(l/a.length)/o;h="#"+new Me(h).lerp(new Me(d),f).getHexString()}n.set(c,{color:h,label:i==="alpha"?"Alpha":"Bravo",role:i==="alpha"?"ally":"enemy"})})}return n}}}function Rt(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Et;c.morphTargetsRelative=o;let l=0;for(let u=0;u<s.length;++u){const h=s[u];let d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const h=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=s[d].attributes.position.count}c.setIndex(h)}for(const u in r){const h=td(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][d]);const p=td(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function td(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new It(a,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){const _=u.getComponent(d,p);o.setComponent(d+h,p,_)}}else a.set(u.array,c);c+=u.count*t}return i!==void 0&&(o.gpuType=i),o}function nd(s,e){if(e===zm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===lc||e===uf){let t=s.getIndex();if(t===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===lc)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const id=["missile","bomb","indirect","rocket","shell","bullet"],ip={recon:{kind:"recon",label:"侦察",cue:"低矮轻车上立一根桅杆，顶端是一对亮色镜筒",parts:["楔形车体","桅杆","双目镜筒"],airborne:!1,screenPx:20,minWorld:6},infantry:{kind:"infantry",label:"步兵",cue:"三枚菱形人偶呈三角队形，没有车体",parts:["领队人偶","左翼人偶","右翼人偶"],airborne:!1,screenPx:16,minWorld:5},tank:{kind:"tank",label:"坦克",cue:"低宽车体，长炮管水平伸出车首",parts:["车体","六角炮塔","长炮管"],airborne:!1,screenPx:25,minWorld:10},ifv:{kind:"ifv",label:"步战",cue:"高车体配小炮塔和短炮，炮塔侧挂亮色导弹箱",parts:["高车体","小炮塔","短炮","导弹箱"],airborne:!1,screenPx:22,minWorld:8},transport:{kind:"transport",label:"运输",cue:"前置驾驶室加一节篷布货厢，没有武器",parts:["底盘","驾驶室","篷布货厢"],airborne:!1,screenPx:22,minWorld:8},supply:{kind:"supply",label:"补给",cue:"前置驾驶室，后面堆着三只亮色货箱",parts:["底盘","驾驶室","下层货箱 ×2","上层货箱"],airborne:!1,screenPx:22,minWorld:8},airDefense:{kind:"airDefense",label:"远程防空",cue:"两枚亮色导弹陡峭地斜指天空，车尾立雷达板",parts:["车体","转台","双联导弹","雷达板"],airborne:!1,screenPx:23,minWorld:9},artillery:{kind:"artillery",label:"火炮",cue:"后置大方炮塔，长炮管低角度扬起越过车首",parts:["车体","后置炮塔","扬起的炮管"],airborne:!1,screenPx:26,minWorld:11},helicopter:{kind:"helicopter",label:"直升机",cue:"亮色交叉桨叶压在尖头机身上，后拖细尾梁",parts:["机身","尾梁与尾翼","交叉旋翼"],airborne:!0,screenPx:27,minWorld:16},jet:{kind:"jet",label:"固定翼",cue:"后掠三角翼与尖机身组成箭头，带一片垂尾",parts:["机身","三角翼","垂尾"],airborne:!0,screenPx:30,minWorld:18},atgmCarrier:{kind:"atgmCarrier",label:"反坦克车",cue:"低矮轻车顶上一根短支柱，架着一对朝前的亮色长发射筒",parts:["轻车体","支柱","双联发射筒"],airborne:!1,screenPx:20,minWorld:6.5},mlrs:{kind:"mlrs",label:"火箭炮",cue:"驾驶室后方斜举一只窄长的发射箱，前端压过驾驶室，箱口一面发亮",parts:["底盘","驾驶室","发射箱","亮色箱口"],airborne:!1,screenPx:24,minWorld:10},mortar:{kind:"mortar",label:"迫击炮",cue:"方箱车体中部竖起一根粗短的亮色炮管，仰角约 60°",parts:["车体","炮座","粗短炮管"],airborne:!1,screenPx:22,minWorld:7},shorad:{kind:"shorad",label:"近程防空",cue:"炮塔两侧向外伸出一对上扬的亮色发射箱，塔后立雷达板",parts:["车体","炮塔与横轴","发射箱 ×2","雷达板"],airborne:!1,screenPx:23,minWorld:8},attackHeli:{kind:"attackHeli",label:"武装直升机",cue:"窄长机身伸出一对短翼，翼下挂两只亮色武器吊舱",parts:["窄机身","尾梁与尾翼","交叉旋翼","短翼","武器吊舱 ×2"],airborne:!0,screenPx:27,minWorld:16},bomber:{kind:"bomber",label:"轰炸机",cue:"长机身配大展弦比后掠翼，翼下四个亮色发动机短舱",parts:["机身","后掠翼","发动机短舱 ×4","垂尾"],airborne:!0,screenPx:36,minWorld:40},reconFoot:{kind:"reconFoot",label:"侦察（徒步）",cue:"两枚人偶，领队举着一对亮色镜筒",parts:["领队人偶与镜筒","僚员人偶"],airborne:!1,screenPx:16,minWorld:5},reconTank:{kind:"reconTank",label:"侦察（坦克）",cue:"坦克的车体与长炮管，炮塔上加一根顶着亮色镜筒的桅杆",parts:["车体","六角炮塔","长炮管","桅杆","双目镜筒"],airborne:!1,screenPx:25,minWorld:10},reconIfv:{kind:"reconIfv",label:"侦察（步战）",cue:"步战的高车体、小炮塔和短炮，导弹箱换成顶着亮色镜筒的桅杆",parts:["高车体","小炮塔","短炮","桅杆","双目镜筒"],airborne:!1,screenPx:22,minWorld:8},drone:{kind:"drone",label:"无人机",cue:"细长机身配一副平直的长翼和 V 形尾翼，机头下挂亮色光电球",parts:["机身","平直长翼","V 形尾翼","光电球"],airborne:!0,screenPx:27,minWorld:14},rotorDrone:{kind:"rotorDrone",label:"旋翼无人机",cue:"小机身伸出 X 形四臂，臂端是四块亮色旋翼",parts:["机身","X 形机臂","旋翼 ×4","光电球"],airborne:!0,screenPx:19,minWorld:5},other:{kind:"other",label:"其他",cue:"六角底座上悬一枚菱形，表示无法归类的单位",parts:["六角底座","菱形标记"],airborne:!1,screenPx:15,minWorld:5},missile:{kind:"missile",label:"导弹",cue:"细长白色弹体，四片尾翼，弹头发亮",parts:["弹体","发亮的弹头","十字尾翼"],airborne:!0,screenPx:17,minWorld:5},bomb:{kind:"bomb",label:"航弹",cue:"粗短的水滴形弹体，红色弹头朝下坠落",parts:["弹体","发亮的弹头","尾锥与尾翼"],airborne:!0,screenPx:14,minWorld:3},indirect:{kind:"indirect",label:"间瞄炮弹",cue:"短粗的炮弹，橙色引信头，沿高抛弧线飞行",parts:["弹体","发亮的引信头"],airborne:!0,screenPx:12,minWorld:2},rocket:{kind:"rocket",label:"火箭弹",cue:"细弹体拖一截橙色尾焰，直线飞行",parts:["弹体","弹头","尾焰"],airborne:!0,screenPx:13,minWorld:2.5},shell:{kind:"shell",label:"炮弹",cue:"整根发亮的白色方柱，像曳光弹一样直飞",parts:["曳光弹体"],airborne:!0,screenPx:12,minWorld:3}},oy=["tank","ifv","atgmCarrier","recon","reconFoot","reconTank","reconIfv","drone","rotorDrone","transport","supply","artillery","mlrs","mortar","airDefense","shorad","infantry","helicopter","attackHeli","jet","bomber","other"],Ja=["missile","bomb","indirect","rocket","shell"],rt=(s,e,t)=>new li(s,e,t).translate(0,e/2,0);function xn(s,e){return new Fr(new uo(s.map(([t,n])=>new ae(t,n))),{depth:e,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(e/2,0,0)}function Na(s,e){return new Fr(new uo(s.map(([t,n])=>new ae(t,n))),{depth:e,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,e,0)}function ly(s,e){return new Fr(new uo(s.map(([t,n])=>new ae(t,n))),{depth:e,bevelEnabled:!1}).translate(0,0,-e/2)}function sp(s,e){const t=s.map(([u,h,d])=>new P(u,h,d)),n=t.reduce((u,h)=>u.add(h),new P).divideScalar(t.length),i=[],r=new P,a=new P,o=new P,c=new P;for(const[u,h,d]of e){r.subVectors(t[h],t[u]),a.subVectors(t[d],t[u]),o.crossVectors(r,a),c.copy(t[u]).add(t[h]).add(t[d]).divideScalar(3).sub(n);const f=o.dot(c)>=0?[u,h,d]:[u,d,h];for(const p of f)i.push(t[p].x,t[p].y,t[p].z)}const l=new Et;return l.setAttribute("position",new gt(i,3)),l}function gi(s,e,t,n){return sp([[0,0,t],[0,0,n],[-s/2,0,0],[s/2,0,0],[0,e/2,0],[0,-e/2,0]],[[0,3,4],[0,4,2],[0,2,5],[0,5,3],[1,4,3],[1,2,4],[1,5,2],[1,3,5]])}function sd(s,e){const t=s*.56;return sp([[0,0,0],[0,s,0],[e,t,0],[0,t,e],[-e,t,0],[0,t,-e]],[[0,2,3],[0,3,4],[0,4,5],[0,5,2],[1,2,3],[1,3,4],[1,4,5],[1,5,2]])}function cy(s,e,t){const n=rt(s,s,e).translate(0,-s/2,e/2),i=new co(s/Math.SQRT2,t,4).rotateY(Math.PI/4).rotateX(Math.PI/2).translate(0,0,e+t/2);return Rt([_t(n),_t(i)])}function _t(s){const e=s.index?s.toNonIndexed():s;for(const t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e}const xe=(s,e=0)=>({geometry:s,tone:e}),Js=(s,e,t,n=6)=>_t(new Ki(s,s,t-e,n).rotateX(Math.PI/2).translate(0,0,(e+t)/2)),ps=(s,e,t,n=6)=>_t(new co(s,Math.abs(t-e),n).rotateX(t>e?Math.PI/2:-Math.PI/2).translate(0,0,(e+t)/2)),rd=(s,e,t)=>Rt([0,Math.PI/2].map(n=>_t(new li(s,.012,e).rotateZ(n).translate(0,0,t)))),rl=()=>xe(rt(.42,.12,1),-.35),al=()=>xe(xn([[.16,.12],[.5,.12],[.5,.26],[.42,.36],[.16,.36]],.44));function ol(s,e,t,n){const i=e+n,r=Rt([.07,-.07].map(a=>_t(new Ki(.065,.065,.16,6).rotateX(Math.PI/2).translate(s+a,i+.04,t+.05))));return[xe(rt(.06,n,.06).translate(s,e,t),-.1),xe(Rt([r,_t(rt(.2,.06,.07).translate(s,i+.01,t))]),.6)]}const ad=()=>[xe(xn([[-.5,0],[.42,0],[.52,.12],[.4,.19],[-.5,.19]],.62)),xe(Na([[-.2,-.2],[.2,-.2],[.24,0],[.15,.18],[-.15,.18],[-.24,0]],.14).translate(0,.19,-.06),.08),xe(rt(.055,.055,.62).translate(0,.225,.41),.12)],od=()=>[xe(xn([[-.46,0],[.34,0],[.48,.12],[.3,.28],[-.46,.28]],.56)),xe(rt(.26,.1,.26).translate(-.03,.28,-.02),.08),xe(rt(.04,.04,.34).translate(-.03,.31,.28),.1)];function uy(s){switch(s){case"tank":return ad();case"reconTank":return[...ad(),...ol(.1,.33,-.18,.24)];case"ifv":return[...od(),xe(rt(.07,.08,.22).translate(.15,.29,-.03),.45)];case"reconIfv":return[...od(),...ol(.15,.28,-.12,.26)];case"transport":return[rl(),al(),xe(ly([[-.25,.12],[.25,.12],[.25,.33],[.16,.42],[-.16,.42],[-.25,.33]],.6).translate(0,0,-.17),.12)];case"supply":return[rl(),al(),xe(rt(.44,.18,.29).translate(0,.12,-.32),.38),xe(rt(.44,.18,.29).translate(0,.12,-.01),.38),xe(rt(.38,.16,.3).rotateY(.2).translate(0,.3,-.17),.5)];case"airDefense":{const e=Rt([.09,-.09].map(t=>cy(.07,.46,.11).rotateX(-.84).translate(t,.3,-.24)));return[xe(xn([[-.48,0],[.4,0],[.5,.11],[.38,.19],[-.48,.19]],.58)),xe(rt(.36,.08,.36).translate(0,.19,-.12)),xe(e,.55),xe(rt(.26,.17,.03).rotateX(-.26).translate(0,.19,-.42),.2)]}case"artillery":{const e=Rt([_t(rt(.07,.07,.82).translate(0,-.035,.41)),_t(rt(.11,.11,.07).translate(0,-.055,.8))]);return[xe(xn([[-.5,0],[.4,0],[.5,.11],[.38,.19],[-.5,.19]],.62)),xe(rt(.52,.22,.5).translate(0,.19,-.2),.06),xe(e.rotateX(-.38).translate(0,.32,.03),.18)]}case"atgmCarrier":{const e=Rt([.055,-.055].map(t=>_t(rt(.075,.075,.5).translate(t,-.0375,0))));return[xe(xn([[-.44,0],[.34,0],[.48,.1],[.3,.21],[-.44,.21]],.5)),xe(rt(.07,.17,.07).translate(0,.21,-.18),-.1),xe(e.rotateX(-.1).translate(0,.42,-.05),.55)]}case"mlrs":{const e=t=>t.rotateX(-.55).translate(0,.14,-.44);return[rl(),al(),xe(e(rt(.3,.18,.74).translate(0,0,.37)),.22),xe(e(rt(.34,.22,.035).translate(0,-.02,.7575)),.72)]}case"mortar":return[xe(xn([[-.46,0],[.36,0],[.48,.11],[.34,.25],[-.46,.25]],.54)),xe(rt(.3,.06,.3).translate(0,.25,-.1),.06),xe(Js(.07,0,.44).rotateX(-1.08).translate(0,.29,-.16),.5)];case"shorad":{const e=Rt([.27,-.27].map(t=>_t(rt(.09,.13,.26).translate(0,-.065,0).rotateX(-.42).translate(t,.29,-.04))));return[xe(xn([[-.48,0],[.4,0],[.5,.11],[.38,.2],[-.48,.2]],.58)),xe(Rt([_t(rt(.3,.14,.3).translate(0,.2,-.06)),_t(rt(.5,.04,.05).translate(0,.27,-.04))]),.04),xe(e,.55),xe(rt(.24,.12,.025).rotateX(-.3).translate(0,.34,-.2))]}case"recon":return[xe(xn([[-.42,0],[.32,0],[.46,.1],[.26,.2],[-.42,.2]],.46)),...ol(0,.2,-.2,.42)];case"infantry":return[xe(js(0,.16,1.1),.12),xe(js(-.17,-.12,1)),xe(js(.17,-.12,1))];case"reconFoot":{const e=Rt([.045,-.045].map(t=>_t(new Ki(.04,.04,.11,6).rotateX(Math.PI/2).translate(t,.44,.13))));return[xe(Rt([js(0,.06,1.15),e]),.15),xe(js(.2,-.16,.95))]}case"helicopter":{const e=Rt([Math.PI/4,-Math.PI/4].map(t=>_t(rt(1.04,.022,.085).rotateY(t).translate(0,.15,-.02))));return[xe(gi(.3,.26,.42,-.24)),xe(Rt([_t(rt(.07,.07,.48).translate(0,-.025,-.44)),_t(rt(.03,.16,.11).translate(0,-.01,-.64))]),-.05),xe(Rt([e,_t(rt(.09,.05,.09).translate(0,.12,-.02))]),.24)]}case"attackHeli":{const e=Rt([Math.PI/4,-Math.PI/4].map(n=>_t(rt(1,.02,.08).rotateY(n).translate(0,.12,-.02)))),t=Rt([.23,-.23].map(n=>_t(rt(.075,.075,.22).translate(n,-.13,.02))));return[xe(gi(.16,.24,.46,-.22)),xe(xn([[-.18,-.05],[-.62,-.01],[-.68,.14],[-.6,.14],[-.57,.03],[-.18,.03]],.05),-.05),xe(e,.08),xe(rt(.52,.025,.1).translate(0,-.05,.01)),xe(t,.55)]}case"bomber":{const e=Rt([.2,.4,-.2,-.4].map(t=>_t(rt(.055,.05,.17).translate(t,-.07,.16-.58*Math.abs(t)-.03))));return[xe(gi(.12,.12,.62,-.6)),xe(Na([[0,.16],[.62,-.2],[.6,-.28],[0,-.06],[-.6,-.28],[-.62,-.2]],.022).translate(0,-.02,0),.06),xe(e,.5),xe(xn([[-.6,0],[-.4,0],[-.5,.2],[-.6,.2]],.02))]}case"jet":return[xe(gi(.13,.11,.62,-.5)),xe(Na([[0,.26],[.5,-.22],[.44,-.3],[0,-.2],[-.44,-.3],[-.5,-.22]],.025).translate(0,-.02,0),.08),xe(xn([[-.5,0],[-.28,0],[-.42,.22],[-.52,.22]],.022).translate(0,.03,0),.22)];case"drone":{const e=Rt([.62,Math.PI-.62].map(t=>_t(rt(.22,.014,.1).translate(.11,0,0).rotateZ(t).translate(0,.01,-.42))));return[xe(gi(.1,.1,.4,-.48)),xe(Na([[0,.12],[.62,.05],[.62,0],[0,-.06],[-.62,0],[-.62,.05]],.02).translate(0,0,.04),.08),xe(e,.1),xe(gi(.1,.1,.05,-.05).translate(0,-.06,.28),.7)]}case"rotorDrone":{const e=Rt([Math.PI/4,-Math.PI/4].map(n=>_t(rt(.86,.03,.05).rotateY(n)))),t=Rt([[1,1],[1,-1],[-1,1],[-1,-1]].map(([n,i])=>_t(rt(.2,.016,.2).rotateY(Math.PI/4).translate(n*.3,.035,i*.3))));return[xe(rt(.2,.09,.28).translate(0,-.04,0)),xe(e,-.05),xe(t,.5),xe(gi(.08,.08,.04,-.04).translate(0,-.08,.12),.7)]}case"other":return[xe(new Ki(.24,.24,.09,6).translate(0,.045,0),-.12),xe(gi(.2,.28,.1,-.1).translate(0,.27,0),.4)];case"missile":return[xe(Js(.05,-.5,.36)),xe(ps(.05,.36,.6),1),xe(rd(.24,.12,-.42))];case"bomb":return[xe(Js(.11,-.16,.2,8)),xe(ps(.11,.2,.36,8),1),xe(Rt([ps(.11,-.16,-.36,8),rd(.3,.1,-.33)]))];case"indirect":return[xe(Js(.085,-.22,.1,8)),xe(ps(.085,.1,.3,8),1)];case"rocket":return[xe(Js(.045,-.3,.26)),xe(ps(.045,.26,.36)),xe(ps(.07,-.3,-.58),1)];case"shell":return[xe(_t(new li(.11,.11,.9)),1)]}}function js(s,e,t){return Rt([_t(sd(.32*t,.075*t)),_t(sd(.1*t,.05*t).translate(0,.34*t,0))]).translate(s,0,e)}function hy(s){const e=s.getAttribute("position"),t=s.getAttribute("normal"),n=o=>`${e.getX(o).toFixed(4)},${e.getY(o).toFixed(4)},${e.getZ(o).toFixed(4)}`,i=new Map;for(let o=0;o<e.count;o++){const c=new P(t.getX(o),t.getY(o),t.getZ(o)),l=i.get(n(o))??[];l.some(u=>u.dot(c)>.999)||l.push(c),i.set(n(o),l)}const r=new Map;for(const[o,c]of i){const l=c.reduce((h,d)=>h.add(d),new P).normalize(),u=Math.min(...c.map(h=>h.dot(l)));r.set(o,l.multiplyScalar(1/Math.max(u,.4)))}const a=new Float32Array(e.count*3);for(let o=0;o<e.count;o++)r.get(n(o)).toArray(a,o*3);return new gt(a,3)}function dy(s){const e=_t(s.geometry);return e.computeVertexNormals(),e.setAttribute("tone",new gt(new Float32Array(e.getAttribute("position").count).fill(s.tone),1)),e}const ld=new Map;function Ir(s){let e=ld.get(s);if(e)return e;const t=Rt(uy(s).map(dy));t.computeBoundingBox(),t.computeBoundingSphere();const n=t.boundingBox.getSize(new P);return e={spec:ip[s],geometry:t,triangles:t.getAttribute("position").count/3,extent:Math.max(n.x,n.z),radius:t.boundingSphere.radius},ld.set(s,e),e}function rp(s,e,t=1){return Math.max(s.spec.screenPx*t*e,s.spec.minWorld)/s.extent}const cd=["neutral","alpha","bravo"],ud=["shell","vehicle"],ll={neutral:"中立",alpha:"Alpha",bravo:"Bravo"};function fy(s,e,t){const n=s.root.querySelector(".rv-legend"),i=document.createElement("button");i.type="button",i.className="legend-trigger",_s(i,"title",()=>ve("编辑回放配色")),_s(i,"aria-label",()=>ve("编辑回放配色")),_s(n,"data-edit",()=>ve("编辑")),i.setAttribute("aria-haspopup","dialog"),n.replaceWith(i),i.append(n);const r=document.createElement("section");r.className="legend-editor",r.id="legend-editor",r.popover="auto",r.setAttribute("role","dialog"),r.setAttribute("aria-labelledby","legend-heading"),i.popoverTargetElement=r;const a=document.createElement("header"),o=document.createElement("strong");o.id="legend-heading",Tt(o,()=>ve("回放配色"));const c=document.createElement("button");c.type="button",c.textContent="×",_s(c,"aria-label",()=>ve("关闭配色")),c.onclick=()=>{r.hidePopover(),i.focus()},a.append(o,c);const l=document.createElement("div"),u=document.createElement("button");u.type="button",Tt(u,()=>ve("恢复默认配色")),r.append(a,l,u),s.root.append(r);let h=e,d="",f=new Map;function p(){try{f.size?localStorage.setItem(d,JSON.stringify(Object.fromEntries(f))):localStorage.removeItem(d)}catch{}}function _(){const b={...h,projectile:{...h.projectile},objective:{...h.objective},smoke:{...h.smoke}},x=_c(h),w={...x.teams};for(const M of Ja)b.projectile[M]=f.get("shot."+M)??h.projectile[M];for(const M of ud)b.smoke[M]=f.get("smoke."+M)??h.smoke[M];for(const M of cd){const v=M==="neutral"?h.objective.neutral:x.teams[M];b.objective[M]=f.get("zone."+M)??v,M!=="neutral"&&(w[M]=b.objective[M])}s.setTheme(b,{teams:w,stylesFor(M){const v=x.stylesFor(M);for(const[S,U]of v)U.color=f.get("player."+S)??U.color;return v}}),u.disabled=!f.size,t()}function m(b,x){const w=document.createElement("fieldset"),M=document.createElement("legend");M.textContent=b,w.append(M);for(const{id:v,label:S,color:U}of x){const A=document.createElement("label"),C=document.createElement("input");C.type="color",C.value=f.get(v)??U,C.setAttribute("aria-label",b+" · "+S),C.onchange=()=>{C.value===U.toLowerCase()?f.delete(v):f.set(v,C.value),p(),_()},A.title=S;const D=document.createElement("span");D.textContent=S,A.append(C,D),w.append(A)}l.append(w)}function g(){l.replaceChildren();const b=s.scene?.players??[],x=_c(h),w=x.stylesFor(b);for(const M of["alpha","bravo"])m(ll[M],[...w].filter(([,v])=>v.label===ll[M]).map(([v,S])=>({id:"player."+v,label:s.playerName(v),color:S.color})));m(ve("射弹"),Ja.map(M=>({id:"shot."+M,label:An(Ir(M).spec.label),color:h.projectile[M]}))),m(ve("遮蔽烟幕"),ud.map(M=>({id:"smoke."+M,label:ve(M==="shell"?"炮弹烟幕":"载具烟幕"),color:h.smoke[M]}))),m(ve("目标区"),cd.map(M=>({id:"zone."+M,label:An(ll[M]),color:M==="neutral"?h.objective.neutral:x.teams[M]}))),u.disabled=!f.size}function y(){if(!r.matches(":popover-open"))return;const b=i.getBoundingClientRect();r.style.left=Math.max(8,Math.min(innerWidth-r.offsetWidth-8,b.left))+"px",r.style.top=Math.max(8,Math.min(innerHeight-r.offsetHeight-8,b.top-r.offsetHeight-6))+"px"}return r.addEventListener("beforetoggle",b=>{b.newState==="open"&&(g(),requestAnimationFrame(y))}),window.addEventListener("resize",y),window.addEventListener("scroll",y,!0),Gi(()=>{r.matches(":popover-open")&&(g(),y())}),u.onclick=()=>{f.clear(),p(),_(),g()},function(x){h=x,d=`ba-briefing.colors.${x.id}.${s.scene?.match??0}`,f=new Map;try{const w=JSON.parse(localStorage.getItem(d)??"{}");for(const[M,v]of Object.entries(w))typeof v=="string"&&/^#[a-f0-9]{6}$/i.test(v)&&f.set(M,v)}catch{}_(),r.matches(":popover-open")&&(g(),y())}}const Oi={forest:2,built:3,water:4,road:6,runway:8};function py(s,e,t,n,i=!1){const[r,a,o,c]=n,l=new Uint16Array(256);l[Oi.forest]=61440,l[Oi.road]=i?0:3840,l[Oi.runway]=l[Oi.road],l[Oi.water]=240,l[Oi.built]=15;const u=new Uint16Array(s.length);for(let d=0;d<s.length;d++)u[d]=l[s[d]];const h=new Or(u,e,t,mn,ao);return h.magFilter=qt,h.minFilter=Cn,h.generateMipmaps=!0,h.needsUpdate=!0,{classAt(d,f){const p=Math.floor(d*r+a),_=Math.floor(f*o+c);return p<0||_<0||p>=e||_>=t?0:s[_*e+p]},forest(d,f){const p=Math.floor(d*r+a),_=Math.floor(f*o+c);let m=0;for(let g=Math.max(0,_-1);g<=Math.min(t-1,_+1);g++)for(let y=Math.max(0,p-1);y<=Math.min(e-1,p+1);y++)s[g*e+y]===Oi.forest&&m++;return m/9},texture:h,uv:[r/e,a/e,o/t,c/t],dispose(){h.dispose()}}}async function my(s,e=!1){const[t,n]=await Promise.all([fetch(s+"terrain-classes.json").then(h=>{if(!h.ok)throw new Error(`terrain-classes.json ${h.status}`);return h.json()}),fetch(s+"terrain-classes.png").then(h=>{if(!h.ok)throw new Error(`terrain-classes.png ${h.status}`);return h.blob()})]),i=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),{width:r,height:a}=i,c=new OffscreenCanvas(r,a).getContext("2d",{willReadFrequently:!0});c.drawImage(i,0,0),i.close();const l=c.getImageData(0,0,r,a).data,u=new Uint8Array(r*a);for(let h=0;h<u.length;h++)u[h]=l[h*4];return py(u,r,a,t.sceneToPixel,e)}const ja=1.65,Qa=.36,Dr=1.2,vc=1.4,ap={transparent:!0,depthWrite:!1,depthTest:!1};function xa(s,e,t,n,i,r=!1){const a=new qn(2,2).rotateX(-Math.PI/2),o=new pn(new Float32Array(e),1).setUsage(Dt);a.setAttribute("progress",o);const c=new Xn(a,new yt({uniforms:n,vertexShader:`
      attribute float progress;
      varying vec2 vUv;
      varying float vProgress;
      varying vec3 vColor;
      void main() {
        vUv = uv * 2.0 - 1.0;
        vProgress = progress;
        #ifdef USE_INSTANCING_COLOR
        vColor = instanceColor;
        #else
        vColor = vec3(1.0);
        #endif
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
      }`,fragmentShader:t,...ap,blending:Wi}),e);return c.instanceMatrix.setUsage(Dt),r&&(c.instanceColor=new pn(new Float32Array(e*3),3).setUsage(Dt)),c.frustumCulled=!1,c.renderOrder=i,s.add(c),{mesh:c,progress:o,count:0}}class gy{pulses;impacts;marks;supplyBlasts;flashes;flashPos;flashPower;flashSize;flashCount=0;matrix=new Ve;worldPerPixel=1;constructor(e,t,n,i=1024){this.supplyBlasts=xa(e,i,`
      varying vec2 vUv;
      varying float vProgress;
      void main() {
        float radius = mix(0.15, 0.95, 1.0 - pow(1.0 - vProgress, 2.0));
        float r = length(vUv);
        float aa = max(0.006, fwidth(r));
        float ring = 1.0 - smoothstep(0.013, 0.013 + aa, abs(r - radius));
        gl_FragColor = vec4(1.0, 0.24, 0.012, ring * (1.0 - vProgress));
        #include <colorspace_fragment>
      }`,{},6),this.pulses=xa(e,i,`
      uniform vec3 uRing;
      uniform vec3 uCore;
      varying vec2 vUv;
      varying float vProgress;
      void main() {
        float r = length(vUv);
        float d = abs(r - 0.82);
        float aa = max(0.012, fwidth(r));
        float line = 1.0 - smoothstep(0.014, 0.014 + aa, d);
        float halo = exp(-d * 16.0) * step(r, 1.0);
        float strength = pow(1.0 - vProgress, 0.7);
        vec3 color = mix(uCore * 1.3, uRing * 1.8, line);
        gl_FragColor = vec4(color, strength * (0.9 * line + 0.45 * halo));
        #include <colorspace_fragment>
      }`,{uRing:{value:new Me(t.pulse.ring)},uCore:{value:new Me(t.pulse.core)}},6),this.impacts=xa(e,i,`
      uniform vec3 uColor;
      varying vec2 vUv;
      varying float vProgress;
      void main() {
        float r = length(vUv);
        float grow = 0.35 + 0.65 * (1.0 - pow(1.0 - vProgress, 3.0));
        float aa = max(0.01, fwidth(r));
        float edge = 1.0 - smoothstep(0.02, 0.02 + aa * 1.5, abs(r - grow));
        float fill = (1.0 - smoothstep(grow - aa, grow, r)) * (0.18 + 0.5 * (1.0 - smoothstep(0.0, 0.25, vProgress)) * (1.0 - r));
        float fade = pow(1.0 - vProgress, 1.4);
        gl_FragColor = vec4(uColor * 1.4, fade * (0.75 * edge + fill));
        #include <colorspace_fragment>
      }`,{uColor:{value:new Me(t.impact)}},5),this.marks=xa(e,i,`
      varying vec2 vUv;
      varying float vProgress;
      varying vec3 vColor;
      void main() {
        float r = length(vUv);
        float aa = fwidth(r);
        float ring = 1.0 - smoothstep(aa * 0.7, aa * 1.7, abs(r - 0.9));
        float dash = step(0.42, fract(atan(vUv.y, vUv.x) / 6.2831853 * 16.0));
        float pip = 1.0 - smoothstep(aa * 1.2, aa * 2.4, r);
        float fill = (1.0 - smoothstep(0.86, 0.9, r)) * 0.07 * vProgress;
        float a = (0.28 + 0.72 * vProgress * vProgress) * (ring * dash + pip) + fill;
        gl_FragColor = vec4(vColor * 1.25, a);
        #include <colorspace_fragment>
      }`,{},5,!0);const r=new Et;this.flashPos=new gt(new Float32Array(i*3),3).setUsage(Dt),this.flashPower=new gt(new Float32Array(i),1).setUsage(Dt),this.flashSize=new gt(new Float32Array(i),1).setUsage(Dt),r.setAttribute("position",this.flashPos),r.setAttribute("power",this.flashPower),r.setAttribute("size",this.flashSize),this.flashes=new Ef(r,new yt({uniforms:{uRatio:typeof n=="number"?{value:n}:n,uColor:{value:new Me(t.flash)}},vertexShader:`
        attribute float power;
        attribute float size;
        uniform float uRatio;
        varying float vPower;
        void main() {
          vPower = power;
          gl_PointSize = (14.0 + 14.0 * power) * size * uRatio;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform vec3 uColor;
        varying float vPower;
        void main() {
          vec2 p = abs(gl_PointCoord * 2.0 - 1.0);
          float r = length(p);
          float beam = exp(-min(p.x, p.y) * 26.0) * exp(-r * 3.2);
          float core = exp(-r * r * 36.0);
          gl_FragColor = vec4(uColor * 2.2, vPower * (core + 0.8 * beam) * (1.0 - smoothstep(0.6, 1.0, r)));
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,depthTest:!1,blending:Wi})),this.flashes.frustumCulled=!1,this.flashes.renderOrder=7,e.add(this.flashes)}begin(e){this.worldPerPixel=e,this.pulses.count=0,this.impacts.count=0,this.marks.count=0,this.supplyBlasts.count=0,this.flashCount=0}pulse(e,t){const n=this.pulses;if(t<0||t>=ja||n.count>=n.mesh.instanceMatrix.count)return;const i=t/ja,r=(8+52*(1-(1-i)**1.45))*this.worldPerPixel;this.matrix.makeScale(r,1,r).setPosition(e.x,e.y+1,e.z),n.mesh.setMatrixAt(n.count,this.matrix),n.progress.setX(n.count++,i)}supplyExplosion(e,t){const n=this.supplyBlasts;if(t<0||t>=vc||n.count>=n.mesh.instanceMatrix.count)return;const i=Math.max(54,15*this.worldPerPixel);this.matrix.makeScale(i,1,i).setPosition(e.x,e.y+1,e.z),n.mesh.setMatrixAt(n.count,this.matrix),n.progress.setX(n.count++,t/vc)}impact(e,t,n){const i=this.impacts;if(n<0||n>=Dr||i.count>=i.mesh.instanceMatrix.count)return;const r=Math.max(t,6*this.worldPerPixel);this.matrix.makeScale(r,1,r).setPosition(e.x,e.y+.8,e.z),i.mesh.setMatrixAt(i.count,this.matrix),i.progress.setX(i.count++,n/Dr)}mark(e,t,n,i){const r=this.marks;if(n<0||n>=1||r.count>=r.mesh.instanceMatrix.count)return;const a=Math.max(t,9*this.worldPerPixel);this.matrix.makeScale(a,1,a).setPosition(e.x,e.y+.8,e.z),r.mesh.setMatrixAt(r.count,this.matrix),r.mesh.setColorAt(r.count,i),r.progress.setX(r.count++,n)}flash(e,t,n=1){t<0||t>=Qa||n<=0||this.flashCount>=this.flashPower.count||(this.flashPos.setXYZ(this.flashCount,e.x,e.y+2,e.z),this.flashSize.setX(this.flashCount,n),this.flashPower.setX(this.flashCount++,(1-t/Qa)**.65))}end(){for(const e of[this.pulses,this.impacts,this.marks,this.supplyBlasts])e.mesh.count=e.count,e.mesh.visible=e.count>0,e.mesh.instanceMatrix.needsUpdate=!0,e.mesh.instanceColor&&(e.mesh.instanceColor.needsUpdate=!0),e.progress.needsUpdate=!0;this.flashes.geometry.setDrawRange(0,this.flashCount),this.flashes.visible=this.flashCount>0,this.flashPos.needsUpdate=!0,this.flashPower.needsUpdate=!0,this.flashSize.needsUpdate=!0}get stats(){return{pulses:this.pulses.count,impacts:this.impacts.count,marks:this.marks.count,flashes:this.flashCount}}setTheme(e){const t=this.pulses.mesh.material.uniforms;t.uRing.value.set(e.pulse.ring),t.uCore.value.set(e.pulse.core),this.impacts.mesh.material.uniforms.uColor.value.set(e.impact),this.flashes.material.uniforms.uColor.value.set(e.flash)}}function _y(s){const e=new Map,t=new Map,n=s.clone();return op(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function op(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)op(s.children[n],e.children[n],t)}class lp extends ks{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yy(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new Sy(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new Ty(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new xy(t)}),this.register(function(t){return new hd(t,et.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new hd(t,et.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Oy(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=mr.extractUrlBase(e);a=mr.resolveURL(l,this.path)}else a=mr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Hf(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===cp){try{a[et.KHR_BINARY_GLTF]=new Fy(e)}catch(h){i&&i(h);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new $y(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:a[h]=new by;break;case et.KHR_DRACO_MESH_COMPRESSION:a[h]=new By(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[h]=new ky;break;case et.KHR_MESH_QUANTIZATION:a[h]=new zy;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function vy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Pt(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class xy{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Me(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],_n);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Z0(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new q0(u),l.distance=h;break;case"spot":l=new X0(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),zn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class by{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return vs}extendParams(e,t,n){const i=[];e.color=new Me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],_n),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(i)}}class Sy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class yy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(r,r)}return Promise.all(i)}}class My{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class wy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Ty{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class Ey{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],_n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class Ay{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class Ry{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],_n),Promise.all(i)}}class Cy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Ly{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],_n),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(i)}}class Py{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class Uy{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){const n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class Iy{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Dy{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class Ny{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class hd{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class Oy{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==bn.TRIANGLES&&l.mode!==bn.TRIANGLE_STRIP&&l.mode!==bn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const p of h){const _=new Ve,m=new P,g=new yn,y=new P(1,1,1),b=new Xn(p.geometry,p.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,w),c.SCALE&&y.fromBufferAttribute(c.SCALE,w),b.setMatrixAt(w,_.compose(m,g,y));let x=null;for(const w in c)if(w==="_COLOR_0"){const M=c[w];b.instanceColor=new pn(M.array,M.itemSize,M.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(x===null){const v=b.geometry;x=new Et,x.name=v.name;for(const S in v.attributes)x.setAttribute(S,v.attributes[S]);for(const S in v.morphAttributes)x.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&x.setIndex(v.index),x.morphTargetsRelative=v.morphTargetsRelative;for(const S of v.groups)x.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(x.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(x.boundingSphere=v.boundingSphere.clone()),x.drawRange.start=v.drawRange.start,x.drawRange.count=v.drawRange.count,x.userData=Object.assign({},v.userData),b.geometry=x}const M=c[w];x.setAttribute(w,new pn(M.array,M.itemSize,M.normalized))}Lt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const cp="glTF",Qs=12,dd={JSON:1313821514,BIN:5130562};class Fy{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Qs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==cp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Qs,r=new DataView(e,Qs);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===dd.JSON){const l=new Uint8Array(e,Qs+a,o);this.content=n.decode(l)}else if(c===dd.BIN){const l=Qs+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class By{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const h=xc[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=xc[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Ms[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const p in f.attributes){const _=f.attributes[p],m=c[p];m!==void 0&&(_.normalized=m)}h(f)},o,l,_n,d)})})}}class ky{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class zy{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class up extends Os{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,p=e*l,_=p-l,m=-2*f+3*d,g=f-d,y=1-m,b=g-d+h;for(let x=0;x!==o;x++){const w=a[_+x+o],M=a[_+x+c]*u,v=a[p+x+o],S=a[p+x]*u;r[x]=y*w+b*M+m*v+g*S}return r}}const Gy=new yn;class Hy extends up{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Gy.fromArray(r).normalize().toArray(r),r}}const bn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fd={9728:zt,9729:qt,9984:nf,9985:Ca,9986:sr,9987:Cn},pd={33071:Hn,33648:Ha,10497:As},cl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Vy={CUBICSPLINE:void 0,LINEAR:Mr,STEP:yr},ul={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Wy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new iu({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),s.DefaultMaterial}function Fi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Xy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ky(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qy(s){let e;const t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hl(t.attributes):e=s.indices+":"+hl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+hl(s.targets[n]);return e}function hl(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function bc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Yy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Zy=new Ve;class $y{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Vf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new J0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Fi(r,o,i),zn(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(mr.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=cl[i.type],o=Ms[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new It(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=cl[i.type],l=Ms[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let _,m;if(f&&f!==h){const g=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let b=t.cache.get(y);b||(_=new l(o,g*f,i.count*f/u),b=new yf(_,f/u),t.cache.add(y,b)),m=new Er(b,c,d%f/u,p)}else o===null?_=new l(i.count*c):_=new l(o,d,i.count*c),m=new It(_,c,p);if(i.sparse!==void 0){const g=cl.SCALAR,y=Ms[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new y(a[1],b,i.sparse.count*g),M=new l(a[2],x,i.sparse.count*c);o!==null&&(m=new It(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,S=w.length;v<S;v++){const U=w[v];if(m.setX(U,M[v*c]),c>=2&&m.setY(U,M[v*c+1]),c>=3&&m.setZ(U,M[v*c+2]),c>=4&&m.setW(U,M[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=fd[d.magFilter]||qt,u.minFilter=fd[d.minFilter]||Cn,u.wrapS=pd[d.wrapS]||As,u.wrapT=pd[d.wrapT]||As,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zt&&u.minFilter!==qt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){const g=new Yt(m);g.needsUpdate=!0,f(g)}),t.load(mr.resolveURL(d,r.path),_,void 0,p)})})}const h=u.then(function(d){return l===!0&&o.revokeObjectURL(c),zn(d,a),d.userData.mimeType=a.mimeType||Yy(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Tf,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new lo,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return iu}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){const h=i[et.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],_n),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,kt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=dn);const u=r.alphaMode||ul.OPAQUE;if(u===ul.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===ul.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==vs&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==vs&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==vs){const h=r.emissiveFactor;o.emissive=new Me().setRGB(h[0],h[1],h[2],_n)}return r.emissiveTexture!==void 0&&a!==vs&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),zn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Fi(i,h,r),h})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return md(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],u=qy(l),h=i[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=md(new Et,l,t),l.mode===bn.TRIANGLE_STRIP?d=d.then(f=>nd(f,uf)):l.mode===bn.TRIANGLE_FAN&&(d=d.then(f=>nd(f,lc))),i[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?Wy(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,p=u.length;f<p;f++){const _=u[f],m=a[f];let g;const y=l[f];if(m.mode===bn.TRIANGLES||m.mode===bn.TRIANGLE_STRIP||m.mode===bn.TRIANGLE_FAN||m.mode===void 0){const b=r.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=b&&x?new kg(_,y):new wt(_,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===bn.LINES)g=new wf(_,y);else if(m.mode===bn.LINE_STRIP)g=new Ls(_,y);else if(m.mode===bn.LINE_LOOP)g=new Vg(_,y);else if(m.mode===bn.POINTS)g=new Ef(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Ky(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),zn(g,r),m.extensions&&Fi(i,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Fi(i,h[0],r),h[0];const d=new Pn;r.extensions&&Fi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(gg.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Br(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const h=a[l];if(h){o.push(h);const d=new Ve;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new jc(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],p=i.samplers[f.sampler],_=f.target,m=_.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",y)),l.push(p),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],p=h[2],_=h[3],m=h[4],g=[];for(let b=0,x=d.length;b<x;b++){const w=d[b],M=f[b],v=p[b],S=_[b],U=m[b];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const A=n._createAnimationTracks(w,M,v,S,U);if(A)for(let C=0;C<A.length;C++)g.push(A[C])}const y=new F0(r,void 0,g);return zn(y,i),y})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Zy)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){const f=u.userData.pivot,p=h[0];u.pivot=new P().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Mf:l.length>1?u=new Pn:l.length===1?u=l[0]:u=new Lt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),zn(u,r),r.extensions&&Fi(n,u,r),r.matrix!==void 0){const h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Pn;n.name&&(r.name=i.createUniqueName(n.name)),zn(r,n),n.extensions&&Fi(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){const d=c[u];d.parent!==null?r.add(_y(d)):r.add(d)}const l=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof Wn||d instanceof Yt)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}_i[r.path]===_i.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(_i[r.path]){case _i.weights:u=Pr;break;case _i.rotation:u=Ur;break;case _i.translation:case _i.scale:u=Za;break;default:n.itemSize===1?u=Pr:u=Za;break}const h=i.interpolation!==void 0?Vy[i.interpolation]:Mr,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){const _=new u(c[f]+"."+_i[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=bc(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Ur?Hy:up;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Jy(s,e,t){const n=e.attributes,i=new Nn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){const u=bc(Ms[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new P,c=new P;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const _=bc(Ms[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Yn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function md(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=xc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return nt.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),zn(s,e),Jy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Xy(s,e.targets,t):s})}function hp(s,e,t,n,i,r){return i+r<=1?s+i*(e-s)+r*(t-s):n+(1-i)*(t-n)+(1-r)*(e-n)}function gd(s,e,t,n,i,r){const[a,o,c,l]=i.map(h=>h*e);let u=n*e;for(let h=0;h<=r;h++)for(let d=0;d<=r;d++)for(let f=0;f<e;f++)t[u++]=hp(s[a+f],s[o+f],s[c+f],s[l+f],d/r,h/r)}function dp(s,e,t,n,i){const r=new Uint16Array(n),a=r[1],o=a+1,c=1+o*o;if(r.length<2||r[0]!==t||a!==8||(r.length-2)%c!==0)throw new Vn("建筑地面修正与地图网格不匹配");const l=new Map;for(let w=2;w<r.length;w+=c){const M=r[w];if(M>=t*t||l.has(M))throw new Vn("无效的建筑地面修正单元");l.set(M,r.subarray(w+1,w+c))}const u=s.getAttribute("position"),h=s.getAttribute("uv"),d=(e.xmax-e.xmin)/t,f=(e.zmax-e.zmin)/t,p=new Uint32Array((t+1)*(t+1)),_=u.count+l.size*o*o,m=new Float32Array(_*3),g=new Float32Array(_*2);m.set(u.array),g.set(h.array);for(let w=0;w<u.count;w++){const M=Math.round((u.getX(w)-e.xmin)/d),v=Math.round((u.getZ(w)-e.zmin)/f);p[v*(t+1)+M]=w}const y=[],b=s.getIndex();for(let w=0;w<b.count;w+=3){const M=b.getX(w),v=b.getX(w+1),S=b.getX(w+2),U=Math.floor(((u.getX(M)+u.getX(v)+u.getX(S))/3-e.xmin)/d),A=Math.floor(((u.getZ(M)+u.getZ(v)+u.getZ(S))/3-e.zmin)/f);l.has(A*t+U)||y.push(M,v,S)}let x=u.count;for(const[w,M]of l){const v=w%t,U=Math.floor(w/t)*(t+1)+v,A=[p[U],p[U+1],p[U+t+1],p[U+t+2]];gd(u.array,3,m,x,A,a),gd(h.array,2,g,x,A,a);for(let C=0;C<=a;C++)for(let D=0;D<=a;D++){const F=x+C*o+D;m[F*3+1]-=M[C*o+D]/10,!(C===a||D===a)&&y.push(F,F+o,F+1,F+1,F+o,F+o+1)}x+=o*o}return s.setAttribute("position",new It(m,3)),s.setAttribute("uv",new It(g,2)),s.deleteAttribute("normal"),s.setIndex(y),s.computeBoundingBox(),s.computeBoundingSphere(),(w,M)=>{const v=i(w,M),S=Math.max(0,Math.min(t,(w-e.xmin)/d)),U=Math.max(0,Math.min(t,(M-e.zmin)/f)),A=Math.min(t-1,Math.floor(S)),C=Math.min(t-1,Math.floor(U)),D=l.get(C*t+A);if(!D)return v;const F=(S-A)*a,L=(U-C)*a,B=Math.min(a-1,Math.floor(F)),W=Math.min(a-1,Math.floor(L)),k=W*o+B;return v-hp(D[k],D[k+1],D[k+o],D[k+o+1],F-B,L-W)/10}}function jy(s){return{uLightDir:{value:new P(...s.light.dir).normalize()},uAmbient:{value:s.light.ambient},uDiffuse:{value:s.light.diffuse},uSky:{value:s.light.sky}}}function Qy(s,e){s.uLightDir.value.set(...e.light.dir).normalize(),s.uAmbient.value=e.light.ambient,s.uDiffuse.value=e.light.diffuse,s.uSky.value=e.light.sky}const fp=`
uniform vec3 uLightDir;
uniform float uAmbient;
uniform float uDiffuse;
uniform float uSky;
vec3 lit(vec3 base, vec3 n) {
  float lambert = max(dot(n, uLightDir), 0.0);
  return base * (uAmbient + uDiffuse * lambert + uSky * (n.y * 0.5 + 0.5));
}`,_d=`
uniform float uScale;
attribute float tone;
attribute float fade;
attribute vec2 cover;
varying vec3 vNormal;
varying vec3 vColor;
varying float vTone;
varying float vHeight;
varying float vFade;
varying vec2 vCover;
void main() {
  mat4 model = modelMatrix * instanceMatrix;
  vNormal = normalize(mat3(model) * normal);
  vColor = instanceColor;
  vTone = tone;
  vHeight = position.y;
  vFade = fade;
  vCover = cover;
  gl_Position = projectionMatrix * viewMatrix * model * vec4(position * uScale, 1.0);
}`,eM=`
${fp}
uniform float uGrounded;
uniform float uFill;
uniform float uRim;
uniform float uScan;
uniform float uPixelRatio;
uniform float uTime;
uniform float uCover;
uniform float uCoverFlicker;
varying vec3 vNormal;
varying vec3 vColor;
varying float vTone;
varying float vHeight;
varying float vFade;
varying vec2 vCover;
void main() {
  vec3 n = normalize(vNormal);
  // 正交镜头下视线方向处处相同：取视图矩阵的第三行
  vec3 toCamera = normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]));
  float rim = pow(1.0 - abs(dot(n, toCamera)), 2.0);
  // 识别部件（导弹、镜筒、货箱、旋翼）提亮，底盘压暗
  vec3 base = vTone >= 0.0 ? mix(vColor, vec3(1.0), vTone * 0.85) : vColor * (1.0 + vTone);
  vec3 color = lit(base, n) * 1.2 + base * 0.12 * smoothstep(0.7, 1.0, n.y);
  // 屏幕空间扫描线，三像素一档；在林地里缓慢上卷
  float roll = vCover.x * uTime * 4.0 * uPixelRatio;
  color *= 1.0 - uScan * step(0.5, fract((gl_FragCoord.y + roll) / (3.0 * uPixelRatio)));
  color += mix(base, vec3(1.0), 0.35) * rim * uRim;
  // 林地隐蔽：填充降到基线以下并缓慢、不规则地起伏（约 4 秒与 10 秒两个周期叠加），每个单位相位不同；亮边只跟一半
  float beat = 0.7 * sin(uTime * 1.55 + vCover.y * 37.0) + 0.3 * sin(uTime * 0.63 + vCover.y * 13.0);
  float hidden = vCover.x * ((1.0 - uCover) + uCoverFlicker * (0.5 + 0.5 * beat));
  // 淡化（残骸）主要落在填充上，亮边保留大半：像藏在树冠下的轮廓，而不是整体变暗
  float alpha = (uFill + 0.3 * max(vTone, 0.0)) * vFade * (1.0 - hidden) + 0.55 * rim * uRim * mix(vFade, 1.0, 0.5) * (1.0 - 0.5 * hidden);
  // 地面单位底部渐隐，像从地面投出来的影像
  alpha *= mix(1.0, mix(0.45, 1.0, smoothstep(0.0, 0.14, vHeight)), uGrounded);
  gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  #include <colorspace_fragment>
}`;function tM(s,e,t,n,i){const r={value:1},a={value:e.unit.cover},o={value:e.unit.coverFlicker},c={value:e.unit.fill},l={value:e.unit.rim},u={value:e.unit.scan},h=new yt({uniforms:{uScale:r},vertexShader:_d,fragmentShader:"void main() { gl_FragColor = vec4(0.0); }",colorWrite:!1,transparent:!0}),d=new yt({uniforms:{...s,uScale:r,uGrounded:{value:t?1:0},uFill:c,uRim:l,uScan:u,uPixelRatio:typeof n=="number"?{value:n}:n,uTime:i,uCover:a,uCoverFlicker:o},vertexShader:_d,fragmentShader:eM,transparent:!0,depthWrite:!1,depthFunc:Ts});return{depth:h,body:d,setScale(f){r.value=f},setTheme(f){c.value=f.unit.fill,l.value=f.unit.rim,u.value=f.unit.scan,a.value=f.unit.cover,o.value=f.unit.coverFlicker}}}function nM(s,e,t){const n={value:1},i={value:new Me(e.projectile.body)},r={value:new Me(e.projectile[t])};return{material:new yt({uniforms:{uLightDir:s.uLightDir,uScale:n,uBody:i,uHead:r},vertexShader:`
      uniform float uScale;
      attribute float tone;
      varying vec3 vNormal;
      varying float vTone;
      void main() {
        mat4 model = modelMatrix * instanceMatrix;
        vNormal = normalize(mat3(model) * normal);
        vTone = tone;
        gl_Position = projectionMatrix * viewMatrix * model * vec4(position * uScale, 1.0);
      }`,fragmentShader:`
      uniform vec3 uLightDir;
      uniform vec3 uBody;
      uniform vec3 uHead;
      varying vec3 vNormal;
      varying float vTone;
      void main() {
        float shade = 0.72 + 0.28 * max(dot(normalize(vNormal), uLightDir), 0.0);
        vec3 color = mix(uBody * shade, uHead * 1.6, clamp(vTone, 0.0, 1.0));
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }`}),setScale(o){n.value=o},setTheme(o){i.value.set(o.projectile.body),r.value.set(o.projectile[t])}}}const vd=`
attribute vec4 garrison;
attribute float destroyedAt;
uniform float uReplayTime;
varying vec3 vNormal;
varying vec4 vGarrison;
void main() {
  #ifdef DESTROYED_BUILDING
    bool visible = uReplayTime >= destroyedAt;
  #else
    bool visible = uReplayTime < destroyedAt;
  #endif
  if (!visible) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  mat4 model = modelMatrix;
  #ifdef USE_INSTANCING
    model = model * instanceMatrix;
  #endif
  vec4 world = model * vec4(position, 1.0);
  vNormal = normalize(mat3(model) * normal);
  vGarrison = garrison;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,xd=`
${fp}
uniform vec3 uSide;
uniform vec3 uRoof;
uniform float uTint;
varying vec3 vNormal;
varying vec4 vGarrison;
void main() {
  vec3 n = normalize(vNormal);
  vec3 base = mix(uSide, uRoof, smoothstep(0.55, 0.9, n.y));
  vec3 color = lit(base, n);
  // 有步兵驻守：墙面向玩家色染一层，屋顶更亮，远看也能认出是哪一方占着；亮度与全息单位的填充相当
  vec3 held = lit(vGarrison.rgb, n) * mix(0.95, 1.25, smoothstep(0.55, 0.9, n.y));
  color = mix(color, held, vGarrison.a * uTint);
  #ifdef DESTROYED_BUILDING
    gl_FragColor = vec4(color * 0.40, 0.60);
  #else
    gl_FragColor = vec4(color, 1.0);
  #endif
  #include <colorspace_fragment>
}`;function pp(s,e){const t=new yt({uniforms:{...s,uReplayTime:{value:0},uSide:{value:new Me(e.buildings.side)},uRoof:{value:new Me(e.buildings.roof)},uTint:{value:e.garrison.tint}},vertexShader:vd,fragmentShader:xd}),n=new yt({uniforms:t.uniforms,vertexShader:vd,fragmentShader:xd,defines:{DESTROYED_BUILDING:1},transparent:!0});return{material:t,destroyed:n,setTheme(i){t.uniforms.uSide.value.set(i.buildings.side),t.uniforms.uRoof.value.set(i.buildings.roof),t.uniforms.uTint.value=i.garrison.tint}}}const gr=1;function iM(){return new yt({vertexShader:`
      void main() {
        mat4 model = modelMatrix * instanceMatrix;
        vec4 world = model * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:"void main() { gl_FragColor = vec4(0.0); }",transparent:!0,colorWrite:!1,depthWrite:!1,stencilWrite:!0,stencilWriteMask:gr,stencilFuncMask:gr,stencilRef:gr,stencilFunc:hf,stencilZPass:Vm})}function sM(){return new yt({uniforms:{uOutline:{value:1}},vertexShader:`
      uniform float uOutline;
      attribute vec3 edge;
      varying vec3 vColor;
      void main() {
        mat4 model = modelMatrix * instanceMatrix;
        vec4 world = model * vec4(position, 1.0);
        vec3 dir = transpose(inverse(mat3(model))) * edge;
        world.xyz += normalize(dir) * length(edge) * uOutline;
        vColor = instanceColor;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      varying vec3 vColor;
      void main() {
        gl_FragColor = vec4(vColor * 1.25, 1.0);
        #include <colorspace_fragment>
      }`,transparent:!0,stencilWrite:!0,stencilWriteMask:0,stencilFuncMask:gr,stencilRef:gr,stencilFunc:Wm})}const bd=`
varying vec3 vWorld;
varying vec2 vUv;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,Sd=`
uniform vec3 uLightDir;
uniform sampler2D uMap;
uniform vec3 uLow;
uniform vec3 uHigh;
uniform vec3 uBackground;
uniform float uGamma;
uniform float uRelief;
uniform vec3 uGrid;
uniform float uGridSpacing;
uniform vec3 uContour;
uniform float uContourInterval;
uniform vec4 uBounds;
uniform sampler2D uCover;
uniform float uHasCover;
uniform vec4 uCoverXform;
uniform vec3 uForest;
uniform vec3 uRoad;
uniform vec3 uWater;
uniform vec3 uBuilt;
uniform float uCanopy;
uniform float uCanopyAlpha;
uniform float uCanopyWallAlpha;
varying vec3 vWorld;
varying vec2 vUv;

float line(float coord, float width) {
  float d = abs(fract(coord - 0.5) - 0.5) / max(fwidth(coord), 1e-4);
  return 1.0 - smoothstep(width * 0.5, width * 0.5 + 1.0, d);
}

vec2 coverUv(vec2 xz) { return vec2(xz.x * uCoverXform.x + uCoverXform.y, xz.y * uCoverXform.z + uCoverXform.w); }
float forestAt(vec2 xz) { return smoothstep(0.2, 0.6, texture2D(uCover, coverUv(xz)).r); }

void main() {
  vec3 tex = texture2D(uMap, vUv).rgb;
  float lum = dot(tex, vec3(0.28, 0.56, 0.16));
  // 有地表分类时底图只给明暗起伏，地物由分类图画出
  lum = mix(lum, 0.32 + 0.35 * lum, uHasCover);
  vec3 color = mix(uLow, uHigh, pow(clamp(lum, 0.0, 1.0), uGamma));
  #ifdef ROAD_SURFACE
  if (uHasCover < 0.5) color = mix(color, uRoad, 0.75);
  #endif
  if (uHasCover > 0.5) {
    vec4 cover = texture2D(uCover, coverUv(vWorld.xz));
    color = mix(color, uWater, cover.b * 0.92);
    color = mix(color, uBuilt, cover.a * 0.6);
    #ifdef ROAD_SURFACE
    color = mix(color, uRoad, 0.75);
    #else
    color = mix(color, uRoad, cover.g * 0.75);
    #endif
    // 林冠是一层高 uCanopy 米的薄板：沿视线从冠顶高度往下找第一处林地。
    // 冠顶处命中画顶面，更低处命中画朝向镜头的侧壁；俯视时视线垂直，退化成平铺的林地
    vec3 toCamera = normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]));
    vec2 lean = toCamera.xz / max(toCamera.y, 0.25) * uCanopy;
    vec2 top = vWorld.xz + lean;
    float seen = forestAt(top);
    // 顶面：半透明的林冠色，底图的明暗起伏透得出来；边缘一圈略亮，读得出林子的轮廓
    float raw = texture2D(uCover, coverUv(top)).r;
    float rim = seen * (1.0 - smoothstep(0.5, 0.8, raw));
    vec3 ink = uForest * (1.25 + 0.9 * rim) * seen * uCanopyAlpha;
    float veil = seen * uCanopyAlpha;
    // 侧壁：冠顶以下五档，越低越暗，比顶面实一些
    for (int k = 1; k <= 5; k++) {
      float h = 1.0 - float(k) / 5.0;
      float a = forestAt(vWorld.xz + lean * h) * (1.0 - seen);
      ink += uForest * mix(0.55, 0.95, h) * a * uCanopyWallAlpha;
      veil += a * uCanopyWallAlpha;
      seen += a;
    }
    color = color * (1.0 - veil) + ink;
  }
  // 低多边形地形的每个面按坡向明暗，起伏读得出来
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  if (n.y < 0.0) n = -n;
  color *= 1.0 - uRelief * 0.5 + uRelief * 0.65 * max(dot(n, uLightDir), 0.0);
  // 两级坐标网格：细格在格子小于约 25 像素时淡出，粗格（4 倍间距）一直保留，全图时不会变成方格纸
  vec2 minor = vWorld.xz / uGridSpacing, major = minor / 4.0;
  float minorLine = max(line(minor.x, 1.0), line(minor.y, 1.0));
  float majorLine = max(line(major.x, 1.0), line(major.y, 1.0));
  float minorFade = 1.0 - smoothstep(0.02, 0.045, fwidth(minor.x));
  float majorFade = 1.0 - smoothstep(0.03, 0.09, fwidth(major.x));
  color = mix(color, uGrid, max(minorLine * 0.4 * minorFade, majorLine * 0.45 * mix(0.55, 1.0, majorFade)));
  float alt = vWorld.y / uContourInterval;
  float contour = line(alt, 1.0) * smoothstep(0.02, 0.2, fwidth(alt)) * (1.0 - smoothstep(0.6, 1.2, fwidth(alt)));
  color = mix(color, uContour, contour * 0.5);
  // 地图四边渐隐到底色，像一张放在桌上的图
  vec2 size = uBounds.zw - uBounds.xy;
  vec2 q = min(vWorld.xz - uBounds.xy, uBounds.zw - vWorld.xz) / max(size.x, size.y);
  float edge = smoothstep(0.0, 0.035, min(q.x, q.y));
  color = mix(uBackground, color, edge);
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}`;function mp(s,e,t,n){const i=new yt({uniforms:{uLightDir:s.uLightDir,uMap:{value:t},uLow:{value:new Me},uHigh:{value:new Me},uBackground:{value:new Me},uGamma:{value:1},uRelief:{value:0},uGrid:{value:new Me},uGridSpacing:{value:250},uContour:{value:new Me},uContourInterval:{value:15},uBounds:{value:[n.xmin,n.zmin,n.xmax,n.zmax]},uCover:{value:null},uHasCover:{value:0},uCoverXform:{value:[0,0,0,0]},uForest:{value:new Me},uRoad:{value:new Me},uWater:{value:new Me},uBuilt:{value:new Me},uCanopy:{value:0},uCanopyAlpha:{value:.5},uCanopyWallAlpha:{value:.7}},vertexShader:bd,fragmentShader:Sd}),r=a=>{const o=i.uniforms;o.uLow.value.set(a.terrain.low),o.uHigh.value.set(a.terrain.high),o.uBackground.value.set(a.background),o.uGamma.value=a.terrain.gamma,o.uRelief.value=a.terrain.relief,o.uGrid.value.set(a.terrain.grid),o.uGridSpacing.value=a.terrain.gridSpacing,o.uContour.value.set(a.terrain.contour),o.uContourInterval.value=a.terrain.contourInterval,o.uForest.value.set(a.terrain.forest),o.uRoad.value.set(a.terrain.road),o.uWater.value.set(a.terrain.water),o.uBuilt.value.set(a.terrain.built),o.uCanopy.value=a.terrain.canopy,o.uCanopyAlpha.value=a.terrain.canopyAlpha,o.uCanopyWallAlpha.value=a.terrain.canopyWallAlpha};return r(e),{material:i,setTheme:r,roadMaterial(){return new yt({uniforms:i.uniforms,vertexShader:bd,fragmentShader:Sd,defines:{ROAD_SURFACE:1},side:dn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})},setCover(a,o=[0,0,0,0]){i.uniforms.uCover.value=a,i.uniforms.uHasCover.value=a?1:0,i.uniforms.uCoverXform.value=o}}}function rM(s){return new yt({uniforms:{uAlpha:{value:s.unit.pad}},vertexShader:`
      attribute float strength;
      varying vec2 vUv;
      varying float vStrength;
      varying vec3 vColor;
      void main() {
        vUv = uv * 2.0 - 1.0;
        vStrength = strength;
        vColor = instanceColor;
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uAlpha;
      varying vec2 vUv;
      varying float vStrength;
      varying vec3 vColor;
      void main() {
        float r = length(vUv);
        float a = (1.0 - smoothstep(0.0, 1.0, r)) * (1.0 - smoothstep(0.0, 1.0, r)) * uAlpha * vStrength;
        gl_FragColor = vec4(vColor, a);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:Wi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}async function aM(s,e,t){const n=new Uint8Array(s);if(n[0]===31&&n[1]===139){const p=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));s=await new Response(p).arrayBuffer()}const i=new DataView(s),r=i.getUint32(0,!0),a=i.getUint32(4,!0),o=r<=65536?2:4;if(!r||!a||a%3||s.byteLength!==8+4*r+a*o)throw new Vn("道路几何数据不完整");const c=new Uint16Array(s,8,2*r),l=new Float32Array(r*3),u=new Float32Array(r*2);for(let p=0;p<r;p++){const _=c[p*2]/65535,m=c[p*2+1]/65535,g=e.xmin+_*(e.xmax-e.xmin),y=e.zmin+m*(e.zmax-e.zmin);l.set([g,t(g,y),y],p*3),u.set([_,1-m],p*2)}const h=8+4*r,d=o===2?new Uint16Array(s,h,a):new Uint32Array(s,h,a),f=new Et;return f.setAttribute("position",new It(l,3)),f.setAttribute("uv",new It(u,2)),f.setIndex(new It(d,1)),f}async function oM(s){const{scene:e}=await new lp().parseAsync(s,"");e.updateMatrixWorld(!0);const t=[];return e.traverse(n=>{if(!(n instanceof wt))return;if(!(n instanceof Xn))throw new Vn("建筑模型缺少实例数据：{0}",[n.name]);const i=[];for(let r=0;r<n.count;r++){const a=new Ve;n.getMatrixAt(r,a),i.push(a.premultiply(n.matrixWorld))}t.push({geometry:n.geometry,matrices:i,enterable:!n.name.startsWith("decor_")})}),t}function eo(s,e,t,n=!1){const i=(s.xmax-s.xmin)/e,r=(s.zmax-s.zmin)/e;return(a,o)=>{const c=Math.min(Math.max((a-s.xmin)/i,0),e-1e-4),l=Math.min(Math.max((o-s.zmin)/r,0),e-1e-4),u=Math.floor(c),h=Math.floor(l),d=c-u,f=l-h,p=(g,y)=>t[g+y*(e+1)];if(n){const g=p(u,h),y=p(u+1,h),b=p(u,h+1),x=p(u+1,h+1);return d+f<=1?g+d*(y-g)+f*(b-g):x+(1-d)*(b-x)+(1-f)*(y-x)}const _=p(u,h)+(p(u+1,h)-p(u,h))*d,m=p(u,h+1)+(p(u+1,h+1)-p(u,h+1))*d;return _+(m-_)*f}}function lM(s){const e=s.index?s.toNonIndexed():s.clone();for(const t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e.computeVertexNormals(),e}const po=s=>(s.index?s.index.count:s.getAttribute("position").count)/3,ms=64,gp=new Float32Array(1),cM=new Int32Array(gp.buffer);function ba(s){return gp[0]=s||0,cM[0]}function uM(s){const e=s.elements,t=ba(e[12])^ba(e[13])<<2^ba(-e[14])>>2;let n=Math.atan2(-e[8],e[10])*180/Math.PI;return n<-1e-4*180/Math.PI&&(n+=360),Math.imul(t,31)+ba(n)+22103|0}class _p{constructor(e,t,n){this.root=e,this.materials=t,this.bounds=n}root;materials;bounds;footprints=[];refs=[];grid=new Map;batches=[];maskMaterial=iM();outlineMaterial=sM();lit=new Set;networkIds=new Map;signature="";triangles=0;add(e,t,n=!0){e.boundingBox||e.computeBoundingBox();const i=e.boundingBox,r=new Nn,a=t.filter(_=>(r.copy(i).applyMatrix4(_),r.max.x>=this.bounds.xmin&&r.min.x<=this.bounds.xmax&&r.max.z>=this.bounds.zmin&&r.min.z<=this.bounds.zmax));if(!a.length)return;const o=lM(e);o.boundingBox=i.clone();const c=new pn(new Float32Array(a.length*4),4).setUsage(Dt),l=new pn(new Float32Array(a.length).fill(1/0),1);o.setAttribute("garrison",c),o.setAttribute("destroyedAt",l),o.clearGroups(),o.addGroup(0,o.getAttribute("position").count,0),o.addGroup(0,o.getAttribute("position").count,1);const u=new Xn(o,this.materials[0],a.length);u.renderOrder=-2;const h=this.batches.length,d=new P,f=new P,p=new P;a.forEach((_,m)=>{if(u.setMatrixAt(m,_),!n)return;const g=_.elements,y=Math.hypot(g[0],g[1],g[2]),b=Math.hypot(g[8],g[9],g[10]),x=(i.min.x+i.max.x)/2,w=(i.min.z+i.max.z)/2;d.set(x,0,w).applyMatrix4(_),f.set(x,i.min.y,w).applyMatrix4(_),p.set(x,i.max.y,w).applyMatrix4(_);const M=Math.hypot(g[0],g[2])||1,v=Math.hypot(g[8],g[10])||1,S=this.footprints.length;this.footprints.push({x:d.x,z:d.z,ux:g[0]/M,uz:g[2]/M,vx:g[8]/v,vz:g[10]/v,hx:(i.max.x-i.min.x)/2*y,hz:(i.max.z-i.min.z)/2*b,base:f.y,top:p.y}),this.refs.push({batch:h,index:m});const U=uM(_);this.networkIds.set(U,this.networkIds.has(U)?-1:S);const A=Math.hypot(this.footprints[S].hx,this.footprints[S].hz);for(let C=Math.floor((d.x-A)/ms);C<=Math.floor((d.x+A)/ms);C++)for(let D=Math.floor((d.z-A)/ms);D<=Math.floor((d.z+A)/ms);D++){const F=C*100003+D,L=this.grid.get(F);L?L.push(S):this.grid.set(F,[S])}}),u.computeBoundingSphere(),this.root.add(u),this.batches.push({geometry:o,mesh:u,garrison:c,destroyedAt:l,matrices:a,highlight:null}),this.triangles+=po(o)*a.length}at(e,t,n){const i=this.grid.get(Math.floor(e/ms)*100003+Math.floor(n/ms));if(!i)return-1;for(const r of i){const a=this.footprints[r];if(t<a.base+1.5||t>a.top+3)continue;const o=e-a.x,c=n-a.z;if(Math.abs(o*a.ux+c*a.uz)<=a.hx+.5&&Math.abs(o*a.vx+c*a.vz)<=a.hz+.5)return r}return-1}setDestructions(e){for(const{destroyedAt:t,mesh:n}of this.batches)n.material=this.materials[0],t.array.fill(1/0),t.needsUpdate=!0;for(const[t,n]of e){let i;for(let c=-3;c<=3;c++){const l=this.networkIds.get(n+c|0);if(l!==void 0){if(l<0||i!==void 0){i=void 0;break}i=l}}if(i===void 0)continue;const{batch:r,index:a}=this.refs[i];this.batches[r].mesh.material=this.materials;const o=this.batches[r].destroyedAt;o.setX(a,Math.min(t,o.getX(a)))}}set(e){let t="";for(const[r,a]of e)t+=`${r}:${a.getHex()},`;if(t===this.signature)return;this.signature=t;const n=new Set;for(const r of this.lit){const a=this.refs[r],o=this.batches[a.batch];o.garrison.setXYZW(a.index,0,0,0,0),n.add(o)}this.lit.clear();const i=new Map;for(const[r,a]of e){const o=this.refs[r];if(!o)continue;const c=this.batches[o.batch];c.garrison.setXYZW(o.index,a.r,a.g,a.b,1),n.add(c),this.lit.add(r);const l=i.get(c)??[];l.push({index:o.index,color:a}),i.set(c,l)}for(const r of n)r.garrison.needsUpdate=!0;for(const r of this.batches){const a=i.get(r)??[];if(!a.length){r.highlight&&(r.highlight.mask.visible=r.highlight.outline.visible=!1);continue}if(!r.highlight||r.highlight.outline.instanceMatrix.count<a.length){r.highlight&&(this.root.remove(r.highlight.mask,r.highlight.outline),r.highlight.mask.dispose(),r.highlight.outline.dispose()),r.geometry.hasAttribute("edge")||r.geometry.setAttribute("edge",hy(r.geometry));const l=new Xn(r.geometry,this.outlineMaterial,Math.max(8,a.length*2)),u=new Xn(r.geometry,this.maskMaterial,0);u.instanceMatrix=l.instanceMatrix,u.renderOrder=-1.5,l.renderOrder=-1,u.frustumCulled=l.frustumCulled=!1,this.root.add(u,l),r.highlight={mask:u,outline:l}}const{mask:o,outline:c}=r.highlight;a.forEach(({index:l,color:u},h)=>{c.setMatrixAt(h,r.matrices[l]),c.setColorAt(h,u)}),o.count=c.count=a.length,o.visible=c.visible=!0,c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}}frame(e,t){this.outlineMaterial.uniforms.uOutline.value=t*e}dispose(){for(const e of this.batches)e.mesh.dispose(),e.geometry.dispose(),e.highlight?.mask.dispose(),e.highlight?.outline.dispose();this.maskMaterial.dispose(),this.outlineMaterial.dispose()}}function vp(s,e,t,n,i,r,a,o,c,l){let u=0,h=a,d=null;return{root:s,bounds:e,height:t,buildings:r.footprints.length,get triangles(){return o+u+r.triangles},setBuildingDestructions:f=>r.setDestructions(f),sampleBuildings:f=>{i.material.uniforms.uReplayTime.value=f},async addRoads(f){const p=await aM(f,e,c),_=n.roadMaterial(),m=new wt(p,_);m.name="Roads",m.renderOrder=1,s.add(m),u=po(p),l.push(p,_)},buildingAt:(f,p,_)=>r.at(f,p,_),building:f=>r.footprints[f],setGarrisons:f=>r.set(f),frame:f=>r.frame(f,h.garrison.outlinePx),get cover(){return d},setCover(f){d?.dispose(),d=f,n.setCover(f?.texture??null,f?.uv)},setTheme(f){h=f,n.setTheme(f),i.setTheme(f)},dispose(){for(const f of l)f.dispose();r.dispose(),d?.dispose(),n.material.dispose(),i.material.dispose(),i.destroyed.dispose()}}}function xp(s,e,t){const{bounds:n,segments:i}=t,r=n.xmax-n.xmin,a=n.zmax-n.zmin,o=new qn(r,a,i,i).rotateX(-Math.PI/2).translate(n.xmin+r/2,0,n.zmin+a/2),c=o.getAttribute("position"),l=new Float32Array((i+1)*(i+1));for(let w=0;w<c.count;w++){const M=c.getX(w),v=c.getZ(w),S=t.heightAt(M,v);c.setY(w,S);const U=Math.round((M-n.xmin)/r*i),A=Math.round((v-n.zmin)/a*i);l[U+A*(i+1)]=S}const u=eo(n,i,l,!0),h=t.buildingGround?dp(o,n,i,t.buildingGround,u):eo(n,i,l),d=mp(s,e,t.map,n),f=new Pn;f.add(new wt(o,d.material));const p=pp(s,e),_=new _p(f,[p.material,p.destroyed],n),m=new li(1,1,1).translate(0,.5,0),g=new yn,y=new P,b=new P,x=new P(0,1,0);t.buildings?.length&&_.add(m,t.buildings.map(w=>new Ve().compose(b.set(w.x,h(w.x,w.z)-.5,w.z),g.setFromAxisAngle(x,w.yaw),y.set(w.w,w.h,w.l))));for(const w of t.templates??[])_.add(w.geometry,w.matrices,w.enterable);return vp(f,n,h,d,p,_,e,po(o),t.buildingGround?h:u,[o,m,t.map])}async function hM(s,e,t,n){const i=await new lp().parseAsync(t,"");i.scene.updateMatrixWorld(!0);const r=[],a=new Map;if(i.scene.traverse(S=>{if(!(S instanceof wt))return;if(S.geometry.getAttribute("uv")){r.push(S);return}const U=a.get(S.geometry)??{matrices:[],enterable:!S.name.startsWith("decor_")};U.matrices.push(S.matrixWorld.clone()),a.set(S.geometry,U)}),r.length!==1)throw new Vn("地图 GLB 应有一块地形网格，实际 {0} 块",[r.length]);const o=r[0],c=o.geometry.clone().applyMatrix4(o.matrixWorld),l=o.material.map;if(!l)throw new Vn("地图 GLB 的地形没有底图");const u=c.getAttribute("position");let h=1/0,d=-1/0,f=1/0,p=-1/0;for(let S=0;S<u.count;S++)h=Math.min(h,u.getX(S)),d=Math.max(d,u.getX(S)),f=Math.min(f,u.getZ(S)),p=Math.max(p,u.getZ(S));const _={xmin:h,xmax:d,zmin:f,zmax:p},m=Math.round(Math.sqrt(u.count))-1,g=new Float32Array((m+1)*(m+1));for(let S=0;S<u.count;S++){const U=Math.round((u.getX(S)-h)/(d-h)*m),A=Math.round((u.getZ(S)-f)/(p-f)*m);g[U+A*(m+1)]=u.getY(S)}const y=mp(s,e,l,_),b=pp(s,e),x=new Pn;x.add(new wt(c,y.material));const w=new _p(x,[b.material,b.destroyed],_);for(const[S,{matrices:U,enterable:A}]of a)w.add(S,U,A);const M=eo(_,m,g,!0),v=n?dp(c,_,m,n,M):eo(_,m,g);return vp(x,_,v,y,b,w,e,po(c),n?v:M,[c,l])}function dM(s,e,t){const n=new Set(e.map(l=>l.zone)),i=s.layouts.matchmaking??[],r=Object.values(s.layouts).filter(l=>[...n].every(u=>l.includes(u))),a=t?r.filter(l=>l.length===t):[],o=l=>l.find(u=>u===i)??[...l].sort((u,h)=>u.length-h.length)[0],c=new Set(a.length?o(a):r.length?o(r):[...i,...n]);return s.objectives.filter(l=>c.has(l.uid)).map(l=>({uid:l.uid,name:l.name,outline:l.outline}))}const fM=128,bp=(s,e)=>(s.endsWith("/")?s:`${s}/`)+e;async function zi(s){const e=await fetch(s);if(!e.ok)throw new Error(`${s.split("/").slice(-2).join("/")} ${e.status}`);return e}async function pM(s){return(await zi(bp(s,"index.json"))).json()}function mM(s,e){if(!e)return;const t=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"");return s.find(n=>t(n.scene)===t(e))}function gM(s,e){const{cols:t,rows:n,step:i,origin:r,scale:a}=s.heights;return(o,c)=>{const l=Math.min(Math.max((o-r[0])/i,0),t-1.0001),u=Math.min(Math.max((c-r[1])/i,0),n-1.0001),h=Math.floor(l),d=Math.floor(u),f=l-h,p=u-d,_=(y,b)=>e[b*t+y]*a,m=_(h,d)+(_(h+1,d)-_(h,d))*f,g=_(h,d+1)+(_(h+1,d+1)-_(h,d+1))*f;return m+(g-m)*p}}async function _M(s,e,t,n){const i=bp(s,`${e.slug}/`),r=await(await zi(i+"map.json")).json();let a;const o=r.buildingGround?zi(i+r.buildingGround).then(l=>l.arrayBuffer()):void 0;if(r.terrain){const[l,u]=await Promise.all([zi(i+r.terrain).then(h=>h.arrayBuffer()),o]);a=await hM(t,n,l,u)}else{const[l,u,h,d]=await Promise.all([zi(i+"terrain-heights.bin").then(p=>p.arrayBuffer()),new Vf().loadAsync(i+"minimap.jpg"),r.buildings?zi(i+r.buildings).then(p=>p.arrayBuffer()).then(oM):[],o]),f=new Int16Array(l);if(f.length!==r.heights.cols*r.heights.rows)throw new Vn("高度网格大小与 map.json 不符");u.colorSpace=kt,u.anisotropy=4,a=xp(t,n,{bounds:r.bounds,segments:fM,heightAt:gM(r,f),map:u,templates:h,buildingGround:d})}let c=!1;if(r.roads)try{await a.addRoads(await(await zi(i+r.roads)).arrayBuffer()),c=!0}catch(l){console.warn("道路几何载入失败，使用地表分类道路。",l)}return a.setCover(await my(i,c).catch(()=>null)),{entry:e,info:r,terrain:a}}const vM=s=>new yt({uniforms:{uColor:{value:s}},vertexShader:`
    attribute vec2 glow;
    varying vec2 vGlow;
    void main() { vGlow = glow; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform vec3 uColor;
    varying vec2 vGlow;
    void main() {
      gl_FragColor = vec4(uColor * vGlow.x, vGlow.y);
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,side:dn,blending:Wi});function xM(s,e,t,n){const i=[],r=[],a=[],o=new ae,c=new ae,l=new ae,u=new ae,h=(_,m,g,y,b)=>{i.push(_,m,g),r.push(y,b)};for(let _=0;_<s.length;_++){const m=s[_],g=s[(_+s.length-1)%s.length],y=s[(_+1)%s.length];o.set(m.x-g.x,m.z-g.z).normalize(),c.set(y.x-m.x,y.z-m.z).normalize(),l.set(-o.y-c.y,o.x+c.x).normalize();const b=t/Math.max(.45,l.dot(u.set(-c.y,c.x))),x=l.x*b,w=l.y*b;h(m.x-x,m.y+3,m.z-w,1.25,.8),h(m.x+x,m.y+3,m.z+w,1.25,.8),h(m.x+x,m.y-1.5,m.z+w,.85,.7),h(m.x,m.y+3,m.z,1.3,.36),h(m.x,m.y+3+n*.35,m.z,.95,.15),h(m.x,m.y+3+n,m.z,.5,0);const M=_*6,v=(_+1)%s.length*6;for(const[S,U]of[[0,1],[1,2],[3,4],[4,5]])a.push(M+S,v+S,v+U,M+S,v+U,M+U)}const d=new Et;d.setAttribute("position",new gt(i,3)),d.setAttribute("glow",new gt(r,2)),d.setIndex(a);const f=new wt(d,vM(e));f.renderOrder=2;const p=new Ls(new Et().setFromPoints([...s,s[0]].map(_=>new P(_.x,_.y+3.2,_.z))),new lo({color:e,transparent:!0,opacity:.85}));return[f,p]}class bM{constructor(e,t){this.scene=e,this.theme=t}scene;zones=new Map;theme;build(e,t,n=2.8,i=34){this.clear();for(const r of e){const a=[];r.outline.forEach(([h,d],f)=>{const[p,_]=r.outline[(f+1)%r.outline.length],m=Math.max(1,Math.ceil(Math.hypot(p-h,_-d)/40));for(let g=0;g<m;g++){const y=h+(p-h)*g/m,b=d+(_-d)*g/m;a.push(new P(y,t(y,b)+2,b))}});const o=new Me(this.theme.objective.neutral),c=new Pn;c.add(...xM(a,o,n,i)),this.scene.add(c);const l=r.outline.reduce((h,d)=>h+d[0],0)/r.outline.length,u=r.outline.reduce((h,d)=>h+d[1],0)/r.outline.length;this.zones.set(r.id,{shape:r,group:c,color:o,owner:"neutral",anchor:new P(l,t(l,u)+8,u)})}}setOwner(e,t){const n=this.zones.get(e);!n||n.owner===t||(n.owner=t,this.paint(n))}paint(e){e.color.set(this.theme.objective[e.owner]),e.group.traverse(t=>{t instanceof Ls&&t.material.color.copy(e.color)})}ownerColor(e){return this.theme.objective[e]}entries(){return[...this.zones.values()].map(e=>({id:e.shape.id,name:e.shape.name,owner:e.owner,anchor:e.anchor}))}setTheme(e){this.theme=e;for(const t of this.zones.values())this.paint(t)}clear(){for(const e of this.zones.values())this.scene.remove(e.group),e.group.traverse(t=>{(t instanceof wt||t instanceof Ls)&&(t.geometry.dispose(),t.material.dispose())});this.zones.clear()}}const yd={missile:{trailSeconds:1.6,width:.7,gain:.9,flash:1.2},bomb:{trailSeconds:.8,width:.6,gain:.6,flash:0},indirect:{trailSeconds:1.4,width:.7,gain:.6,flash:1.6},rocket:{trailSeconds:.5,width:.65,gain:.65,flash:1},shell:{trailSeconds:.14,width:.4,gain:1.6,flash:.9},bullet:{trailSeconds:.07,width:.22,gain:.9,flash:.45}},Md=new P(0,0,1);class SM{batches=new Map;matrix=new Ve;quat=new yn;scale=new P;dir=new P;worldPerPixel=1;counts={missile:0,bomb:0,indirect:0,rocket:0,shell:0,bullet:0};constructor(e,t,n,i=1024){for(const r of Ja){const a=nM(t,n,r),o=new Xn(Ir(r).geometry,a.material,i);o.instanceMatrix.setUsage(Dt),o.frustumCulled=!1,o.renderOrder=4,o.count=0,e.add(o),this.batches.set(r,{mesh:o,material:a,count:0})}}begin(e){this.worldPerPixel=e;for(const t of this.batches.values())t.count=0;for(const t of Object.keys(this.counts))this.counts[t]=0}add(e,t,n){if(this.counts[e]++,e==="bullet")return;const i=this.batches.get(e);i.count>=i.mesh.instanceMatrix.count||(this.quat.setFromUnitVectors(Md,n.lengthSq()>1e-8?this.dir.copy(n).normalize():Md),this.matrix.compose(t,this.quat,this.scale.setScalar(1)),i.mesh.setMatrixAt(i.count++,this.matrix))}end(){for(const[e,t]of this.batches)t.material.setScale(rp(Ir(e),this.worldPerPixel)),t.mesh.count=t.count,t.mesh.visible=t.count>0,t.count&&(t.mesh.instanceMatrix.clearUpdateRanges(),t.mesh.instanceMatrix.addUpdateRange(0,t.count*16),t.mesh.instanceMatrix.needsUpdate=!0)}get stats(){return{...this.counts}}setTheme(e){for(const t of this.batches.values())t.material.setTheme(e)}}class yM{constructor(e,t=24e3){this.capacity=t,this.xyz=new Float32Array(t*12),this.rgb=new Float32Array(t*12),this.profile=new Float32Array(t*8);const n=new Uint32Array(t*6);for(let r=0;r<t;r++)n.set([4*r,4*r+1,4*r+2,4*r+2,4*r+1,4*r+3],r*6);this.geometry.setIndex(new It(n,1)),this.geometry.setAttribute("position",new It(this.xyz,3).setUsage(Dt)),this.geometry.setAttribute("color",new It(this.rgb,3).setUsage(Dt)),this.geometry.setAttribute("profile",new It(this.profile,2).setUsage(Dt));const i=new yt({uniforms:{uCore:{value:.22}},vertexShader:`
        attribute vec3 color;
        attribute vec2 profile;
        varying vec3 vInk;
        varying vec2 vShape;
        void main() {
          vInk = color;
          vShape = profile;
          gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform float uCore;
        varying vec3 vInk;
        varying vec2 vShape;
        void main() {
          float x = abs(vShape.x);
          float aa = fwidth(x);
          float core = 1.0 - smoothstep(uCore - aa, uCore + aa, x);
          float glow = exp(-x * x * 5.0) * (1.0 - smoothstep(0.7, 1.0, x));
          gl_FragColor = vec4(vInk * (1.0 + 0.45 * core), vShape.y * (0.95 * core + 0.32 * glow));
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,side:dn,blending:Wi});this.mesh=new wt(this.geometry,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,e.add(this.mesh)}capacity;xyz;rgb;profile;geometry=new Et;mesh;count=0;forward=new P;normal=new P;delta=new P;begin(e,t){this.count=0,e.getWorldDirection(this.forward),this.mesh.material.uniforms.uCore.value=t}segment(e,t,n,i,r,a,o){if(this.count>=this.capacity||(this.delta.subVectors(t,e),this.delta.lengthSq()<1e-6))return;this.normal.crossVectors(this.delta,this.forward).normalize();const c=this.count++,l=this.normal,u=(h,d,f,p,_)=>{const m=(c*4+h)*3,g=(c*4+h)*2;this.xyz[m]=d.x+l.x*f*p,this.xyz[m+1]=d.y+l.y*f*p,this.xyz[m+2]=d.z+l.z*f*p,this.rgb[m]=n.r,this.rgb[m+1]=n.g,this.rgb[m+2]=n.b,this.profile[g]=f,this.profile[g+1]=_};u(0,e,-1,i,a),u(1,e,1,i,a),u(2,t,-1,r,o),u(3,t,1,r,o)}end(){for(const e of Object.values(this.geometry.attributes))e.clearUpdateRanges(),this.count&&(e.addUpdateRange(0,this.count*4*e.itemSize),e.needsUpdate=!0);this.geometry.setDrawRange(0,this.count*6),this.mesh.visible=this.count>0}get segments(){return this.count}}const Bi=new P,ki=new P,dl=new P,wd=new Me,fl=(s,e)=>{if(e<=0||s>=e)return 1;const t=s/e;return t*t*(3-2*t)};function pl(s,e,t,n,i,r,a,o=14,c=0,l=0){wd.copy(i).multiplyScalar(a);const u=n/o;if(!e(t,ki))return;ki.y+=c;let h=1,d=0;const f=(p,_,m,g,y,b)=>s.segment(p,_,wd,r*(.35+.65*m)*(.55+.45*y),r*(.35+.65*g)*(.55+.45*b),m**1.3*y,g**1.3*b);for(let p=1;p<=o;p++){const _=t-p*u;if(!e(_,Bi))return;Bi.y+=c;const m=1-p/o,g=Bi.distanceTo(ki),y=d+g;if(d<l&&y>l&&g>0){const b=(l-d)/g;dl.lerpVectors(ki,Bi,b);const x=h+(m-h)*b;f(dl,ki,x,h,1,fl(d,l)),f(Bi,dl,m,x,1,1)}else f(Bi,ki,m,h,fl(y,l),fl(d,l));ki.copy(Bi),h=m,d=y}}const Sp=new Map([...[68,87,132,136,149,152,192,193,237,349,414,420,606,612].map(s=>[s,50]),[73,30]]),Sc=s=>Sp.has(s);function MM(s,e){const t=[];s.shots.forEach((i,r)=>{const a=Sp.get(i.ammo);if(a===void 0)return;const o=e(r);o&&t.push({source:"shell",unit:i.shooter,x:o.to.x,z:o.to.z,r:a,start:i.t+o.duration,duration:60,fade:3})});const n={x:0,y:0,z:0};for(const[i,r]of s.vehicleSmoke){const a=s.byId.get(r);if(!a||a.type!==ln.Vehicle||!Kt(a.track,i,n))continue;const o=wl(a.track,i,NaN),c=7,l=n.x+(Number.isFinite(o)?Math.sin(o)*c:0),u=n.z+(Number.isFinite(o)?Math.cos(o)*c:0);t.push({source:"vehicle",unit:r,x:l,z:u,r:35,start:i,duration:30,fade:2.3})}return t}const wM=60+Dr,on=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`;class TM{constructor(e,t){this.scene=e,this.layers=t,t.terrain.setBuildingDestructions(e.buildingDestructions);for(const n of e.units)this.modelKind.set(n.id,n.model);for(const n of e.players)this.team.set(n.id,n.team);for(const n of id)this.kindColors[n]=new Me}scene;layers;modelKind=new Map;styles=new Map;colors=new Map;kindColors={};wreck=new Me;team=new Map;objectiveAlphaTeam=null;flights=new Map;garrisons=new Map;noGarrisons=new Map;inside=new Map;counts={garrisoned:0,carried:0,covered:0,wrecks:0};setStyles(e,t,n,i=!1){this.styles=e,this.colors=new Map([...e].map(([r,a])=>[r,new Me(a.color)]));for(const r of id)this.kindColors[r].set(t.projectile[r]);this.wreck.set(t.unit.wreck),this.objectiveAlphaTeam=i?"alpha":n===null?null:this.team.get(n)??null,this.garrisons.clear()}position=(e,t,n)=>Kt(e.track,t,n)?(e.air||(n.y=this.layers.terrain.height(n.x,n.z)),!0):!1;ground=(e,t)=>this.layers.terrain.height(e,t);flight(e){let t=this.flights.get(e);return t===void 0&&(t=Jd(this.scene,this.scene.shots[e],this.position,this.ground),this.flights.set(e,t)),t}ammoKind(e){return this.scene.ammo.get(e)?.kind??"missile"}smokeCues(){return MM(this.scene,e=>this.flight(e))}zoneOwner(e,t){let n=null;for(const i of this.scene.control){if(i.t>t)break;i.zone===e&&(n=i.owner)}return n===null?"neutral":n===this.objectiveAlphaTeam?"alpha":"bravo"}label(e){const t=this.scene.byId.get(e);return t?`${this.styles.get(t.player)?.label??""} ${t.name}`.trim():""}draw(e,t,n,i){const{units:r,terrain:a,effects:o,zones:c}=this.layers;a.sampleBuildings(e);const l=t;this.garrisons.clear(),this.inside.clear(),this.counts={garrisoned:0,carried:0,covered:0,wrecks:0};for(const u of this.scene.units){const{phase:h,carrier:d}=Ga(u,e);if(h==="absent")continue;if(h==="carried"){this.counts.carried++;const w=this.scene.byId.get(d);w&&u.id===r.selected&&this.position(w,e,Bt)&&r.ring(u.id,Bt.x,a.height(Bt.x,Bt.z),Bt.z,10);continue}const f=u.air,p=h==="wreck"?u.death:e;if(!Kt(u.track,p,en))continue;const _=a.height(en.x,en.z),m=u.id===r.selected,g=this.colors.get(u.player)??this.wreck,y=this.modelKind.get(u.id);if(h==="wreck"){if(f)continue;this.counts.wrecks++,r.add({id:u.id,kind:y,position:Bt.set(en.x,_,en.z),ground:_,yaw:wl(u.track,p),color:this.wreck,fade:n.unit.wreckOpacity,bare:!0,air:!1});continue}if(u.foot&&i.garrison){const w=a.buildingAt(en.x,en.y,en.z);if(w>=0){this.counts.garrisoned++,this.inside.set(u.id,w),(!this.garrisons.has(w)||this.styles.get(u.player)?.role==="self")&&this.garrisons.set(w,g);const M=a.building(w),v=Math.max(M.hx,M.hz);r.ring(u.id,M.x,M.base,M.z,v*1.25),r.pickable(u.id,M.x,M.top,M.z,v);continue}}Bt.set(en.x,f?en.y:_,en.z);let b=0;!f&&i.cover&&a.cover&&(b=Math.min(1,a.cover.forest(en.x,en.z)*1.6),b>0&&this.counts.covered++);const x=r.add({id:u.id,kind:y,position:Bt,ground:_,yaw:wl(u.track,e),color:g,cover:b,air:f,scale:m?1.25:1});if(i.trails){yp=u,to=Math.max(u.born,fm(u,e)),Mp=f,wp=a;const w=u.model==="jet"||u.model==="bomber"?n.trail.jetSeconds:f?n.trail.airSeconds:n.trail.groundSeconds,M=n.trail.glowPx*l*(m?1.45:1);pl(this.layers.trails,EM,e,w,g,M,n.trail.gain*(1-.35*b),12,f?0:1.5+2*l,x*n.trail.head)}}a.setGarrisons(i.garrison?this.garrisons:this.noGarrisons),i.shots&&(this.drawMissiles(e,l,n),this.drawShots(e,l,n,i.bullets));for(let u=Vi(this.scene.deaths,e-ja,h=>h[0]);u<this.scene.deaths.length;u++){const[h,,d]=this.scene.deaths[u];if(h>e)break;const f=this.scene.byId.get(d);f&&e-h<ja&&this.position(f,h,Bt)&&o.pulse(Bt,e-h)}for(const u of this.scene.zones)c.setOwner(u.uid,this.zoneOwner(u.uid,e))}drawMissiles(e,t,n){const{projectiles:i,effects:r,trails:a}=this.layers;for(const o of this.scene.missiles){if(o.born>e)break;if(e>=o.end+Dr)continue;const c=this.ammoKind(o.ammo),l=yd[c];e-o.born<Qa&&Kt(o.track,o.born,Bt)&&r.flash(Bt,e-o.born,l.flash),e<o.end?(Kt(o.track,e,Bt),Kt(o.track,Math.max(o.born,e-.05),Sa),i.add(c,Bt,Ed.subVectors(Bt,Sa)),Tp=o.track,to=o.born,pl(a,AM,e,l.trailSeconds,this.kindColors[c],n.trail.glowPx*l.width*t,l.gain,10)):Kt(o.track,o.end,Bt)&&r.impact(Bt,this.scene.ammo.get(o.ammo)?.aoe??0,e-o.end)}}drawShots(e,t,n,i){const{projectiles:r,effects:a,trails:o}=this.layers,c=this.scene.shots;for(let l=Vi(c,e-wM,u=>u.t);l<c.length&&c[l].t<=e;l++){const u=c[l],h=this.ammoKind(u.ammo);if(h==="bullet"&&!i)continue;const d=e-u.t,f=this.flight(l);if(!f)continue;const p=yd[h];d<Qa&&a.flash(f.from,d,p.flash),d<f.duration?((f.apex>0||f.drop)&&a.mark(f.to,Math.max(f.aoe,4),d/f.duration,this.kindColors[h]),Aa(f,d/f.duration,Bt),Aa(f,Math.max(0,d-.03)/f.duration,Sa),Aa(f,Math.min(f.duration,d+.03)/f.duration,Td),r.add(h,Bt,Ed.subVectors(Td,Sa)),yc=f,Mc=u.t,pl(o,RM,e,Math.min(p.trailSeconds,f.duration),this.kindColors[h],n.trail.glowPx*p.width*t,p.gain,h==="bullet"?2:8)):h!=="bullet"&&d<f.duration+Dr&&!Sc(u.ammo)&&a.impact(f.to,Math.max(f.aoe,2),d-f.duration)}}status(e,t){const n=this.scene.byId.get(e);if(!n)return"";const{phase:i,carrier:r}=Ga(n,t);return i==="carried"?ve("乘坐 {0}",this.scene.byId.get(r)?.name??ve("载具")):i==="wreck"||n.death!==null&&t>=n.death?ve("已被击毁（{0}）",on(n.death)):i==="absent"?t<n.born?ve("{0} 部署",on(n.born)):ve("已离场"):this.inside.has(e)?ve("驻守建筑"):!n.air&&Kt(n.track,t,en)&&(this.layers.terrain.cover?.forest(en.x,en.z)??0)>.3?ve("在林地里"):ve("在场")}get stats(){return this.counts}}const Bt=new P,en=new P,Sa=new P,Td=new P,Ed=new P;let yp=null,to=0,Mp=!1,wp=null,Tp=new Float32Array,yc=null,Mc=0;function EM(s,e){return s<to||!Kt(yp.track,s,e)?!1:(Mp||(e.y=wp.height(e.x,e.z)),!0)}function AM(s,e){return s>=to&&Kt(Tp,s,e)}function RM(s,e){return s<Mc?!1:(Aa(yc,(s-Mc)/yc.duration,e),!0)}function Ad(s){return s==="touch"?8:4}function Rd(s,e){const t=e.x-s.x,n=e.y-s.y;return{x:(s.x+e.x)/2,y:(s.y+e.y)/2,distance:Math.hypot(t,n),angle:Math.atan2(n,t)}}function CM(s,e){const t=s.renderer.domElement,n=new Map;let i=null,r=null,a=null,o=!1;function c(p){const _=t.getBoundingClientRect();return{x:p.clientX-_.left,y:p.clientY-_.top}}function l(){i=null,r=null,a=null;const[p,_]=n.values();n.size===1&&(i={start:{...p},last:{...p},moved:!1}),n.size===2&&(r={start:Rd(p,_),span:s.span,yaw:s.yaw,moved:!1})}function u(p){if(!a)return;const _=s.groundAt(p.x,p.y);_&&s.focus.sub(_.sub(a))}function h(p){if(!i)return;const{start:_,last:m}=i;if(!i.moved){if(Math.hypot(p.x-_.x,p.y-_.y)<Ad(p.type))return;i.moved=!0,o=!1,p.pan&&(e.onPanStart?.(),a=s.groundAt(_.x,_.y))}p.pan?u(p):(s.yaw-=(p.x-m.x)*.006,s.tilt=Math.min(Math.PI/2,Math.max(.35,s.tilt+(p.y-m.y)*.004))),i.last={x:p.x,y:p.y},s.invalidate()}function d(){if(!r)return;const[p,_]=n.values(),m=Rd(p,_),g=r.start;if(Math.min(m.distance,g.distance)<12){l();return}const y=m.angle-g.angle;if(!r.moved){const b=Math.abs(Math.sin(y/2))*g.distance;if(Math.max(Math.hypot(m.x-g.x,m.y-g.y),Math.abs(m.distance-g.distance),b)<5)return;e.onPanStart?.(),a=s.groundAt(g.x,g.y),r.moved=!0}s.span=Math.max(s.minSpan,Math.min(s.maxSpan,r.span*g.distance/m.distance)),s.yaw=r.yaw+y,u(m),s.invalidate()}t.addEventListener("contextmenu",p=>p.preventDefault()),t.addEventListener("mousedown",p=>{p.button===1&&p.preventDefault()}),t.addEventListener("auxclick",p=>p.preventDefault()),t.addEventListener("pointerdown",p=>{const _=n.values().next().value;if(p.button>2||_&&(_.type!=="touch"||p.pointerType!=="touch"))return;const m=p.button===1||p.button===2||p.shiftKey||(e.panOnDrag?.(p.pointerType)??p.pointerType==="touch");n.set(p.pointerId,{...c(p),type:p.pointerType,pan:m,primaryButton:p.button===0}),o=n.size===1,l(),t.setPointerCapture(p.pointerId),e.onLeave?.()}),t.addEventListener("pointermove",p=>{const _=c(p),m=n.get(p.pointerId);if(!m){!n.size&&p.pointerType!=="touch"&&e.onHover?.(_.x,_.y);return}Object.assign(m,_),i?h(m):r&&d()});function f(p){const _=n.get(p.pointerId);if(_){if(p.type==="pointerup"&&o&&_.primaryButton&&i){const m=c(p);Math.hypot(m.x-i.start.x,m.y-i.start.y)<Ad(_.type)&&e.onClick?.(m.x,m.y,_.type)}n.delete(p.pointerId),o=!1,l()}}t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("lostpointercapture",f),t.addEventListener("pointerleave",()=>e.onLeave?.()),t.addEventListener("wheel",p=>{p.preventDefault();const _=p.deltaMode===WheelEvent.DOM_DELTA_LINE?16:p.deltaMode===WheelEvent.DOM_DELTA_PAGE?s.height:1,m=p.deltaY*_;if(!m||n.size)return;const g=c(p),y=Math.exp(Math.min(160,Math.max(-160,m))*.0018);e.onZoom?.(y,g.x,g.y)||s.zoomAt(y,g.x,g.y)},{passive:!1})}const LM={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class zr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const PM=new Br(-1,1,1,-1,0,1);class UM extends Et{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}}const IM=new UM;class Ep{constructor(e){this._mesh=new wt(IM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,PM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class wc extends zr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nu.clone(e.uniforms),this.material=new yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ep(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Cd extends zr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class DM extends zr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class NM{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new Un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wc(LM),this.copyPass.material.blending=Hi,this.timer=new Q0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Cd!==void 0&&(a instanceof Cd?n=!0:a instanceof DM&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class OM extends zr{constructor(){super(),this.isOutputPass=!0,this.uniforms=nu.clone(ya.uniforms),this.material=new kf({name:ya.name,uniforms:this.uniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader}),this._fsQuad=new Ep(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Bc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class FM extends zr{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Me}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const BM={name:"HorizontalTiltShiftShader",uniforms:{tDiffuse:{value:null},h:{value:1/512},r:{value:.35}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;
		uniform float r;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			float hh = h * abs( r - vUv.y );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * hh, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * hh, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * hh, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * hh, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * hh, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * hh, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * hh, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * hh, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`},kM={name:"VerticalTiltShiftShader",uniforms:{tDiffuse:{value:null},v:{value:1/512},r:{value:.35}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;
		uniform float r;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			float vv = v * abs( r - vUv.y );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * vv ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * vv ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * vv ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * vv ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * vv ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * vv ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * vv ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * vv ) ) * 0.051;

			gl_FragColor = sum;

		}`};class zM{composer;scenePass;horizontal=new wc(BM);vertical=new wc(kM);constructor(e,t,n){this.composer=new NM(e),this.composer.renderTarget1.stencilBuffer=!0,this.composer.renderTarget2.stencilBuffer=!0,this.scenePass=new FM(t,n),this.horizontal.uniforms.r.value=this.vertical.uniforms.r.value=.5;for(const i of[this.scenePass,this.horizontal,this.vertical,new OM])this.composer.addPass(i)}resize(e,t){this.composer.setSize(e,t)}setPixelRatio(e){this.composer.setPixelRatio(e)}render(e,t,n,i){this.scenePass.camera=e,this.horizontal.uniforms.h.value=7*t/n,this.vertical.uniforms.v.value=7*t/i,this.composer.render()}dispose(){for(const e of this.composer.passes)e.dispose();this.composer.dispose()}}const Oa=2e4,Tc=-.36;function GM(s){return{near:Math.max(2,Math.min(s*.01,80)),far:Math.max(Oa*3,s*6+4e4)}}class HM{constructor(e,t){this.host=e,this.renderer=new ay({antialias:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(new Me(t.background)),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width=this.renderer.domElement.style.height="100%",this.renderer.domElement.style.touchAction="none",e.append(this.renderer.domElement),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e),this.resize()}host;renderer;scene=new Lg;ortho=new Br(-1,1,1,-1,1,Oa*3);perspective=new tn(42,1,1,Oa*4);projection="orthographic";blur=0;tiltShift=null;get camera(){return this.projection==="perspective"?this.perspective:this.ortho}get viewDistance(){return this.span/(2*Math.tan(this.perspective.fov*Math.PI/360))}focus=new P;yaw=Tc;tilt=.82;span=1400;minSpan=120;maxSpan=2e4;onFrame=null;afterFrame=null;pending=0;animating=!1;observer;groundRay=new Xf;groundPointer=new ae;groundPlane=new ii(new P(0,1,0));captureSize=null;displayPixelRatio=Math.min(window.devicePixelRatio,2);pixelRatio={value:this.displayPixelRatio};lastFrame=0;frameMs=[];cpuMs=0;get width(){return this.captureSize?.width??(this.host.clientWidth||1)}get height(){return this.captureSize?.height??(this.host.clientHeight||1)}get worldPerPixel(){return this.span/this.height}viewSnapshot(){return{focus:this.focus.clone(),yaw:this.yaw,tilt:this.tilt,span:this.span,projection:this.projection,blur:this.blur}}setTheme(e){this.renderer.setClearColor(new Me(e.background)),this.invalidate()}resize(){this.captureSize||(this.sizeRenderer(this.displayPixelRatio),this.invalidate())}sizeRenderer(e){this.renderer.setDrawingBufferSize(this.width,this.height,e),e!==this.pixelRatio.value&&this.tiltShift?.setPixelRatio(e),this.pixelRatio.value=e,this.tiltShift?.resize(this.width,this.height)}updateCamera(){const e=this.width/this.height,t=this.camera;let n=Oa;if(t instanceof tn){t.aspect=e,n=this.viewDistance;const c=GM(n);t.near=c.near,t.far=c.far}else t.left=-this.span*e/2,t.right=this.span*e/2,t.top=this.span/2,t.bottom=-this.span/2;const i=Math.cos(this.tilt),r=Math.sin(this.tilt),a=Math.sin(this.yaw),o=Math.cos(this.yaw);t.position.set(this.focus.x+a*i*n,this.focus.y+r*n,this.focus.z+o*i*n),t.up.set(-a*r,i,-o*r),t.lookAt(this.focus),t.updateProjectionMatrix(),t.updateMatrixWorld()}setProjection(e){this.projection=e,this.updateCamera(),this.invalidate()}setDepthOfField(e){this.blur=Math.max(0,Math.min(1,e)),this.invalidate()}invalidate(){this.pending||this.captureSize||(this.pending=requestAnimationFrame(e=>this.frame(e)))}setAnimating(e){this.animating=e,this.lastFrame=0,e&&this.invalidate()}frame(e){this.pending=0,this.lastFrame&&(this.frameMs.push(e-this.lastFrame),this.frameMs.length>60&&this.frameMs.shift()),this.lastFrame=this.animating?e:0;const t=performance.now();this.updateCamera(),this.onFrame?.(e),this.renderScene(),this.cpuMs=performance.now()-t,this.afterFrame?.(),this.animating&&this.invalidate()}beginCapture(e,t){this.captureSize=e,cancelAnimationFrame(this.pending),this.pending=0,this.sizeRenderer(Math.min(t.width/e.width,t.height/e.height))}endCapture(){this.captureSize=null,this.resize()}renderScene(){this.blur>0?(this.tiltShift??=new zM(this.renderer,this.scene,this.camera),this.tiltShift.render(this.camera,this.blur,this.width,this.height)):this.renderer.render(this.scene,this.camera)}get frameInterval(){return this.frameMs.length?this.frameMs.reduce((e,t)=>e+t,0)/this.frameMs.length:0}fit(e,t=0,n=1.06){this.fitPoints([new P(e.xmin,t,e.zmin),new P(e.xmax,t,e.zmin),new P(e.xmin,t,e.zmax),new P(e.xmax,t,e.zmax)],n)}fitPoints(e,t=1.16){if(!e.length)return;this.updateCamera();const n=this.camera.quaternion,i=n.clone().invert(),r=e.map(l=>l.clone().applyQuaternion(i)),a=new Nn().setFromPoints(r).getCenter(new P);this.focus.copy(a).applyQuaternion(n);const o=this.width/this.height,c=this.projection==="perspective"?Math.tan(this.perspective.fov*Math.PI/360):0;this.span=this.minSpan;for(const l of r){l.sub(a);const u=Math.max(Math.abs(l.x)/o,Math.abs(l.y))*t+c*l.z;this.span=Math.max(this.span,2*u)}this.maxSpan=Math.max(this.maxSpan,this.span),this.invalidate()}groundAt(e,t,n=new P){this.updateCamera();let i=1-t/this.height*2;if(this.projection==="perspective"){const r=Math.tan(this.tilt-.12)/Math.tan(this.perspective.fov*Math.PI/360);i=Math.min(i,r)}return this.groundRay.setFromCamera(this.groundPointer.set(e/this.width*2-1,i),this.camera),this.groundPlane.constant=-this.focus.y,this.groundRay.ray.intersectPlane(this.groundPlane,n)}toScreen(e,t={x:0,y:0}){const n=e.clone().applyMatrix4(this.camera.matrixWorldInverse);return this.camera instanceof tn&&n.z>=-this.camera.near||(n.applyMatrix4(this.camera.projectionMatrix),Math.abs(n.z)>1||Math.abs(n.x)>1.1||Math.abs(n.y)>1.1)?null:(t.x=(n.x+1)*this.width/2,t.y=(1-n.y)*this.height/2,t)}zoomAt(e,t=this.width/2,n=this.height/2){const i=this.groundAt(t,n);this.span=Math.min(this.maxSpan,Math.max(this.minSpan,this.span*e));const r=this.groundAt(t,n);i&&r&&this.focus.add(i.sub(r)),this.invalidate()}attachControls(e={}){CM(this,e)}get info(){const e=this.renderer.info.render;return{calls:e.calls,triangles:e.triangles,lines:e.lines,points:e.points}}dispose(){this.pending&&cancelAnimationFrame(this.pending),this.observer.disconnect(),this.tiltShift?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}}const wi={id:"briefing",label:"简报台",background:"#09111b",terrain:{low:"#0a1520",high:"#3d556c",gamma:1.25,relief:.55,grid:"#2b4258",gridSpacing:250,contour:"#33506a",contourInterval:15,forest:"#123029",road:"#3f5a73",water:"#0a2442",built:"#26394c",canopy:9,canopyAlpha:.5,canopyWallAlpha:.7},buildings:{side:"#263849",roof:"#4a6279"},garrison:{outlinePx:2.2,tint:.62},objective:{neutral:"#f2f6fa",alpha:"#5ea8ff",bravo:"#ff4040"},players:{self:"#2a9bff",transferred:"#69d0f1",allies:["#2abe66","#12a882","#5ccf3c","#47eb89","#a6e3b8"],enemies:["#ff2b2b","#ff6f5c","#ff4f93","#c8142f","#c02eb0"],neutral:"#c9d3dc"},unit:{fill:.52,rim:.95,scan:.16,pad:.24,cover:.86,coverFlicker:.5,wreck:"#e4ecf4",wreckOpacity:.36},trail:{groundSeconds:14,airSeconds:9,jetSeconds:3.5,corePx:1.6,glowPx:7,gain:1.3,head:1.6},projectile:{body:"#dfe7ef",missile:"#ffffff",bomb:"#ff3d5e",indirect:"#ffa31a",rocket:"#ff5a1f",shell:"#fff4d6",bullet:"#ffd25e"},smoke:{shell:"#c4c9cc",vehicle:"#c4c9cc"},impact:"#ffa64d",flash:"#ffcf8a",pulse:{ring:"#ffd9a8",core:"#ff8a3d"},select:{ring:"#ffffff",hover:"#dfe9f2"},light:{dir:[-.45,.82,.36],ambient:.34,diffuse:.6,sky:.16}},VM={...wi,id:"thermal",label:"热成像",background:"#0c0a12",terrain:{...wi.terrain,low:"#0d0b14",high:"#4a4757",gamma:1.1,grid:"#2c2838",contour:"#3a3548",forest:"#1c1a26",road:"#4b4759",water:"#100e1e",built:"#2b2838"},buildings:{side:"#353144",roof:"#635d78"},players:{self:"#7fd3ff",transferred:"#b8ecff",allies:["#58b8ff","#9ae6ff","#4f8cff","#b6c8ff","#7aa9e8"],enemies:["#ff4d3a","#ff8a70","#ff5f9a","#e0303f","#e05ad0"],neutral:"#c9c5d6"},unit:{...wi.unit,wreck:"#ece8f6"},projectile:{...wi.projectile,missile:"#fffbe8",shell:"#fff7d6"}},Yi=[wi,VM],Fa={self:"本机",ally:"队友",enemy:"对手"};function WM(s,e,t,n=Fa){const i=new Map,r=e.find(u=>u.id===t),a=r?.team??e[0]?.team;r&&i.set(r.id,{role:"self",color:s.players.self,label:n.self});const o=[...e].sort((u,h)=>u.id-h.id);let c=0,l=0;for(const u of o)i.has(u.id)||(u.team===a?i.set(u.id,{role:"ally",color:s.players.allies[c++%s.players.allies.length],label:n.ally}):i.set(u.id,{role:"enemy",color:s.players.enemies[l++%s.players.enemies.length],label:n.enemy}));return i}const XM=new P(0,1,0);function Ld(s,e){return new yt({uniforms:{uColor:{value:new Me(s)},uOpacity:{value:e},uWidth:{value:.1}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uWidth;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        float aa = fwidth(r);
        float band = smoothstep(1.0 - uWidth - aa, 1.0 - uWidth, r) * (1.0 - smoothstep(1.0 - aa, 1.0, r));
        float angle = atan(vUv.y, vUv.x);
        float gap = smoothstep(0.16, 0.2, abs(sin(angle * 2.0 + 0.7854)));
        gl_FragColor = vec4(uColor, band * gap * uOpacity);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:!1})}class KM{constructor(e,t,n=1,i=256,r=4096){this.scene=e,this.pixelRatio=n,this.theme=t,this.light=jy(t);for(const l of oy)this.batch(l,i);const a=new qn(2,2).rotateX(-Math.PI/2);this.padStrength=new pn(new Float32Array(r),1).setUsage(Dt),a.setAttribute("strength",this.padStrength),this.pads=new Xn(a,rM(t),r),this.pads.instanceMatrix.setUsage(Dt),this.pads.instanceColor=new pn(new Float32Array(r*3),3).setUsage(Dt),this.pads.frustumCulled=!1,this.pads.renderOrder=1,e.add(this.pads);const o=new Et;this.stemPositions=new gt(new Float32Array(r*6),3).setUsage(Dt),this.stemColors=new gt(new Float32Array(r*6),3).setUsage(Dt),o.setAttribute("position",this.stemPositions),o.setAttribute("color",this.stemColors),this.stems=new wf(o,new lo({vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1})),this.stems.frustumCulled=!1,this.stems.renderOrder=2,e.add(this.stems);const c=new qn(2,2).rotateX(-Math.PI/2);this.selectRing=new wt(c,Ld(t.select.ring,.95)),this.hoverRing=new wt(c,Ld(t.select.hover,.6));for(const l of[this.selectRing,this.hoverRing])l.renderOrder=5,l.visible=!1,l.frustumCulled=!1,e.add(l)}scene;pixelRatio;light;batches=new Map;pads;padStrength;padCount=0;stems;stemPositions;stemColors;stemCount=0;selectRing;hoverRing;matrix=new Ve;quat=new yn;scaleVec=new P;worldPerPixel=1;density=1;theme;time={value:0};coverCount=0;drawn=[];drawnIndex=0;selected=null;hovered=null;showPads=!0;batch(e,t){const n=this.batches.get(e);if(n&&n.body.instanceMatrix.count>=t)return n;n&&(this.scene.remove(n.depth,n.body),n.depth.dispose(),n.body.dispose(),n.geometry.dispose());const i=Ir(e),r=i.geometry.clone(),a=new pn(new Float32Array(t).fill(1),1).setUsage(Dt);r.setAttribute("fade",a);const o=new pn(new Float32Array(t*2),2).setUsage(Dt);r.setAttribute("cover",o);const c=n?.materials??tM(this.light,this.theme,!i.spec.airborne,this.pixelRatio,this.time),l=new Xn(r,c.body,t);l.instanceMatrix.setUsage(Dt),l.instanceColor=new pn(new Float32Array(t*3),3).setUsage(Dt);const u=new Xn(r,c.depth,t);u.instanceMatrix=l.instanceMatrix,u.instanceColor=l.instanceColor,u.renderOrder=2.9,l.renderOrder=3;for(const d of[u,l])d.frustumCulled=!1,d.count=0,this.scene.add(d);const h={model:i,geometry:r,depth:u,body:l,fade:a,cover:o,materials:c,count:0,scale:1};return n&&(h.count=n.count,h.scale=n.scale,l.instanceMatrix.array.set(n.body.instanceMatrix.array),l.instanceColor.array.set(n.body.instanceColor.array),a.array.set(n.fade.array),o.array.set(n.cover.array)),this.batches.set(e,h),h}begin(e,t=0){this.worldPerPixel=e,this.time.value=t,this.coverCount=0,this.density=Math.min(1,Math.max(.68,1.12-e/40));for(const n of this.batches.values())n.count=0,n.scale=rp(n.model,e,this.density);this.padCount=0,this.stemCount=0,this.drawnIndex=0,this.selectRing.visible=!1,this.hoverRing.visible=!1}add(e){let t=this.batches.get(e.kind)??this.batch(e.kind,64);t.count>=t.body.instanceMatrix.count&&(t=this.batch(e.kind,t.count*2));const n=e.scale??1,i=e.fade??1,r=e.cover??0,a=t.count++;r>0&&this.coverCount++,this.quat.setFromAxisAngle(XM,e.yaw),this.matrix.compose(e.position,this.quat,this.scaleVec.setScalar(n)),t.body.setMatrixAt(a,this.matrix),t.body.setColorAt(a,e.color),t.fade.setX(a,i),t.cover.setXY(a,r,e.id*.618034%1);const o=t.scale*t.model.extent*n,c=e.air??t.model.spec.airborne;if(this.showPads&&!e.bare&&this.padCount<this.pads.instanceMatrix.count){const h=this.padCount++,d=o*(c?.42:.72);this.matrix.makeScale(d,1,d).setPosition(e.position.x,e.ground+.4,e.position.z),this.pads.setMatrixAt(h,this.matrix),this.pads.setColorAt(h,e.color),this.padStrength.setX(h,(c?.55:1)*i*(1-.4*r))}if(c&&!e.bare&&this.stemCount*2<this.stemPositions.count){const h=this.stemCount++*6,d=e.color;this.stemPositions.array.set([e.position.x,e.position.y,e.position.z,e.position.x,e.ground+.5,e.position.z],h),this.stemColors.array.set([d.r*i,d.g*i,d.b*i,d.r*.25*i,d.g*.25*i,d.b*.25*i],h)}const l=c?e.position.y:e.position.y+o*.15,u=this.drawn[this.drawnIndex]??(this.drawn[this.drawnIndex]={id:0,x:0,y:0,z:0,r:0});return u.id=e.id,u.x=e.position.x,u.y=l,u.z=e.position.z,u.r=o*.5,this.drawnIndex++,(e.id===this.selected||e.id===this.hovered)&&this.ring(e.id,e.position.x,e.ground,e.position.z,o*.72),o}ring(e,t,n,i,r){if(e!==this.selected&&e!==this.hovered)return;const a=e===this.selected?this.selectRing:this.hoverRing,o=Math.max(r,15*this.worldPerPixel);a.position.set(t,n+.6,i),a.scale.setScalar(o),a.material.uniforms.uWidth.value=Math.min(.5,1.6*this.worldPerPixel/o),a.visible=!0}pickable(e,t,n,i,r){const a=this.drawn[this.drawnIndex]??(this.drawn[this.drawnIndex]={id:0,x:0,y:0,z:0,r:0});a.id=e,a.x=t,a.y=n,a.z=i,a.r=r,this.drawnIndex++}end(){for(const e of this.batches.values())if(e.body.count=e.count,e.depth.count=e.count,e.body.visible=e.depth.visible=e.count>0,e.materials.setScale(e.scale),e.count){e.body.instanceMatrix.clearUpdateRanges(),e.body.instanceMatrix.addUpdateRange(0,e.count*16),e.body.instanceMatrix.needsUpdate=!0,e.body.instanceColor.clearUpdateRanges(),e.body.instanceColor.addUpdateRange(0,e.count*3),e.body.instanceColor.needsUpdate=!0;for(const t of[e.fade,e.cover])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0}this.pads.count=this.padCount,this.pads.visible=this.padCount>0,this.pads.instanceMatrix.needsUpdate=!0,this.pads.instanceColor.needsUpdate=!0,this.padStrength.needsUpdate=!0,this.stems.geometry.setDrawRange(0,this.stemCount*2),this.stems.visible=this.stemCount>0,this.stemPositions.needsUpdate=!0,this.stemColors.needsUpdate=!0}pick(e,t,n,i,r,a=10){const o=new P;let c=null,l=1/0;for(let u=0;u<this.drawnIndex;u++){const h=this.drawn[u];o.set(h.x,h.y,h.z).applyMatrix4(e.matrixWorldInverse);const d=e.projectionMatrix.elements[15]+o.z*e.projectionMatrix.elements[11];if(d<=0||(o.applyMatrix4(e.projectionMatrix),Math.abs(o.z)>1))continue;const f=(o.x+1)*i/2,p=(1-o.y)*r/2,_=Math.max(a,h.r*e.projectionMatrix.elements[5]*r/(2*d)),m=Math.hypot(f-t,p-n);m<_&&m<l&&(l=m,c=h.id)}return c}anchor(e){for(let t=0;t<this.drawnIndex;t++)if(this.drawn[t].id===e)return this.drawn[t];return null}*anchors(){for(let e=0;e<this.drawnIndex;e++)yield this.drawn[e]}get stats(){let e=0;for(const t of this.batches.values())e+=t.count;return{units:e}}get flickering(){return this.coverCount>0&&this.theme.unit.coverFlicker>0}setTheme(e){this.theme=e,Qy(this.light,e);for(const t of this.batches.values())t.materials.setTheme(e);this.pads.material.uniforms.uAlpha.value=e.unit.pad,this.selectRing.material.uniforms.uColor.value.set(e.select.ring),this.hoverRing.material.uniforms.uColor.value.set(e.select.hover)}}const Ap=30,Rp='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 2.8a.65.65 0 0 1 .98-.56l8.2 5.2a.65.65 0 0 1 0 1.12l-8.2 5.2a.65.65 0 0 1-.98-.56V2.8Z"/></svg>',qM='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.6" width="3.2" height="10.8" rx="0.9"/><rect x="9.3" y="2.6" width="3.2" height="10.8" rx="0.9"/></svg>';function no(s,e){const t=e?"playing":"paused";s.dataset.state!==t&&(s.dataset.state=t,s.innerHTML=e?qM:Rp)}function YM(s,e){const t=s.querySelector("canvas"),n=t.getContext("2d",{alpha:!1}),i=s.querySelector("button"),r=s.querySelector("input"),a=s.querySelector("time");let o=null,c=null,l=0,u=0;function h(){cancelAnimationFrame(l),l=0,c?.end(),c=null,i.setAttribute("aria-label",ve("播放预览")),no(i,!1)}function d(){if(!o||!n)return;const p=o.fps??Ap,_=Math.min(Math.floor((u-o.start)*p/o.speed),Math.ceil((o.end-o.start)*p/o.speed-1e-8)-1),m=o.start+Math.max(0,_)*o.speed/p,g=c??e(t);try{g.draw(n,m,o.captions,_/p)}finally{c||g.end()}r.value=String(u),a.textContent=on(m)}i.onclick=()=>{if(c||!o){h();return}u>=o.end&&(u=o.start),c=e(t),no(i,!0),i.setAttribute("aria-label",ve("暂停预览"));const p=performance.now(),_=u,m=g=>{o&&(u=Math.min(o.end,_+(g-p)/1e3*o.speed),d(),u<o.end?l=requestAnimationFrame(m):h())};l=requestAnimationFrame(m)},r.oninput=()=>{h(),u=r.valueAsNumber,d()};function f(p){if(o&&p&&o.start===p.start&&o.end===p.end&&o.speed===p.speed&&o.size===p.size){o=p,d();return}if(h(),p&&o?.start!==p.start&&(u=p.start),o=p,s.hidden=!p||!n,!p||!n)return;u=Math.min(p.end,Math.max(p.start,u)),r.min=String(p.start),r.max=String(p.end);const _=Math.min(1,960/p.size.width,540/p.size.height);t.width=Math.max(1,Math.round(p.size.width*_)),t.height=Math.max(1,Math.round(p.size.height*_)),d()}return{update:f,pause:h}}const ZM={select:[.05,.19],mainGun:[.34,.49],capture:[.93,.9],rifle:[1.93,.13],machineGun:[2.16,.21],autocannon:[2.47,.23],artillery:[2.8,.65],mortar:[3.55,.29],launch:[3.94,.65],ground:[4.69,.46],hit:[5.25,.24],airburst:[5.59,.36],destroy:[6.05,.79],bomb:[6.94,1.15],nuclear:[8.19,3.7],tracks:[11.99,1.5],rotor:[13.59,1.75]},$M={mainGun:[1,2,7,8,11,12,23,24,48,49,54,72,124,125,126,139,140,141,142,144,168,169,170,171,172,173,194,197,223,224,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,264,265,356,435,436,493,498,499,500,504,505,514,532,540,541,575,576,577,602,701,713,714,715,716,717],machineGun:[9,19,27,51,70,75,76,93,153,155,156,163,280,360,362,365,368,373,380,386,390,434,471,472,473,479,480,488,510,511,513,528,621,724,907,913],autocannon:[3,10,22,25,26,32,36,53,55,56,58,60,62,64,65,74,78,79,82,90,146,161,162,176,177,189,195,196,198,199,201,204,205,206,207,208,209,210,212,213,221,222,231,262,266,267,277,278,292,293,295,305,307,330,332,333,350,378,379,437,454,457,490,491,506,507,534,546,561,563,564,567,569,570,571,604],mortar:[6,21,29,50,51,71,87,99,117,118,132,133,134,135,136,150,183,187,190,191,192,193,273,279,324,404,405,406,409,410,414,415,416,417,418,422,450,467,470,486,529,558,588,622,623,624,762,911,915,956],artillery:[4,37,57,68,92,149,152,174,228,229,236,237,261,281,347,348,349,408,412,413,414,417,419,420,421,423,424,425,426,446,448,481,489,503,565,581,605,606,607,610,611,612,613,625,718,910]},JM=[2,3,4,9,13,14,15,16,26,27,28,31,37,40,41,53,54,78,89,90,98,141,142,144,151,156,157,158,162,171,172,182,183,185,186,187,188,189,190,191,192,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,221,229,230,231,232,233,234,235,236,237,238,239,240,243,244,245,246,247,254,255,365,376,381,382,384,386,387,391,394,422,426,429,430,431,443,445,446,450,453,457,458,461,471,476,477,478,479,480,481,488,498,499,502,503,510,511,539,540,542,543,602,615,628,703],jM=[304,340,453,901,902],yi={clips:ZM,ammo:$M,tracked:JM,nuclear:jM},QM=""+new URL("combat-CVCTT5oD.ogg",import.meta.url).href,e1=[.05,.78],t1=[.97,.52],n1={smokeShell:e1,smokeVehicle:t1},i1=""+new URL("smoke-BLWsgVO3.ogg",import.meta.url).href,Pd={select:0,capture:0,rifle:770,machineGun:870,autocannon:1150,mortar:1300,mainGun:1500,artillery:1850,ground:1500,hit:980,airburst:1750,launch:1480,destroy:1800,bomb:2400,nuclear:5700,tracks:330,rotor:620,smokeShell:950,smokeVehicle:550};function Ec(s,e,t=0){if(!Pd[s])return{gain:1,cutoff:2e4,pan:0};const n=Math.max(0,e-180),i=1/(1+(n/Pd[s])**1.45),r=1/(1+(n/800)**2);return{gain:i,cutoff:360+15e3*Math.min(r,i**1.4),pan:t}}class s1{x=0;y=0;z=0;cosYaw=1;sinYaw=0;update(e){const t=e.viewDistance;this.cosYaw=Math.cos(e.yaw),this.sinYaw=Math.sin(e.yaw),this.x=e.focus.x+this.sinYaw*Math.cos(e.tilt)*t,this.y=e.focus.y+Math.sin(e.tilt)*t,this.z=e.focus.z+this.cosYaw*Math.cos(e.tilt)*t}mix(e,t){const n=t.x-this.x,i=t.y-this.y,r=t.z-this.z,a=Math.hypot(n,i,r),o=(n*this.cosYaw-r*this.sinYaw)/Math.max(1,a);return Ec(e,a,o*.86)}}const r1=new Set(yi.tracked);function a1(s){return s.model==="helicopter"?"rotor":r1.has(s.unit)?"tracks":null}function o1(s,e,t,n){const i=e-.45;if(Ga(s,e).phase!=="alive"||Ga(s,i).phase!=="alive"||s.breaks.some(a=>a>i&&a<=e)||!Kt(s.track,i,n)||!Kt(s.track,e,t))return 0;const r=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z)/.45;return r>1.2&&r<(s.air?170:45)?r:0}const Ma={select:["ui",0,6],capture:["capture",.48,6],destroy:["destroy",.31,5],rifle:["small",.18,1],machineGun:["small",.18,2],autocannon:["gun",.17,2],mainGun:["gun",.17,4],artillery:["gun",.18,4],mortar:["gun",.17,3],launch:["launch",.22,4],hit:["hit",.17,2],ground:["blast",.22,3],airburst:["blast",.22,3],bomb:["bomb",.22,5],nuclear:["nuclear",1.2,8],tracks:["tracks",0,0],rotor:["rotor",0,0],smokeShell:["smoke",.22,3],smokeVehicle:["smoke",.22,3]},Ud=s=>s==="smokeShell"||s==="smokeVehicle";class l1{ctx=null;output=null;master=null;volume=1;buffer=null;smokeBuffer=null;loading=null;voices=new Set;loops=new Map;movers=[];listener=new s1;nextSpatial=0;last=new Map;generation=0;build=null;events=null;setScene(e,t=[]){this.stop(),this.build=e,this.events=null,this.movers=[];for(const n of t){const i=a1(n);i&&this.movers.push({unit:n,cue:i})}}setVolume(e){if(this.volume=e,e||this.stop(),!this.master)return;const{gain:t,context:n}=this.master,i=n.currentTime,r=t.value;t.cancelScheduledValues(i),t.setValueAtTime(r,i),t.linearRampToValueAtTime(e,i+.015)}async unlock(){if(this.volume===0)return;this.ctx||(this.ctx=new AudioContext,this.output=this.ctx.createDynamicsCompressor(),this.output.threshold.value=-10,this.output.knee.value=8,this.output.ratio.value=4,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.output.connect(this.master).connect(this.ctx.destination));const e=this.ctx,t=e.state==="running"?Promise.resolve():e.resume(),n=async i=>{const r=await fetch(i);if(!r.ok)throw new Error(`HTTP ${r.status}`);return e.decodeAudioData(await r.arrayBuffer())};this.loading??=Promise.all([n(QM),n(i1)]).then(([i,r])=>{e===this.ctx&&(this.buffer=i,this.smokeBuffer=r)}).catch(i=>{throw this.loading=null,i}),await Promise.all([this.loading,t])}fade(e,t=.015){const{source:n,gain:i}=e,r=i.context.currentTime,a=i.gain.value;i.gain.cancelScheduledValues(r),i.gain.setValueAtTime(a,r),i.gain.linearRampToValueAtTime(0,r+t),n.stop(r+t),this.voices.delete(e)}stop(){this.generation++;for(const e of this.voices)this.fade(e);for(const e of this.loops.values())this.fade(e);this.loops.clear(),this.nextSpatial=0,this.last.clear()}async audition(e,t=0){if(this.volume===0)return;const n=this.generation;await this.unlock(),this.generation===n&&!document.hidden&&this.play(e,1,Ec(e,t),1,null)}play(e,t,n,i,r,a=!1){const o=this.ctx,c=Ud(e)?this.smokeBuffer:this.buffer;if(!o||!c||!this.output||!this.volume||o.state!=="running")return null;const l=Ma[e][2];if(!a&&this.voices.size>=6){let g=null,y=l;for(const b of this.voices){const x=Ma[b.cue][2];x<y&&(g=b,y=x)}if(!g)return null;this.fade(g)}const u=o.createBufferSource(),h=o.createGain(),d=o.createStereoPanner();u.buffer=c,u.playbackRate.value=i;const f=o.createBiquadFilter();f.type="lowpass",f.Q.value=.707,f.frequency.value=n.cutoff,h.gain.value=a?0:t*n.gain,a&&h.gain.setTargetAtTime(t*n.gain,o.currentTime,.06),d.pan.value=n.pan,u.connect(f).connect(h).connect(d).connect(this.output);const p={cue:e,source:u,filter:f,gain:h,stereo:d,level:t,position:r};a||this.voices.add(p),u.onended=()=>{this.voices.delete(p),u.disconnect(),f.disconnect(),h.disconnect(),d.disconnect()};const[_,m]=Ud(e)?n1[e]:yi.clips[e];if(a)u.loop=!0,u.loopStart=_,u.loopEnd=_+m,u.start(0,_);else{if(e==="rotor"||e==="tracks"){const g=o.currentTime,y=t*n.gain;h.gain.setValueAtTime(0,g),h.gain.linearRampToValueAtTime(y,g+.05),h.gain.setValueAtTime(y,g+m-.08),h.gain.linearRampToValueAtTime(0,g+m)}u.start(0,_,m)}return p}updateVoice(e,t,n){const i=e.gain.context.currentTime;e.gain.gain.setTargetAtTime(n*t.gain,i,.055),e.filter.frequency.setTargetAtTime(t.cutoff,i,.055),e.stereo.pan.setTargetAtTime(t.pan,i,.055)}updateMovement(e){const t=new Map,n={x:0,y:0,z:0},i={...n};for(const{unit:r,cue:a}of this.movers){const o=o1(r,e,n,i);if(!o)continue;const c=this.listener.mix(a,n),l=Math.min(1,o/(a==="tracks"?11:32)),u=.36+.38*l,h=t.get(a);c.gain*u<.028||h&&h.spatial.gain*h.level>=c.gain*u||t.set(a,{spatial:c,level:u,rate:.88+.18*l})}for(const[r,a]of this.loops)t.has(r)||(this.fade(a,.12),this.loops.delete(r));for(const[r,{spatial:a,level:o,rate:c}]of t){const l=this.loops.get(r);if(l)this.updateVoice(l,a,o),l.source.playbackRate.setTargetAtTime(c,l.source.context.currentTime,.1);else{const u=this.play(r,o,a,c,null,!0);u&&this.loops.set(r,u)}}}tick(e,t,n,i,r,a){if(t<=e||!this.volume||!this.buffer||!this.ctx||!this.build||document.hidden)return;const o=this.events??=this.build(),c=this.ctx.currentTime;if(this.listener.update(n),c>=this.nextSpatial){this.nextSpatial=c+.09;for(const u of this.voices)u.position&&this.updateVoice(u,this.listener.mix(u.cue,u.position),u.level);this.updateMovement(t)}const l=new Map;for(let u=Vi(o,e,h=>h.at);u<o.length&&o[u].at<=t;u++){const h=o[u],[d,f,p]=Ma[h.cue];if(h.at<=e||c-(this.last.get(d)??-1/0)<f||!i&&h.cue!=="destroy"&&h.cue!=="capture"||!r&&d==="small")continue;const _=h.position?this.listener.mix(h.cue,h.position):Ec(h.cue,0),m=h.gain*_.gain;if(m<.025)continue;const g=p+m+(h.unit===a?.7:0);g>(l.get(d)?.rank??-1/0)&&l.set(d,{e:h,spatial:_,rank:g})}for(const{e:u,spatial:h}of[...l.values()].sort((d,f)=>f.rank-d.rank).slice(0,3)){const d=((Math.round(u.at*100)+u.unit)%9-4)*.009;this.play(u.cue,u.gain,h,u.cue==="capture"?1:1+d,u.position)&&this.last.set(Ma[u.cue][0],c)}}dispose(){this.setScene(null),this.output?.disconnect(),this.master?.disconnect(),this.ctx&&this.ctx.close(),this.ctx=this.output=this.master=this.buffer=this.smokeBuffer=null}}const c1=new Set(yi.nuclear);function Id(s,e){return c1.has(s)||/\b(nuke|nuclear)\b/i.test(e?.name??"")?"nuclear":e?.kind==="bomb"?"bomb":null}const er={machineGun:new Set(yi.ammo.machineGun),autocannon:new Set(yi.ammo.autocannon),mortar:new Set(yi.ammo.mortar),mainGun:new Set(yi.ammo.mainGun),artillery:new Set(yi.ammo.artillery)};function u1(s,e){switch(e.kind){case"bullet":return er.machineGun.has(s)?"machineGun":"rifle";case"rocket":case"missile":return"launch";case"bomb":return null;case"indirect":return e.trajectory===40?"launch":e.trajectory===30?"mortar":"artillery";case"shell":{if(er.mortar.has(s))return"mortar";if(er.mainGun.has(s))return"mainGun";if(er.artillery.has(s))return"artillery";if(er.autocannon.has(s))return"autocannon";const t=e.name.match(/\b(\d+(?:\.\d+)?)\s*(?:[x×]\s*\d+\s*)?mm\b/i);return t&&Number(t[1])>=75?"mainGun":"autocannon"}}}function h1(s,e,t,n){const i=[],r=new Map(s.deaths.map(([l,,u])=>[u,l])),a=new Map,o=new Set;function c(l,u,h,d,f){d!=="bomb"&&d!=="nuclear"&&h&&Math.abs((r.get(h)??1/0)-l)<=.55||i.push({at:l,position:u,unit:h,cue:d,gain:f})}for(const l of s.missiles){const u=l.source+"/"+l.ammo,h=a.get(u);h?h.push(l):a.set(u,[l]);const d={x:l.track[1],y:l.track[2],z:l.track[3]};Kt(l.track,l.born,d);const f=s.ammo.get(l.ammo);if(f?.kind!=="bomb"&&i.push({at:l.born,cue:"launch",position:d,unit:l.source??0,gain:1}),Sc(l.ammo))continue;const p={...d};if(!Kt(l.track,l.end,p))continue;const _=l.target?s.byId.get(l.target):void 0,m={...p},g=_&&l.end>=_.born&&l.end<=Math.min(_.death??1/0,_.end??1/0)+.55&&e(_,l.end,m)&&Math.hypot(m.x-p.x,m.y-p.y,m.z-p.z)<36,y=Id(l.ammo,f);let b=p.y;const x=l.track.length-4;if(y&&x>=4&&l.track[x]>l.track[x-4]){const U=Math.min(.25,Math.max(0,l.end-l.track[x]));b+=Math.min(0,l.track[x+2]-l.track[x-2])*U/(l.track[x]-l.track[x-4])}const w=t(p.x,p.z),M=y==="nuclear"&&s.deaths.some(([U,,A])=>{const C=s.byId.get(A);return Math.abs(U-l.end)<=.6&&C&&e(C,U,m)&&Math.hypot(m.x-p.x,m.y-p.y,m.z-p.z)<320}),v=b<w+25,S=y&&(g||v||M)?y:g?"hit":v?"ground":"airburst";c(l.end,p,g?_.id:0,S,1)}for(const l of s.shots){const u=s.ammo.get(l.ammo),h=s.byId.get(l.shooter);if(!u||!h)continue;const d=a.get(l.shooter+"/"+l.ammo);if(d){let x;for(let w=Vi(d,l.t-.3,M=>M.born);w<d.length&&d[w].born<=l.t+.3;w++){const M=d[w];o.has(M.id)||M.target&&l.target&&M.target!==l.target||(!x||Math.abs(M.born-l.t)<Math.abs(x.born-l.t))&&(x=M)}if(x){o.add(x.id);continue}}const f=u1(l.ammo,u),p={x:0,y:0,z:0};if(f&&e(h,l.t,p)&&i.push({at:l.t,cue:f,position:p,unit:h.id,gain:u.kind==="rocket"?.8:1}),u.kind==="bullet"||Sc(l.ammo))continue;const _=Jd(s,l,e,t);if(!_)continue;const m=/smoke|illumination/i.test(u.name)||f==="autocannon"||f==="mortar",g=s.byId.get(l.target),y=l.t+_.duration,b=g&&y<=Math.min(g.death??1/0,g.end??1/0)+.55;c(y,_.to,b?g.id:0,Id(l.ammo,u)??(b?"hit":g?.air?"airburst":"ground"),m?.43:u.kind==="bomb"?1:.9)}for(const{source:l,start:u,x:h,z:d,unit:f}of n)i.push({at:u,cue:l==="shell"?"smokeShell":"smokeVehicle",position:{x:h,y:t(h,d),z:d},unit:f,gain:1});for(const[l,,u]of s.deaths){const h=s.byId.get(u),d={x:0,y:0,z:0};h&&e(h,l,d)&&i.push({at:l,cue:"destroy",position:d,unit:u,gain:h.foot?.52:1})}for(const l of s.control)l.owner&&i.push({at:l.t,cue:"capture",position:null,unit:0,gain:1});return i.sort((l,u)=>l.at-u.at)}function ml(s,e){let t=0,n=s.length;for(;t<n;){const i=t+n>>>1;s[i]<=e?t=i+1:n=i}return t}function d1(s,e,t=wi.smoke){const n=[...s].sort((x,w)=>x.start-w.start),i=Float64Array.from(n,x=>x.start),r=Float64Array.from(n,x=>x.start+x.duration).sort(),a=8,o=new Float32Array(a*n.length);let c=0,l=0,u=0;for(let x=0;x<n.length;++x){const{x:w,z:M,r:v,start:S,duration:U,fade:A,source:C}=n[x];for(;l<r.length&&r[l]<=S;)++l;u=Math.max(u,U),c=Math.max(c,x-l+1),o.set([w,e(w,M)+.8,M,v,S,U,A,C==="shell"?26:-16],x*a)}const h=new qn(2,2),d=new $0;d.setIndex(h.index),d.setAttribute("position",h.getAttribute("position"));const f=new u_(new Float32Array(a*Math.max(c,1)),a);f.setUsage(Dt),d.setAttribute("disc",new Er(f,4,0)),d.setAttribute("cue",new Er(f,4,4)),d.instanceCount=0;const p=new yt({...ap,uniforms:{seconds:{value:0},shellTint:{value:new Me},vehicleTint:{value:new Me}},vertexShader:`
      attribute vec4 disc; // x, ground y, z, radius
      attribute vec4 cue; // start, lifetime, fade-out, signed dash count (vehicle < 0)
      uniform float seconds;
      uniform vec3 shellTint, vehicleTint;
      varying vec3 tint;
      varying vec2 local;
      varying float opacity;
      varying float segments;
      void main() {
        float age = seconds - cue.x;
        float k = 1. - clamp(age / .85, 0., 1.);
        float grow = 1. - .76 * k*k*k;
        // Integer count at final radius: no popping or rotating as the circle grows.
        segments = abs(cue.w);
        tint = cue.w > 0. ? shellTint : vehicleTint;
        // Five-second breath, ±10% relative opacity. World-position phase keeps
        // simultaneous screens out of lockstep; pause/seek/export use replay time.
        float breath = 1. + .10 * sin(age * (6.2831853 / 5.) + dot(disc.xz, vec2(.071, .037)));
        opacity = breath * smoothstep(0., .15, age) * (1. - smoothstep(cue.y - cue.z, cue.y, age));
        // XY quad faces upward in world XZ. Leave a little room for edge AA.
        local = position.xy * 1.06;
        vec2 offset = vec2(local.x, -local.y) * disc.w * grow;
        vec3 p = disc.xyz + vec3(offset.x, 0., offset.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }`,fragmentShader:`
      varying vec3 tint;
      varying vec2 local;
      varying float opacity;
      varying float segments;
      void main() {
        float d = dot(local, local) - 1.;
        float aa = max(fwidth(d), .001);
        float fill = 1. - smoothstep(-aa, aa, d);
        float edge = 1. - smoothstep(aa * .40, aa * 1.75, abs(d));
        // Evaluate angular phase only at the rim. Differentiate local UVs before the
        // branch, not the wrapped angle, so the atan seam has the same AA as any dash.
        vec2 dx = dFdx(local), dy = dFdy(local);
        if (edge > 0.) {
          float cycles = segments / 6.2831853;
          float phase = atan(local.y, local.x) * cycles;
          vec2 tangent = vec2(-local.y, local.x);
          float footprint = cycles * (abs(dot(tangent, dx)) + abs(dot(tangent, dy)));
          float blur = clamp(.5 * footprint, .001, .16);
          float dash = 1. - smoothstep(.32 - blur, .32 + blur, abs(fract(phase + .5) - .5));
          edge *= mix(dash, .64, smoothstep(.35, .95, footprint));
        }
        // Flat, neutral coverage, not additive blast light. No noise or textures.
        float alpha = (.165 * fill + .55 * edge) * opacity;
        if (alpha <= .001) discard;
        gl_FragColor = vec4(tint, alpha);
      }`}),_=new wt(d,p);_.name="ReplaySmokeScreens",_.visible=!1,_.frustumCulled=!1,_.renderOrder=4;let m=-1,g=-1;function y(x,w=!0){if(!w){_.visible=!1;return}p.uniforms.seconds.value=x;const M=ml(i,x),v=ml(r,x);if(_.visible=M>v,!(M===m&&v===g)&&(m=M,g=v,d.instanceCount=0,!!_.visible)){for(let S=ml(i,x-u);S<M;++S){if(x>=n[S].start+n[S].duration)continue;const U=d.instanceCount++*a;for(let A=0;A<a;++A)f.array[U+A]=o[S*a+A]}f.clearUpdateRanges(),f.addUpdateRange(0,d.instanceCount*a),f.needsUpdate=!0}}function b(x){p.uniforms.shellTint.value.set(x.shell).convertLinearToSRGB(),p.uniforms.vehicleTint.value.set(x.vehicle).convertLinearToSRGB()}return b(t),{mesh:_,sample:y,setColors:b,dispose(){_.removeFromParent(),d.dispose(),p.dispose()}}}const f1=""+new URL("LabelIcon_AimShoot-DWPlIX1q.png",import.meta.url).href,p1=""+new URL("LabelIcon_AmmoLoad-D9V0LF7u.png",import.meta.url).href,m1=""+new URL("LabelIcon_Mobility-DHxnsmGe.png",import.meta.url).href,g1=""+new URL("LabelIcon_Optics-D-di9eAu.png",import.meta.url).href,_1=""+new URL("LabelIcon_Radar-2XtqfVEy.png",import.meta.url).href,v1=""+new URL("Label_BG-C6i_MTXL.png",import.meta.url).href,x1=""+new URL("Label_Border-BNMaF7qc.png",import.meta.url).href,b1=""+new URL("Label_HP_Bg-Bd5MaPKY.png",import.meta.url).href,S1=""+new URL("Label_HP_Outline-Ch60pXZ6.png",import.meta.url).href,y1=""+new URL("Label_HP_Progress-C9bDHqCU.png",import.meta.url).href,M1=""+new URL("Label_StressGlow-n4rsIPtO.png",import.meta.url).href,w1=""+new URL("Label_SupplyIcon-CzuXEf0R.png",import.meta.url).href,T1=""+new URL("units-BF4xzhxh.webp",import.meta.url).href,E1={1:[185,503,186],2:[477],3:[166,471,168],4:[256],5:[550],6:[444],7:[250],8:[381],9:[328],10:[439],11:[438],12:[93,3111,93,3112,94,3111,93,3112,94],13:[326],14:[487,1905,488],15:[401],16:[402],17:[414],19:[380],20:[554],21:[552,1896,553,1897,553],22:[549,15,445],23:[268,270,349],24:[551],25:[547],26:[485],27:[404],28:[403],29:[450],30:[452],31:[337],33:[548],34:[451],35:[464,30,465,2085,466,2086,466],37:[484],40:[389],41:[387,63,388,64,388],44:[325],46:[220],47:[443],48:[440],49:[469],50:[441],51:[442],52:[458],53:[472],54:[471],57:[499,3345,499,3346,499],59:[493],60:[254],61:[435,1476,435,1477,435],62:[413,3316,413,3317,413],63:[545,1472,545,1473,495,1472,545,1473,495],64:[518],65:[411],66:[479],68:[540,1474,540,1475,541,1475,541],69:[546],70:[494,1520,494,1521,494],72:[526,1845,526,1846,529,1845,526,1846,529],73:[533,1852,533,1856,534,1852,533,1856,534],74:[527,1847,527,1848,527,1847,527,1848,528],75:[530],76:[532,1482,532,1483,531,1482,532,1483,531],77:[535,1480,535,1481,535],78:[375],79:[502],80:[513],81:[560],82:[470],84:[512],86:[383],87:[382],89:[157],90:[156,184,154,748,153],91:[144],92:[172],93:[173],94:[272],95:[92],96:[132,1452,134,1453,133],97:[91],98:[350,1892,350,1893,208,1892,350,1893,208],99:[447,193,446,194,448],100:[240],102:[242],103:[510],105:[89],106:[379],107:[239],108:[363,3128,360,3129,367,3301,363,3128,360,3129,367,3301,363],109:[369],110:[226,1508,226,1509,226],111:[362],112:[146],113:[151],114:[364],115:[366,1500,366,1501,365,1500,366,1501,365],116:[304,1502,304,1503,303,1503,303],117:[294,2030,294,2031,216,2030,294,2031,216],118:[287],119:[308],120:[212,1514,212,1515,212],121:[223,1516,223,1517,224],122:[206,1518,206,1519,206],123:[290],124:[301,1498,301,1499,300,1498,301,1499,300],125:[302,1496,302,1497,302,1857,302],126:[252],127:[289],128:[205,1512,205,1513,205],129:[107,3025,107,3026,288,3025,108,3026,107],130:[312,1839,312,1840,311,1840,311],131:[113,1510,113,1511,113,1511,114],132:[361,1955,361,1956,225,1955,361,1956,225],133:[210],134:[369],135:[103,3054,103,3055,277,3054,103,3055,104],136:[115,1492,115,1493,115,3038,306,1493,116,3038,117],137:[84,1494,84,1495,84,3039,85,1494,84,1495,84,3039,85],138:[274,1748,274,1749,274],139:[373],140:[456],141:[190,245,191],142:[195,1431,196,1432,196,1433,197],143:[99],144:[309,261,310],145:[248],146:[423,3347,423,3348,423],147:[409,1490,409,1491,409,1491,409],148:[478],149:[507],150:[419,1849,419,1850,419,1850,420],151:[227,276,228],152:[295,278,296,1636,297,1637,298],153:[415],154:[454,2040,455],155:[143],156:[291],157:[329],158:[330],159:[558],160:[392],162:[463,305,462],163:[520],164:[460],166:[222],167:[81,328,80,3109,79,3110,82],168:[323],169:[324],170:[271],171:[140],172:[192],173:[174],176:[434],177:[436,1486,436,1487,436,2053,436],180:[377,379,378],182:[543],183:[489],184:[538],185:[467],186:[491],187:[490],188:[523],189:[461],190:[481],191:[476],192:[198],194:[122,421,126,422,123],195:[129,426,124],196:[125],197:[127,434,128],198:[342],199:[257,443,262,444,258,445,258],200:[266,449,261],201:[315],202:[313,454,263,456,265],203:[264,457,259,459,260],204:[183],205:[141],206:[193,466,194],207:[269],208:[167],209:[180,479,181,480,280,1708,181],210:[368],211:[201,483,202],212:[182],213:[171,490,170],214:[163,491,164,492,164,493,165],215:[278,1711,178,1712,179],216:[158],217:[176,506,176,507,176,512,279],218:[270],219:[75,514,73,515,76,3022,77],220:[74,1460,78],221:[299,518,372,520,371],222:[357,522,358,1899,359],223:[135,525,136,526,136,3133,135],224:[130],225:[293],226:[217],227:[110,531,109],228:[356],229:[284],230:[281,535,282,536,283],231:[198,541,198,543,198,543,199],232:[233],233:[347,548,348],234:[142],235:[159],236:[331],237:[334],238:[333],239:[330],240:[169],241:[524],242:[437],243:[475],244:[474],245:[473],246:[486],247:[463],249:[443],250:[418,2111,542],251:[521],252:[177,621,175],253:[218,635,200],254:[230,641,231,643,232],255:[327,647,150],256:[244],257:[90],258:[87,3027,87,3028,88,3028,88],259:[513],260:[505],261:[243],262:[504],263:[246],264:[509],266:[249],267:[515],268:[247],269:[241],270:[381],271:[221],272:[503],273:[219],274:[501],275:[416],276:[516,1488,516,1489,555,1488,516,1489,555],277:[539],278:[390,1484,390,1485,391,1485,391],280:[345],281:[214],282:[374],283:[425],284:[429],285:[428],286:[427],287:[426],288:[393],289:[426],291:[432],292:[433],293:[394,1019,394,1020,394,1021,394,1023,394,1024,394,1025,394,1026,395],294:[431],295:[431],297:[430],298:[424],299:[396,1076,396,1078,396,1079,396,1080,396,1082,396,1083,397,2077,396],300:[398],301:[376],302:[406],303:[406],304:[406],305:[407],306:[317],307:[319],308:[316],309:[251],310:[251],311:[251],312:[322],313:[370],314:[138],315:[100],316:[68],317:[343,1398,343,1399,343,1400,343,1401,343,1403,343,1404,343,1740,344],318:[101],319:[321],320:[421,1843,421,1844,449,1843,421,1844,408],321:[386],322:[522],323:[522],324:[522],325:[275],326:[275],327:[275],328:[207],329:[229],330:[457],331:[131],332:[495],333:[541],336:[435],338:[535],339:[531],340:[391],341:[436],342:[555],343:[409],344:[115],345:[84],346:[302],347:[300],348:[365],349:[303],350:[384,3126,384,3127,385,3126,384,3127,385],351:[517,2069,518,2070,517,2069,518,2070,517],352:[226],353:[147],354:[113],355:[205],356:[212],357:[224],358:[206],359:[494],360:[316],361:[214],362:[510],363:[510],364:[525],365:[160,1613,162,1614,162,1615,161],366:[253],367:[305,1618,305,1619,305,1619,307],368:[305],369:[145],370:[498,3115,498,3116,500,3115,498,3116,500],371:[497,3331,497,3332,497],372:[151,1622,151,1623,151],373:[336],374:[318],375:[453],376:[480],377:[422],379:[346],380:[245],381:[204],382:[235],383:[187,1733,189,1734,188],384:[285,1742,286],385:[274],386:[482],387:[483],388:[405],389:[544],390:[511],391:[506,1805,410],392:[459],393:[508],394:[341,1824,341,1825,273],395:[536],396:[16],397:[149],398:[255],399:[276,1837,276,1838,211,1837,276,1838,211],400:[211],401:[314],402:[238,3117,238,3118,148,3118,148],403:[215,2058,215,2059,203,2058,215,2059,203],404:[213,3329,213,3330,213],405:[216],406:[311],407:[561,1841,561,1842,493,1841,561,1842,493],408:[449],409:[529],410:[527],411:[419],413:[412,3333,412,3334,412],414:[557,1853,557,1854,557],415:[557],416:[534],417:[302],418:[203],419:[209],420:[407],421:[492],422:[236],423:[355],425:[184,1879,184,1880,185,1987,185],426:[9],427:[14],428:[559],429:[463],430:[467],431:[461],432:[443],433:[447],434:[5],435:[8],436:[11],437:[6],438:[13],439:[12],440:[546],441:[478],442:[449],443:[3],444:[15],445:[10],446:[208],447:[537],448:[519],449:[417],450:[338,1917,339,1920,340],451:[325],452:[556],453:[399,1949,400],454:[225],455:[351,1960,353,1961,352],456:[426],457:[468],458:[234,1971,237],459:[226,1975,226,1976,226],460:[226],461:[326],462:[562],463:[316],465:[320],466:[292],467:[496],468:[4],469:[7],470:[436],471:[354],472:[562],473:[514],474:[184],475:[242],476:[267],477:[155],478:[152],479:[332],480:[166],481:[1],482:[11],483:[11],484:[0],485:[570],486:[139],487:[335],488:[2],489:[457],490:[573],491:[567],492:[569],493:[568],494:[564],495:[572],496:[566],497:[565],498:[19,2196,20],499:[55,2159,56,2161,56],500:[64],501:[65],502:[467],503:[38],504:[52],505:[37],506:[5],507:[34],508:[47],509:[59,2208,60],510:[40],511:[39],512:[36],513:[30,2138,30,2140,5,2141,8,2138,30,2140,23,2141,8],514:[8],515:[33,2142,33,2143,34,2144,67,2142,33,2143,34,2144,67],516:[67],517:[21,2145,21,2146,66,2145,21,2146,66],518:[66],519:[43,2147,43,2148,43,2149,57,2147,43,2148,31,2149,57],520:[43],521:[57],522:[48,2150,48,2151,25,2152,51,2150,48,2151,25,2152,51],523:[25],524:[51],525:[22,2162,22,2163,29,2164,58,2162,22,2163,29,2164,58],526:[29],527:[58],528:[35,2165,35,2166,53,2167,54,2165,35,2166,53,2167,54],529:[53],530:[54],531:[61],532:[17],533:[41,2168,41,2169,574,2216,42,2168,41,2169,24,2216,42],534:[574],535:[27],536:[18],537:[14],538:[63,2172,63,2173,62],539:[32],540:[49],541:[26],542:[46,2177,46,2178,45,2179,44],543:[50],544:[42],545:[28],602:[120],604:[106,3062,106,3063,287,3062,106,3063,105],610:[288],611:[88],612:[71,3029,71,3030,70,3037,69,3029,71,3030,70,3037,69],613:[70],615:[121,3033,72],616:[69],622:[306],623:[85],624:[95,3052,95,3053,96,3052,95,3053,96],625:[96],626:[277],627:[112,3060,118,3061,119],628:[137],629:[287],632:[98],633:[111],634:[94],635:[83],636:[97,3113,97,3114,97,3113,97,3114,86],637:[97],638:[500],639:[148],640:[360],644:[385],645:[367],701:[413],702:[102],703:[329],704:[213],705:[497],706:[412],707:[499],708:[423],710:[571],711:[563],713:[562],718:[21],719:[493]},A1=E1,R1=Object.assign({"./unit-label-assets/LabelIcon_AimShoot.png":f1,"./unit-label-assets/LabelIcon_AmmoLoad.png":p1,"./unit-label-assets/LabelIcon_Mobility.png":m1,"./unit-label-assets/LabelIcon_Optics.png":g1,"./unit-label-assets/LabelIcon_Radar.png":_1,"./unit-label-assets/Label_BG.png":v1,"./unit-label-assets/Label_Border.png":x1,"./unit-label-assets/Label_HP_Bg.png":b1,"./unit-label-assets/Label_HP_Outline.png":S1,"./unit-label-assets/Label_HP_Progress.png":y1,"./unit-label-assets/Label_StressGlow.png":M1,"./unit-label-assets/Label_SupplyIcon.png":w1});function C1(s){const e=A1[s.unit];if(!e)return-1;for(let t=e.length-2;t>=1;t-=2)if(s.options?.includes(e[t]))return e[t+1];return e[0]}const Cp=["LabelIcon_AimShoot","LabelIcon_AmmoLoad","LabelIcon_Optics","LabelIcon_Mobility"],L1=["LabelIcon_Radar","Label_BG","Label_Border","Label_SupplyIcon","Label_HP_Bg","Label_HP_Outline","Label_HP_Progress","Label_StressGlow",...Cp,"units"],P1=[void 0,"#ffc04d","#ff5551"],Dd=["","#ffd170","#ff605f"],vi=.9,wa=.9,U1=.5,I1=3.6;function Nd(s,e){return s.left<e.right&&s.right>e.left&&s.top<e.bottom&&s.bottom>e.top}class D1{constructor(e){this.invalidate=e,this.canvas.className="rv-game-labels",this.canvas.style.opacity=String(this.opacity),this.canvas.hidden=!0}invalidate;canvas=document.createElement("canvas");ctx=this.canvas.getContext("2d");exportCtx;art=new Map;tints=new Map;visible=[];position=new P;images=new Set;requested=new Set;opacity=wa;pulsing=!1;autoHide=!1;get opacityFraction(){return this.opacity/wa}async ready(){this.load(),await Promise.all([...this.images].map(e=>e.decode()))}setOpacity(e){this.opacity=wa*e,this.canvas.style.opacity=String(this.opacity),this.opacity===0&&this.hide(),this.invalidate()}load(){for(const e of L1){if(this.requested.has(e))continue;this.requested.add(e);const t=new Image;this.images.add(t),t.onload=()=>{this.art.set(e,t),this.invalidate()},t.src=e==="units"?T1:R1[`./unit-label-assets/${e}.png`]}}sprite(e,t){const n=this.art.get(e);if(!n||!t)return n;const i=e+t;let r=this.tints.get(i);if(!r){r=document.createElement("canvas"),r.width=n.width,r.height=n.height;const a=r.getContext("2d");a.drawImage(n,0,0),a.globalCompositeOperation="source-in",a.fillStyle=t,a.fillRect(0,0,n.width,n.height),this.tints.set(i,r)}return r}hide(){this.visible=[],this.pulsing=!1,this.canvas.hidden=!0}pick(e,t){return this.visible.find(n=>e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom)?.entity.id??null}showsSupplyTitle(e){return this.visible.some(t=>t.entity.id===e&&t.supplyTitle!==void 0)}show(e,t){if(this.opacity===0)return;this.canvas.hidden=!1;const{shown:n,pulsing:i}=this.render(this.ctx,e,t);this.visible=n,this.pulsing=i}drawVideo(e,t){this.opacity!==0&&(this.exportCtx??=document.createElement("canvas").getContext("2d"),this.render(this.exportCtx,t,[]),e.save(),e.globalAlpha*=this.opacity,e.shadowBlur=0,e.drawImage(this.exportCtx.canvas,0,0,t.stage.width,t.stage.height),e.restore())}render(e,t,n){const{stage:i,units:r,supplies:a,scene:o,time:c,animationTime:l,styles:u}=t;this.load();const h=i.pixelRatio.value,d=Math.round(i.width*h),f=Math.round(i.height*h);(e.canvas.width!==d||e.canvas.height!==f)&&(e.canvas.width=d,e.canvas.height=f),e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,d,f),e.setTransform(h,0,0,h,0,0);const p=[];e.save(),e.shadowBlur=0,e.font='600 11px "Segoe UI", sans-serif';const _=b=>b.left>=0&&b.right<=i.width&&b.top>=0&&b.bottom<=i.height&&!n.some(x=>Nd(x,b));for(const b of r.anchors()){const x=o.byId.get(b.id);if(!x||x.death!==null&&c>=x.death)continue;const w=i.toScreen(this.position.set(b.x,b.y,b.z));if(!w)continue;const M=Math.round(w.x),v=Math.round(w.y)-8,S=x.id===r.selected,U=vi*Math.max(S?48:30,Math.min(75,e.measureText(x.name).width/2+3)),A=$d(x,c)==="on",C=M+Math.max(U,A?40*vi:0),D={entity:x,selected:S,x:M,y:v,radarOn:A,scale:vi,left:M-U,right:C,top:v-vi*(S?73:58),bottom:v};_(D)&&p.push(D)}for(const{data:b,anchor:x}of a.visibleEntries()){const w=i.toScreen(x);if(!w)continue;const M=b.id===r.selected,v=Math.min(vi,Math.max(.45,1.5/i.worldPerPixel)),S=Math.round(w.x),U=Math.round(w.y+25*v),A={entity:b,selected:M,x:S,y:U,scale:v,left:S-28*v,right:S+28*v,top:U-44*v,bottom:U};if(!_(A))continue;const C=M||b.id===r.hovered?Zd(b,c):null;if(C){const D=(e.measureText(C).width/2+3)*vi,F=Math.max(D,Math.min(i.width-D,S));for(const L of[A.top-6,A.bottom+20]){const B={left:F-D,right:F+D,top:L-14,bottom:L};if(_(B)){A.supplyTitle={text:C,x:F,y:L},A.left=Math.min(A.left,B.left),A.right=Math.max(A.right,B.right),A.top=Math.min(A.top,B.top),A.bottom=Math.max(A.bottom,L);break}}}p.push(A)}const m=b=>b.selected?2:b.entity.id===r.hovered?1:0;p.sort((b,x)=>m(x)-m(b)||b.entity.id-x.entity.id);const g=[];let y=!1;for(const b of p)(!this.autoHide||!g.some(x=>Nd(x,b)))&&g.push(b);for(let b=g.length-1;b>=0;b--){const x=g[b];this.paint(e,x,c,l,u)&&(y=!0)}return e.restore(),{shown:g,pulsing:y}}paint(e,t,n,i,r){const{entity:a,selected:o,x:c,y:l,scale:u}=t,h="player"in a?r.get(a.player)?.color??"#ddd":o?"#fff":"#bcc6ce";e.save(),e.translate(c,l),e.scale(u,u);const d=(x,w,M,v,S,U)=>{const A=this.sprite(x,U);A&&e.drawImage(A,w,M,v,S)};e.save(),e.globalAlpha=U1/wa,d("Label_BG",-28,-44,56,44),e.restore(),d("Label_Border",-28,-44,56,44,h);const f=(x,w,M)=>{e.textAlign="center",e.textBaseline="bottom",e.lineJoin="round",e.lineWidth=3,e.strokeStyle="#111820",e.strokeText(x,0,w,146),e.fillStyle=M,e.fillText(x,0,w,146)};if(!("unit"in a))return d("Label_SupplyIcon",-20,-36,40,6320/292),t.supplyTitle&&(e.translate((t.supplyTitle.x-c)/u,(t.supplyTitle.y-l)/u),e.scale(vi/u,vi/u),f(t.supplyTitle.text,0,"#fff")),e.restore(),!1;t.radarOn&&d("LabelIcon_Radar",28,-27.5,12,12,"#00ff66");const p=a,_=qd(p.status,p.foot,n),m=_.stressLevel;if(m){e.save();const x=(i-p.born)*2*Math.PI/I1;e.globalAlpha=.55+.45*Math.cos(x),d("Label_StressGlow",-27,-38,54,24,Dd[m]),e.restore()}const g=this.art.get("units"),y=C1(p);if(g&&y>=0&&e.drawImage(g,y%16*104,Math.floor(y/16)*54,104,54,-23.5,-37.5,47,24),_.health!=null&&_.maxHealth){d("Label_HP_Bg",-25,-43,50,4);const x=Math.min(1,Math.max(0,_.health/_.maxHealth));e.save(),e.beginPath(),e.rect(-25,-43,50*x,4),e.clip(),d("Label_HP_Progress",-25,-43,50,4,h),e.restore(),d("Label_HP_Outline",-25,-43,50,4,h)}const b=_.components;if(b&&Cp.forEach((x,w)=>{const M=P1[b[w+1]];M&&d(x,[-29,-18,6,17][w],w===0||w===3?-18:-13,12,12,M)}),f(p.name,-44,"#fff"),o){const x=_.health==null?ve("血量未知"):`${Math.round(_.health*10)/10}/${_.maxHealth??"?"} HP`,w=m!==null?` · ${ve(Kd[m])}`:_.stressImmune?" · "+ve("不受压制"):"";f(x+w,-58,m?Dd[m]:"#dce8ec")}return e.restore(),!!m}}const Od=75;function Fd(s){return new yt({uniforms:{uActive:{value:Number(s)},uTime:{value:0}},vertexShader:`
      varying vec2 point;
      void main() {
        point = 2.0 * uv - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uActive, uTime;
      varying vec2 point;
      void main() {
        float r = length(point);
        float aa = clamp(fwidth(r), 0.003, 0.09);
        float band = max(0.036, aa * 1.3);
        float outer = 1.0 - smoothstep(1.0 - aa, 1.0, r);
        float rim = smoothstep(1.0 - band - aa, 1.0 - band, r) * outer;
        float halo = smoothstep(1.0 - band - 0.045, 1.0 - band, r) * outer;
        float phase = atan(point.y, point.x) - uTime * 3.14159;
        float sweep = pow(0.5 + 0.5 * cos(phase), 7.0) * uActive;
        float opacity = 0.85 * (rim * (0.56 + 0.12 * uActive) + halo * sweep * 0.32);
        if (opacity < 0.001) discard;
        vec3 color = mix(vec3(0.57, 0.60, 0.63), vec3(1.0, 0.59, 0.035), uActive);
        gl_FragColor = vec4(mix(color, vec3(1.0, 0.92, 0.48), sweep), opacity);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}class N1{root=new Pn;idle=Fd(!1);consuming=Fd(!0);entries=[];blasts=[];raycaster=new Xf;pointer=new ae;hits=[];constructor(e){e.add(this.root)}build(e,t,n){this.clear(),this.blasts=t.map(({t:i,x:r,z:a,airY:o})=>({t:i,position:new P(r,o??n(r,a),a)})).sort((i,r)=>i.t-r.t);for(const i of e){const r=new qn(Od*2,Od*2,10,10).rotateX(-Math.PI/2),a=r.getAttribute("position");for(let c=0;c<a.count;c++)a.setY(c,n(i.x+a.getX(c),i.z+a.getZ(c))+1.6);const o=new wt(r,this.idle);o.position.set(i.x,0,i.z),o.visible=!1,this.root.add(o),this.entries.push({data:i,disc:o,anchor:new P(i.x,n(i.x,i.z)+3,i.z)})}}draw(e,t,n){if(this.root.visible=t,!!t){for(let i=Vi(this.blasts,e-vc,r=>r.t);i<this.blasts.length&&this.blasts[i].t<=e;i++){const r=this.blasts[i];n.supplyExplosion(r.position,e-r.t)}this.consuming.uniforms.uTime.value=e;for(const{data:i,disc:r}of this.entries){if(r.visible=e>=i.born&&e<(i.end??1/0),!r.visible)continue;const a=i.active[Vi(i.active,e,o=>o[1])];r.material=a&&a[0]<=e&&e<a[1]?this.consuming:this.idle}}}*visibleEntries(){if(this.root.visible)for(const e of this.entries)e.disc.visible&&(yield e)}pick(e,t,n){this.pointer.set(t/e.width*2-1,1-n/e.height*2),this.raycaster.setFromCamera(this.pointer,e.camera);let i=1/0,r=null;for(const{data:a,disc:o}of this.visibleEntries()){this.hits.length=0,this.raycaster.intersectObject(o,!1,this.hits);const c=this.hits[0]?.uv;if(!c)continue;const l=(2*c.x-1)**2+(2*c.y-1)**2;l<=1&&l<i&&(r=a.id,i=l)}return r}clear(){for(const{disc:e}of this.entries)e.geometry.dispose();this.entries=[],this.blasts=[],this.root.clear()}dispose(){this.clear(),this.root.removeFromParent(),this.idle.dispose(),this.consuming.dispose()}}function O1(s){const e=Math.min(1,1920/Math.max(s.width,s.height)),t=n=>Math.max(2,2*Math.round(n*e/2));return[{label:"自动（当前画面）",width:t(s.width),height:t(s.height)},{label:"720p",width:1280,height:720},{label:"1080p",width:1920,height:1080},{label:"1440p",width:2560,height:1440},{label:"4K（2160p）",width:3840,height:2160}]}function tr(s){const e=Math.round(s*1e3),t=Math.floor(e/6e4),n=String(Math.floor(e/1e3)%60).padStart(2,"0"),i=String(e%1e3).padStart(3,"0").replace(/0+$/,"");return`${t}:${n}${i?"."+i:""}`}function Bd(s){const e=s.trim();if(/^\d+(?:\.\d{1,3})?$/.test(e))return Number(e);const t=/^(\d+):([0-5]\d(?:\.\d{1,3})?)$/.exec(e);return t?Number(t[1])*60+Number(t[2]):NaN}function F1(s){const e=document.createElement("dialog");e.className="rv-export-dialog",e.setAttribute("aria-label","导出回放视频"),e.innerHTML=`<form>
    <h3>导出回放视频</h3>
    <p>使用当前镜头、投影与图层。时间可填分:秒或秒数。</p>
    <fieldset>
      <label>开始时间<input name="start" type="text" autocomplete="off" required></label>
      <label>结束时间<input name="end" type="text" autocomplete="off" required></label>
      <label>导出倍速<select name="speed"></select></label>
      <label>帧率<select name="fps"><option>30</option><option>60</option></select></label>
      <label>分辨率<select name="resolution"></select></label>
      <label class="rv-caption-switch"><input type="checkbox" name="captions">击毁报幕</label>
    </fieldset>
    <fieldset class="rv-video-preview" aria-label="视频预览">
      <canvas aria-label="视频预览画面"></canvas>
      <div class="rv-preview-transport">
        <button type="button" aria-label="播放预览">${Rp}</button>
        <input type="range" step="any" aria-label="预览进度">
        <time></time>
      </div>
    </fieldset>
    <p class="rv-export-status" role="status"></p>
    <progress max="1" value="0" aria-label="视频导出进度" hidden></progress>
    <div class="rv-export-actions">
      <button type="button">关闭</button><button type="submit">生成视频</button><a hidden>保存 MP4</a>
    </div>
  </form>`,za(e);const t=e.querySelector("form"),n=t.querySelector("fieldset"),i=t.elements.namedItem("start"),r=t.elements.namedItem("end"),a=t.elements.namedItem("speed"),o=t.elements.namedItem("fps"),c=t.elements.namedItem("resolution"),l=t.elements.namedItem("captions");l.checked=s.captions;const u=t.querySelector(".rv-video-preview"),h=YM(u,s.capture),d=O1(s.canvasSize);for(const[C,D]of d.entries()){const F=new Option("",C===0?"auto":String(D.height));Tt(F,()=>An(D.label)),c.add(F)}const f=t.querySelector('[role="status"]'),p=t.querySelector("progress"),_=t.querySelector('.rv-export-actions [type="button"]'),m=t.querySelector('[type="submit"]'),g=t.querySelector("a"),y=Math.floor(s.duration*1e3)/1e3,b=Math.round(s.time*1e3)/1e3,x=b>=y?Math.max(0,y-30):b;i.value=tr(x),r.value=tr(Math.min(y,x+30));for(const C of s.speeds)a.add(new Option(`${C}×`,String(C)));a.value=String(s.speed);let w=null,M="",v=null;const S=()=>{M&&URL.revokeObjectURL(M),M="",g.removeAttribute("href"),g.hidden=!0};function U(){S();const C=Bd(i.value),D=Bd(r.value),F=Number.isFinite(C)&&D>C&&D<=y;m.disabled=!F,m.hidden=!1;const L=d[c.selectedIndex],B=Number(a.value);v=F?{start:C,end:D,speed:B,fps:o.value==="60"?60:Ap,size:L,captions:l.checked}:null,h.update(v),Tt(f,()=>F?ve("成片 {0} · {1} × {2} · {3} fps · MP4",tr((D-C)/B),L.width,L.height,o.value):ve("请在 0:00 至 {0} 之间选择时间，结束须晚于开始。",tr(y)))}function A(){e.isConnected&&(w?.abort(),h.pause(),S(),e.close(),e.remove(),s.onClose())}return n.oninput=U,t.onsubmit=async C=>{if(C.preventDefault(),w||M||m.disabled||!v)return;const D=v,F=D.size;h.pause();const L=w=new AbortController;u.disabled=n.disabled=m.disabled=!0,Tt(_,()=>ve("取消导出")),p.value=0,p.hidden=!1,Tt(f,()=>ve("正在准备视频编码…"));try{const{encodeClip:B}=await Ns(async()=>{const{encodeClip:ee}=await import("./video-encoder-DFlFN3Rq.js");return{encodeClip:ee}},[],import.meta.url);L.signal.throwIfAborted();const W=s.capture(F);L.signal.addEventListener("abort",W.end,{once:!0});let k;try{k=await B(D,L.signal,(ee,K)=>W.draw(ee,K,D.captions,(K-D.start)/D.speed),ee=>{L.signal.aborted||(p.value=ee,Tt(f,()=>ve("正在导出 {0}%",Math.floor(ee*100))))})}finally{L.signal.removeEventListener("abort",W.end),L.signal.aborted||W.end()}L.signal.throwIfAborted(),M=URL.createObjectURL(k),g.href=M,g.download=`replay-${s.match}_${D.start}-${D.end}_${D.speed}x_${F.width}x${F.height}.mp4`,g.hidden=!1,m.hidden=!0,Tt(f,()=>ve("视频已就绪 · {0} × {1} · {2}",F.width,F.height,tr((D.end-D.start)/D.speed))),g.focus()}catch(B){L.signal.aborted||Tt(f,()=>ve("导出失败：{0}",B instanceof Error?B.message:String(B)))}finally{w=null,u.disabled=n.disabled=m.disabled=!1,p.hidden=!0,Tt(_,()=>ve("关闭"))}},_.onclick=A,e.oncancel=C=>{C.preventDefault(),A()},s.host.append(e),e.showModal(),U(),A}function B1(s,e,t,n){const i=Math.max(1,e.duration),r=Math.max(1,Math.min(100,Math.ceil(i/10),Math.floor(s.clientWidth/12))),a=Array.from({length:r},()=>[]);for(const f of e.deaths){const p=f[0];p>=0&&p<=i&&a[Math.min(r-1,Math.floor(p/i*r))].push(f)}const o=Math.max(1,...a.map(f=>f.length)),c=document.createElement("div");c.className="rv-death-popover",c.setAttribute("role","group");const l=[];let u=null;function h(){u?.setAttribute("aria-expanded","false"),u=null,c.remove()}const d=f=>{const p=e.byId.get(f),_=document.createElement("span");_.textContent=p?.name||(f?ve("单位 #{0}",f):ve("击毁者未知")),_.title=p?`${p.name} · #${f}`:_.textContent;const m=p&&t.get(p.player)?.color;return m&&(_.style.color=m),_};a.forEach((f,p)=>{if(!f.length)return;const _=document.createElement("div");_.className="rv-death-bin",_.style.left=`${p/r*100}%`,_.style.width=`${100/r}%`;const m=document.createElement("button");m.type="button",m.className="rv-death",m.style.setProperty("--bar-height",`${Math.max(9,f.length/o*100)}%`);const g=ve("{0}–{1} · {2} 次摧毁",on(p*i/r),on((p+1)*i/r),f.length);m.setAttribute("aria-label",g+ve("，跳至首个事件")),m.setAttribute("aria-expanded","false"),m.tabIndex=l.length?-1:0,l.push(m),_.append(m),s.append(_);function y(){if(u===m)return;h(),u=m,m.setAttribute("aria-expanded","true");const b=document.createElement("strong");b.textContent=g,c.setAttribute("aria-label",g);const x=document.createElement("div");x.className="rv-death-list";for(const[S,U,A]of f){const C=document.createElement("button");C.type="button";const D=document.createElement("time");D.textContent=on(S);const F=document.createElement("span");F.textContent="›",F.setAttribute("aria-label",ve("击毁")),C.append(D,d(U),F,d(A)),C.onclick=()=>n(S),x.append(C)}c.replaceChildren(b,x),_.append(c);const w=s.closest(".rv").getBoundingClientRect(),M=_.getBoundingClientRect(),v=Math.min(w.right-c.offsetWidth-6,Math.max(w.left+6,M.left+(M.width-c.offsetWidth)/2));c.style.left=`${v-M.left}px`}_.onpointerenter=y,_.onpointerleave=()=>{u===m&&!c.contains(document.activeElement)&&h()},_.addEventListener("focusout",b=>{u===m&&!_.contains(b.relatedTarget)&&h()}),m.onfocus=()=>{for(const b of l)b.tabIndex=b===m?0:-1;y()},m.onclick=()=>{y(),n(f[0][0])},_.onkeydown=b=>{if(b.key==="Escape")m.focus(),h();else if(b.target===m&&(b.key==="ArrowLeft"||b.key==="ArrowRight")){const x=l.indexOf(m)+(b.key==="ArrowLeft"?-1:1);l[Math.max(0,Math.min(l.length-1,x))].focus()}else if(b.target===m&&b.key==="ArrowDown")y(),c.querySelector("button")?.focus();else return;b.preventDefault(),b.stopPropagation()}})}const k1={font:'"Segoe UI", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif',ground:"#09111b",fg:"#e6e9ee",soft:"#a2abb7"},z1=""+new URL("caption-icons-BAlRzrHd.webp",import.meta.url).href,G1=16,H1=96,V1=44,W1=JSON.parse('["BALLOON-Label.webp","BALT_LEO2A7-Label.webp","BALT_LEO2A7_TRAIN-Label.webp","BLT_CV9035-Label.webp","BLT_EST_SCOUTS-Label.webp","BLT_GELEZINIS-Label.webp","BLT_JAGER-Label.webp","BLT_JALAVAE-Label.webp","BLT_MEHANIZETIE-Label.webp","BLT_PZH2000-Label.webp","BLT_RARDEN-Label.webp","BLT_RESERVISTS-Label.webp","BLT_SNIPER-Label.webp","BLT_SPIKE-Label.webp","BLT_UNIMOG-Label.webp","BLT_VILKAS-Label.webp","BLT_XA180-Label.webp","DLC2_AS360-label.webp","DLC2_C27J_SPARTAN-label.webp","DLC2_CV9035-label.webp","DLC2_CV9035_SPIKE-Label.webp","DLC2_EST_SCOUTS-label.webp","DLC2_ESTSOF-label.webp","DLC2_GELEZINIS-label.webp","DLC2_GMG-label.webp","DLC2_GROM-label.webp","DLC2_GWAGEN_AT-label.webp","DLC2_HUMVEE-label.webp","DLC2_IRIST-label.webp","DLC2_JAGER-label.webp","DLC2_JALAVAE-label.webp","DLC2_JAVELIN-label.webp","DLC2_K9EST-label.webp","DLC2_KAITSELIIT-label.webp","DLC2_KASP-label.webp","DLC2_KNT-label.webp","DLC2_L39_ALBATROS-label.webp","DLC2_LAND_ROVER-label.webp","DLC2_LEO2A8-label.webp","DLC2_M109O-label.webp","DLC2_M113_PANZERMORSER-label.webp","DLC2_M2-label.webp","DLC2_M2_GMG-label.webp","DLC2_MILAN_ER-label.webp","DLC2_MRCV-label.webp","DLC2_MRCV_BUSHMASTER2-Label.webp","DLC2_MRCV_JAVELIN-Label.webp","DLC2_NASAMS-label.webp","DLC2_PIORUN-label.webp","DLC2_PZH2000-label.webp","DLC2_RARDEN-label.webp","DLC2_RBS70-label.webp","DLC2_SISU_E13TP-label.webp","DLC2_SNAIPERU_KOMANDA-label.webp","DLC2_SNAIPRID-label.webp","DLC2_SPARTAN.webp","DLC2_SPARTAN_SPIKE-Label.webp","DLC2_SPIKE_LR-label.webp","DLC2_SUV-label.webp","DLC2_TGB_1111-label.webp","DLC2_TGB_RBS-Label.webp","DLC2_UH60M-label.webp","DLC2_UNIMOG_MISTRAL-label.webp","DLC2_UNIMOG_ZU_23_2-label.webp","DLC2_VILKAS-label.webp","DLC2_XA180-label.webp","DLC2_ZALIUKAI-label.webp","DLC2_ZEMESSARDZE-label.webp","DLC3_AN26-Label.webp","DLC3_BARS-Label.webp","DLC3_BARS_IGLA-Label.webp","DLC3_BARS_KORNET-Label.webp","DLC3_BMPT_GADUKA-Label.webp","DLC3_BPM97_2A72-Label.webp","DLC3_BPM97_GSCH30_IGLA-Label.webp","DLC3_BPM97_KORD-Label.webp","DLC3_BPM97_SPITSA-Label.webp","DLC3_BPM97_SPITSA_ATGM-Label.webp","DLC3_BPM97_STRELA10-Label.webp","DLC3_CHABORZ_AGS-Label.webp","DLC3_CHABORZ_GSHG-Label.webp","DLC3_CHABORZ_KORD-Label.webp","DLC3_CHABORZ_KORNET-Label.webp","DLC3_FLOKS-Label.webp","DLC3_FSB_SNIPER-Label.webp","DLC3_FSB_SNIPER_OSV96-Label.webp","DLC3_GIATSINT_K-Label.webp","DLC3_KA226T-Label.webp","DLC3_KA226T_CARGO-Label.webp","DLC3_KA50-Label.webp","DLC3_KA60-Label.webp","DLC3_KAMA-Label.webp","DLC3_KAMAZ_6560-Label.webp","DLC3_KAMAZ_PANTSIR-Label.webp","DLC3_KAMAZ_TOR-Label.webp","DLC3_KORD-Label.webp","DLC3_KPVT-Label.webp","DLC3_MALVA-Label.webp","DLC3_MDP_01-Label.webp","DLC3_MI8_AMTSH_VN-Label.webp","DLC3_MIG31_BM-Label.webp","DLC3_MIG31_K-Label.webp","DLC3_MIG31_NUKE-Label.webp","DLC3_POGRANICHNIKI-Label.webp","DLC3_POGRANICHNIKI_SV98-Label.webp","DLC3_RESERVISTI_MEH-Label.webp","DLC3_RESERVISTI_MOTO-Label.webp","DLC3_ROSGVARDIA-Label.webp","DLC3_ROSGVARDIA_CQC-Label.webp","DLC3_S400_X16-Label.webp","DLC3_S400_X4-Label.webp","DLC3_S70-Label.webp","DLC3_SHCHUKA-Label.webp","DLC3_Shchuka_KPVT-Label.webp","DLC3_Shchuka_ZU23-Label.webp","DLC3_SPECNAZ_ALPHA-Label.webp","DLC3_SPECNAZ_ALPHA_AK107-Label.webp","DLC3_SPECNAZ_VYMPEL-Label.webp","DLC3_SPECNAZ_VYMPEL_AEK999-Label.webp","DLC3_SPECNAZ_VYMPEL_RPO-Label.webp","DLC3_T62M-Label.webp","DLC3_T72A-Label.webp","DLC3_TIGR_AGS-Label.webp","DLC3_TIGR_AP23-Label.webp","DLC3_TIGR_BRSHM-Label.webp","DLC3_TIGR_IGLA-Label.webp","DLC3_TIGR_KORD-Label.webp","DLC3_TIGR_KORNET-Label.webp","DLC3_TIGR_KORNET_M-Label.webp","DLC3_TIGR_SBRM-Label.webp","DLC3_TOS2-Label.webp","DLC3_TU95-Label.webp","DLC3_TYPHOON_K-Label.webp","DLC3_TYPHOON_K_AP23-Label.webp","DLC3_TYPHOON_K_KORD-Label.webp","DLC3_URAGAN_M1_220MM-Label.webp","DLC3_URAGAN_M1_300MM-Label.webp","DLC3_URAN9-Label.webp","DLC3_YAK130-Label.webp","OFFICER-Label.webp","PLACEHOLDER-Label.webp","RU_2S1_GVOZDIKA-Label.webp","RU_2S3_AKACIYA-Label.webp","RU_2S41_DROK-Label.webp","RU_A222-Label.webp","RU_AGS_17-Label.webp","RU_AGS_30-Label.webp","RU_AGS_40-Label.webp","RU_AGS_AK-Label.webp","RU_AN_72P-Label.webp","RU_BARBARIS_57MM-Label.webp","RU_BLACK_BERET-Label.webp","RU_BM_21-Label.webp","RU_BM_30-Label.webp","RU_BMD2_CMD-Label.webp","RU_BMD2_KONKURS-Label.webp","RU_BMD2_KORNET-Label.webp","RU_BMD4_CMD-Label.webp","RU_BMD_2-Label.webp","RU_BMD_4-Label.webp","RU_BMO1-Label.webp","RU_BMO_T-Label.webp","RU_BMP1-Label.webp","RU_BMP1_2A72-Label.webp","RU_BMP1_KONKURS-Label.webp","RU_BMP2-Label.webp","RU_BMP2_KONKURS-Label.webp","RU_BMP2_KORNET-Label.webp","RU_BMP3-Label.webp","RU_BMP3_EPOKHA-Label.webp","RU_BMP3F-Label.webp","RU_BMP_KHRIZANTEMA-Label.webp","RU_BMP_KORNET-Label.webp","RU_BMPT-Label.webp","RU_BRDM2-Label.webp","RU_BRDM2_KORNET-Label.webp","RU_BRDM3-Label.webp","RU_BRDM_KONKURS-Label.webp","RU_BRM_1K-Label.webp","RU_BRM_1K_OBR21-Label.webp","RU_BRM_3K-Label.webp","RU_BRM_3K_57-Label.webp","RU_BT3F-Label.webp","RU_BTO-Label.webp","RU_BTR80-Label.webp","RU_BTR82-Label.webp","RU_BTR82_AT-Label.webp","RU_BTR90-Label.webp","RU_BTR90_100MM-Label.webp","RU_BTR90_KORNET-Label.webp","RU_BTR_MDM-Label.webp","RU_BTR_MDM_ZU23-Label.webp","RU_BTR_MDM_ZU23_IGLA-Label.webp","RU_BTRD-Label.webp","RU_BTRD_KORD-Label.webp","RU_BTRD_ROBOT-Label.webp","RU_BTRD_SKREZHET-Label.webp","RU_BTRD_SKREZHET_IGLA-Label.webp","RU_BUK_M2-Label.webp","RU_BUK_M3-Label.webp","RU_BUMERANG_KORD-Label.webp","RU_DERIVACIYA_AA-Label.webp","RU_DERIVACIYA_SOSNA-Label.webp","RU_DIVERSANTI_V1-Label.webp","RU_DT30-Label.webp","RU_FAGOT-Label.webp","RU_FLAMETHROWER-Label.webp","RU_FORPOST-Label.webp","RU_GIAZINT-Label.webp","RU_GORNOSTRELKI-Label.webp","RU_GV_MOTOSTRELKI-Label.webp","RU_HMG_KORD-Label.webp","RU_IGLA-Label.webp","RU_IGLA_AK-Label.webp","RU_IL76-Label.webp","RU_INFORMERS-Label.webp","RU_INGENERISTURM-Label.webp","RU_ISKANDER_K-Label.webp","RU_K16_BUMERANG-Label.webp","RU_KA29-Label.webp","RU_KA52-Label.webp","RU_KA52K-Label.webp","RU_KAMAZ_43501-Label.webp","RU_Koalitsiya-Label.webp","RU_KONKURS-Label.webp","RU_KONKURS_M-Label.webp","RU_KORD_METIS-Label.webp","RU_KORNET-Label.webp","RU_KORNET_D1-Label.webp","RU_KORNET_D1_X8-Label.webp","RU_KORSAR-Label.webp","RU_KURGANETS-Label.webp","RU_KURGANETS_KORD-Label.webp","RU_KURGANETS_LSHO-Label.webp","RU_MACHINA_S-Label.webp","RU_MAGNOLIA-Label.webp","RU_MALKA-Label.webp","RU_MASHINA_S_MRU-Label.webp","RU_METIS_AK-Label.webp","RU_MI24_K-Label.webp","RU_MI24_P-Label.webp","RU_MI24_PN-Label.webp","RU_MI24_VP-Label.webp","RU_MI26-Label.webp","RU_MI28N-Label.webp","RU_MI28NM-Label.webp","RU_MI35M-Label.webp","RU_MI38T-Label.webp","RU_MI8_AMTSH-Label.webp","RU_MI8_MTV2-Label.webp","RU_MI8_MTV5-Label.webp","RU_MIG29-Label.webp","RU_MORSKAYA_PEHOTA-Label.webp","RU_MORSKAYA_RAZVEDKA-Label.webp","RU_MOTOSTRELKI-Label.webp","RU_MOTOSTRELKI_BMP-Label.webp","RU_MSTA-Label.webp","RU_MTLB-Label.webp","RU_MTLB_2A72-Label.webp","RU_MTLB_DEVA-Label.webp","RU_MTLB_DILEMA-Label.webp","RU_MTLB_GSCH30_IGLA-Label.webp","RU_MTLB_KPVT-Label.webp","RU_MTLB_LUCHNIK-Label.webp","RU_MTLB_MORTAR-Label.webp","RU_MTLB_SOSNA-Label.webp","RU_MTLB_ZU-Label.webp","RU_MTSM-Label.webp","RU_NAPARNIK-Label.webp","RU_NONA_S-Label.webp","RU_NONA_SVK-Label.webp","RU_ORION-Label.webp","RU_OSA_AKM-Label.webp","RU_PATSIR_M2DT-Label.webp","RU_PDSS-Label.webp","RU_PILOT-Label.webp","RU_PKP-Label.webp","RU_POGRANICHNIKI-Label.webp","RU_PRP4-Label.webp","RU_PRP5-Label.webp","RU_PRP_5G-Label.webp","RU_PT76-Label.webp","RU_PT76_2A72-Label.webp","RU_PT76_AU220-Label.webp","RU_PTS4-Label.webp","RU_Razvedka-Label.webp","RU_REOSTAT-Label.webp","RU_REOSTAT_UPGRADED-Label.webp","RU_RESERVIST-Label.webp","RU_ROSGVARDIA-Label.webp","RU_RPG29-Label.webp","RU_S300-Label.webp","RU_S300F-Label.webp","RU_S350-Label.webp","RU_SAPERI-Label.webp","RU_SARMAT_2-Label.webp","RU_SARMAT_2_AGS-Label.webp","RU_SARMAT_2_GSHG-Label.webp","RU_SARMAT_2_METIS-Label.webp","RU_SHILKA-Label.webp","RU_SNAIPERY_ASVK-Label.webp","RU_SNAIPERY_SV98-Label.webp","RU_SPECNAZ_GRU-Label.webp","RU_SPECNAZ_VDV-Label.webp","RU_SPECNAZ_VDV_CQC-Label.webp","RU_SPECNAZ_VMF-Label.webp","RU_SPECNAZ_VYMPEL-Label.webp","RU_SPEСNAZ_VMF_ASVK-Label.webp","RU_SPG9-Label.webp","RU_SPRUT_SD-Label.webp","RU_SPRUT_SDM-Label.webp","RU_SSO-Label.webp","RU_SSO_CQC-Label.webp","RU_STRELA10M-Label.webp","RU_STURM_S-Label.webp","RU_STURMOVIKI-Label.webp","RU_SU24-Label.webp","RU_SU24M2-Label.webp","RU_SU25-Label.webp","RU_SU25SM-Label.webp","RU_SU27SM-Label.webp","RU_SU30SM-Label.webp","RU_SU33-Label.webp","RU_SU34-Label.webp","RU_SU35S-Label.webp","RU_SU57-Label.webp","RU_T14-Label.webp","RU_T15-Label.webp","RU_T72B-Label.webp","RU_T72B3-Label.webp","RU_T80_BVM-Label.webp","RU_T90A-Label.webp","RU_T90A_CMD-Label.webp","RU_T90M-Label.webp","RU_T90M_Recon-Label.webp","RU_TANK_CREW-Label.webp","RU_TOCHKA-Label.webp","RU_TOR-Label.webp","RU_TOR_M2DT-Label.webp","RU_TOROS-Label.webp","RU_TOROS_RAPIRA-Label.webp","RU_TOROS_S60-Label.webp","RU_TOS-Label.webp","RU_TU160-Label.webp","RU_TU160_NUKE-Label.webp","RU_TU22M3-Label.webp","RU_TU95MS-Label.webp","RU_TUNGUSKA-Label.webp","RU_TUNGUSKA_PANTSIR-Label.webp","RU_TYPHOON_VDV_KORD-Label.webp","RU_Tyulpan-Label.webp","RU_UAZ-Label.webp","RU_UAZ_FAGOT_M-Label.webp","RU_UAZ_SPG9-Label.webp","RU_UR77-Label.webp","RU_URAL_4320-Label.webp","RU_URAL_5323-Label.webp","RU_URAL_ZU-Label.webp","RU_URAL_ZU_IGLA-Label.webp","RU_URAL_ZU_S60-Label.webp","RU_VDV_ASAULT-Label.webp","RU_VDV_METIS_PKP-Label.webp","RU_VDV_PARA-Label.webp","RU_VDV_PKPM-Label.webp","RU_VDV_RAZVEDKA-Label.webp","RU_VDV_SNIPER_DVL10-Label.webp","RU_VDV_SNIPER_T5000-Label.webp","RU_VDV_TBG-Label.webp","RU_VENA-Label.webp","RU_VERBA-Label.webp","RU_YAK38-Label.webp","RU_ZSU_23_4_IGLA-Label.webp","RU_ZSU_23_4_NO_RADAR-Label.webp","RU_ZUBR-Label.webp","US_A10-Label.webp","US_AAVP-Label.webp","US_AC130_GUNSHIP-Label.webp","US_ACV-Label.webp","US_ACV_BUSHMASTER-Label.webp","US_AH6-Label.webp","US_AH64_APACHE-Label.webp","US_AH64_LONGBOW-Label.webp","US_AH_1W-Label.webp","US_AH_1Z-Label.webp","US_AIRBORNE_RECCE-Label.webp","US_AIRBORNE_RECCE_M107-Label.webp","US_ALREIGHT_BURK-Label.webp","US_AMPV-Label.webp","US_AMPV_BUSHMASTER-Label.webp","US_AMPV_MC-Label.webp","US_ARMY_SNIPERS-Label.webp","US_ARMY_SNIPERS_M107-Label.webp","US_AV8B_NA-Label.webp","US_AV8B_PLUS-Label.webp","US_B1_NUKE-Label.webp","US_B1B-Label.webp","US_B2-Label.webp","US_B2_NUKE-Label.webp","US_B52-Label.webp","US_BOOKER-Label.webp","US_BOOKER_50MM-Label.webp","US_BRADLEY_A2-Label.webp","US_BRADLEY_A3-Label.webp","US_BRADLEY_FIST-Label.webp","US_BRADLEY_LINEBACKER-Label.webp","US_BRUTUS-Label.webp","US_C130-Label.webp","US_C17-Label.webp","US_CAAT_JAVELIN-Label.webp","US_CAAT_TOW-Label.webp","US_CATFAE-Label.webp","US_CAV_AA-Label.webp","US_CAV_RIFLEMEN-Label.webp","US_CAVALRY_SCOUTS-Label.webp","US_CH47-Label.webp","US_CH53-Label.webp","US_CH53K-Label.webp","US_COMBAT_ENGINEERS-Label.webp","US_CRAM-Label.webp","US_DELTA_FORCE-Label.webp","US_DELTA_FORCE_LR-Label.webp","US_DRAGON-Label.webp","US_EA6B-Label.webp","US_ENGINEERS-Label.webp","US_F117-Label.webp","US_F15C-Label.webp","US_F15E-Label.webp","US_F16_BLOCK52-Label.webp","US_F16_BLOCK70-Label.webp","US_F16CJ-Label.webp","US_F22-Label.webp","US_F35-Label.webp","US_FA18C-Label.webp","US_FA18D-Label.webp","US_FIRE_TEAM-Label.webp","US_FORCE_RECON-Label.webp","US_GREEN_BERETS-Label.webp","US_HEMTT-Label.webp","US_HIMARS-Label.webp","US_HUMVEE_AVENGER-Label.webp","US_HUMVEE_GMV-Label.webp","US_HUMVEE_HAWKEYE-Label.webp","US_HUMVEE_LRAS3-Label.webp","US_HUMVEE_PATROL-Label.webp","US_HUMVEE_TOW-Label.webp","US_ICV_DRAGON-Label.webp","US_IFAV_AGL-Label.webp","US_IFAV_M2-Label.webp","US_IFAV_TOW-Label.webp","US_JAVELIN-Label.webp","US_LAV25-Label.webp","US_LAV_AD-Label.webp","US_LAV_AT-Label.webp","US_LAV_L-Label.webp","US_LAV_M-Label.webp","US_LAV_M_DRAGONFIRE-Label.webp","US_LCAC-Label.webp","US_LHA_SHIP-Label.webp","US_LMTV-Label.webp","US_LMTV_PIG-Label.webp","US_LVSR-Label.webp","US_M106A3-Label.webp","US_M109_IRON_THUNDER-Label.webp","US_M109_PALADIN-Label.webp","US_M1117-Label.webp","US_M1117_AGL_M2-Label.webp","US_M1117_AK-Label.webp","US_M113A3-Label.webp","US_M1150-Label.webp","US_M1288GMV-Label.webp","US_M1297-Label.webp","US_M1A1_FEP-Label.webp","US_M1A1_HC-Label.webp","US_M1A2-Label.webp","US_M1A2_SEP-Label.webp","US_M1A2_SEPV2-Label.webp","US_M1A2_SEPV3-Label.webp","US_M1A2_TUA-Label.webp","US_M2-Label.webp","US_M240_JAVELIN-Label.webp","US_M270A1-Label.webp","US_M270A2-Label.webp","US_M2A2_ESV-Label.webp","US_M3A2_CFV-Label.webp","US_M3A3_CFV-Label.webp","US_M3A3_ESV-Label.webp","US_M548A3-Label.webp","US_M60-Label.webp","US_M60_CEV-Label.webp","US_M8AGS-Label.webp","US_M901A3-Label.webp","US_M981_FIST-Label.webp","US_M985-Label.webp","US_MARINE_RAIDERS-Label.webp","US_MARINE_SRAW-Label.webp","US_MARINES-Label.webp","US_MATV-Label.webp","US_MECH_AA-Label.webp","US_MECH_MMG-Label.webp","US_MECH_RIFLEMEN-Label.webp","US_MEH_DRAGON-Label.webp","US_MH47_SOAR-Label.webp","US_MH6-Label.webp","US_MH60M_DAP-Label.webp","US_MH60M_SOAR-Label.webp","US_MH60X-Label.webp","US_MICLIC-Label.webp","US_MK19-Label.webp","US_MML-Label.webp","US_MQ4_GLOBAL_HAWK-Label.webp","US_MQ_9-Label.webp","US_MTV-Label.webp","US_MTVR-Label.webp","US_MV22-Label.webp","US_NAVY_SEALS-Label.webp","US_OH58_KIOWA-Label.webp","US_PARARESCUEMEN-Label.webp","US_PARATROOPERS-Label.webp","US_PARATROOPERS_BASIC-Label.webp","US_PATRIOT_MSE-Label.webp","US_PATRIOT_PAC2-Label.webp","US_PATRIOT_PAC3-Label.webp","US_PILOT-Label.webp","US_PIVADS-Label.webp","US_PLS-Label.webp","US_RAH66-Label.webp","US_RANGER_JAVELIN-Label.webp","US_RANGER_RRC-Label.webp","US_RANGERS-Label.webp","US_RANGERS_CGM3-Label.webp","US_RANGERS_CGM4-Label.webp","US_RANGERS_CQC-Label.webp","US_RANGERS_MGL-Label.webp","US_RANGERS_SNIPER_M107-Label.webp","US_RANGERS_SNIPER_M2010-Label.webp","US_RANGERS_STINGER-Label.webp","US_RQ170-Label.webp","US_RQ7-Label.webp","US_RSOV-Label.webp","US_SCOUT_SNIPERS-Label.webp","US_SCOUT_SNIPERS_M107-Label.webp","US_SCOUTS-Label.webp","US_SEARAM-Label.webp","US_SHERIDAN-Label.webp","US_SLAMRAAM-Label.webp","US_SMAW_TEAM-Label.webp","US_STINGER_F-Label.webp","US_STRYKER_ATGM-Label.webp","US_STRYKER_ESV-Label.webp","US_STRYKER_ICV-Label.webp","US_STRYKER_MC-Label.webp","US_STRYKER_MGS-Label.webp","US_STRYKER_RV-Label.webp","US_STRYKER_RV_BUSHMASTER-Label.webp","US_STRYKER_SHORAD-Label.webp","US_STT-Label.webp","US_STYKER_SPH-Label.webp","US_TOW2-Label.webp","US_UH1Y_VENOM-Label.webp","US_UH60-Label.webp","US_UH60M-Label.webp","US_USMC_RESERVE-Label.webp","VIP-Label.webp","ZMB_ARMORED-Label.webp","ZMB_BOOMER-Label.webp","ZMB_CIVILIANS-Label.webp","ZMB_POLICE-Label.webp","ZMB_RUNNER-Label.webp","ZMB_SMOKER-Label.webp","ZMB_SPITTER-Label.webp","ZMB_SUV-Label.webp","ZMB_SWARM.webp","ZMB_THROWER-Label.webp","ZMB_WALKER-Label.webp"]'),X1={1:185,2:477,3:168,4:256,5:550,6:444,7:250,8:381,9:328,10:439,11:438,12:93,13:326,14:487,15:401,16:402,17:414,19:380,20:554,21:552,22:549,23:268,24:551,25:547,26:485,27:404,28:403,29:450,30:452,31:337,33:548,34:451,35:464,37:484,40:389,41:387,44:325,46:220,47:443,48:440,49:469,50:441,51:442,52:458,53:472,54:471,57:499,59:495,60:254,61:435,62:412,63:545,64:518,65:413,66:479,68:539,69:546,70:493,72:528,73:535,74:529,75:532,76:534,77:527,78:375,79:502,80:513,81:560,82:470,84:512,86:383,87:382,89:159,90:158,91:144,92:152,93:153,94:272,95:92,96:132,97:91,98:350,99:447,100:240,102:242,103:510,105:89,106:379,107:239,108:363,109:369,110:227,111:362,112:146,113:151,114:364,115:366,116:304,117:294,118:288,119:308,120:212,121:224,122:206,123:285,124:301,125:302,126:252,127:290,128:205,129:107,130:312,131:115,132:361,133:210,134:369,135:103,136:117,137:84,138:274,139:373,140:456,141:193,142:190,143:99,144:309,145:248,146:423,147:409,148:478,149:507,150:419,151:228,152:295,153:415,154:454,155:143,156:291,157:329,158:330,159:558,160:392,162:463,163:520,164:460,166:222,167:81,168:323,169:324,170:271,171:140,172:195,173:174,176:434,177:436,180:377,182:543,183:489,184:538,185:467,186:491,187:490,188:523,189:461,190:481,191:476,192:198,194:122,195:129,196:125,197:127,198:342,199:257,200:266,201:314,202:313,203:264,204:183,205:141,206:196,207:269,208:170,209:180,210:368,211:201,212:182,213:172,214:165,215:278,216:160,217:176,218:270,219:75,220:74,221:299,222:357,223:135,224:130,225:293,226:217,227:110,228:356,229:284,230:281,231:198,232:223,233:347,234:142,235:161,236:331,237:334,238:333,239:330,240:173,241:524,242:437,243:475,244:474,245:473,246:486,247:463,249:443,250:418,251:521,252:177,253:218,254:231,255:327,256:244,257:90,258:87,259:513,260:505,261:243,262:504,263:246,264:509,266:249,267:515,268:247,269:241,270:381,271:221,272:503,273:219,274:501,275:416,276:516,277:541,278:390,280:345,281:214,282:374,283:425,284:428,285:427,286:429,287:426,288:393,289:426,291:432,292:433,293:395,294:431,295:431,297:430,298:424,299:396,300:398,301:376,302:406,303:406,304:406,305:407,306:317,307:319,308:316,309:251,310:251,311:251,312:322,313:370,314:138,315:100,316:68,317:343,318:101,319:321,320:421,321:386,322:522,323:522,324:522,325:275,326:275,327:275,328:207,329:230,330:457,331:131,332:494,333:540,336:435,338:527,339:533,340:391,341:436,342:555,343:409,344:117,345:84,346:302,347:300,348:365,349:303,350:384,351:517,352:227,353:147,354:115,355:205,356:212,357:225,358:206,359:493,360:316,361:214,362:510,363:510,364:525,365:162,366:253,367:305,368:305,369:145,370:498,371:497,372:151,373:336,374:318,375:453,376:480,377:422,379:346,380:245,381:204,382:235,383:187,384:286,385:274,386:482,387:483,388:405,389:544,390:511,391:506,392:459,393:508,394:338,395:536,396:16,397:149,398:255,399:276,400:211,401:315,402:238,403:215,404:213,405:216,406:311,407:561,408:449,409:531,410:529,411:419,413:411,414:557,415:557,416:526,417:302,418:203,419:209,420:407,421:492,422:236,423:355,425:184,426:9,427:14,428:559,429:463,430:467,431:461,432:443,433:447,434:5,435:8,436:11,437:6,438:13,439:12,440:546,441:478,442:449,443:3,444:15,445:10,446:208,447:537,448:519,449:417,450:339,451:325,452:556,453:399,454:226,455:351,456:426,457:468,458:234,459:227,460:227,461:326,462:562,463:316,465:320,466:292,467:496,468:4,469:7,470:436,471:354,472:562,473:514,474:184,475:242,476:267,477:157,478:154,479:332,480:168,481:1,482:11,483:11,484:0,485:570,486:139,487:335,488:2,489:457,490:573,491:567,492:569,493:568,494:564,495:572,496:566,497:565,498:19,499:55,500:64,501:65,502:467,503:38,504:52,505:37,506:5,507:34,508:47,509:59,510:40,511:39,512:36,513:30,514:8,515:33,516:67,517:22,518:66,519:43,520:43,521:57,522:48,523:25,524:51,525:21,526:29,527:58,528:35,529:53,530:54,531:61,532:17,533:41,535:27,536:18,537:14,538:63,539:32,540:49,541:26,542:46,543:50,544:42,545:28,602:120,604:106,610:289,611:88,612:71,613:70,615:121,616:69,622:306,623:85,624:95,625:96,626:277,627:112,628:137,629:288,632:98,633:111,634:94,635:83,636:97,637:97,638:500,639:148,640:360,644:385,645:367,701:412,702:102,703:329,704:213,705:497,706:411,707:499,708:423,710:571,711:563,713:562},_r={columns:G1,width:H1,height:V1,files:W1,base:X1},Lp=6,xi=24,gl=2,K1=new Map(_r.files.map((s,e)=>[s,e])),q1=_r.base;let Y1;function Z1(){return Y1??=(async()=>{const s=new Image;s.src=z1;try{return await s.decode(),s}catch{return null}})()}function $1(s,e,t){let i=Vi(s.deaths,e,a=>a[0]);for(;i<s.deaths.length&&s.deaths[i][0]===e;)i++;const r=[];for(let a=i-1;a>=0&&r.length<t;a--){const[o,c,l]=s.deaths[a];if(e-o>=Lp)break;const u=s.byId.get(l);u&&r.push({at:o,killer:s.byId.get(c),victim:u})}return r.reverse()}function kd(s,e,t){if(s.measureText(e).width<=t)return e;let n=e.length;for(;n&&s.measureText(e.slice(0,n)+"…").width>t;)n--;return n?e.slice(0,n)+"…":""}class J1{sizePercent=50;opacityPercent=100;icons=null;async ready(){this.icons=await Z1()}layout(e,t,n,i){const r=Math.max(1,n-36),a=Math.min(396,r),o=Math.min(this.sizePercent/50,r/Math.min(232,a)),c=Math.min(r,a*o),l=(xi+gl)*o;if(!l||!this.opacityPercent)return{rows:[],width:c,height:0,scale:o};const u=Math.max(1,Math.min(8,Math.floor(i*.46/l))),h=$1(e,t,u);return{rows:h,width:c,height:h.length*l,scale:o}}render(e,t,n,i,r,a,o,c){const{rows:l,scale:u}=t,h=o.font;if(!l.length)return;const d=Math.max(1,Math.round(t.width*i)),f=Math.max(1,Math.round(t.height*i));e.width!==d&&(e.width=d),e.height!==f&&(e.height=f);const p=e.getContext("2d");p.resetTransform(),p.clearRect(0,0,d,f);const _=t.width/u;let m=l.length*(xi+gl);p.setTransform(d/_,0,0,f/m,0,0);const g=_>=350?34:0,y=14,b=(_-g-y)/2,x=g+b+y,w=_>=290?36:28,M=w*_r.height/_r.width,v=(S,U,A)=>{const C=A+xi/2,D=K1.get(S.thumbnail??"")??q1[S.unit];if(p.fillStyle=o.fg,this.icons&&D!==void 0){const{columns:W,width:k,height:ee}=_r;p.drawImage(this.icons,D%W*k,Math.floor(D/W)*ee,k,ee,U+4,C-M/2,w,M)}else p.font="13px "+h,p.fillText("◇",U+7,C);const F=(S.cost??"—")+" Pts";p.font="600 10px "+h;const L=U+b-7-p.measureText(F).width;p.fillStyle=o.fg,p.fillText(F,L,C);const B=U+w+8;p.font="600 11px "+h,p.fillStyle=r.get(S.player)?.color??a.players.neutral,p.fillText(kd(p,S.name,L-B-5),B,C)};p.save(),p.textBaseline="middle",p.textAlign="left",p.shadowBlur=0;for(let S=l.length-1;S>=0;S--){const{at:U,killer:A,victim:C}=l[S],D=n-U,F=1-(1-Math.min(1,D/.32))**3,L=Math.min(1,(Lp-D)/.5),B=!!A&&S>0&&l[S-1].killer?.id===A.id,W=m-xi;p.save(),p.globalAlpha*=F*L,p.translate(c?0:(1-F+(1-L)**2)*28,0);const k=B?x:0;if(p.save(),p.globalAlpha*=.55,p.fillStyle=o.ground,p.fillRect(k,W,_-k,xi),p.restore(),p.fillStyle=r.get(C.player)?.color??a.players.neutral,p.fillRect(_-2,W,2,xi),!B){const ee=W+xi/2;g&&(p.font="10px "+h,p.fillStyle=o.soft,p.fillText(on(U),5,ee)),A?v(A,g,W):(p.fillStyle=o.soft,p.font="11px "+h,p.fillText(kd(p,ve("击毁者未知"),b-10),g+5,ee)),p.font="600 14px "+h,p.fillStyle=o.soft,p.fillText("›",x-10,ee)}v(C,x,W),p.restore(),m-=(xi+gl)*(c?1:F)}p.restore()}}const Ta=[.5,1,2,4,8,16,32],zd=1.02,j1=700,Q1=200,Gd=(s,e)=>(1-Math.max(0,Math.min(1,s/e)))**3,Ue=(s,e="",t="")=>{const n=document.createElement(s);return e&&(n.className=e),t&&(n.textContent=t),n};function _l(s,e,t){const n=Ue("label","rv-option-row",s),i=Ue("input");Object.assign(i,{type:"range",min:"0",max:"100",step:"1",value:String(e)}),i.setAttribute("aria-label",s);const r=Ue("span","rv-amount",e+"%");return i.setAttribute("aria-valuetext",r.textContent),i.oninput=()=>{r.textContent=i.value+"%",i.setAttribute("aria-valuetext",r.textContent),t(i.valueAsNumber/100)},n.append(i,r),n}class ew{constructor(e,t){this.options=t,this.theme=t.theme??wi,this.root=Ue("div","rv");const n=Ue("div","rv-scene");n.tabIndex=0,n.setAttribute("aria-label","对局回放画面");const i=Ue("div","rv-stage"),r=Ue("div","rv-camera-tools");r.setAttribute("role","group"),r.setAttribute("aria-label","视角操作");const a=Ue("button","rv-touch-rotate","单指旋转");a.type="button",a.setAttribute("aria-pressed","false"),a.title="切换单指拖动方式，旋转时上下拖动可调整俯仰",a.onclick=()=>a.setAttribute("aria-pressed",String(a.getAttribute("aria-pressed")!=="true"));const o=Ue("button","","回到总览");o.type="button",o.onclick=()=>{this.resetOverview()},r.append(a,o);const c=Ue("div","rv-labels");c.setAttribute("aria-hidden","true");const l=Ue("div","rv-unit-label");l.hidden=!0,c.append(this.badges.canvas,l);const u=Ue("div","rv-title"),h=Ue("p"),d=Ue("div","rv-map");d.setAttribute("role","heading"),d.setAttribute("aria-level","3");const f=Ue("span"),p=Ue("div","rv-unit-radar");p.hidden=!0,u.append(h,d,f,p);const _=Ue("div","rv-legend"),m=Ue("div","rv-follow");m.hidden=!0;const g=Ue("strong");g.setAttribute("role","status");const y=Ue("button","","×");y.type="button",y.title="停止跟随",y.setAttribute("aria-label",y.title),y.onclick=()=>{this.stopFollowing(),n.focus({preventScroll:!0})},m.append(Ue("span","","跟随中"),g,y);const b=Ue("div","rv-readouts"),x=Ue("div","rv-team-controls");x.append(this.fullscreenButton(),_),b.append(x,m);const w=Ue("canvas","rv-caption");w.setAttribute("role","img"),w.hidden=!0;const M=Ue("p","rv-status");M.setAttribute("role","status");const v=Ue("div","rv-empty",t.emptyText??""),S=Ue("div","rv-footer");S.append(M,w,b),n.append(i,c,u,r,S,v);const U=Ue("div","rv-transport"),A=Ue("button","rv-play");A.type="button",no(A,!1),A.setAttribute("aria-label","播放");const C=Ue("time","rv-clock","00:00"),D=Ue("span","rv-end","/ 00:00"),F=Ue("button","rv-speed",`${this.speed}×`);F.type="button",F.setAttribute("aria-label","播放倍速");const L=Ue("div","rv-timeline"),B=Ue("div","rv-pins"),W=Ue("input","rv-seek");Object.assign(W,{type:"range",min:"0",max:"0",step:"0.05",value:"0"}),W.setAttribute("aria-label","比赛时间"),L.append(B,W);const k=Ue("button","rv-export-open","导出视频");k.type="button",k.onclick=()=>{this.trailContainer||this.openExport()},this.trailBack.type="button",this.trailBack.onclick=()=>{const z=this.trailOpener;this.closeTrailMap(),(z?.isConnected?z:n).focus({preventScroll:!0})},U.append(this.trailBack,A,C,D,F,L,this.volumeControl(),k),this.root.append(n,U),e.append(this.root),this.el={scene:n,labels:c,hover:l,kicker:h,title:d,note:f,radar:p,legend:_,caption:w,status:M,empty:v,play:A,exportButton:k,clock:C,end:D,speed:F,pins:B,seek:W,follow:m,followName:g};const ee=new ResizeObserver(()=>this.buildPins());ee.observe(B),this.disposers.push(()=>ee.disconnect()),this.stage=new HM(i,this.theme),this.mountOptions();const K=this.stage.pixelRatio;this.units=new KM(this.stage.scene,this.theme,K),this.trails=new yM(this.stage.scene,6e4),this.projectiles=new SM(this.stage.scene,this.units.light,this.theme),this.effects=new gy(this.stage.scene,this.theme,K),this.zones=new bM(this.stage.scene,this.theme),this.supplies=new N1(this.stage.scene),this.stage.onFrame=z=>this.frame(z),this.stage.afterFrame=()=>this.updateTransport(),this.stage.attachControls({panOnDrag:z=>z==="touch"&&a.getAttribute("aria-pressed")!=="true",onZoom:(z,se,Te)=>this.zoomOnUnit(z,se,Te),onPanStart:()=>this.stopFollowing(),onHover:(z,se)=>{this.pointer={x:z,y:se},this.stage.invalidate()},onLeave:()=>{this.pointer=null,this.units.hovered!==null&&(this.units.hovered=null,this.stage.invalidate())},onClick:(z,se,Te)=>{if(!this.match)return;const Ne=this.pickEntity(z,se,Te==="touch"?18:10);Ne!==null&&Ne!==this.units.selected&&this.auditionSound("select"),this.select(Ne)}}),i.addEventListener("pointerdown",()=>n.focus({preventScroll:!0}));const J=()=>{this.audio.stop(),this.skipAudioTick=!0};document.addEventListener("visibilitychange",J),this.disposers.push(()=>document.removeEventListener("visibilitychange",J)),A.onclick=()=>this.togglePlay(),F.onclick=()=>{this.speed=Ta[(Ta.indexOf(this.speed)+1)%Ta.length],this.updateTransport()},W.oninput=()=>this.seek(Number(W.value));const te=z=>{if(z.key==="Escape"&&document.fullscreenElement===this.root&&!z.defaultPrevented&&!this.closeExport&&!this.root.querySelector(":popover-open")){z.preventDefault(),document.exitFullscreen().catch(()=>this.setStatus("当前窗口无法退出全屏。"));return}if(this.closeExport||this.trailContainer||!this.match||z.altKey||z.ctrlKey||z.metaKey)return;const se=z.target;se.closest("input:not(.rv-seek),select,textarea,[contenteditable]")||(t.globalKeys?se.closest("button"):!this.root.contains(se))||se.closest("button")&&z.code==="Space"||(z.code==="Space"&&(z.preventDefault(),this.togglePlay()),(z.key==="ArrowLeft"||z.key==="ArrowRight")&&(z.preventDefault(),this.seek(this.t+(z.key==="ArrowRight"?5:-5))))},Ee=t.globalKeys?window:this.root;Ee.addEventListener("keydown",te),this.disposers.push(()=>Ee.removeEventListener("keydown",te));const Fe=z=>{if(z.key!=="F1"||z.altKey||z.ctrlKey||z.metaKey||z.defaultPrevented||!this.match||!this.root.getClientRects().length||(z.preventDefault(),this.closeExport||this.trailContainer||z.repeat))return;this.root.classList.toggle("rv-ui-hidden")&&(this.root.querySelector("details[open]")?.removeAttribute("open"),n.focus({preventScroll:!0})),this.stage.invalidate()};window.addEventListener("keydown",Fe),this.disposers.push(()=>window.removeEventListener("keydown",Fe)),za(this.root),t.optionsHost&&za(t.optionsHost),this.disposers.push(Gi(()=>{this.options.palette?this.refreshDisplayText():this.applyTheme()})),this.applyTheme(),this.showEmpty()}options;root;stage;layers={pads:!0,supplies:!0,trails:!0,shots:!0,bullets:!0,cover:!0,garrison:!0,focus:!0,captions:!0,unitLabels:!1,autoHideLabels:!1};onChange=null;theme;units;badges=new D1(()=>this.stage.invalidate());trails;projectiles;effects;smoke;zones;supplies;terrain=null;map=null;mapIndex=null;match=null;audio=new l1;skipAudioTick=!1;styles=new Map;observerId=null;t=0;playing=!1;closeExport=null;speed=4;lastTick=0;feed=new J1;hud={...k1};reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");trailBack=Ue("button","rv-trail-back","返回回放");trailOpener=null;trailContainer=null;trailMap=null;resumeAfterTrails=!1;pointer=null;follow=null;zoneTags=[];flickerTimer=0;loadToken=0;disposers=[];layerInputs=new Map;el;refreshDisplayText(){this.buildLegend(),this.buildPins(),this.stage.invalidate()}get scene(){return this.match?.scene??null}surfaceSnapshot(){if(!this.terrain)return null;const{bounds:e,height:t}=this.terrain,n=this.options.maps.replace(/\/?$/,"/");return{bounds:{...e},height:t,minimap:this.map?n+this.map.entry.slug+"/minimap.jpg":null}}get time(){return this.t}get observer(){return this.observerId}get isPlaying(){return this.playing}async load(e,t=null){this.closeTrailMap(!1),this.closeExport?.();const n=++this.loadToken;this.setPlaying(!1),this.setStatus("正在载入对局…");let i;try{i=hm(e)}catch(u){throw this.setStatus(""),u}let r=null,a;try{[r]=await Promise.all([this.loadMap(i),this.feed.ready()])}catch(u){a=u instanceof Error?u:new Error(String(u))}if(n!==this.loadToken){r&&r!==this.map&&r.terrain.dispose();return}this.closeTrailMap(!1),this.closeExport?.(),this.useTerrain(r,i),r&&!i.zones.length&&(i.zones=dM(r.info,i.control,i.zoneCount)),this.match=new TM(i,{units:this.units,trails:this.trails,projectiles:this.projectiles,effects:this.effects,zones:this.zones,terrain:this.terrain});const o=this.match.position,c=this.terrain;this.smoke?.dispose();const l=this.match.smokeCues();this.smoke=l.length?d1(l,c.height,this.theme.smoke):void 0,this.smoke&&this.stage.scene.add(this.smoke.mesh),this.audio.setScene(()=>h1(i,o,(u,h)=>c.height(u,h),l),i.units),this.observerId=i.players.some(u=>u.id===t)?t:i.players[0]?.id??null,this.units.selected=null,this.units.hovered=null,this.zones.build(i.zones.map(u=>({id:u.uid,name:u.name,outline:u.outline})),this.terrain.height),this.supplies.build(i.supplies,i.supplyExplosions,this.terrain.height),this.buildZoneLabels(),this.t=0,this.el.seek.max=String(i.duration),this.el.end.textContent=`/ ${on(i.duration)}`,Tt(this.el.kicker,()=>ve("对局 #{0}",i.match)),Tt(this.el.title,()=>i.mapName||i.map||ve("未知地图")),Tt(this.el.note,()=>ve("{0} 名玩家 · {1} 个单位 · {2}",i.players.length,i.units.length,on(i.duration))),this.el.empty.hidden=!0,this.root.classList.add("rv-loaded"),Tt(this.el.status,()=>r?"":a?ve("地图资源载入失败（{0}），改用平地显示。",a.message):ve("没有 {0} 的地图资源，改用平地显示。",i.map??ve("这张地图"))),this.applyTheme(),this.resetOverview(),this.onChange?.()}clear(e=this.options.emptyText??""){this.closeTrailMap(!1),this.closeExport?.(),this.loadToken++,this.stopFollowing(),this.setPlaying(!1),this.match=null,this.smoke?.dispose(),this.smoke=void 0,this.audio.setScene(null),this.units.selected=this.units.hovered=null,this.zones.clear(),this.supplies.clear(),this.buildZoneLabels(),this.options.emptyText=e,this.showEmpty(),this.stage.invalidate(),this.onChange?.()}showEmpty(){Tt(this.el.empty,()=>An(this.options.emptyText??"")),this.el.empty.hidden=!this.el.empty.textContent,this.root.classList.remove("rv-loaded","rv-ui-hidden"),this.root.querySelector("details[open]")?.removeAttribute("open"),this.el.kicker.textContent="",this.el.title.textContent="",this.el.note.textContent="",this.el.end.textContent="/ 00:00",this.el.seek.max="0",this.el.pins.replaceChildren(),this.el.caption.hidden=!0,this.el.legend.replaceChildren()}setStatus(e){Tt(this.el.status,()=>An(e))}async loadMap(e){this.mapIndex??=pM(this.options.maps).catch(n=>{throw this.mapIndex=null,n});const t=mM(await this.mapIndex,e.map);return t?this.map?.entry.slug===t.slug?this.map:_M(this.options.maps,t,this.units.light,this.theme):null}useTerrain(e,t){e&&e===this.map||(this.terrain?.root.removeFromParent(),this.terrain?.dispose(),this.map=e,this.terrain=e?.terrain??tw(this.units.light,this.theme,t),this.terrain.setTheme(this.theme),this.stage.scene.add(this.terrain.root))}setObserver(e){this.match?.scene.players.some(t=>t.id===e)&&(this.observerId=e,this.applyTheme(),this.onChange?.())}setLayer(e,t){this.layers[e]=t;const n=this.layerInputs.get(e);n&&(n.checked=t),e==="unitLabels"&&!t&&this.badges.hide(),e==="supplies"&&!t&&(this.badges.hide(),this.match?.scene.supplies.some(i=>i.id===this.selected)&&this.select(null)),e==="autoHideLabels"&&(this.badges.autoHide=t),e==="focus"&&(t&&this.selected!==null&&this.startFollowing(this.selected),t||this.stopFollowing()),this.stage.invalidate()}mountOptions(){const e=Ue("div","rv-options"),t=(l,u)=>{const h=Ue("label"),d=Ue("input");return d.type="checkbox",d.checked=this.layers[l],d.onchange=()=>this.setLayer(l,d.checked),this.layerInputs.set(l,d),h.append(d,u),h};for(const[l,u]of[["pads","脚下光斑"],["supplies","显示补给"],["trails","近期轨迹"],["shots","射弹、开火与烟幕"],["focus","聚焦并跟随选中单位"],["captions","击毁报幕"]])e.append(t(l,u));e.append(this.captionControl("sizePercent","报幕大小"),this.captionControl("opacityPercent","报幕不透明度"));const n=Ue("select");n.append(new Option("正交","orthographic"),new Option("透视","perspective")),n.onchange=()=>this.stage.setProjection(n.value);const i=Ue("label","rv-option-row","投影方式");if(i.append(n),e.append(i,_l("景深",0,l=>this.stage.setDepthOfField(l))),e.append(t("unitLabels","游戏单位标签"),t("autoHideLabels","自动隐藏重叠标签"),_l("标签不透明度",100,l=>this.badges.setOpacity(l))),this.options.optionsHost){this.options.optionsHost.append(e),this.disposers.push(()=>e.remove());return}const r=Ue("details","rv-menu"),a=Ue("summary");a.setAttribute("aria-label","选项"),a.title="选项";const o=Ue("button","rv-trail-action","预览轨迹图");o.type="button",o.onclick=()=>{r.open=!1,this.openTrailMap(a)},e.prepend(Ue("strong","","选项")),e.append(o),r.append(a,e),this.el.scene.append(r);const c=l=>{r.open&&!r.contains(l.target)&&(r.open=!1)};document.addEventListener("pointerdown",c),this.disposers.push(()=>document.removeEventListener("pointerdown",c)),r.onkeydown=l=>{l.key==="Escape"&&r.open&&(l.preventDefault(),r.open=!1,a.focus())}}captionControl(e,t){const n="bax.replay.caption."+e;try{const r=localStorage.getItem(n);r!==null&&/^\d{1,3}$/.test(r)&&Number(r)<=100&&(this.feed[e]=Number(r))}catch{}const i=_l(t,this.feed[e],r=>{this.feed[e]=Math.round(r*100),this.stage.invalidate()});return i.addEventListener("change",()=>{try{localStorage.setItem(n,String(this.feed[e]))}catch{}}),i}trailColors(){return{teams:this.options.palette?.teams??this.theme.objective,styles:this.options.palette?.teamColorsOnly?void 0:this.styles}}async openTrailMap(e=document.activeElement instanceof HTMLElement?document.activeElement:null){if(!this.match||this.trailContainer)return;const t=Ue("div","rv-trail-container"),n=this.el.exportButton;this.trailContainer=t,this.trailOpener=e,this.el.scene.append(t),this.resumeAfterTrails=this.playing,this.setPlaying(!1),this.root.classList.remove("rv-ui-hidden"),this.root.classList.add("rv-trail-mode"),this.trailBack.focus({preventScroll:!0}),Tt(n,()=>ve("导出轨迹图 PNG")),n.disabled=!0;try{const{mountTrailMap:i}=await Ns(async()=>{const{mountTrailMap:r}=await import("./trail-map-MHptvhZZ.js");return{mountTrailMap:r}},__vite__mapDeps([0,1]),import.meta.url);if(this.trailContainer!==t)return;this.trailMap=i(this,this.theme,t,n,this.options.trailFilePrefix??"BAX")}catch{if(this.trailContainer!==t)return;this.closeTrailMap(),this.setStatus("轨迹图载入失败，请重新打开预览。")}}closeTrailMap(e=!0){this.trailContainer&&(this.trailMap?.dispose(),this.trailMap=null,this.trailContainer.remove(),this.trailContainer=null,this.trailOpener=null,this.root.classList.remove("rv-trail-mode"),Tt(this.el.exportButton,()=>ve("导出视频")),this.el.exportButton.disabled=!1,this.setPlaying(e&&this.resumeAfterTrails))}setTheme(e,t=this.options.palette){this.options.theme=e,this.options.palette=t,this.applyTheme()}setPalette(e){const t=this.options.palette;if(this.options.palette=e,!!this.match){if(t?.teams.alpha===e.teams.alpha&&t.teams.bravo===e.teams.bravo&&t.teamColorsOnly===e.teamColorsOnly){const n=e.stylesFor(this.match.scene.players);if(n.size===this.styles.size&&[...n].every(([i,r])=>{const a=this.styles.get(i);return a?.color===r.color&&a.role===r.role&&a.label===r.label}))return}this.applyTheme()}}playerName(e){return this.match?.scene.players.find(t=>t.id===e)?.name||ve("玩家 #{0}",e)}styleOf(e){return this.styles.get(e)}applyTheme(){const e=this.options.theme??wi,t=this.options.palette,n=this.theme=t?{...e,objective:{...e.objective,...t.teams}}:e,i=this.match?.scene.players??[];this.styles=t?.stylesFor(i)??WM(n,i,this.observerId,this.options.labels??{self:An(Fa.self),ally:An(Fa.ally),enemy:An(Fa.enemy)}),this.match?.setStyles(this.styles,n,this.observerId,!!t),this.hud.ground=n.background,this.stage.setTheme(n),this.units.setTheme(n),this.projectiles.setTheme(n),this.effects.setTheme(n),this.smoke?.setColors(n.smoke),this.zones.setTheme(n),this.terrain?.setTheme(n),this.root.style.setProperty("--rv-bg",n.background),this.updateFollowReadout(),this.trailMap?.refreshColors(n),this.refreshDisplayText()}buildLegend(){const e=this.el.legend;if(e.replaceChildren(),!this.match)return;const t=this.theme,n=new Map;for(const[a,o]of this.styles){let c=n.get(o.label);c||(c=Ue("span"),n.set(o.label,c));const l=Ue("i");l.style.background=o.color,l.title=this.playerName(a),c.append(l)}for(const[a,o]of n)o.append(a),e.append(o);const i=Ue("span","rv-shot");for(const a of Ja){const o=Ue("i");o.style.background=o.style.color=t.projectile[a],o.title=An(Ir(a).spec.label),i.append(o)}i.append(ve("导弹 / 航弹 / 间瞄 / 火箭 / 炮弹")),e.append(i);const r=Ue("span","rv-zone");for(const a of["neutral","alpha","bravo"]){const o=Ue("i");o.style.borderColor=t.objective[a],r.append(o)}r.append(ve(this.options.palette?"目标区 中立 / Alpha / Bravo":"目标区 中立 / 我方 / 对方")),e.append(r)}buildPins(){const e=this.el.pins;if(e.replaceChildren(),!this.match)return;const t=this.match.scene,n=(i,r,a,o)=>{const c=Ue("i",o);c.style.left=`${i/Math.max(1,t.duration)*100}%`,c.style.background=r,c.title=a,e.append(c)};B1(e,t,this.styles,i=>this.seek(i));for(const i of t.control)n(i.t,this.theme.objective[this.match.zoneOwner(i.zone,i.t)],ve("{0} 目标区易手",on(i.t)),"rv-capture")}fullscreenButton(){const e=Ue("button","rv-fullscreen");e.type="button",e.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path/></svg>';const t=e.querySelector("path"),n=()=>{const i=document.fullscreenElement===this.root;t.setAttribute("d",i?"M3 8h5V3m8 0v5h5m0 8h-5v5m-8 0v-5H3":"M8 3H3v5m18 0V3h-5m0 18h5v-5M3 16v5h5"),e.title=ve(i?"退出全屏":"进入全屏"),e.setAttribute("aria-label",e.title)};return n(),document.addEventListener("fullscreenchange",n),this.disposers.push(Gi(n)),this.disposers.push(()=>document.removeEventListener("fullscreenchange",n)),e.onclick=async()=>{try{document.fullscreenElement===this.root?await document.exitFullscreen():await this.root.requestFullscreen()}catch{this.setStatus("当前窗口无法切换全屏。")}},e}volumeControl(){const e=Ue("label","rv-volume","音量"),t=Ue("input");Object.assign(t,{type:"range",min:"0",max:"100",step:"1",value:"100"}),t.setAttribute("aria-label","回放音量");const n="bax.replay.volumePercent";try{const r=localStorage.getItem(n);r!==null&&/^\d{1,3}$/.test(r)&&Number(r)<=100&&(t.value=r)}catch{}const i=()=>{this.audio.setVolume(t.valueAsNumber/100),t.setAttribute("aria-valuetext",t.value+"%"),e.title=ve("回放音量 {0}%",t.value)};return i(),this.disposers.push(Gi(i)),t.oninput=()=>{i(),this.playing&&t.valueAsNumber>0&&this.prepareAudio()},t.onchange=()=>{try{localStorage.setItem(n,t.value)}catch{}},e.append(t),e}async prepareAudio(){try{return await this.audio.unlock(),!0}catch{return!1}}async auditionSound(e,t=0){try{await this.audio.audition(e,t)}catch{}}setPlaying(e){this.playing=e&&this.match!==null,this.playing?this.prepareAudio():this.audio.stop(),this.lastTick=0,this.stage.setAnimating(this.playing),this.stage.invalidate()}togglePlay(){this.match&&(!this.playing&&this.t>=this.match.scene.duration&&(this.t=0),this.setPlaying(!this.playing))}seek(e){this.match&&(this.audio.stop(),this.t=Math.min(Math.max(e,0),this.match.scene.duration),this.stage.invalidate())}setSpeed(e){this.speed=e,this.updateTransport()}setView(e){this.stopFollowing();const t=this.terrain;if(!t)return;const n=t.bounds;if(this.stage.yaw=Tc,this.stage.tilt=e==="top"?Math.PI/2-.001:e==="wide"?zd:.82,e!=="local"||!this.match){this.stage.fit(n,t.height((n.xmin+n.xmax)/2,(n.zmin+n.zmax)/2));return}let i=0;const r=new P,a=new P;for(const o of this.match.scene.units)o.player!==this.observerId||this.t<o.born||o.death!==null&&this.t>=o.death||!Kt(o.track,this.t,a)||(r.add(a),i++);i?r.divideScalar(i):r.set((n.xmin+n.xmax)/2,0,(n.zmin+n.zmax)/2),r.y=t.height(r.x,r.z),this.stage.focus.copy(r),this.stage.span=1800,this.stage.invalidate()}resetOverview(){this.stage.yaw=Tc,this.stage.tilt=zd,this.frameObjectives()}frameObjectives(){const e=this.terrain;if(!e||!this.match)return;this.stopFollowing();const t=this.match.scene.zones.flatMap(n=>n.outline.map(([i,r])=>new P(i,e.height(i,r),r)));t.length?this.stage.fitPoints(t):this.setView("wide")}pickEntity(e,t,n=10){return(this.root.classList.contains("rv-ui-hidden")?null:this.badges.pick(e,t))??this.units.pick(this.stage.camera,e,t,this.stage.width,this.stage.height,n)??(this.layers.supplies?this.supplies.pick(this.stage,e,t):null)}zoomOnUnit(e,t,n){if(!this.layers.focus||!this.match||e>=1)return this.stopFollowing(),!1;const i=performance.now();let r=this.follow;if(!r||!Number.isFinite(r.wheelX)||Math.hypot(t-r.wheelX,n-r.wheelY)>4){const a=this.pickEntity(t,n);if(a!==null&&a!==r?.id){if(!this.match.scene.byId.has(a))return a!==this.selected&&this.select(a),!1;this.startFollowing(a,t,n),r=this.follow}}return r?(r.wheelX=t,r.wheelY=n,r.zoomStart=i,r.fromSpan=this.stage.span,r.toSpan=Math.max(this.stage.minSpan,Math.min(this.stage.maxSpan,r.toSpan*e)),this.stage.invalidate(),!0):!1}startFollowing(e,t=NaN,n=NaN){const i=this.match?.scene.byId.get(e),r=this.units.anchor(e);if(!i||!r||i.death!==null&&this.t>=i.death)return this.stopFollowing(),!1;const a=performance.now();return this.follow={id:e,offset:this.stage.focus.clone().sub(r),start:a,wheelX:t,wheelY:n,zoomStart:a,fromSpan:this.stage.span,toSpan:this.stage.span},this.units.selected=e,this.updateFollowReadout(),this.stage.invalidate(),this.onChange?.(),!0}updateFollowReadout(){const e=this.follow&&this.match?.scene.byId.get(this.follow.id);this.el.follow.hidden=!e,e&&(this.el.followName.textContent=`${e.name} · #${e.id}`,this.el.followName.title=this.el.followName.textContent,this.el.follow.style.setProperty("--rv-tag",this.styles.get(e.player)?.color??this.theme.players.neutral))}stopFollowing(){this.follow&&(this.follow=null,this.updateFollowReadout(),this.stage.invalidate())}centerOnUnit(e){const t=this.follow;if(!t)return;const n=this.match?.scene.byId.get(t.id),i=this.units.anchor(t.id);if(!n||!i||n.death!==null&&this.t>=n.death){this.stopFollowing();return}const r=Gd(e-t.start,j1);this.stage.focus.copy(i).addScaledVector(t.offset,r),this.stage.updateCamera(),(r>0||this.stage.span!==t.toSpan)&&this.stage.invalidate()}frame(e){if(this.trailContainer)return;const t=this.match;if(this.playing&&this.lastTick&&t){const i=this.t;this.t+=(e-this.lastTick)/1e3*this.speed,!this.skipAudioTick&&e-this.lastTick<900&&this.audio.tick(i,Math.min(this.t,t.scene.duration),this.stage,this.layers.shots,this.layers.bullets,this.selected),this.t>=t.scene.duration&&(this.t=t.scene.duration,this.setPlaying(!1))}if(this.lastTick=this.playing?e:0,this.skipAudioTick=!1,this.terrain){const i=this.follow;if(i){const r=Gd(e-i.zoomStart,Q1);this.stage.span=i.toSpan+(i.fromSpan-i.toSpan)*r}if(this.drawAt(this.t,e/1e3),this.centerOnUnit(e),this.pointer){const r=this.pickEntity(this.pointer.x,this.pointer.y);r!==this.units.hovered&&(this.units.hovered=r,this.stage.invalidate())}}this.placeLabels(e/1e3),this.keepFlickering()}drawAt(e,t){const n=this.stage.worldPerPixel;this.units.showPads=this.layers.pads,this.units.begin(n,t),this.trails.begin(this.stage.camera,this.theme.trail.corePx/this.theme.trail.glowPx),this.projectiles.begin(n),this.effects.begin(n),this.terrain?.frame(n),this.supplies.draw(e,this.layers.supplies,this.effects),this.smoke?.sample(e,this.layers.shots),this.match?.draw(e,n,this.theme,this.layers),this.units.end(),this.trails.end(),this.projectiles.end(),this.effects.end()}openExport(){const e=this.match;if(!e||this.closeExport)return;const t=this.playing,n={width:this.stage.width,height:this.stage.height},i=this.stage.renderer.domElement;this.setPlaying(!1),this.closeExport=F1({host:this.root,match:e.scene.match,time:this.t,duration:e.scene.duration,speed:this.speed,speeds:Ta,canvasSize:{width:i.width,height:i.height},captions:this.layers.captions,capture:r=>this.captureVideo(n,r),onClose:()=>{this.closeExport=null,e===this.match&&this.setPlaying(t)}})}productionAppearance(){return{themeId:this.theme.id,observer:this.observerId,selected:this.selected,teams:{alpha:this.theme.objective.alpha,bravo:this.theme.objective.bravo},neutral:this.theme.objective.neutral,projectile:{...this.theme.projectile},smoke:{...this.theme.smoke},styles:Array.from(this.styles,([e,t])=>({id:e,...t})),labelOpacity:this.badges.opacityFraction,captionSize:this.feed.sizePercent,captionOpacity:this.feed.opacityPercent,followId:this.follow?.id??null}}setCaptureLabels(e,t,n){this.badges.setOpacity(e),this.feed.sizePercent=t,this.feed.opacityPercent=n}prepareCaptureLabels(){return this.badges.ready()}captureVideo(e,t){const n=document.createElement("canvas"),i=this.stage,r=i.focus.clone(),a=this.follow&&this.match?.scene.byId.get(this.follow.id),o=this.units.hovered,c=()=>{i.focus.copy(r),this.units.hovered=o,i.endCapture()};try{i.beginCapture(e,t),i.updateCamera(),this.units.hovered=null}catch(_){throw c(),_}const l=i.renderer.domElement,{width:u,height:h}=e,d=i.pixelRatio.value,f=(t.width-u*d)/2,p=(t.height-h*d)/2;return{end:c,subjectPixel:_=>{const m=this.units.anchor(_),g=m&&i.toScreen(new P(m.x,m.y,m.z));return g?{x:f+d*g.x,y:p+d*g.y}:null},draw:(_,m,g,y)=>{if(this.drawAt(m,m),a&&(a.death===null||m<a.death)){const x=this.units.anchor(a.id);x&&(i.focus.copy(x),i.updateCamera())}i.renderScene(),_.save(),_.setTransform(d,0,0,d,f,p),_.beginPath(),_.rect(0,0,u,h),_.clip(),_.drawImage(l,0,0,u,h),_.shadowColor="#101720",_.shadowBlur=4,_.textAlign="center",_.font="600 12px sans-serif";for(const x of this.zones.entries()){const w=i.toScreen(x.anchor);w&&(_.fillStyle=this.theme.objective[x.owner],_.fillText(x.name,w.x,w.y))}const b=this.labelFrame(m,y);if(b&&this.badges.drawVideo(_,b),_.textAlign="left",_.fillStyle="#f1f4f5",_.font="600 15px sans-serif",_.fillText(this.el.title.textContent+"  ·  "+on(m),16,25,u-32),g&&this.match){const x=this.feed.layout(this.match.scene,m,u,h);x.rows.length&&(this.feed.render(n,x,m,d,this.styles,this.theme,this.hud,this.reducedMotion.matches),_.shadowColor="transparent",_.globalAlpha*=this.feed.opacityPercent/100,_.drawImage(n,u-18-x.width,h-16-x.height,x.width,x.height))}_.restore()}}}keepFlickering(){this.playing||this.flickerTimer||!this.units.flickering&&!this.badges.pulsing||(this.flickerTimer=window.setTimeout(()=>{this.flickerTimer=0,this.stage.invalidate()},66))}lastUnitChange=0;updateTransport(){const{play:e,clock:t,seek:n,speed:i,radar:r}=this.el,a=this.selected===null?void 0:this.match?.scene.byId.get(this.selected),o=a&&Eu(a,this.t),c=o&&a?`${a.name} · ${o}`:"";r.textContent!==c&&(r.textContent=c,r.hidden=!c),t.textContent=on(this.t),document.activeElement!==n&&(n.value=String(this.t));const l=this.match?.scene.duration??0;if(n.style.setProperty("--pct",`${l?this.t/l*100:0}%`),no(e,this.playing),e.setAttribute("aria-label",ve(this.playing?"暂停":"播放")),e.disabled=!this.match,n.disabled=!this.match,i.textContent=`${this.speed}×`,this.units.selected!==null){const u=performance.now();(!this.playing||u-this.lastUnitChange>1e3)&&(this.lastUnitChange=u,this.onChange?.())}}buildZoneLabels(){for(const e of this.zoneTags)e.remove();this.zoneTags=this.zones.entries().map(e=>{const t=Ue("span","rv-zone-label",e.name);return this.el.labels.prepend(t),t})}reservedRects(){const e=this.el.labels.getBoundingClientRect();return[".rv-title",".rv-menu",".rv-camera-tools",".rv-team-controls",".rv-follow:not([hidden])",".rv-caption:not([hidden])"].flatMap(t=>{const n=this.root.querySelector(t);if(!n)return[];const i=n.getBoundingClientRect();return i.width?[{left:i.left-e.left-6,right:i.right-e.left+6,top:i.top-e.top-6,bottom:i.bottom-e.top+6}]:[]})}labelFrame(e,t){const n=this.match?.scene;return!n||!this.layers.unitLabels?null:{stage:this.stage,units:this.units,supplies:this.supplies,scene:n,time:e,animationTime:t,styles:this.styles}}placeLabels(e){if(this.root.classList.contains("rv-ui-hidden")){this.badges.hide();return}this.drawKillFeed();const t={x:0,y:0},n=this.reservedRects(),i=[...n],r=this.labelFrame(this.t,e);this.zones.entries().forEach((h,d)=>{const f=this.zoneTags[d];if(!f)return;const p=this.stage.toScreen(h.anchor,t),_=f.offsetWidth/2+2,m=8;f.hidden=!p||n.some(g=>p.x+_>g.left&&p.x-_<g.right&&p.y+m>g.top&&p.y-m<g.bottom),!(f.hidden||!p)&&(f.style.transform=`translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, -50%)`,f.style.color=this.theme.objective[h.owner],r&&i.push({left:p.x-_,right:p.x+_,top:p.y-m,bottom:p.y+m}))}),r?this.badges.show(r,i):this.badges.hide();const a=this.el.hover;a.hidden=!0;const o=this.units.hovered;if(!this.pointer||o===null)return;const c=this.unitCard(o);if(c){if(o===this.selected)return;a.replaceChildren(Object.assign(Ue("b"),{textContent:c.name}),` ${c.owner?.label??""} · ${c.playerName} · ${c.status}${c.radar?` · ${c.radar}`:""}`),a.style.setProperty("--rv-tag",c.owner?.color??this.theme.players.neutral)}else{if(this.badges.showsSupplyTitle(o))return;const h=this.supplyText(o);if(!h)return;a.textContent=h,a.style.setProperty("--rv-tag",this.theme.players.neutral)}a.hidden=!1;const l=Math.min(this.pointer.x+14,this.stage.width-a.offsetWidth-4),u=Math.max(4,this.pointer.y-a.offsetHeight-12);a.style.transform=`translate(${l}px, ${u}px)`}drawKillFeed(){const e=this.el.caption,t=this.match?.scene;if(!this.layers.captions||!t){e.hidden=!0;return}const n=this.feed.layout(t,this.t,this.stage.width,this.stage.height),{rows:i,width:r,height:a}=n;if(e.hidden=!i.length,!i.length)return;e.style.width=r+"px",e.style.height=a+"px",e.style.opacity=String(this.feed.opacityPercent/100),this.feed.render(e,n,this.t,this.stage.pixelRatio.value,this.styles,this.theme,this.hud,this.reducedMotion.matches);const o=i.map(({at:c,killer:l,victim:u})=>ve("{0} {1}（{2} Pts）击毁 {3}（{4} Pts）",on(c),l?.name??ve("未知单位"),l?.cost??"—",u.name,u.cost??"—")).join(`
`);e.getAttribute("aria-label")!==o&&e.setAttribute("aria-label",o)}get selected(){return this.units.selected}supplyText(e){if(e===null||!this.layers.supplies)return null;const t=this.match?.scene.supplies.find(n=>n.id===e);return t?Zd(t,this.t):null}get selectedSupplyText(){return this.supplyText(this.selected)}select(e){if(this.layers.focus){if(e!==null&&this.startFollowing(e))return;this.stopFollowing()}this.units.selected=e,this.stage.invalidate(),this.onChange?.()}unitCard(e){const t=this.match,n=e===null?void 0:t?.scene.byId.get(e);return!t||!n?null:{id:n.id,name:n.name,kind:An(ip[Yd(n.kind,n.type,n.role)].label),player:n.player,playerName:this.playerName(n.player),owner:this.styles.get(n.player),status:t.status(n.id,this.t),radar:Eu(n,this.t),readings:n.status&&this.t>=n.born&&this.t<(n.death??1/0)&&this.t<(n.end??1/0)?qd(n.status,n.foot,this.t):void 0}}dispose(){this.closeTrailMap(!1),this.closeExport?.(),this.audio.dispose(),this.loadToken++,window.clearTimeout(this.flickerTimer);for(const e of this.disposers)e();this.stage.onFrame=this.stage.afterFrame=null,this.terrain?.dispose(),this.zones.clear(),this.supplies.dispose(),this.smoke?.dispose(),this.stage.scene.traverse(e=>{if(e instanceof wt){e.geometry.dispose();for(const t of[].concat(e.material))t.dispose()}}),this.stage.dispose(),this.root.remove()}}function tw(s,e,t){let n=1/0,i=-1/0,r=1/0,a=-1/0;for(const l of t.units)for(let u=0;u<l.track.length;u+=4){const h=l.track[u+1],d=l.track[u+3];h<n&&(n=h),h>i&&(i=h),d<r&&(r=d),d>a&&(a=d)}Number.isFinite(n)||(n=r=0,i=a=6e3);const o=500,c=new Or(new Uint8Array([96,104,100,255]),1,1,mn);return c.colorSpace=kt,c.needsUpdate=!0,xp(s,e,{bounds:{xmin:n-o,xmax:i+o,zmin:r-o,zmax:a+o},segments:1,heightAt:()=>0,map:c,buildings:[]})}const ht=s=>document.getElementById(s);Zp(ht("language"));const Pp=`把游戏的回放文件（ru_fight_<比赛编号>.replay.zip）拖进页面，或在右侧选择。
文件只在浏览器里解析，不会上传。`,Up="ba-replay.theme";let Ip=null;try{Ip=localStorage.getItem(Up)}catch{}const Zi=Yi.find(s=>s.id===Ip)??Yi[0],Xe=new ew(ht("viewer"),{maps:"./maps/",theme:Zi,palette:_c(Zi),optionsHost:ht("replay-options"),trailFilePrefix:"BA-Briefing",emptyText:Pp,globalKeys:!0}),Ac=document.modelContext,Ti=window.isSecureContext&&Ac?.registerTool?Ns(async()=>{const{mountProduction:s}=await import("./session-D9dOvs8I.js");return{mountProduction:s}},[],import.meta.url).then(({mountProduction:s})=>s(Ac,Xe,"./maps/",ht("production-panel"))).catch(s=>{console.error("WebMCP initialization",s)}):void 0;Ti&&(Ac?.waitForToolsUntil?.(Ti),window.addEventListener("pagehide",s=>{s.persisted||Ti.then(e=>e?.dispose())}));const gn=new URLSearchParams(location.search),nr=gn.has("radar-preview"),Hd=gn.has("unit-labels"),Rc=gn.has("audio-preview")?Ns(()=>import("./audio-preview-DWgaZR2A.js"),[],import.meta.url).then(s=>s.mountAudioPreview(Xe,gn.get("audio-preview")==="smoke")):null;function Dp(){const s=document.querySelector(".showcase"),e=new URLSearchParams({showcase:"10007718"});Rc&&e.set("audio-preview",gn.get("audio-preview")??""),new URLSearchParams(location.search).has("lang")&&e.set("lang",Wd()),s.search=e.toString()}Dp();Gi(Dp);const $i=ht("theme"),Np=fy(Xe,Zi,go);for(const s of Yi){const e=new Option("",s.id);Tt(e,()=>An(s.label)),$i.add(e)}$i.value=Zi.id;$i.onchange=()=>{const s=Yi.find(e=>e.id===$i.value);if(s){Np(s),lr?.then(e=>e.setTheme(s));try{localStorage.setItem(Up,s.id)}catch{}}};const Cc=ht("models-open");let lr=null,bs=!1,vl=!1;function nw(s){const e=new URLSearchParams(location.search);s?e.set("models",""):e.delete("models");const t=e.toString().replace(/(^|&)models=(?=&|$)/,"$1models");history.replaceState(null,"",`${location.pathname}${t?`?${t}`:""}${location.hash}`)}async function Ds(s){if(s!==bs){if(bs=s,Cc.setAttribute("aria-pressed",String(s)),document.body.classList.toggle("models-open",s),nw(s),s)vl=Xe.isPlaying,vl&&Xe.setPlaying(!1),window.scrollTo({top:0});else if(vl&&Xe.setPlaying(!0),document.activeElement?.closest("#unit-gallery")&&Cc.focus(),!lr)return;try{lr??=Ns(()=>import("./unit-gallery-CbC8zsAs.js"),__vite__mapDeps([2,3]),import.meta.url).then(e=>e.mountUnitGallery(document.body,Yi.find(t=>t.id===$i.value)??Zi,()=>{Ds(!1)})),(await lr).show(bs)}catch{lr=null,bs&&Ds(!1),ws(()=>ve("单位模型加载失败，请重试。"),!0)}}}Cc.onclick=()=>{Ds(!bs)};window.addEventListener("keydown",s=>{if(!(!bs||oi.open)){if(s.key==="Escape"){s.preventDefault(),Ds(!1);return}(s.code==="Space"||s.key==="ArrowLeft"||s.key==="ArrowRight"||s.key==="F1")&&(s.stopPropagation(),s.key==="F1"&&s.preventDefault())}},!0);const oi=ht("map-preview"),Op=ht("maps-open");let io=null,vr=null,so=gn.has("map-preview")&&!gn.has("showcase");function Lc(s){const e=new URL(location.href);s===null?e.searchParams.delete("map-preview"):e.searchParams.set("map-preview",s),history.replaceState(null,"",e)}async function Fp(){if(io)return;const s=new AbortController;io=s,vr=Xe.isPlaying?Xe.scene:null,Xe.isPlaying&&Xe.setPlaying(!1);const e=new URLSearchParams(location.search).get("map-preview")||Xe.scene?.map||null,t=ht("map-choice");t.disabled=!0,t.replaceChildren(),Tt(ht("map-status"),()=>ve("正在打开地图预览…")),ht("map-retry").hidden=!0,oi.showModal(),Lc(e??"");try{const{mountMapPreview:n}=await Ns(async()=>{const{mountMapPreview:i}=await import("./map-preview-DNIZbmzw.js");return{mountMapPreview:i}},[],import.meta.url);oi.open&&!s.signal.aborted&&n(oi,Yi.find(i=>i.id===$i.value)??Zi,e,s.signal,Lc)}catch{s.signal.aborted||Tt(ht("map-status"),()=>ve("地图预览初始化失败，请关闭后重试。"))}}Op.onclick=()=>{Fp()};ht("map-close").onclick=()=>oi.close();oi.addEventListener("keydown",s=>{s.stopPropagation(),s.key==="F1"&&s.preventDefault()});oi.addEventListener("close",()=>{io?.abort(),io=null,Lc(null),vr&&Xe.scene===vr&&Xe.setPlaying(!0),vr=null,Op.focus({preventScroll:!0}),so&&(so=!1,kp())});const xr=ht("file"),xl=ht("import-status");let Ba=!1,bl=!1;function ws(s,e=!1){Tt(xl,s),xl.classList.toggle("error",e),xl.setAttribute("role",e?"alert":"status")}const Bp=()=>ve("Central Village 展示对局"),cr=new AbortController;async function kp(){const{signal:s}=cr,e=Ti?.then(t=>t?.begin());ws(()=>ve("正在载入 {0}…",Bp()));try{const t=await fetch("./showcase/10007718.json",{signal:s});if(!t.ok)throw new Error(`HTTP ${t.status}`);const n=await t.json();s.aborted||await cu(n)}catch(t){if(!s.aborted){ws(()=>ve("载入展示对局失败：{0}",t.message),!0);const n=await e;n!==void 0&&(await Ti)?.error(n,t.message)}}}async function cu(s){if(Ba)return;const e=s instanceof File;e?(oi.open&&(so=!1,vr=null,oi.close()),Ds(!1),cr.abort(),bl&&Xe.clear(Pp),Ba=!0,ht("drop").classList.add("busy"),xr.disabled=!0):bl=!0;const t=Ti?.then(r=>r?.begin()),n=e?s.name:null,i=n===null?Bp:()=>n;ws(()=>ve("正在载入 {0}…",i()));try{const{scene:r,ms:a}=e?await $p(s):{scene:s,ms:void 0};if(await Xe.load(r,null),Np(Yi.find(c=>c.id===$i.value)??Zi),!e){const c=await Rc;if(cr.signal.aborted)return;if(c)c.cueShowcase();else if(gn.has("smoke-preview"))Xe.seek(348.24),Xe.setSpeed(1),Xe.stage.focus.set(4190,Xe.surfaceSnapshot().height(4190,-4234),-4234),Xe.stage.span=280,Xe.stage.invalidate();else if(gn.has("supply-preview")&&r.supplies?.length){const l=gn.get("supply-preview")==="explosion"?r.supplyExplosions?.[0]:void 0,u=l??r.supplies.find(h=>h.id===187535);u&&(Xe.seek(l?l.t-1:237),Xe.setSpeed(1),Xe.stage.focus.set(u.x,Xe.surfaceSnapshot().height(u.x,u.z),u.z),Xe.stage.span=450,Xe.stage.invalidate())}else if(Hd||nr){const l=Xe.scene?.byId.get(nr?187215:187571);Xe.seek(nr?592:1397),nr&&Xe.setSpeed(1),Xe.setLayer("unitLabels",!0),l&&Kt(l.track,Xe.time,Xe.stage.focus)&&(Xe.stage.span=nr?385:850,Xe.select(l.id))}else gn.has("terrain-preview")&&r.buildingDestructions?.length?(Xe.seek(r.buildingDestructions[0][0]-2),Xe.setSpeed(1),Xe.stage.focus.set(4400,104,-4355),Xe.stage.span=240,Xe.stage.invalidate()):Xe.seek(1830)}sw(r,i,a);const o=await t;if(o!==void 0&&(e||!cr.signal.aborted)){const c=await Ti;c?.ready(o,r).catch(l=>c.error(o,String(l)))}if(!e&&Hd&&!Rc){const c=document.querySelector(".panel");c.scrollHeight>c.clientHeight&&(c.scrollTop=c.scrollHeight)}ws(()=>ve("已载入 {0}",i()))}catch(r){const a=await t;a!==void 0&&(await Ti)?.error(a,r.message),(e||!cr.signal.aborted)&&ws(()=>ve("{0}：{1}",i(),r.message),!0)}finally{e?(Ba=!1,ht("drop").classList.remove("busy"),xr.disabled=!1,xr.value=""):bl=!1}}xr.onchange=()=>{const s=xr.files?.[0];s&&cu(s)};const uu=ht("drop-overlay");let ro=0;const mo=s=>s.dataTransfer?.types.includes("Files")??!1;window.addEventListener("dragenter",s=>{mo(s)&&(ro++,uu.hidden=!1)});window.addEventListener("dragleave",s=>{mo(s)&&--ro<=0&&(ro=0,uu.hidden=!0)});window.addEventListener("dragover",s=>{mo(s)&&(s.preventDefault(),s.dataTransfer.dropEffect="copy")});window.addEventListener("drop",s=>{if(!mo(s))return;s.preventDefault(),ro=0,uu.hidden=!0;const e=s.dataTransfer?.files[0];e&&cu(e)});const iw=s=>s==="alpha"?"Alpha":s==="bravo"?"Bravo":"—";function sw(s,e,t){const n=[["地图",s.mapName||s.map||""],["比赛编号",String(s.match)],["时长",on(s.duration)],["胜方",iw(s.winner)],["单位",String(s.units.length)],["客户端",s.client||"—"]];t!==void 0&&n.push(["解析",`${t} ms`]);const i=ht("match-info");i.replaceChildren(...n.flatMap(([r,a])=>{const o=document.createElement("dt"),c=document.createElement("dd");return Tt(o,()=>ve(r)),a?c.textContent=a:Tt(c,()=>ve("未知")),[o,c]})),_s(i,"title",e),ht("match-card").hidden=!1,go()}function go(){const s=Xe.unitCard(Xe.selected),e=s?null:Xe.selectedSupplyText,t=ht("supply-weight");if(t.hidden=e===null,t.textContent=e,ht("unit-empty").hidden=!!s||e!==null,ht("unit-body").hidden=!s,!s)return;ht("unit-name").textContent=s.name;const n=ht("unit-owner");n.textContent=`${s.playerName} · ${s.owner?.label??""}`,n.style.color=s.owner?.color??"",ht("unit-kind").textContent=s.kind,ht("unit-id").textContent=`#${s.id}`,ht("unit-life").textContent=[s.status,s.radar].filter(Boolean).join(" · ");const i=s.readings;ht("unit-hp").textContent=i?.health==null?"—":`${Number(i.health.toFixed(1))} / ${i.maxHealth??"?"}`,ht("unit-stress").textContent=i?.stressLevel==null?i?.stressImmune?ve("不受压制"):"—":`${ve(Kd[i.stressLevel])} · ${Math.round(i.stressRatio*100)}%`;const r=ht("unit-components");r.replaceChildren();const a=i?.components;a?(Jp.forEach((o,c)=>{const l=a[c+1];if(l===0)return;const u=document.createElement("span");u.dataset.level=String(l),u.textContent=`${ve(o)} ${ve(jp[l])}`,r.append(u)}),r.childElementCount||(r.textContent=ve("全部正常"))):r.textContent="—"}Xe.onChange=go;Gi(go);ht("trail-open").onclick=()=>{Ba||Xe.openTrailMap()};gn.has("map-preview")?Fp():gn.has("models")&&Ds(!0);so||kp();export{za as $,Er as A,rw as B,Me as C,Nn as D,Yn as E,gt as F,wt as G,St as H,Tc as I,Ve as J,gg as K,aw as L,Vn as M,Un as N,Br as O,SM as P,qn as Q,ew as R,Lg as S,vs as T,KM as U,P as V,ay as W,Aa as X,Vf as Y,kt as Z,Ns as _,_s as a,_c as a0,Gi as a1,Ap as a2,Tt as b,Kt as c,oy as d,Ir as e,HM as f,Wd as g,bM as h,jy as i,pM as j,mM as k,An as l,cm as m,_M as n,yt as o,Ja as p,Gn as q,Yi as r,Jd as s,ve as t,Ga as u,nu as v,ae as w,ye as x,$0 as y,u_ as z};
