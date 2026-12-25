#!/usr/bin/env python3
"""Turn a checkout of Volt 4WD into the English, statistics-free suite build.

usage: python3 translate.py <checkout>
Replacements run in order; every one must match, and no Chinese may be left.
"""
import re, sys, pathlib
root = pathlib.Path(sys.argv[1])
CJK = re.compile('[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]')

R = {}
R['src/audio.js'] = [("'音频不可用'", "'No audio'"), ("'停止'", "'Stop'"), ("'试听'", "'Preview'")]
R['src/controls.js'] = [
 ("reason+'，已切到双键。横滑漂移键可转向。'", "reason+'. Switched to buttons. Slide across the drift key to steer.'"),
 ('允许本次体感转向后，保持舒服的握姿。', 'Allow motion access, then hold the phone comfortably.'),
 ('这里没有运动传感器', 'No motion sensor here'), ('未取得动作访问权限', 'Motion access was not allowed'),
 ('握稳手机，正在校准中线…', 'Hold still, finding the centre…'), ('未收到稳定的动作数据', 'No steady motion data'),
 ('左右倾斜转向，左手氮气，右手漂移。', 'Tilt to steer. Nitro on the left, drift on the right.'), ('动作信号中断', 'Motion signal lost')]
R['src/decor.js'] = [("'花吹雪'", "'PETALS'"), ("'烈 焰'", "'FIRE'"), ("'祭'", "'V4'"), ("'風'", "'GO'"), ("'雷  龍'", "'DRAGON'")]
R['src/finish.js'] = [
 ('正在准备霓虹天港示范局…', 'Preparing the demo race…'), ('<em>你</em>', '<em>You</em>'),
 ('aria-label="综合排名"', 'aria-label="Standings"'),
 ('<th>名次</th><th>赛车</th><th>冲线</th><th>最长连漂</th><th>抵时</th><th>综合用时</th>', '<th>Pos</th><th>Car</th><th>Finish</th><th>Best chain</th><th>Credit</th><th>Total</th>'),
 ("'<div><span>第 '+(i+1)+' 圈</span>'", "'<div><span>Lap '+(i+1)+'</span>'"), ('最快圈', 'Fastest'),
 ("tt?'最高时速':'冲线第 '+s.road+' 名'", "tt?'Top speed':'Crossed line P'+s.road"),
 ('有效漂移', 'Drift time'), ("'含 5 秒奖励'", "'With 5 s bonus'"), ("'漂移抵时'", "'Drift credit'"),
 ("'全场最长连漂'", "'Longest chain'"), ("'最长连漂'", "'Best chain'"),
 ('示范局不记成绩', 'Demo race, not recorded'), ('刷新三圈纪录', 'New three-lap record'), ("'三圈最佳 '", "'Best three laps '"),
 ("'　·　'+(r.a.saved?'少跑 '+r.a.saved+' m':'飞跃 '+s.flights+' 次')+'　·　'+(tt?'复位 '+s.saves+' 次':'极速 '", "'  ·  '+(r.a.saved?'Cut '+r.a.saved+' m':'Jumps '+s.flights)+'  ·  '+(tt?'Resets '+s.saves:'Top '"),
 ("'计时完成'", "'Time set'"), ("'个人成绩'", "'Your race'"), ("'综合排名'", "'Standings'"), ("'个人最佳'", "'Personal best'"), ("'三圈完成'", "'Finished'"),
 ("'冠军':'第 '+s.rank+' 名'", "'Winner':'Place'"), ("'总排名'", "'Standings'"), ("'示范局'", "'Demo'"),
 ("'进入车库'", "'Garage'"), ("'车库'", "'Garage'"), ("'再跑一场'", "'Race again'"), ("'三圈用时':'综合用时'", "'Three laps':'Total time'"),
 ("'重看集锦':'精彩集锦'", "'Watch again':'Highlights'"), ("'示范冲线':'冲线'", "'Demo finish':'Finish'"), ("'示范集锦':'精彩集锦'", "'Demo reel':'Highlights'"),
 ("'  /  第 '+clip.lap+' 圈'", "'  /  Lap '+clip.lap"), ('空中三转  ·  ', 'Triple spin  ·  '), ('黄金连漂', 'Golden chain'), ('"镜头 \'+(i+1)', '"Shot \'+(i+1)')]
R['src/gl.js'] = [('此浏览器无法启动 WebGL 2，请用 Safari 或 Chrome 打开游戏。', 'This browser cannot start WebGL 2. Please open the game in Safari or Chrome.'), ('渲染缓冲区创建失败', 'Could not create the render buffer')]
R['src/main.js'] = [('采样中…', 'Measuring…'), ("'正在铺设'+courseTitle(opt.course)+'…'", "'Building '+courseTitle(opt.course)+'…'"), ("'看车身':'看底盘'", "'Body':'Chassis'"),
 ('正在恢复画面…', 'Restoring the picture…'), ('重新载入', 'Reload'), ('赛道未载入', 'Track not loaded'),
 ("const playStats=createPlayStats();\n", ""), ("if(key==='home')playStats.show('garage');", ""),
 ("if(waiting&&r.countdown===0)playStats.start(r);", ""), ("playStats.finish(r);", "")]
