// FishTank - Aquarium Maintenance Tracker
(function(){
'use strict';
const i18n={
en:{tanks:'Tanks',log:'Log',my_tanks:'My Tanks',add_tank:'Add Tank',tank_name:'Tank Name',
size_gallons:'Size (gal/L)',tank_type:'Type',save:'Save',language:'Language',
water_params:'Water Parameters',log_reading:'Log Reading',livestock:'Livestock',
add_fish:'Add Fish/Plant',species_name:'Species',quantity:'Qty',type:'Type',
maintenance_log:'Maintenance Log',no_tanks:'No tanks yet',no_tanks_desc:'Tap + to add your first aquarium.',
no_log:'No maintenance logged yet.',water_change:'Water Change',filter_clean:'Filter Clean',
test_water:'Test Water',feed:'Feed',add_fertilizer:'Fertilizer',trim_plants:'Trim Plants',
clean_glass:'Clean Glass',days_ago:' days ago',today:'Today',yesterday:'Yesterday'},
zh:{tanks:'\u9c7c\u7f38',log:'\u65e5\u5fd7',my_tanks:'\u6211\u7684\u9c7c\u7f38',add_tank:'\u6dfb\u52a0\u9c7c\u7f38',tank_name:'\u540d\u79f0',
size_gallons:'\u5bb9\u91cf',tank_type:'\u7c7b\u578b',save:'\u4fdd\u5b58',language:'\u8bed\u8a00',
water_params:'\u6c34\u8d28\u53c2\u6570',log_reading:'\u8bb0\u5f55\u8bfb\u6570',livestock:'\u751f\u7269',
add_fish:'\u6dfb\u52a0\u9c7c/\u8349',species_name:'\u54c1\u79cd',quantity:'\u6570\u91cf',type:'\u7c7b\u578b',
maintenance_log:'\u7ef4\u62a4\u65e5\u5fd7',no_tanks:'\u8fd8\u6ca1\u6709\u9c7c\u7f38',no_tanks_desc:'\u70b9\u51fb+\u6dfb\u52a0\u3002',
no_log:'\u8fd8\u6ca1\u6709\u7ef4\u62a4\u8bb0\u5f55\u3002',water_change:'\u6362\u6c34',filter_clean:'\u6e05\u6d17\u6ee4\u6750',
test_water:'\u6d4b\u6c34\u8d28',feed:'\u5582\u98df',add_fertilizer:'\u65bd\u80a5',trim_plants:'\u4fee\u526a',
clean_glass:'\u6e05\u6d17\u73bb\u7483',days_ago:'\u5929\u524d',today:'\u4eca\u5929',yesterday:'\u6628\u5929'},
es:{tanks:'Acuarios',log:'Registro',my_tanks:'Mis Acuarios',add_tank:'A\u00f1adir',tank_name:'Nombre',
size_gallons:'Tama\u00f1o',tank_type:'Tipo',save:'Guardar',language:'Idioma',
water_params:'Par\u00e1metros',log_reading:'Registrar',livestock:'Habitantes',
add_fish:'A\u00f1adir',species_name:'Especie',quantity:'Cant.',type:'Tipo',
maintenance_log:'Mantenimiento',no_tanks:'Sin acuarios',no_tanks_desc:'Pulsa + para a\u00f1adir.',
no_log:'Sin registros.',water_change:'Cambio agua',filter_clean:'Filtro',
test_water:'Test',feed:'Alimentar',add_fertilizer:'Fertilizar',trim_plants:'Podar',
clean_glass:'Cristal',days_ago:' d\u00edas',today:'Hoy',yesterday:'Ayer'},
ja:{tanks:'\u6c34\u69fd',log:'\u30ed\u30b0',my_tanks:'\u6c34\u69fd\u4e00\u89a7',add_tank:'\u8ffd\u52a0',tank_name:'\u540d\u524d',
size_gallons:'\u30b5\u30a4\u30ba',tank_type:'\u30bf\u30a4\u30d7',save:'\u4fdd\u5b58',language:'\u8a00\u8a9e',
water_params:'\u6c34\u8cea\u30d1\u30e9\u30e1\u30fc\u30bf',log_reading:'\u8a18\u9332',livestock:'\u751f\u7269',
add_fish:'\u8ffd\u52a0',species_name:'\u7a2e\u540d',quantity:'\u6570',type:'\u30bf\u30a4\u30d7',
maintenance_log:'\u30e1\u30f3\u30c6\u30ca\u30f3\u30b9',no_tanks:'\u6c34\u69fd\u306a\u3057',no_tanks_desc:'+ \u3067\u8ffd\u52a0\u3002',
no_log:'\u8a18\u9332\u306a\u3057\u3002',water_change:'\u6c34\u66ff\u3048',filter_clean:'\u30d5\u30a3\u30eb\u30bf\u30fc',
test_water:'\u6c34\u8cea\u30c1\u30a7\u30c3\u30af',feed:'\u990c\u3084\u308a',add_fertilizer:'\u80a5\u6599',trim_plants:'\u30c8\u30ea\u30df\u30f3\u30b0',
clean_glass:'\u30ac\u30e9\u30b9\u6383\u9664',days_ago:'\u65e5\u524d',today:'\u4eca\u65e5',yesterday:'\u6628\u65e5'},
de:{tanks:'Aquarien',log:'Log',my_tanks:'Meine Aquarien',add_tank:'Hinzuf\u00fcgen',tank_name:'Name',
size_gallons:'Gr\u00f6\u00dfe',tank_type:'Typ',save:'Speichern',language:'Sprache',
water_params:'Wasserwerte',log_reading:'Messung',livestock:'Besatz',
add_fish:'Hinzuf\u00fcgen',species_name:'Art',quantity:'Anz.',type:'Typ',
maintenance_log:'Wartungslog',no_tanks:'Keine Aquarien',no_tanks_desc:'+ tippen.',
no_log:'Keine Eintr\u00e4ge.',water_change:'Wasserwechsel',filter_clean:'Filter',
test_water:'Wassertest',feed:'F\u00fcttern',add_fertilizer:'D\u00fcngen',trim_plants:'Schneiden',
clean_glass:'Glas',days_ago:' Tage',today:'Heute',yesterday:'Gestern'},
fr:{tanks:'Aquariums',log:'Journal',my_tanks:'Mes aquariums',add_tank:'Ajouter',tank_name:'Nom',
size_gallons:'Taille',tank_type:'Type',save:'Enregistrer',language:'Langue',
water_params:'Param\u00e8tres',log_reading:'Mesurer',livestock:'Population',
add_fish:'Ajouter',species_name:'Esp\u00e8ce',quantity:'Qt\u00e9',type:'Type',
maintenance_log:'Journal maintenance',no_tanks:'Pas d\'aquariums',no_tanks_desc:'Appuyez + pour ajouter.',
no_log:'Aucune entr\u00e9e.',water_change:'Changement eau',filter_clean:'Filtre',
test_water:'Test',feed:'Nourrir',add_fertilizer:'Engrais',trim_plants:'Tailler',
clean_glass:'Verre',days_ago:' jours',today:"Aujourd'hui",yesterday:'Hier'}
};
const SK='fishtank_data';
let state={lang:'en',tanks:[],log:[]};
let currentTankId=null;

function load(){try{const r=localStorage.getItem(SK);if(r)state={...state,...JSON.parse(r)};}catch(e){}}
function save(){try{localStorage.setItem(SK,JSON.stringify(state));}catch(e){}}
function t(k){return(i18n[state.lang]&&i18n[state.lang][k])||i18n.en[k]||k;}
function applyI18n(){document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.getAttribute('data-i18n')));}
function genId(){return'tk'+Date.now().toString(36);}
function today(){return new Date().toISOString().split('T')[0];}

