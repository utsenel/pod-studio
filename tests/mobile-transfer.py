import os
import json
from pathlib import Path
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parents[1]
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv('CHROMIUM'), args=['--no-sandbox'])
    for native,width in [(False,320),(False,360),(False,412),(True,360)]:
        page = browser.new_page(viewport={'width':width,'height':760},is_mobile=True,has_touch=True)
        page.set_default_timeout(3000)
        errors = []
        page.on('pageerror',lambda e: errors.append(str(e)))
        host = 'appassets.androidplatform.net' if native else 'utsenel.github.io'
        path = root / ('android/app/src/main/assets/index.html' if native else 'index.html')
        page.route('**/*',lambda r:r.fulfill(path=path,content_type='text/html') if r.request.is_navigation_request() else r.abort())
        if native:
            page.add_init_script("""window.calls=[];window.PodLlm={postMessage(s){calls.push(JSON.parse(s).op);this.onmessage({data:JSON.stringify({providers:[{id:'openrouter',label:'Test',model:'mock'}]})})}}""")
        page.goto('https://'+host+'/pod-studio/')
        page.wait_for_timeout(350)
        assert not errors, errors
        page.click('nav [data-go="connect"]')
        assert page.is_visible('#llmCheck') == native
        page.click('#quickArt')
        page.fill('[data-field="theme"]','Ocean')
        page.click('#directArt')
        if native:
            assert page.evaluate('calls') == ['config']
            page.click('#setupArt')
            assert page.evaluate('calls') == ['config','settings','config']
            assert page.is_visible('#directArt')
            assert not errors, errors
            continue
        for kind,response in [('Art',dict(idea=dict(name='Ocean',text='Wave',style='bold',ink='#ffffff',base='#112233'),motif=[dict(kind='ellipse',x=50,y=40,rx=12,ry=15,color='#ffffff'),dict(kind='line',x1=10,y1=10,x2=90,y2=90,width=3,color='#123456')])),('Seo',dict(title='Ocean',description='Wave',tags=['ocean']))]:
            if kind=='Seo':
                assert page.is_visible('#artNext')
                page.click('#artToSeo')
                page.click('#directSeo')
            panel = page.locator('#direct'+kind+'Status + div')
            assert panel.is_visible(), (errors,page.inner_text('#direct'+kind+'Status'))
            assert 'POD_' in panel.locator('textarea').first.input_value()
            panel.locator('textarea').last.fill('invalid')
            panel.locator('button').last.click()
            page.wait_for_function("id=>document.querySelector(id+'Status + div p').textContent.length>0",arg='#direct'+kind)
            panel.locator('textarea').last.fill(json.dumps(response))
            panel.locator('button').last.click()
            page.wait_for_timeout(400)
            assert page.is_visible('#direct'+kind+'Preview'),(errors,panel.locator('p').text_content())
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            page.click('#direct'+kind+'Save')
            page.wait_for_timeout(300)
            assert not errors,errors
    browser.close()
print('Mobile transfer and native config passed')