R['src/paint.js'] = [("['经典',", "['Classic',"), ("['极光蓝',", "['Aurora blue',"), ("['落日金',", "['Sunset gold',"), ("['极夜黑',", "['Night black',"), ("['珠光白',", "['Pearl white',")]
R['src/race.js'] = [
 ("name:'漂移竞速',short:'6 车 · 连漂抵时'", "name:'Drift Race',short:'6 cars · drifts cut time'"),
 ('急弯直接转会掉速。按住漂移保速，连得越久，抵时越多。全场最长连漂满 3 秒再减 5 秒。综合用时最短获胜。', 'Steering alone costs speed in sharp bends. Hold drift to keep it: the longer the chain, the more time comes off. The longest chain over 3 s takes off 5 s more. Lowest total time wins.'),
 ("name:'计时赛',short:'单车挑战'", "name:'Time Attack',short:'Solo run'"), ('独自挑战三圈。第二圈起会显示最快圈的幽灵车，追上它就能刷新纪录。', 'Three laps on your own. From lap two a ghost shows your fastest lap. Catch it to set a new record.'),
 ("name:'道具赛',short:'6 车对决'", "name:'Item Race',short:'6 cars'"), ('采用漂移竞速的计分规则。穿过彩色方块获得脉冲、护盾或涡轮，干扰对手或保护自己的连漂。', 'Drift Race scoring with pickups. Drive through coloured cubes for a pulse, shield or turbo to slow rivals or protect your chain.'),
 ("{name:'涡轮'", "{name:'Turbo'"), ("{name:'脉冲'", "{name:'Pulse'"), ("{name:'护盾'", "{name:'Shield'"),
 ("'已收氮气'", "'Nitro off'"), ("'漂移补充氮气'", "'Drift to refill nitro'"), ("'凌空三旋'", "'Triple spin'"), ("'弯心弧光':'连漂焰色'", "'Arc wing':'Chain flame'"),
 ("'重回赛道','短暂保护'", "'Back on track','Protected for a moment'"), ("'涡轮全开'", "'Full turbo'"), ("'护盾已开启'", "'Shield up'"), ("'护盾抵消脉冲'", "'Shield blocked the pulse'"),
 ("'脉冲命中 '+hit+' 辆':'附近没有对手'", "'Pulse hit '+hit:'No rivals nearby'"), ("'完美出弯':'出弯加速'", "'Perfect exit':'Exit boost'"),
 ("resetChain(r,a,'冲出赛道')", "resetChain(r,a,'Off track')"), ("'冲出赛道','自动救援中'", "'Off track','Rescue on the way'"), ("'松开方向 · 回到内侧'", "'Ease off · steer inside'"),
 ("'起跳前点氮气'", "'Nitro before the ramp'"), ("'加速带  +7%'", "'Boost strip  +7%'"), ("'获得'+items[c.item].name", "items[c.item].name+' ready'"),
 ("'起跳未达 '+tornado.speed+' km/h':'起跳需喷氮气'", "'Under '+tornado.speed+' km/h':'Needs nitro at the ramp'"), ("'飞跃 '+(j.metres||j.span)+' 米'", "'Jump '+(j.metres||j.span)+' m'"),
 ("'最后一圈':'第二圈','上一圈  '", "'Final lap':'Lap two','Last lap  '"), ("say(r,'冲线',r.mode===1?'计时完成':'第 '+r.rank+' 名'", "say(r,'Finish',r.mode===1?'Time set':'Place '+r.rank"),
 ("reason+' · 连漂结束'", "reason+' · chain over'"), ("'上段连漂 '+c.flow.toFixed(1)+' 秒'", "'Last chain '+c.flow.toFixed(1)+' s'"), ("'擦墙'", "'Wall'"), ("'反向接漂'", "'Linked'"), ("'全场最长  −5 秒'", "'Longest chain  −5 s'"),
 ("say(r,'冲线',r.mode===1?'计时完成':'综合第 '+r.rank+' 名'", "say(r,'Finish',r.mode===1?'Time set':'Overall '+r.rank"), ("'第一圈'", "'Lap one'"), ("'脉冲干扰'", "'Hit by a pulse'"),
 ("'赛道领先'", "'In the lead'"), ("'超越  +5%'", "'Overtake  +5%'"), ("round(g.length)+' 米':'主路 · 连漂充能'", "round(g.length)+' m':'Main road · drift to charge'"),
 ("'追击门 · 超频':'漂移门 · 弹射':'漂移门 · 氮气 +25%'", "'Chase gate · overdrive':'Drift gate · launch':'Drift gate · nitro +25%'"), ("'漂移穿门可加速'", "'Drift through gates to boost'"),
 ("'汇入主路 · 少跑 '+g.saved+' 米'", "'Main road · cut '+g.saved+' m'"), ("'换到发光车道可充能'", "'Move to the lit lane to charge'"), ("'三连全中 · 回环弹射'", "'Three for three · launch'"), ("'回环充能 · 氮气 +6%'", "'Charge · nitro +6%'")]
R['src/replay.js'] = [("'凌空飞跃'", "'Big air'"), ("'空中三转  ·  '", "'Triple spin  ·  '"), ("'黄金连漂':'弯心漂移'):'弯道追击'", "'Golden chain':'Apex drift'):'Corner chase'"),
 ("'连漂 '+a.flow.toFixed(2)+' 秒'", "'Chain '+a.flow.toFixed(2)+' s'"), ("'贴身超越':perfect?'完美氮气':relay?'回环弹射'", "'Close pass':perfect?'Perfect nitro':relay?'Loop launch'"), ("'氮气爆发':'极速掠影'", "'Nitro burst':'Flat out'"),
 ("'冲线瞬间'", "'The finish'"), ("['前方跟拍','高位跟拍','追尾跟拍']", "['Front camera','High camera','Chase camera']")]