const ACTIONS=[
    {key:'water_change',icon:'&#128167;'},
    {key:'filter_clean',icon:'&#128295;'},
    {key:'test_water',icon:'&#129514;'},
    {key:'feed',icon:'&#127834;'},
    {key:'add_fertilizer',icon:'&#127793;'},
    {key:'trim_plants',icon:'&#9968;'},
    {key:'clean_glass',icon:'&#129528;'}
];

function renderTanks(){
    const list=document.getElementById('tankList');
    if(state.tanks.length===0){
        list.innerHTML=`<div class="empty-state"><div class="empty-icon">&#128032;</div><p>${t('no_tanks_desc')}</p></div>`;
        return;
    }
    list.innerHTML='';
    state.tanks.forEach(tank=>{
        const card=document.createElement('div');
        card.className='tank-card';
        const lastLog=state.log.filter(l=>l.tankId===tank.id).sort((a,b)=>b.date.localeCompare(a.date))[0];
        const daysSince=lastLog?Math.floor((Date.now()-new Date(lastLog.date).getTime())/(1000*60*60*24)):null;
        const daysText=daysSince===0?t('today'):daysSince===1?t('yesterday'):(daysSince+t('days_ago'));
        card.innerHTML=`
            <button class="tank-delete" data-id="${tank.id}">&times;</button>
            <div class="tank-name">&#128032; ${tank.name}</div>
            <div class="tank-meta">${tank.size} &middot; ${tank.type}</div>
            <span class="tank-type-badge">${tank.type}</span>
            ${lastLog?`<div style="margin-top:6px;font-size:11px;color:var(--text2)">Last: ${daysText} (${t(lastLog.action)})</div>`:''}
        `;
        card.addEventListener('click',(e)=>{if(e.target.classList.contains('tank-delete'))return;currentTankId=tank.id;showTankView();});
        card.querySelector('.tank-delete').addEventListener('click',(e)=>{e.stopPropagation();state.tanks=state.tanks.filter(x=>x.id!==tank.id);state.log=state.log.filter(x=>x.tankId!==tank.id);save();renderTanks();});
        list.appendChild(card);
    });
}

