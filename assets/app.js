(function(){
  var root=document.getElementById('cahx-forge');
  if(!root)return;
  var WEIGHTS=[22,19,16,13,10,8,7,5];
  var STATS=['力量','智力','体质','耐力','敏捷'];  var BLUE_COMBOS=[
    {form:'正负单加',values:[51,-13]},
    {form:'正负单加',values:[48,-12]},
    {form:'正负单加',values:[45,-11]},
    {form:'正负单加',values:[43,-10]},
    {form:'正负单加',values:[41,-9]},
    {form:'双加',values:[25,26]},
    {form:'双加',values:[24,24]},
    {form:'双加',values:[23,22]},
    {form:'双加',values:[21,20]}
  ];
  var FOUNDATIONS=['生命+34','生命+56','物防+8','法防+8','速度+2'];
  var ENGRAVES=['法伤加成+0.2%','物伤加成+0.2%','治疗加成+0.2%','封印命中+0.2%'];
  var SLOTS={
    weapon:{name:'武器',glyph:'武',gua:'乾',itemName:'天隙流光',
      whites:[{key:'phys',label:'物理攻击',ladder:[1426,1467,1508,1549,1590,1631,1671,1711]},
              {key:'magic',label:'法术攻击',ladder:[236,243,250,256,263,270,276,283]}],
      skills:['真·月渍清辉','真·寒月临','真·碎玉飞','真·因仙影','真·唤素娥','真·纵横剑法','真·追星赶月','真·两仪斩','真·潜龙在渊','真·幻光曲'],
      effects:['法暴','怒火','狂暴','暴击','血咒','强化'],
      seals:['寒月临·逐月','因仙影·寒创','纵横剑法·末刃','追星赶月·破斧','两仪斩·灵韵','潜龙在渊·惊鸿','幻光曲·迷梦'],
      know:[{n:'真·寒月临',d:'广寒第一技能【寒月临】攻击目标数量+1'},
            {n:'真·碎玉飞',d:'广寒第二技能【碎玉飞】弹射次数+1，造成128%的法术伤害'},
            {n:'真·因仙影',d:'广寒第四技能【因仙影】自身施加的[冰冻]状态，使目标受法术伤害提高30%，受物理伤害降低5%'},
            {n:'真·唤素娥',d:'广寒第三技能【唤素娥】强化召唤，提升实战效果'}]},
    necklace:{name:'项链',glyph:'佩',gua:'坎',itemName:'玄鹤翎羽',
      whites:[{key:'main',label:'法术攻击',ladder:[253,257,261,265,269,273,277,281]}],
      skills:['真·月渍清辉','真·两仪斩','真·纵横剑法','真·翻云覆雨','真·妙法莲华','真·狐仙幻影'],
      effects:['洞察','穿透','猛击','连击','通天','易成长'],
      seals:['寒月临·逐月','因仙影·寒创','两仪斩·灵韵','潜龙在渊·惊鸿'],
      know:[{n:'真·两仪斩',d:'强化高老庄核心输出技能'},
            {n:'真·纵横剑法',d:'强化弈剑三刀技能'},
            {n:'真·翻云覆雨',d:'龙吟削蓝流核心强化'},
            {n:'真·妙法莲华',d:'强化普陀治疗与莲花效果'}]},
    helmet:{name:'发饰',glyph:'冠',gua:'坤',itemName:'龙面盔',
      whites:[{key:'main',label:'物理防御',ladder:[405,411,418,424,431,437,444,450]}],
      skills:['怒火连击','烽火连天','舍身成仁','风云之护','战意之印','破碎无双','闪身诀'],
      effects:['神佑','冥想','再生','易成长'],
      seals:['寒月临·逐月','两仪斩·灵韵','幻光曲·迷梦'],
      know:[{n:'怒火连击',d:'低怒气输出型特技'},{n:'烽火连天',d:'法系低怒气输出特技'},{n:'舍身成仁',d:'逆风局拉起倒地队友'},{n:'风云之护',d:'团队减伤常用特技'}]},
    clothes:{name:'衣服',glyph:'衣',gua:'艮',itemName:'龙鳞战甲',
      whites:[{key:'main',label:'物理防御',ladder:[405,411,418,424,431,437,444,450]}],
      skills:['四海生春','碧波决','舍身成仁','流云幻光','荆棘咒','卸甲术'],
      effects:['避锋','妙手','易成长'],
      seals:['寒月临·逐月','因仙影·寒创','幻光曲·迷梦'],
      know:[{n:'四海生春',d:'群体回复常用特技'},{n:'碧波决',d:'应对群体法术与神宫水泡'},{n:'流云幻光',d:'增益类团队特技'},{n:'卸甲术',d:'减益类破防特技'}]},
    belt:{name:'腰带',glyph:'带',gua:'巽',itemName:'天霜皓月',
      whites:[{key:'main',label:'气血',ladder:[2620,2660,2700,2745,2785,2830,2870,2910]}],
      skills:['舍身成仁','四海生春','风云之护','五气朝元','闪身诀'],
      effects:['愤怒','不屈','惜宠','指挥','易成长'],
      seals:['寒月临·逐月','两仪斩·灵韵','追星赶月·破斧'],
      know:[{n:'舍身成仁',d:'拉起所有倒地队友'},{n:'五气朝元',d:'怒气型团队回复特技'},{n:'风云之护',d:'团队减伤特技'},{n:'闪身诀',d:'提升机动与生存'}]},
    shoes:{name:'鞋子',glyph:'履',gua:'震',itemName:'流云履',
      whites:[{key:'main',label:'速度',ladder:[199,202,205,208,211,214,218,221]}],
      skills:['疾风决','闪转腾挪','流云幻光','风云之护','战意之印'],
      effects:['敏捷','急速','闪避','彻地','易成长'],
      seals:['寒月临·逐月','幻光曲·迷梦','潜龙在渊·惊鸿'],
      know:[{n:'疾风决',d:'提升速度的增益特技'},{n:'闪转腾挪',d:'强化闪避与机动'},{n:'流云幻光',d:'增益类团队特技'},{n:'战意之印',d:'提升团队输出'}]}
  };
  var ORDER=['weapon','necklace','helmet','clothes','belt','shoes'];
  var DEFAULT_WEAPON={slot:'weapon',name:'天隙流光',quality:'god',special:true,score:4203,
    white:{phys:1627,magic:269},
    blue:{form:'双加',entries:[{stat:'智力',v:26},{stat:'体质',v:25}],total:51},
    skill:'真·月渍清辉',effects:['法暴'],foundations:['生命+34','生命+56'],
    engrave:'法伤加成+0.2%',seals:['寒月临·逐月','因仙影·寒创'],inscription:null};
  var state={v:2,slot:'weapon',hammer:1019,equipped:{},pending:null,forges:0};
  var toastTimer=null;

  function pick(a){return a[Math.floor(Math.random()*a.length)];}
  function pickWeighted(a,w){
    var sum=0,i;for(i=0;i<w.length;i++)sum+=w[i];
    var r=Math.random()*sum;
    for(i=0;i<w.length;i++){r-=w[i];if(r<0)return a[i];}
    return a[a.length-1];
  }
  function lowBias(min,max){
    var v=min+Math.floor((max-min+1)*Math.pow(Math.random(),1.6));
    return Math.min(max,Math.max(min,v));
  }
  function randStat(exclude){
    var pool=STATS.filter(function(s){return s!==exclude;});
    return pool[Math.floor(Math.random()*pool.length)];
  }
  function rollBlue(){
    var combo=pick(BLUE_COMBOS);
    var s1=randStat();
    var entries=[{stat:s1,v:combo.values[0]},{stat:randStat(s1),v:combo.values[1]}];
    var totalPos=0;entries.forEach(function(e){if(e.v>0)totalPos+=e.v;});
    return {form:combo.form,entries:entries,total:totalPos};
  }
  function rollQuality(){
    var r=Math.random();
    if(r<0.5)return 'god';
    if(r<0.96)return 'normal';
    return 'mutant';
  }
  function scoreOf(item){
    var s=SLOTS[item.slot],norm=0;
    s.whites.forEach(function(w){
      var l=w.ladder,v=item.white[w.key];
      norm+=(v-l[0])/(l[l.length-1]-l[0]);
    });
    norm/=s.whites.length;
    var qb=item.quality==='god'?300:item.quality==='mutant'?520:120;
    return Math.round(norm*3200+item.blue.total*12+qb+item.foundations.length*90+item.seals.length*220+(item.engrave?120:0)+(item.inscription?160:0));
  }
  function makeItem(slotKey,quality){
    var s=SLOTS[slotKey],white={};
    s.whites.forEach(function(w){white[w.key]=pickWeighted(w.ladder,WEIGHTS);});
    var blue=rollBlue();
    var effects=[pick(s.effects)];
    if(quality==='mutant'){
      var e2=pick(s.effects);
      if(e2!==effects[0])effects.push(e2);
    }
    var foundations=[];
    while(foundations.length<2){var f=pick(FOUNDATIONS);if(foundations.indexOf(f)<0)foundations.push(f);}
    var seals=[],sealCount=quality==='normal'?(Math.random()<0.5?1:0):2;
    while(seals.length<sealCount){var z=pick(s.seals);if(seals.indexOf(z)<0)seals.push(z);}
    var item={
      slot:slotKey,name:s.itemName,quality:quality,
      special:quality==='mutant'&&Math.random()<0.35,
      white:white,blue:blue,skill:pick(s.skills),effects:effects,
      foundations:foundations,engrave:pick(ENGRAVES),seals:seals,
      inscription:quality==='mutant'?pick(s.seals):null
    };
    item.score=scoreOf(item);
    return item;
  }
  function initState(){
    ORDER.forEach(function(k){
      state.equipped[k]=k==='weapon'?JSON.parse(JSON.stringify(DEFAULT_WEAPON)):makeItem(k,'god');
    });
  }
  function fmtSigned(v){return (v>0?'+':'−')+Math.abs(v);}
  function tagOf(q){return q==='mutant'?'异':q==='god'?'神':'珍';}
  function arrow(v,old){
    if(old==null||v===old)return '';
    return v>old?'<span class="cf-up">↑</span>':'<span class="cf-down">↓</span>';
  }
  function itemHTML(item,opts){
    var s=SLOTS[item.slot],q=item.quality;
    var head=opts.equipped?'当前穿戴':'装备评分';
    var scoreArrow=opts.compare?arrow(item.score,opts.compare.score):'';
    var rows=s.whites.map(function(w){
      var v=item.white[w.key],old=opts.compare?opts.compare.white[w.key]:null;
      return '<div class="cf-row"><span>'+w.label+'</span><span class="cf-val">+'+v+arrow(v,old)+'</span></div>';
    }).join('');
    var blueRows=item.blue.entries.map(function(e){
      return '<div class="cf-row"><span>'+e.stat+'</span><span class="cf-val blue'+(e.v<0?' neg':'')+'">'+fmtSigned(e.v)+'</span></div>';
    }).join('');
    var chips='';
    item.foundations.forEach(function(f){chips+='<span class="cf-chip cyan">基石 '+f+'</span>';});
    if(item.engrave)chips+='<span class="cf-chip purple">灵刻 '+item.engrave+'</span>';
    item.seals.forEach(function(z){chips+='<span class="cf-chip orange">神韵 ['+z+']</span>';});
    if(item.inscription)chips+='<span class="cf-chip purple">铭文 ['+item.inscription+']</span>';
    return '<div class="cf-item-top">'+
      '<div class="cf-icon"><span class="cf-glyph">'+s.glyph+'</span>'+
      (item.special?'<span class="cf-tag special">专</span>':'')+
      (q!=='normal'?'<span class="cf-tag '+q+'">'+tagOf(q)+'</span>':'')+'</div>'+
      '<div><div class="cf-lvline">100级</div><div class="cf-name q-'+q+'">'+item.name+'·'+tagOf(q)+'</div></div></div>'+
      '<div class="cf-score">'+head+' <i data-lucide="hammer" aria-hidden="true"></i><b>'+item.score+'</b>'+scoreArrow+'<span class="cf-gua-b">'+s.gua+'</span></div>'+
      '<div class="cf-attrs">'+rows+blueRows+'</div>'+
      '<div class="cf-skill">['+item.skill+']</div>'+
      '<div class="cf-effect">特效['+item.effects.join('][')+']</div>'+
      '<div class="cf-chips">'+chips+'</div>';
  }
  function renderSlots(){
    var box=root.querySelector('.cf-slots');
    box.innerHTML=ORDER.map(function(k){
      var s=SLOTS[k],eq=state.equipped[k],q=eq?eq.quality:'normal';
      return '<button type="button" class="cf-slot" data-slot="'+k+'" aria-pressed="'+(k===state.slot?'true':'false')+'" aria-label="选择'+s.name+'">'+
        '<span class="cf-glyph">'+s.glyph+'</span>'+
        '<span class="cf-gua">'+s.gua+'</span>'+
        '<span class="cf-lv">100级</span><span class="cf-sname">'+s.name+'</span></button>';
    }).join('');
    box.querySelectorAll('[data-slot]').forEach(function(b){
      b.addEventListener('click',function(){selectSlot(b.getAttribute('data-slot'));});
    });
  }
  function renderCards(){
    var cur=root.querySelector('#cf-cur-card');
    var nw=root.querySelector('#cf-new-card');
    var eq=state.equipped[state.slot];
    var hasPending=!!(state.pending&&state.pending.slot===state.slot);
    cur.innerHTML=itemHTML(eq,{equipped:true});
    if(hasPending){
      nw.classList.remove('is-empty');
      nw.innerHTML=itemHTML(state.pending,{compare:eq});
    }else{
      nw.classList.add('is-empty');
      nw.innerHTML='<span>请重置装备</span>';
    }
    root.querySelector('#cf-reset').textContent='重置';
    if(window.lucide&&window.lucide.createIcons)window.lucide.createIcons({attrs:{width:14,height:14}});
  }
  function renderCurrency(){
    root.querySelector('#cf-hammer').textContent=state.hammer.toLocaleString('en-US');
  }
  function renderRange(){
    var s=SLOTS[state.slot];
    var rows=s.whites.map(function(w){
      return '<div class="cf-row"><span>'+w.label+'</span><span class="cf-val">+'+w.ladder[0]+'~'+w.ladder[w.ladder.length-1]+'</span></div>';
    }).join('');
    var combos=BLUE_COMBOS.map(function(c){
      return '<span>+'+c.values[0]+'/'+(c.values[1]>0?'+':'')+c.values[1]+'</span>';
    }).join('');
    var know=s.know.map(function(k){return '<li><b>['+k.n+']</b>'+k.d+'</li>';}).join('');
    root.querySelector('#cf-range').innerHTML='<h4>装备属性</h4>'+rows+'<h4>可出现蓝字组合</h4><div class="cf-blue-grid" aria-label="九种蓝字组合">'+combos+'</div><h4>可出现增强技能</h4><ul class="cf-know">'+know+'</ul>';
  }
  function showToast(main,sub){
    var t=root.querySelector('#cf-toast');
    t.innerHTML='<b>'+main+'</b>'+(sub||'');
    t.classList.add('show');
    if(toastTimer)clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){t.classList.remove('show');},2200);
  }
  function selectSlot(k){
    state.slot=k;
    state.pending=null;
    renderSlots();renderCards();renderRange();
    if(root.querySelector('#cf-eye').getAttribute('aria-expanded')==='true'){
      root.querySelector('#cf-range').hidden=false;
    }
    save();
  }
  function forge(){
    if(state.hammer<6){showToast('锤子不足');return;}
    state.hammer-=6;state.forges+=1;
    var q=rollQuality();
    state.pending=makeItem(state.slot,q);
    renderCurrency();renderCards();
    var tag=tagOf(q);
    showToast('获得 '+state.pending.name+'·'+tag,q==='mutant'?'异化装备已自动存入装备匣':'已自动存入装备匣');
    save();
  }
  function primaryAction(){
    forge();
  }
  function save(){
    try{
      if(window.openai&&window.openai.setWidgetState){
        window.openai.setWidgetState({modelContent:{slot:state.slot,pending:state.pending},privateContent:state}).catch(function(){});
      }
    }catch(e){}
  }
  function restore(s){
    if(!s||s.v!==2||!SLOTS[s.slot]||!s.equipped)return false;
    var ok=ORDER.every(function(k){return s.equipped[k]&&s.equipped[k].slot===k;});
    if(!ok)return false;
    state=s;
    return true;
  }
  try{
    var ws=window.openai&&window.openai.widgetState;
    if(ws&&ws.privateContent)restore(ws.privateContent);
  }catch(e){}
  window.addEventListener('openai:set_globals',function(ev){
    var g=ev.detail&&ev.detail.globals;
    if(g&&g.widgetState&&g.widgetState.privateContent)restore(g.widgetState.privateContent);
  });
  if(!state.equipped.weapon)initState();
  root.querySelector('#cf-reset').addEventListener('click',primaryAction);
  root.querySelector('#cf-eye').addEventListener('click',function(){
    var btn=root.querySelector('#cf-eye');
    var pop=root.querySelector('#cf-range');
    var open=btn.getAttribute('aria-expanded')==='true';
    btn.setAttribute('aria-expanded',open?'false':'true');
    pop.hidden=open;
    if(!open)renderRange();
  });
  renderSlots();renderCurrency();renderCards();renderRange();
})();