T = [('霓虹天港','Neon Skyport','夜港 · 双层螺旋','Night port · double spiral','在摩天轮旁爬上双层回旋坡，从空港的灯海上空飞过。','Climb the double spiral by the big wheel and fly over the lights of the skyport.'),
 ('绯樱神道','Sakura Rush','花海 · 千本鸟居','Blossom · thousand gates','钻过朱红鸟居与飞舞的樱花，沿山腰越过红桥和瀑布。','Through red gates and drifting petals, then along the hillside past red bridges and falls.'),
 ('蓝渊回廊','Abyss Circuit','深海 · 水晶隧道','Deep sea · crystal tunnel','从水晶礁顶俯冲入海沟，穿过水母群和发光的玻璃回廊。','Dive from the crystal reef into the trench, past jellyfish and glowing glass halls.'),
 ('熔核工厂','Ignition Works','熔炉 · 反向发卡弯','Furnace · hairpins','贴着熔炉切过发卡弯，在巨型涡轮与熔岩瀑布间连续飞跃。','Cut hairpins beside the furnace and jump between giant turbines and lava falls.'),
 ('星环引力','Orbital Zero','外太空 · 360° 大回环','Deep space · 360° loop','向着行星冲进垂直回环，驶过倒悬的引力桥，完成最长的飞跃。','Charge at a planet through a vertical loop, cross the upside-down bridge and make the longest jump.'),
 ('雷龙双环','Thunder Coils','雷云 · 连续双回环','Storm · twin loops','穿过雷龙的钢翼，连上两座直立回环。出环后可走侧道切入山脊。','Pass the dragon\'s steel wings into two standing loops, then cut across the ridge.'),
 ('碧潮飞峡','Tidal Cascade','峡湾 · 盘旋落瀑','Fjord · spiral falls','从风车群中冲进螺旋瀑布，贴着峡谷急降，再沿水坝飞跃上层。','From the windmills into the spiral falls, down the canyon and up over the dam.'),
 ('金乌天阙','Solar Atelier','云巅 · 日轮天宫','Above the clouds · sun palace','沿日轮倒悬，穿梭四座天宫。靠两侧走飞桥，居中可借连漂补氮气。','Hang from the sun wheel between four palaces. Keep to the sides for sky bridges, or the middle to refill nitro.'),
 ('极夜星陨','Polar Parallax','冰原 · 五芒星轨','Ice field · star track','五段星轨交叠穿行。贴着极光滑过冰锋，再绕入冰海下方的深井。','Five crossing star lanes. Slide past the ice under the aurora, then down into the well below the frozen sea.')]
R['src/routes.js'] = []
for a in T:
  for i in (0, 2, 4): R['src/routes.js'].append(("'"+a[i]+"'", '"'+a[i+1]+'"' if "'" in a[i+1] else "'"+a[i+1]+"'"))
W = dict([l.split('=') for l in '''鸣钟栈道=Bell Walk|百钟齐鸣=Hundred Bells|金羽飞桥=Goldwing Bridge|金羽焚空=Burning Wings|鼓楼回廊=Drum Hall|云灯长街=Lantern Street|万灯浮空=Rising Lanterns|赤曜龙脊=Dragon Spine|赤龙穿云=Cloud Dragon|日晷盘道=Sundial Road
琉璃天梯=Glass Stair|虹镜流光=Rainbow Mirrors|扶桑回廊=Sunrise Hall|金叶风暴=Gold Leaf Storm|星斗阶梯=Star Steps|日冕弧桥=Corona Bridge|日冕喷流=Solar Flare|天枢裂隙=Sky Rift|天门旋开=Heaven Gate|焰心御道=Flame Avenue
极昼浮桥=Midnight Sun Bridge|极光垂幕=Aurora Curtain|鲸歌海床=Whale Song Bed|冰鲸洄游=Ice Whales|星尖崖道=Star Cliff|彗尾磁轨=Comet Rail|彗核掠过=Comet Pass|蓝冰断峡=Blue Ice Gap|冰壁崩解=Ice Fall|冰针长坡=Needle Slope
雪暴边界=Blizzard Edge|白夜雪幕=White Night|霜羽翼桥=Frostwing Bridge|霜羽展翼=Frost Wings|星云坡道=Nebula Ramp|脉冲冰井=Pulse Well|磁暴脉冲=Magnetic Storm|虹晶长廊=Prism Hall|晶塔共鸣=Crystal Chime|月面梯田=Moon Terrace
静海暗流=Still Sea|暗流荧光=Dark Current|月蚀棱镜=Eclipse Prism|月环散射=Moon Halo|极点天路=Polar Skyway
零光隧道=Zero Light Tunnel|天际快线=Skyline Express|花见长坡=Blossom Slope|朱雀天桥=Phoenix Bridge|海萤裂谷=Firefly Rift|鲸落栈道=Whalefall Walk|极冷管廊=Cryo Pipeway|熔芯峡谷=Molten Canyon|星门折跃=Stargate Jump|月影飞弧=Moonshadow Arc|龙脊云道=Dragonback Road|引雷长桥=Lightning Bridge|断崖飞瀑=Cliff Falls|潮汐浮桥=Tidal Bridge
空轨追逐=Skytrain Chase|千樱花雨=Petal Rain|朱雀展翅=Phoenix Wings|蓝潮洄游=Blue Migration|巨鲸凌空=Flying Whale|冰封汽流=Frozen Steam|熔炉喷发=Furnace Blast|星门开环=Gate Opening|月蚀星雨=Eclipse Meteors|云龙掠影=Dragon Shadow|雷暴共振=Thunder Pulse|崩岩飞瀑=Rockslide Falls|潮门分水=Parting Tide'''.replace('\n','|').split('|')])
for k, v in W.items(): R['src/routes.js'] += [(q+k+q, q+v+q) for q in "'\""]
R['src/routes.js'] += [("'发卡弯'", "'Hairpin'"), ("'急弯'", "'Sharp'"), ("'弯'", "'Bend'"), ('飞跃落点未分离 ', 'Jump landing overlaps '), ('漂移门没有合适的弯心 ', 'No apex for the drift gate ')]