function showTankView(){
    switchView('viewTank');
    renderTankDetail();
}

function renderTankDetail(){
    const tank=state.tanks.find(x=>x.id===currentTankId);
    if(!tank)return;
    document.getElementById('tankDetailTitle').textContent=`&#128032; ${tank.name}`;

    // Quick actions
    const actions=document.getElementById('quickActions');
    actions.innerHTML='';
    ACTIONS.forEach(a=>{
        const btn=document.createElement('button');
        btn.className='action-btn';
        btn.innerHTML=`${a.icon} ${t(a.key)}`;
        btn.addEventListener('click',()=>{
            state.log.push({id:genId(),tankId:currentTankId,action:a.key,date:today()});
            save();renderTanks();
            btn.style.background='#CFFAFE';btn.style.borderColor='var(--primary)';
            setTimeout(()=>{btn.style.background='';btn.style.borderColor='';},800);
        });
        actions.appendChild(btn);
    });

    // Params
    const readings=document.getElementById('paramReadings');
    const paramLogs=state.log.filter(l=>l.tankId===currentTankId&&l.params).sort((a,b)=>b.date.localeCompare(a.date));
    const lastParam=paramLogs[0];
    if(lastParam&&lastParam.params){
        const p=lastParam.params;
        readings.innerHTML=`
            <div class="param-item"><div class="param-label">pH</div><div class="param-value">${p.ph||'-'}</div></div>
            <div class="param-item"><div class="param-label">Temp</div><div class="param-value">${p.temp||'-'}<span class="param-unit">\u00b0F</span></div></div>
            <div class="param-item"><div class="param-label">NH3</div><div class="param-value">${p.nh3||'-'}</div></div>
            <div class="param-item"><div class="param-label">NO2</div><div class="param-value">${p.no2||'-'}</div></div>
            <div class="param-item"><div class="param-label">NO3</div><div class="param-value">${p.no3||'-'}</div></div>
            <div class="param-item"><div class="param-label" style="font-size:10px">${lastParam.date}</div><div class="param-value" style="font-size:12px;color:var(--text2)">${t('log_reading')}</div></div>
        `;
    }else{
        readings.innerHTML=`<div style="text-align:center;color:var(--text2);font-size:13px;padding:10px;grid-column:span 2">No readings yet</div>`;
    }

    // Livestock
    const lsList=document.getElementById('livestockList');
    if(tank.livestock&&tank.livestock.length>0){
        lsList.innerHTML='';
        tank.livestock.forEach((ls,idx)=>{
            const icons={fish:'&#128032;',plant:'&#127793;',shrimp:'&#129438;',snail:'&#128012;',other:'&#128062;'};
            lsList.innerHTML+=`<div class="fish-item"><span class="fish-icon">${icons[ls.type]||'&#128032;'}</span><span class="fish-name">${ls.name}</span><span class="fish-qty">x${ls.qty}</span><button class="fish-delete" data-idx="${idx}">&times;</button></div>`;
        });
        lsList.querySelectorAll('.fish-delete').forEach(btn=>{
            btn.addEventListener('click',()=>{
                tank.livestock.splice(parseInt(btn.dataset.idx),1);
                save();renderTankDetail();
            });
        });
    }else{
        lsList.innerHTML=`<div style="text-align:center;color:var(--text2);font-size:13px;padding:6px">Empty tank</div>`;
    }
}

