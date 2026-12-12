const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const OUT=path.resolve(process.env.TABLEBUDDY_EVIDENCE_DIR||path.resolve(__dirname,'../test-results'),'browser-check');
(async()=>{
 fs.mkdirSync(OUT,{recursive:true});
 const {createApp}=await import('../server.mjs');const server=createApp();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;
 let browser;
 const checks=[],errors=[];
 try{
  const chrome=process.env.TABLEBUDDY_CHROME||process.env.PEIJU_CHROME||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(file=>fs.existsSync(file));
  browser=await chromium.launch({...(chrome?{executablePath:chrome}:{}),headless:true});
  const desktop=await browser.newContext({viewport:{width:1440,height:1000},acceptDownloads:true});
  const page=await desktop.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',msg=>{if(msg.type()==='error'&&msg.text().includes('Content Security Policy'))errors.push(msg.text());});

  // Stage 0: New visitor Intro Portal
  const response=await page.goto(base);assert.equal(response.status(),200);
  await page.locator('#intro-portal').waitFor({state:'visible'});
  assert.equal(await page.locator('.app-shell').getAttribute('data-stage'),'intro');
  assert.equal(await page.locator('#intro-github').getAttribute('href'),'https://github.com/Phenomenal2025/TableBuddy');
  const beforeTip=await page.locator('#intro-icebreaker .icebreaker-text').innerText();
  await page.locator('#intro-icebreaker').click();
  assert.notEqual(await page.locator('#intro-icebreaker .icebreaker-text').innerText(),beforeTip);
  await page.screenshot({path:path.join(OUT,'intro-portal.png'),fullPage:true,animations:'disabled'});
  await page.locator('#auth-nickname').fill('周末桌长');
  await page.locator('#auth-passcode').fill('aqua2026');
  await page.locator('#auth-badge').fill('星海桌游社');
  await page.locator('#auth-submit').click();
  await page.locator('#auth-active').waitFor({state:'visible'});
  checks.push('新访客默认进入星芒交互引入门户，支持破冰卡翻转、GitHub跳转与轻量登录');

  // Enter Stage 1 (Tier 1): Dynamic MiMo-inspired Sky-Aqua Lobby
  await page.locator('#intro-start').click();
  await page.locator('#tier1-lobby').waitFor({state:'visible'});
  assert.equal(await page.locator('.app-shell').getAttribute('data-stage'),'lobby');
  assert.equal(await page.locator('.sky-backdrop').getAttribute('data-backdrop-mode'),'dynamic');
  assert.equal(await page.locator('.mimo-aurora-layer').count(),1);
  assert.ok(await page.locator('.under-script-word').count()>=5);
  await page.mouse.move(380,620);
  await page.waitForTimeout(700);
  const idleY = Number(await page.locator('#spotlight-reveal-circle').getAttribute('cy'));
  assert.ok(idleY > 150 && idleY < 300, String(idleY));
  checks.push('进入大厅时鼠标在背景之外，蓝色圆圈仍位于可见的自动浮动区域');
  await page.mouse.move(430,210);
  await page.waitForTimeout(280);
  const movedCx=Number(await page.locator('#spotlight-reveal-circle').getAttribute('cx'));
  assert.ok(movedCx>250&&movedCx<600,String(movedCx));
  assert.equal(await page.locator('#lobby-game-grid .lobby-game-card').count(),6);
  await page.locator('#mode').filter({hasText:'规则检索模式'}).waitFor();
  assert.equal(await page.locator('.brand-name').innerText(),'开局搭子');
  assert.match(await page.locator('#host-badge').innerText(),/星海桌游社 · 周末桌长/);
  assert.match(await page.title(),/开局搭子 TableBuddy/);
  await page.screenshot({path:path.join(OUT,'desktop-lobby.png'),fullPage:true,animations:'disabled'});
  await page.reload();
  await page.locator('#tier1-lobby').waitFor({state:'visible'});
  checks.push('第一级大厅展示动态水蓝流光背景、Slogan与6款玩法简介，且回访用户自动跳过引入页');

  // Enter Stage 2 (Tier 2): Static Background Workspace
  await page.locator('[data-lobby-game="no-thanks-base"]').click();
  await page.locator('#setup').waitFor({state:'visible'});
  assert.equal(await page.locator('.app-shell').getAttribute('data-stage'),'workspace');
  assert.equal(await page.locator('.sky-backdrop').getAttribute('data-backdrop-mode'),'static');
  assert.equal(await page.locator('.mimo-aurora-layer').count(),0);
  await page.screenshot({path:path.join(OUT,'desktop.png'),fullPage:true,animations:'disabled'});
  checks.push('选定玩法后进入第二级工作台，背景自动切换为静态水蓝模式');

  await page.locator('#question').fill('没有筹码还能拒收吗');await page.locator('#ask').click();await page.locator('#answer').waitFor({state:'visible'});
  const setupDownload=page.waitForEvent('download');await page.locator('#export').click();await(await setupDownload).saveAs(path.join(OUT,'setup-log.json'));const setupLog=JSON.parse(fs.readFileSync(path.join(OUT,'setup-log.json'),'utf8'));assert.equal(setupLog.session,null);assert.equal(setupLog.setupEvents.length,1);checks.push('开局前规则查询可独立导出记录');

  await page.locator('#start-form button').click();await page.locator('#lesson').waitFor({state:'visible'});
  await page.locator('#more').click();assert.equal(await page.locator('#example').isVisible(),true);assert.match(await page.locator('#progress-text').innerText(),/1 \/ 6/);checks.push('开始教学和举例不跳步');
  await page.locator('#handover').click();assert.equal(await page.locator('#next').isVisible(),false);await page.locator('#resume').click();await page.locator('#next').click();assert.match(await page.locator('#setup-chips').innerText(),/4人，每人11/);checks.push('人工暂停、恢复与按人数提示');
  await page.reload();await page.locator('#restore').click();await page.locator('#lesson').waitFor({state:'visible'});assert.match(await page.locator('#progress-text').innerText(),/2 \/ 6/);checks.push('刷新后从第一级横幅一键恢复至第二级教学进度');
  await page.locator('#question').fill('没有筹码还能拒收吗');await page.locator('#ask').click();await page.locator('#answer').waitFor({state:'visible'});assert.match(await page.locator('#answer-sources').innerText(),/必须拿牌/);assert.match(await page.locator('#answer-mode').innerText(),/非模型回答/);checks.push('真实HTTP规则查询及出处显示');
  await page.locator('#question').fill('狼人杀预言家怎么玩');await page.locator('#ask').click();await page.waitForFunction(()=>document.querySelector('#answer-text')?.textContent.includes('没有找到依据'));checks.push('未知规则问题回退');
  const download=page.waitForEvent('download');await page.locator('#export').click();const file=await download;await file.saveAs(path.join(OUT,'browser-teaching-events.json'));checks.push('教学日志导出');
  for(let i=0;i<5;i++)await page.locator('#next').click();await page.locator('#complete').waitFor({state:'visible'});checks.push('六步教学完成');
  await page.locator('#question').fill('没有筹码还能拒收吗');await page.locator('#ask').click();await page.locator('#answer').waitFor({state:'visible'});
  const completeDownload=page.waitForEvent('download');await page.locator('#export').click();await(await completeDownload).saveAs(path.join(OUT,'complete-log.json'));const completeLog=JSON.parse(fs.readFileSync(path.join(OUT,'complete-log.json'),'utf8'));assert.equal(completeLog.session.logs.at(-1).phase,'completed');assert.equal(completeLog.setupEvents.length,1);checks.push('结束后规则查询写入日志并保留开局前记录');
  page.once('dialog',dialog=>dialog.accept());await page.locator('#restart-complete').click();assert.equal(await page.locator('#question').inputValue(),'');assert.equal(await page.locator('#answer').isVisible(),false);checks.push('重新开始同时清空输入问题和回复');
  await page.locator('#back-to-lobby').click();await page.locator('#tier1-lobby').waitFor({state:'visible'});checks.push('第二级可随时返回第一级玩法大厅');

  await desktop.close();
  const mobile=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  const mp=await mobile.newPage();mp.on('pageerror',error=>errors.push(error.message));await mp.goto(base);
  await mp.locator('#intro-portal').waitFor({state:'visible'});
  for(const width of [360,390,430]){await mp.setViewportSize({width,height:844});assert.equal(await mp.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}
  await mp.setViewportSize({width:390,height:844});await mp.screenshot({path:path.join(OUT,'mobile-intro.png'),fullPage:true,animations:'disabled'});
  await mp.locator('#intro-start').click();await mp.locator('#tier1-lobby').waitFor({state:'visible'});
  for(const width of [360,390,430]){await mp.setViewportSize({width,height:844});assert.equal(await mp.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}
  await mp.setViewportSize({width:390,height:844});
  await mp.evaluate(()=>{
    const target=document.querySelector('.app-shell');
    const t=new Touch({identifier:1,target,clientX:135,clientY:205,pageX:135,pageY:205});
    target.dispatchEvent(new TouchEvent('touchmove',{touches:[t],targetTouches:[t],changedTouches:[t],bubbles:true}));
  });
  await mp.waitForTimeout(280);
  const mobileCx=Number(await mp.locator('#spotlight-reveal-circle').getAttribute('cx'));
  assert.ok(mobileCx>70&&mobileCx<210,String(mobileCx));
  await mp.screenshot({path:path.join(OUT,'mobile-lobby.png'),fullPage:true,animations:'disabled'});
  await mp.locator('[data-lobby-game="no-thanks-base"]').click();await mp.locator('#setup').waitFor({state:'visible'});
  for(const width of [360,390,430]){await mp.setViewportSize({width,height:844});assert.equal(await mp.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}
  checks.push('引入页、第一级大厅与第二级工作台在360、390、430像素宽均无横向溢出');
  await mp.setViewportSize({width:390,height:844});await mp.screenshot({path:path.join(OUT,'mobile-setup.png'),fullPage:true,animations:'disabled'});
  await mp.locator('#experience').selectOption('familiar');await mp.locator('#players').selectOption('6');await mp.locator('#start-form button').click();assert.equal(await mp.locator('#explanation').innerText(),'结束时分数越低越好。');await mp.locator('#next').click();assert.match(await mp.locator('#setup-chips').innerText(),/每人9/);await mp.locator('#more').click();await mp.screenshot({path:path.join(OUT,'mobile-lesson.png'),fullPage:true,animations:'disabled'});checks.push('手机尺寸操作及熟手简版讲解');
  await mp.locator('#language').selectOption('en');assert.equal(await mp.locator('.brand-name').innerText(),'TableBuddy');assert.equal(await mp.locator('.brand-english').isVisible(),false);assert.ok(!(await mp.locator('.brand').innerText()).includes('开局搭子'));assert.ok(!(await mp.title()).includes('开局搭子'));assert.equal(await mp.locator('html').getAttribute('lang'),'en');assert.equal(await mp.locator('#step-title').innerText(),'Set up your table');assert.equal(await mp.locator('#example').isVisible(),true);assert.equal(await mp.locator('#setup-chips').innerText(),'6 players: 9 counters each.');checks.push('教学中切换英文保留步骤、人数和例子');
  for(const width of [360,390,430]){await mp.setViewportSize({width,height:844});assert.equal(await mp.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}checks.push('英文360、390、430像素宽无横向溢出');
  await mp.locator('#lesson-sources').evaluate(el=>{el.open=true;});assert.ok(!/[\u3400-\u9fff]/.test(await mp.locator('#source-list').innerText()));checks.push('教学规则出处完整切换英文');
  await mp.locator('#large-type').click();
  assert.equal(await mp.locator('#explanation').evaluate(el=>getComputedStyle(el).fontSize),'23px');
  await mp.locator('#open-rules').click();
  await mp.locator('#question').fill('Can I refuse with no counters?');await mp.locator('#ask').click();await mp.locator('#answer').waitFor({state:'visible'});assert.match(await mp.locator('#answer-sources').innerText(),/must take/);assert.equal(await mp.locator('#answer-mode').innerText(),'Rule lookup · No model response');assert.ok(!/[\u3400-\u9fff]/.test(await mp.locator('#answer').innerText()));checks.push('英文问题返回英文提示与规则');
  await mp.locator('#close-rules').click();
  assert.equal(await mp.locator('#example').isVisible(),true);
  checks.push('手机大字模式与规则抽屉保留当前举例');
  await mp.reload();assert.equal(await mp.locator('#language').inputValue(),'en');await mp.locator('#restore').click();assert.equal(await mp.locator('#step-title').innerText(),'Set up your table');checks.push('刷新保留英文偏好和教学进度');
  await mp.locator('#open-rules').click();
  await mp.route('**/api/assistant',route=>route.fulfill({status:429,contentType:'application/json',body:JSON.stringify({error:'Too many requests. Please try again shortly.'})}));await mp.locator('#question').fill('Can I refuse?');await mp.locator('#ask').click();await mp.locator('#question-status').filter({hasText:'Too many requests'}).waitFor();checks.push('英文错误提示正确显示');await mp.unroute('**/api/assistant');
  await mp.route('**/api/assistant',async route=>{await new Promise(r=>setTimeout(r,200));try{await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({text:'STALE RESPONSE',mode:'evidence',sources:[],needsHuman:true})});}catch(_) {}});await mp.locator('#ask').click();await mp.locator('#close-rules').click();await mp.locator('#language').selectOption('zh');await mp.waitForTimeout(350);assert.equal(await mp.locator('#answer').isVisible(),false);assert.equal(await mp.locator('#ask').isDisabled(),false);assert.equal(await mp.locator('#step-title').innerText(),'准备好这一桌');checks.push('查询途中换语言不显示旧回复且可重新查询');await mp.unroute('**/api/assistant');
  await mp.locator('#language').selectOption('en');await mp.locator('#lesson-sources').evaluate(el=>{el.open=false;});await mp.setViewportSize({width:390,height:844});await mp.screenshot({path:path.join(OUT,'mobile-lesson-en.png'),fullPage:true,animations:'disabled'});

  const enContext=await browser.newContext({viewport:{width:1440,height:1000}});const ep=await enContext.newPage();ep.on('pageerror',error=>errors.push(error.message));await ep.goto(base);
  await ep.locator('#language').selectOption('en');
  assert.ok(!/[\u3400-\u9fff]/.test((await ep.locator('body').innerText()).replace('中文','')));
  await ep.locator('#intro-start').click();
  assert.ok(!/[\u3400-\u9fff]/.test((await ep.locator('body').innerText()).replace('中文','')));
  await ep.screenshot({path:path.join(OUT,'desktop-en.png'),fullPage:true,animations:'disabled'});
  checks.push('英文引入页与第一级大厅均无可见中文残留');await enContext.close();

  assert.equal(await mp.locator('.bottom-tools a').getAttribute('href'),'https://blog.amigo-spiele.de/content/ap/rule/02455-GB-AmigoRule.pdf');checks.push('Vue绑定的出版商原始规则链接正确');
  await mp.route('**/api/assistant',async route=>{await new Promise(r=>setTimeout(r,200));try{await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({text:'STALE AFTER RESET',mode:'evidence',sources:[],needsHuman:true})});}catch(_) {}});
  await mp.locator('#open-rules').click();await mp.locator('#ask').click();await mp.locator('#close-rules').click();mp.once('dialog',dialog=>dialog.accept());await mp.locator('#restart').click();await mp.locator('#setup').waitFor({state:'visible'});await mp.waitForTimeout(350);assert.equal(await mp.locator('#answer').isVisible(),false);assert.equal(await mp.locator('#ask').isDisabled(),false);assert.equal(await mp.locator('#question').inputValue(),'');assert.equal(await mp.evaluate(()=>localStorage.getItem('peiju-session-v2')),null);checks.push('重置时取消进行中的问答且清除本机进度');await mp.unroute('**/api/assistant');

  const blocked=await browser.newContext({viewport:{width:390,height:844}});await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError');}}));const bp=await blocked.newPage();bp.on('pageerror',error=>errors.push(error.message));await bp.goto(base,{waitUntil:'networkidle'});
  if(await bp.locator('#intro-start').isVisible())await bp.locator('#intro-start').click();
  await bp.locator('[data-lobby-game="no-thanks-base"]').click();
  await bp.locator('#start-form button').click();await bp.locator('#next').click();assert.match(await bp.locator('#progress-text').innerText(),/2 \/ 6/);assert.match(await bp.locator('#message').innerText(),/本机存储不可用/);await bp.locator('#language').selectOption('en');await bp.locator('#message').filter({hasText:'Browser storage is unavailable'}).waitFor();assert.equal(await bp.locator('#step-title').innerText(),'Set up your table');checks.push('本机存储被禁用时仍可完成三级跳转、教学与语言切换');await blocked.close();

  const invalidContext=await browser.newContext();const invalidPage=await invalidContext.newPage();invalidPage.on('pageerror',error=>errors.push(error.message));await invalidPage.goto(base);
  await invalidPage.locator('#intro-start').click();await invalidPage.locator('[data-lobby-game="no-thanks-base"]').click();
  await invalidPage.locator('#players').evaluate(select=>select.add(new Option('2','2')));await invalidPage.locator('#players').selectOption('2');await invalidPage.locator('#start-form button').click();await invalidPage.locator('#message').filter({hasText:'请选择当前游戏支持的人数'}).waitFor();await invalidPage.locator('#language').selectOption('en');await invalidPage.locator('#message').filter({hasText:'Choose a supported player count'}).waitFor();assert.equal(await invalidPage.locator('#setup').isVisible(),true);checks.push('无效教学参数显示本地化提示且换语言保留提示');await invalidContext.close();

  const catalogContext=await browser.newContext({viewport:{width:1440,height:1000}});
  const cp=await catalogContext.newPage();cp.on('pageerror',error=>errors.push(error.message));await cp.goto(base);
  await cp.locator('#intro-start').click();
  await cp.locator('[data-lobby-game="suspect-no-7"]').click();
  assert.equal(await cp.locator('.game-card').count(),6);
  for(const gid of ['uno-classic','sanguosha-standard','goose-goose-duck','aeon-trespass-odyssey','suspect-no-7']){
    await cp.locator('#switch-game').click();
    await cp.locator(`.game-card[data-game-id="${gid}"]`).click();
    await cp.locator('#language').selectOption('en');
    assert.ok(!/[\u3400-\u9fff]/.test((await cp.locator('body').innerText()).replace('中文','')),gid);
    await cp.locator('#language').selectOption('zh');
  }
  checks.push('六款游戏卡片切换及英文模式零中文残留');
  await cp.locator('#switch-game').click();
  await cp.locator('.game-card[data-game-id="suspect-no-7"]').click();
  assert.deepEqual(await cp.locator('#players option').allInnerTexts(),['6人']);
  await cp.locator('#question').fill('这部剧本有灵异设定吗');await cp.locator('#ask').click();await cp.locator('#answer').waitFor({state:'visible'});
  assert.match(await cp.locator('#answer-sources').innerText(),/纯本格/);
  await cp.screenshot({path:path.join(OUT,'desktop-suspect7.png'),fullPage:true,animations:'disabled'});
  checks.push('剧本杀《第七号嫌疑人》锁定6人局且零剧透规则检索正常');
  await cp.locator('#switch-game').click();
  await cp.locator('.game-card[data-game-id="sanguosha-standard"]').click();
  await cp.locator('#players').selectOption('5');await cp.locator('#start-form button').click();await cp.locator('#next').click();
  assert.match(await cp.locator('#setup-chips').innerText(),/1主公（体力上限\+1）、1忠臣、2反贼、1内奸/);
  await cp.reload();await cp.locator('#restore').click();
  assert.match(await cp.locator('.game-tag').first().innerText(),/三国杀/);
  checks.push('非默认游戏（三国杀）动态人数提示与刷新恢复正常');
  await cp.locator('#back-to-lobby').click();
  assert.match(await cp.locator('#lobby-restore-banner').innerText(),/三国杀.*2 \/ 6/);
  await cp.locator('#group-size').selectOption('7');
  assert.equal(await cp.locator('.lobby-game-card').count(),4);
  await cp.locator('[data-lobby-game="uno-classic"]').click();
  assert.equal(await cp.locator('#players').inputValue(),'7');
  assert.equal(await cp.locator('#game-grid').isVisible(),false);
  await cp.locator('#restore').click();
  assert.match(await cp.locator('.game-tag').first().innerText(),/三国杀/);
  checks.push('按人数筛选、换桌预填与恢复原教学');
  await catalogContext.close();

  assert.deepEqual(errors,[]);checks.push('浏览器未捕获JavaScript或CSP运行错误');await mobile.close();
  fs.writeFileSync(path.join(OUT,'browser-checks.json'),JSON.stringify({date:new Date().toISOString().slice(0,10),generatedAt:new Date().toISOString(),framework:'Vue 3 SFC + Vite',environment:'桌面Chrome自动化及手机尺寸模拟，不是真机或微信内测试',checks,errors,modelMode:'evidence',liveModelTested:false},null,2));
  console.log(JSON.stringify({checks:checks.length,errors,screenshots:10,liveModelTested:false}));
 }finally{if(browser)await browser.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);process.exitCode=1;});