R['src/ui.js'] = [
 ("' · 逆向'", "' · Reverse'"),
 ("{1:'直道极速',2:'起步加速',3:'直线冲刺',4:'弯道操控',5:'高速过弯',6:'出弯提速',7:'全能均衡'}", "{1:'Top speed',2:'Quick start',3:'Straight line',4:'Cornering',5:'Fast corners',6:'Corner exit',7:'All-rounder'}"),
 ("short:'凌空三旋',line:'跳台喷氮气 ≥ '", "short:'Triple spin',line:'Nitro off a ramp ≥ '"),
 ("tip:'喷氮气，以 '+tornado.speed+' km/h 以上起跳',reward:'极速 +'+tornado.gain+' km/h · '+tornado.seconds+' 秒',place:'车身空中连转三圈，落地后车尾保留双螺旋光迹'", "tip:'Fire nitro and leave a ramp above '+tornado.speed+' km/h',reward:'+'+tornado.gain+' km/h for '+tornado.seconds+' s',place:'The car spins three times in the air and lands with a double light trail'"),
 ("short:'弯心弧光',line:'弯中蓄力 40% 后松漂',tip:'弯中蓄力四成，松漂展开尾翼弧光'", "short:'Arc wing',line:'Release a drift at 40% charge',tip:'Drift past 40% charge, then let go to open the wing'"),
 ("reward:'极速 +'+arcWing.gain+' km/h · '+arcWing.seconds+' 秒',place:'看车速下方的黄色蓄力条，越过刻度就能展翼'", "reward:'+'+arcWing.gain+' km/h for '+arcWing.seconds+' s',place:'Watch the yellow charge bar under the speed: past the mark, the wing is ready'"),
 ("short:'连漂尾焰',line:'连漂 2 秒紫焰，6 秒金焰',tip:'弯中连漂，后轮光迹随时长变色'", "short:'Chain flame',line:'Purple at 2 s, gold at 6 s',tip:'Chain drifts through bends and the wheel trails change colour'"),
 ("reward:'2 秒紫焰 · 6 秒金焰',place:'漂移竞速和道具赛中，连漂越久抵时越多'", "reward:'Purple at 2 s · gold at 6 s',place:'In Drift Race and Item Race, longer chains take more time off'"),
 ("'逐日 '+badgeName(car),'弦月 '+badgeName(car)", "'SUN '+badgeName(car),'MOON '+badgeName(car)"),
 ("car.cn.length>=5", "car.cn.length>=12"), ("el('carEN').textContent=car.en;", "el('carEN').textContent=carGuide(car).trait;"),
 ("[['极速',", "[['Speed',"), ("['加速',car", "['Launch',car"), ("['操控',", "['Grip',"), ('aria-label="${name}涂装"', 'aria-label="${name} paint"'), ("(G.reverse?'逆向':'3 圈')", "(G.reverse?'Reverse':'3 laps')"), ('aria-label="关闭"', 'aria-label="Close"'),
 ("['街道组','逐日系','弦月系','竞速组']", "['Street','Sun','Moon','Racing']"), ("(c.family===1?'逐日':'弦月')", "(c.family===1?'SUN':'MOON')"),
 ("['街道 · 连漂尾焰','逐日 · 高速飞跃','弦月 · 弯中展翼','竞速 · 连漂尾焰']", "['STREET · CHAIN FLAME','SUN · HIGH JUMPS','MOON · ARC WING','RACING · CHAIN FLAME']"), ("'选择赛车'", "'Choose a car'"),
 ("</b>处三岔</span><span>${3**r.forks} 种走法</span>", "</b> forks</span><span>${3**r.forks} ways round</span>"),
 ("第${j+1}处分流靠${g.side<0?'左':'右'}，${g.name}", "Fork ${j+1}, keep ${g.side<0?'left':'right'}: ${g.name}"),
 ('${c.number} / ${c.en}</div>', '${c.number} / ${c.zone}</div>'),
 ("${r.flights} 次飞跃<br>落差 ${r.elevation} m · ${r.branches.length} 条捷径", "${r.flights} jumps<br>${r.elevation} m drop · ${r.branches.length} shortcuts"), ('最佳单圈 ', 'Best lap '),
 ('捷径图鉴 ${icon', 'Shortcuts ${icon'), ('32 条路线 · 入口与奖励', '32 routes · where to turn'), ("'选择赛道'", "'Choose a track'"), ('aria-label="发车方向"', 'aria-label="Direction"'), ("['正向','逆向']", "['Forward','Reverse']"),
 ('上一条赛道', 'Previous track'), ('下一条赛道', 'Next track'), ("${course.number}　${", "${course.number} ${"), ("'居中连漂蓄能，左右各有独立捷径':'在标记的分岔前靠向箭头一侧'", "'Drift in the middle to charge, or take a shortcut on either side':'Move to the arrow side before each marked fork'"),
 ("'← 左':'右 →'", "'← Left':'Right →'"), ('全长 ${g.length} m <span>少跑 ${g.saved} m', '${g.length} m long <span>saves ${g.saved} m'), ("'捷径图鉴','ROUTE BOOK'", "'Shortcuts','ROUTE BOOK'"),
 ('>返回选图<', '>Back to tracks<'), ("选择${course.name}${G.reverse?' · Reverse':''}", "Race ${course.name}"), ("'比赛模式','RACE MODE'", "'Race mode','CHOOSE A MODE'"),
 ("'设置','SETTINGS'", "'Settings','OPTIONS'"), ("'对手强度','计时赛无对手',['休闲','标准','专家']", "'Rivals','No rivals in Time Attack',['Easy','Normal','Expert']"), ("'画面质量','自动根据帧率调节',['自动','精细','流畅']", "'Graphics','Auto adjusts to your device',['Auto','Sharp','Smooth']"),
 ('<strong>实测帧率</strong><small>比赛计时下方显示每秒帧数和平均帧间隔</small>', '<strong>Frame rate</strong><small>Show it under the race clock</small>'), ('aria-label="实测帧率"', 'aria-label="Frame rate"'),
 ("'自动加速','关闭后手动给油，松开油门自然减速'", "'Auto-accelerate','Turn off to work the throttle yourself'"), ("'减少动态效果','减弱镜头拉伸，关闭抖动和速度线'", "'Reduce motion','Less camera stretch, no shake or speed lines'"),
 ("'游戏声音','包括电机声、提示和音乐'", "'Sound','Motors, signals and music'"), ("'背景音乐','比赛中循环播放'", "'Music','Plays during races'"), ('<small>${scoreSheet.credit}</small>', ''), ("'停止':'试听'", "'Stop':'Preview'"),
 ("guide.tip+'。'+guide.place+'。'+guide.reward+'。'", "guide.tip+'. '+guide.place+'. '+guide.reward+'.'"),
 ("'第'+(i+1)+'处　左 '+L.name+' 省'+L.saved+'米，中 '+route.meta.legs[g.id].centre+'，右 '+R.name+' 省'+R.saved+'米。'", "'Fork '+(i+1)+': left '+L.name+' saves '+L.saved+' m, middle '+route.meta.legs[g.id].centre+', right '+R.name+' saves '+R.saved+' m.'"),
 ("'第'+(i+1)+'处分流靠'+(g.side<0?'左':'右')+'，进入'+g.name+'（'+(g.length/1000).toFixed(2)+' km），少跑 '+g.saved+' 米。'+(g.title===g.name?'':'沿途可见「'+g.title+'」。')", "'Fork '+(i+1)+': keep '+(g.side<0?'left':'right')+' for '+g.name+' ('+(g.length/1000).toFixed(2)+' km), saving '+g.saved+' m.'"),
 ("'油门与方向'", "'Throttle and steering'"), ("'车辆会辅助跟弯，左右调整路线。'", "'The car helps follow the road; you choose the line. '"), ("'已开启自动加速，专心选路线和漂移即可。':'按住加速，松开自然减速。按住漂移也会给油。'", "' The car accelerates by itself. ':' Hold to accelerate, let go to slow down. '"),
 ("'按 <kbd>W</kbd> 或 ↑ 加速，<kbd>A</kbd> <kbd>D</kbd> 或 ← → 转向。手动给油时松开油门自然减速。'", "'<kbd>W</kbd> or ↑ accelerates, <kbd>A</kbd> <kbd>D</kbd> or ← → steers. '"), ("'设置里能切换自动加速。'", "'Change this in Settings.'"),
 ("'急弯保速','看见金色箭头就按住'+(G.touch?'漂移键':'<kbd>空格</kbd>')+'，车辆会自动反向接漂。靠近护栏时往内侧修正方向。急弯直接转会明显掉速，漂移出弯松手可加速。'", "'Keep speed in bends','At the gold arrows hold '+(G.touch?'drift':'<kbd>Space</kbd>')+'. Steer inside if you near the rail. Let go at the exit for a boost.'"),
 ("'连续漂移','弯中时速达到 90 公里并成功甩尾才开始计时。短直道有 '+LINK_TIME+' 秒接漂，飞跃时按住可保留连漂。直道和腾空不加分，擦墙或掉出赛道会中断。'", "'Chain drifts','Drifts count from 90 km/h in a bend. You have '+LINK_TIME+' s to link the next one, and holding on through a jump keeps the chain. Walls and falls end it.'"),
 ("'怎么赢','竞速和道具赛按三圈用时减去抵时排名。每漂 1 秒抵 0.1 秒，连到 2 秒后按 1.5 倍，6 秒后按 2 倍。满 3 秒且全场最长再抵 5 秒。计时赛只比实际用时。'", "'How to win','Your score is your three-lap time minus drift credit. Each second of drift takes off 0.1 s, 0.15 s after two seconds and 0.2 s after six. The longest chain over 3 s takes off 5 s more. Time Attack counts raw time.'"),
 ("'冲线与集锦','冲线后赛车自动巡航。综合排名按漂移抵时后的用时排列，切到个人成绩可看每圈用时。精彩集锦自动播放一次，点跳过返回成绩，也可以随时重看。'+(G.touch?'轻触下方进度条切换镜头。':'按空格播放或跳过，← → 切换镜头。')", "'After the finish','Standings use your time after drift credit. Your highlights play once; skip them or watch again. '+(G.touch?'Tap the bar below to change shot.':'Space plays or skips, ← → changes shot.')"),
 ("'氮气点喷','有一点就能用。轻点'+(G.touch?'蓝键':'<kbd>Shift</kbd> 或 <kbd>N</kbd>')+'开喷，金色亮段外再点就停喷。长按则松手即停。漂移和绿色加速带可补充氮气。'+(G.touch&&wheel.mode==='stick'?'按住漂移上滑也能开喷，滑回后可以再上滑。':'')", "'Nitro','Any amount works. Tap '+(G.touch?'the blue key':'<kbd>Shift</kbd> or <kbd>N</kbd>')+' to fire and tap again to stop. Drifting and green strips refill it. '+(G.touch&&wheel.mode==='stick'?'Sliding up from drift fires it too.':'')"),
 ("'完美氮气','白线进入金色亮段时再'+(G.touch&&wheel.mode==='stick'?'点蓝键或再上滑':'按一次氮气')+'，极速额外提高 '+perfectJet.gain+' km/h，消耗减半，最多持续 '+perfectJet.duration+' 秒。每次开喷可触发一次。'", "'Perfect nitro','When the white line is in the gold band, '+(G.touch&&wheel.mode==='stick'?'tap blue or slide up again':'press nitro again')+' for '+perfectJet.gain+' km/h more at half the cost, for up to '+perfectJet.duration+' s.'"),
 ("' · 捷径',alternate", "' · shortcuts',alternate"),
 ("'进岔路','在发光分界线前选好车道，小地图的彩色线是捷径。三岔口的左、右数字是可少跑的米数。居中走主路，按住漂移补氮气。'", "'Taking a fork','Pick your lane before the glowing divider. Coloured lines on the map are shortcuts. The middle is the main road.'"),
 ("'逆向发车','选图时切换正向或逆向。再次打开网页时恢复正向。两个方向分别记录成绩和计时赛幽灵车。在选图页最后一张卡片查看捷径图鉴。'", "'Reverse','Switch direction when choosing a track. Each direction keeps its own records and ghost.'"),
 ("'漂移门','甩尾穿过发光线圈，主路可多补四分之一氮气，捷径会弹射加速。落后时捷径的推力持续更久。'", "'Drift gates','Slide through a glowing ring for a quarter tank of nitro on the main road, or a launch on a shortcut.'"),
 ("'回环换道','回环内跟随灯光换道。每压中一块发光板补 6% 氮气，三块全中再获得一次弹射。方向始终按眼前的画面判断。'", "'Loops','Follow the lit lane inside a loop. Each panel gives 6% nitro, and all three give a launch.'"),
 ("'道具与复位','道具赛中碰到彩色方块后，按'+(G.touch?'道具图标':'<kbd>E</kbd>')+'使用。飞出跑道自动救援。'+(G.touch?'暂停菜单也可手动复位。':'按 <kbd>R</kbd> 复位，<kbd>Esc</kbd> 暂停。')", "'Items and resets','In Item Race, use a pickup with '+(G.touch?'its icon':'<kbd>E</kbd>')+'. If you leave the track you are put back. '+(G.touch?'You can also reset from the pause menu.':'<kbd>R</kbd> resets, <kbd>Esc</kbd> pauses.')"),
 ("'驾驶指南','HOW TO PLAY'", "'How to play','DRIVER GUIDE'"), ('横屏视野更宽。每场三圈，穿过方格线完成比赛。', 'Every race is three laps. Cross the chequered line to finish.'),
 ("'比赛暂停','PAUSED'", "'Paused','TAKE A BREATH'"), ('· 第 ${r.a.lap} 圈', '· Lap ${r.a.lap}'), ("'继续比赛'", "'Resume'"), ("'重新开始'", "'Restart'"), ("'回到赛道'", "'Back on track'"), ("action('settings','设置'", "action('settings','Settings'"), ("'驾驶指南'", "'How to play'"), ("'返回车库'", "'Garage'"),
 ("['W','加速']", "['W','Go']"), ("['A D','转向'],['空格','漂移'],['Shift','氮气']", "['A D','Steer'],['Space','Drift'],['Shift','Nitro']"), ("['E','道具']", "['E','Item']"), ("['Esc','暂停']", "['Esc','Pause']"),
 ("hot?'再点':q?'停喷':'氮气';", "hot?'Again':q?'Stop':'Nitro';"), ("'↑ 完美'", "'↑ Perfect'"), ("'再点触发完美氮气':q?'停止喷射':'氮气'", "'Tap again for perfect nitro':q?'Stop nitro':'Nitro'"),
 ("'最快圈　'+", "'Best '+"), ("||'道具')", "||'Item')"), ("'自动加速':G.touch?'按住加速':'按住 W 或 ↑ 加速'", "'Auto-accelerate on':G.touch?'Hold to accelerate':'Hold W or ↑ to go'"),
 ("'脉冲接近 · 开启护盾'", "'Pulse incoming · use a shield'"), ("'松开方向 · 远离护栏'", "'Ease off · away from the rail'"),
 ("'极速 +'+p.gain+' km/h　持续 '+p.seconds+' 秒'", "'+'+p.gain+' km/h for '+p.seconds+' s'"), ("'极速 +'+flare.power.gain+'　'+num", "'+'+flare.power.gain+' km/h  '+num"),
 ("← 省${left.saved}m", "← −${left.saved} m"), ('>充能<', '>Charge<'), ("省${right.saved}m →", "−${right.saved} m →"), ("'综合 · 赛道第 '+r.roadRank+' 名'", "'On road P'+r.roadRank"),
 ("'你 · 最长连漂':leader.car.cn+' · 最长'", "'You · longest chain':leader.car.cn"), ("arrow.kind==='发卡弯'", "arrow.kind==='Hairpin'"), ("G.touch?'漂移':'空格'", "G.touch?'drift':'Space'"),
 ("'擦墙';value='连漂中断'", "'Wall';value='Chain lost'"), ("valid?'连漂':a.airtime?'飞跃':'接漂'", "valid?'Drift':a.airtime?'Air':'Link'"), ("'保留'", "'Kept'"), ("next.kind==='弯'?(dir>0?'右弯':'左弯')", "next.kind==='Bend'?(dir>0?'Right':'Left')"),
 ("(active?'起漂':'准备入弯'):'按住'+key", "(active?'Sliding':'Ready'):'Hold '+key"), ("'最佳连漂  '", "'Best chain  '"), ("'已抵  '", "'Time off  '"),
 ("'完美氮气　极速 +'+perfectJet.gain", "'Perfect nitro  +'+perfectJet.gain"), ("'再点或上滑 · 完美氮气':'再点 · 完美氮气'):'再按 Shift · 完美氮气'", "'Tap or slide again · perfect':'Tap again · perfect'):'Shift again · perfect'"),
 ("'三旋就绪':a.nitroFire?'加速至 '+tornado.speed+' km/h':a.nitro<=0?'漂移补充氮气'", "'Spin ready':a.nitroFire?'Reach '+tornado.speed+' km/h':a.nitro<=0?'Drift to refill nitro'"), ("'跳台 · 准备氮气':'喷氮气 ≥ '+tornado.speed+' km/h')+'　'+distance", "'Ramp · get nitro ready':'Nitro ≥ '+tornado.speed+' km/h')+'  '+distance"),
 ("ahead.side>0?'右':'左'", "ahead.side>0?'Right':'Left'"), ("arrow+'道 · ')+ahead.name+'　'", "arrow+' · ')+ahead.name+'  '"), ("'　省 '+ahead.saved+' m'", "'  −'+ahead.saved+' m'"), ("'✦　'+g.title+'　✦'", "'✦  '+g.title+'  ✦'"), ("g.name+'　'+(g.length", "g.name+'  '+(g.length"),
 ("'漂移过门 · '+(a.path?'弹射':'充能'):'按住漂移穿门'", "'Drift gate · '+(a.path?'launch':'charge'):'Hold drift through the gate'"), ("'前方汇流 · '", "'Merge · '"), ("relay.side>0?'右':'左'", "relay.side>0?'Right':'Left'"),
 ("'氮气 +6%'", "'Nitro +6%'"), ("'✓ 已对准':side+'道充能'", "'✓ Lined up':side+' lane'"), ("'　'+(relay.index+1)", "'  '+(relay.index+1)"),
 ("'向'+(left?'左':'右')+(!G.touch?'轻点':wheel.mode==='tilt'?'轻倾':wheel.mode==='dual'?'滑动':'轻推')+' · 远离护栏'", "'Steer '+(left?'left':'right')+' · off the rail'"),
 ("'松漂展翼 · 极速 +'+arcWing.gain", "'Let go · wing +'+arcWing.gain"), ("startsWith('上段')", "startsWith('Last chain')"), ("'护盾 '+ceil", "'Shield '+ceil"), ("'漂移可保速'", "'Drift to keep speed'"),
 ('左手摇杆转向，右手按住漂移。点蓝键或上滑开喷，金色亮段内再操作一次触发完美氮气。', 'Steer with the left stick, hold drift on the right. Tap the blue key or slide up for nitro.'), ('左手点氮气，右手按住漂移。拇指在漂移键上横滑可修方向。', 'Nitro on the left, hold drift on the right. Slide your thumb across drift to steer.'), ('左右倾斜手机转向，左手点氮气，右手按住漂移。', 'Tilt the phone to steer. Nitro on the left, hold drift on the right.'),
 ("['stick','摇杆'],['dual','双键'],['tilt','体感']", "['stick','Stick'],['dual','Buttons'],['tilt','Tilt']"), ('<strong>转向</strong>', '<strong>Steering</strong>'), ('重新校准', 'Recalibrate'), ("'已切双键 · 横滑漂移键转向'", "'Buttons on · slide drift to steer'"),
 ("   statsRow()+\n", "")]