function renderHistory(){
    const list=document.getElementById('historyList');
    const logs=state.log.sort((a,b)=>b.date.localeCompare(a.date));
    if(logs.length===0){
        list.innerHTML=`<div class="empty-state"><div class="empty-icon">&#128203;</div><p>${t('no_log')}</p></div>`;
        return;
    }
    list.innerHTML='';
    logs.slice(0,50).forEach(l=>{
        const tank=state.tanks.find(x=>x.id===l.tankId);
        const tankName=tank?tank.name:'?';
        const item=document.createElement('div');
        item.className='history-item';
        let detail=t(l.action);
        if(l.params){
            const p=l.params;
            detail+=` | pH:${p.ph||'-'} NH3:${p.nh3||'-'} NO2:${p.no2||'-'} ${p.temp?p.temp+'\u00b0F':''}`;
        }
        item.innerHTML=`<div class="history-date">${l.date}</div><div class="history-tank">&#128032; ${tankName}</div><div class="history-detail">${detail}</div>`;
        list.appendChild(item);
    });
}

function switchView(viewId){
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
    const nb=document.querySelector(`.nav-item[data-view="${viewId}"]`);
    if(nb)nb.classList.add('active');
    if(viewId==='viewTanks')renderTanks();
    if(viewId==='viewHistory')renderHistory();
}

function init(){
    load();applyI18n();renderTanks();

    document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>switchView(btn.getAttribute('data-view'))));
    document.getElementById('btnBackToTanks').addEventListener('click',()=>{currentTankId=null;switchView('viewTanks');});

    // Add tank
    document.getElementById('btnAddTank').addEventListener('click',()=>{
        document.getElementById('inputTankName').value='';
        document.getElementById('inputTankSize').value='';
        document.getElementById('modalAddTank').style.display='flex';
    });
    document.getElementById('btnCloseAddTank').addEventListener('click',()=>document.getElementById('modalAddTank').style.display='none');
    document.getElementById('modalAddTank').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.style.display='none';});
    document.getElementById('btnSaveTank').addEventListener('click',()=>{
        const name=document.getElementById('inputTankName').value.trim();
        if(!name)return;
        state.tanks.push({id:genId(),name,size:document.getElementById('inputTankSize').value,type:document.getElementById('inputTankType').value,livestock:[]});
        save();renderTanks();document.getElementById('modalAddTank').style.display='none';
    });

    // Log param
    document.getElementById('btnLogParam').addEventListener('click',()=>{
        ['inputPH','inputNH3','inputNO2','inputNO3','inputTemp'].forEach(id=>document.getElementById(id).value='');
        document.getElementById('modalLogParam').style.display='flex';
    });
    document.getElementById('btnCloseLogParam').addEventListener('click',()=>document.getElementById('modalLogParam').style.display='none');
    document.getElementById('modalLogParam').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.style.display='none';});
    document.getElementById('btnSaveParam').addEventListener('click',()=>{
        state.log.push({id:genId(),tankId:currentTankId,action:'test_water',date:today(),params:{
            ph:document.getElementById('inputPH').value,
            nh3:document.getElementById('inputNH3').value,
            no2:document.getElementById('inputNO2').value,
            no3:document.getElementById('inputNO3').value,
            temp:document.getElementById('inputTemp').value
        }});
        save();renderTankDetail();document.getElementById('modalLogParam').style.display='none';
    });

    // Add fish
    document.getElementById('btnAddFish').addEventListener('click',()=>{
        document.getElementById('inputFishName').value='';
        document.getElementById('inputFishQty').value='1';
        document.getElementById('modalAddFish').style.display='flex';
    });
    document.getElementById('btnCloseAddFish').addEventListener('click',()=>document.getElementById('modalAddFish').style.display='none');
    document.getElementById('modalAddFish').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.style.display='none';});
    document.getElementById('btnSaveFish').addEventListener('click',()=>{
        const name=document.getElementById('inputFishName').value.trim();
        if(!name)return;
        const tank=state.tanks.find(x=>x.id===currentTankId);
        if(!tank)return;
        if(!tank.livestock)tank.livestock=[];
        tank.livestock.push({name,qty:parseInt(document.getElementById('inputFishQty').value)||1,type:document.getElementById('inputFishType').value});
        save();renderTankDetail();document.getElementById('modalAddFish').style.display='none';
    });

    // Language
    document.getElementById('btnLang').addEventListener('click',()=>document.getElementById('modalLang').style.display='flex');
    document.getElementById('btnCloseLang').addEventListener('click',()=>document.getElementById('modalLang').style.display='none');
    document.getElementById('modalLang').addEventListener('click',e=>{if(e.target===e.currentTarget)e.currentTarget.style.display='none';});
    document.querySelectorAll('.lang-btn').forEach(btn=>{
        btn.addEventListener('click',()=>{state.lang=btn.getAttribute('data-lang');save();applyI18n();renderTanks();document.getElementById('modalLang').style.display='none';});
    });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