R['src/layout.html'] = [('lang="zh-Hans"', 'lang="en"'), ('电光四驱 · VOLT 4WD | 开始比赛', 'Volt 4WD'),
 ('电光四驱 VOLT 4WD 免费网页版。连漂抵时，飞跃触发凌空三旋，9 条赛道支持正反向。可用键盘、触屏或手机体感。', 'Mini 4WD drift racing: 40 cars, nine tracks both ways, 32 shortcuts.'),
 ('电光四驱 3D 比赛', 'Volt 4WD race'), ('VOLT 4WD 电光四驱', 'VOLT 4WD'), ('<span class="author"><small>作者</small>王 Sir · Sean</span>', ''),
 ('   <button id="statsControl" data-act="statsInfo" aria-haspopup="dialog" hidden>匿名统计 <span data-stats-status>关</span></button>\n', ''),
 ('title="玩法说明" aria-label="玩法说明"', 'title="How to play" aria-label="How to play"'), ('title="声音" aria-label="开关声音"', 'title="Sound" aria-label="Sound"'), ('title="设置" aria-label="设置"', 'title="Settings" aria-label="Settings"'), ('title="全屏" aria-label="切换全屏"', 'title="Full screen" aria-label="Full screen"'),
 ('逐日 03', 'SUN 03'), ('极昼流星', 'Solstice'), ('>SOLSTICE<', '><'), ('aria-label="涂装"', 'aria-label="Paint"'), ('上一辆', 'Previous car'), ('下一辆', 'Next car'), ('选择赛车', 'Choose car'), ('自由观察车辆', 'Look around the car'), ('<small>赛道</small>', '<small>Track</small>'), ('<small>模式</small>', '<small>Mode</small>'), ('开始比赛', 'Race'),
 ('拖动旋转 · 双指或滚轮缩放', 'Drag to turn · pinch or scroll to zoom'), ('返回车库', 'Back to garage'), ('看底盘', 'Chassis'), ('视角复位', 'Reset view'), ('<small>圈数</small>', '<small>Lap</small>'), ('最快圈　--', 'Best --'), ('aria-label="赛道位置"', 'aria-label="Track map"'), ('aria-label="暂停"', 'aria-label="Pause"'),
 ('转向摇杆，左右推动', 'Steering stick'), ('aria-label="氮气"', 'aria-label="Nitro"'), ('>氮气</span></button>', '>Nitro</span></button>'), ('aria-label="漂移"', 'aria-label="Drift"'), ('漂移<span id="flickCue">↑ 氮气', 'Drift<span id="flickCue">↑ Nitro'), ('加速</button>', 'Go</button>'), ('<span>道具</span>', '<span>Item</span>'),
 ('aria-label="赛后"', 'aria-label="After the race"'), ('<b>冲线</b>', '<b>Finish</b>'), ('比赛成绩', 'Results'), ('<strong>精彩集锦</strong>', '<strong>Highlights</strong>'), ('>跳过</button>', '>Skip</button>'), ('本场精彩集锦', 'Race highlights'), ('>精彩集锦<', '>Highlights<'), ('跳过集锦', 'Skip'), ('跳转镜头', 'Go to shot'),
 ('正在装配赛车', 'Getting the car ready'), ('请在支持 JavaScript 的 Safari 或 Chrome 中打开游戏。', 'Please turn on JavaScript to play.')]
R['src/ui.css'] = []
R['build.mjs'] = [("'controls','stats','ui'", "'controls','ui'"), ('''"<!doctype html>\\n<!--\\n"+notice+read('LICENSE').trim()+"\\n-->"''', '"<!doctype html>"')]
R['tools/soundtrack.mjs'] = [("name:'极昼追光'", "name:'Daybreak'"), ("name:'入夜电流'", "name:'Night Current'")]

def aside(s, spec):  # drop a function whole, up to the next top-level function
    a = s.index('function ' + spec); b = s.index('\nfunction ', a + 5) + 1
    return s[:a] + s[b:]

bad = 0
for f, pairs in R.items():
    p = root / f; s = p.read_text('utf8')
    if f == 'src/ui.js':
        s = aside(aside(s, 'statsRow('), 'statsSheet(')
    if f == 'src/main.js':
        s, n = re.subn(r"\n   case 'stats(?:Choice|Info)':[^\n]*", '', s); print('removed statistics actions:', n)
    if f == 'src/paint.js':   # the car's own English name, in title case
        s = re.sub(r"\['[\u3400-\u9fff]+','([A-Z ]+)'", lambda m: "['%s','%s'" % (m[1].title(), m[1]), s)
    if f == 'src/layout.html':
        s = re.sub(r'<link rel="canonical"[^>]*>\n|<meta (?:property="og|name="twitter)[^>]*>\n', '', s)
    for a, b in pairs:
        if a not in s:
            if a[0] in '\'"' and (a[1:-1] in W): continue
            print('no match', f, a[:70]); bad += 1; continue
        s = s.replace(a, b)
    for i, l in enumerate(s.split('\n'), 1):
        q = re.sub(r'^\s*(//|\*|/\*).*', '', l)
        if CJK.search(q) and f != 'tools/soundtrack.mjs': print('left', f, i, q.strip()[:160]); bad += 1
    p.write_text(s, 'utf8')
sys.exit(1 if bad else 0)
