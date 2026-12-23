"""Exercise the static app with Playwright and Chromium, using a temporary profile."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread

from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(page):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(f"http://127.0.0.1:{server.server_port}/")
    page.wait_for_selector(".pix-art")
    page.evaluate("async () => {await navigator.serviceWorker.ready}")
    page.wait_for_function("!!navigator.serviceWorker.controller")

    def follow(path):
        page.locator(f'a[href="#{path}"]').first.click()
        page.wait_for_url(f"**/#{path}")
        page.wait_for_function("history.state?.menu !== undefined")

    def parent(path):
        assert page.locator("#app .back").first.get_attribute("href") == "#" + path

    follow("lenguaje")
    follow("materia/english")
    parent("lenguaje")
    follow("inicio")
    follow("salud")
    follow("curso/practical-nutrition")
    page.reload()
    parent("salud")
    follow("nivel/practical-nutrition/1")
    page.go_back()
    parent("salud")
    follow("lecciones")
    follow("salud")
    parent("lecciones")
    follow("lecciones")
    follow("materia/math")
    parent("lecciones")

    result = page.evaluate("""() => {
      const all = lessons();
      if(new Set(all.map(l=>l.id)).size!==all.length) throw Error('IDs duplicados');
      for(const course of EDU_COURSES){
        beginPlacement(course.id);
        if(placement?.course!==course.id || placement.pool.length!==12) throw Error(course.id);
        for(let level=1;level<=6;level++){
          const list=courseLessons(course.id,level);
          if(!isReview(list.at(-1))) throw Error(course.id+level);
        }
      }
      const nature = all.filter(l=>l.course==='science-nature'&&!isReview(l)&&!isWorkshop(l));
      if(nature.length!==60) throw Error('Ciencias Naturales: '+nature.length+' temas');
      for(let level=1;level<=6;level++){
        if(nature.filter(l=>l.level===level).length!==10) throw Error('Nivel de Ciencias Naturales '+level);
      }
      for(const l of nature){
        const pool=collectUniqueQuestions([l],10);
        if(pool.length!==10||!pool.every(validQuestion)) throw Error('Banco incompleto: '+l.id);
      }
      const biology = all.filter(l=>l.course==='science-biology'&&!isReview(l)&&!isWorkshop(l));
      if(biology.length!==60) throw Error('Biología: '+biology.length+' temas');
      for(let level=1;level<=6;level++){
        if(biology.filter(l=>l.level===level).length!==10) throw Error('Nivel de Biología '+level);
        for(const course of ['science-biology','science-nature','science-anatomy','science-chemistry','science-physics','spanish-grammar','english-grammar']){
          const resources=window.PG_TUTORIALS.resources(course,level);
          if(!resources.length||resources.some(v=>!v.url.startsWith('https://www.youtube.com/watch?v='))) throw Error('Tutoriales '+course+' '+level);
        }
      }
      for(const l of biology){
        const pool=collectUniqueQuestions([l],10);
        if(pool.length!==10||!pool.every(validQuestion)) throw Error('Banco incompleto: '+l.id);
      }
      const anatomy=all.filter(l=>l.course==='science-anatomy'&&!isReview(l)&&!isWorkshop(l));
      if(anatomy.length!==60) throw Error('Anatomía: '+anatomy.length+' temas');
      for(let level=1;level<=6;level++){
        if(anatomy.filter(l=>l.level===level).length!==10) throw Error('Nivel de Anatomía '+level);
      }
      for(const l of anatomy){
        const pool=collectUniqueQuestions([l],10);
        if(pool.length!==10||!pool.every(validQuestion)) throw Error('Banco incompleto: '+l.id);
      }
      const chemistry=all.filter(l=>l.course==='science-chemistry'&&!isReview(l)&&!isWorkshop(l));
      if(chemistry.length!==60) throw Error('Química: '+chemistry.length+' temas');
      for(let level=1;level<=6;level++){
        if(chemistry.filter(l=>l.level===level).length!==10) throw Error('Nivel de Química '+level);
      }
      for(const l of chemistry){
        const pool=collectUniqueQuestions([l],10);
        if(pool.length!==10||!pool.every(validQuestion)) throw Error('Banco incompleto: '+l.id);
      }
      const physics=all.filter(l=>l.course==='science-physics'&&!isReview(l)&&!isWorkshop(l));
      if(physics.length!==60) throw Error('Física: '+physics.length+' temas');
      for(let level=1;level<=6;level++){
        if(physics.filter(l=>l.level===level).length!==10) throw Error('Nivel de Física '+level);
      }
      for(const l of physics){
        const pool=collectUniqueQuestions([l],10);
        if(pool.length!==10||!pool.every(validQuestion)) throw Error('Banco incompleto: '+l.id);
      }
      for(const course of ['spanish-grammar','english-grammar']){
        const grammar=all.filter(l=>l.course===course&&!isReview(l)&&!isWorkshop(l));
        if(grammar.length!==60) throw Error(course+': '+grammar.length+' temas');
        for(let level=1;level<=6;level++){
          if(grammar.filter(l=>l.level===level).length!==10) throw Error(course+' nivel '+level);
        }
        for(const l of grammar){
          const pool=collectUniqueQuestions([l],10);
          if(pool.length!==10||!pool.every(validQuestion)) throw Error('Banco incompleto: '+l.id);
        }
      }
      freeExplore=true;
      for(const l of all){
        openLesson(l.id);
        if(!app.querySelector('[onclick^=startPractice]')) throw Error(l.id);
        const pool=collectUniqueQuestions(l.reviewBank||[l],10);
        if(pool.length<(isReview(l)?10:2) || !pool.every(validQuestion)) throw Error(l.id);
      }
      freeExplore=false;
      const course='practical-nutrition';
      for(let level=1;level<=6;level++){
        if(!unlocked(course,level)) throw Error('Nivel bloqueado '+level);
        for(const item of courseLessons(course,level)){
          openLesson(item.id);
          startPractice('assessment');
          if(!question || (isReview(item)&&total!==10)) throw Error(item.id);
          while(number<total){
            document.querySelectorAll('.answer')[question.correct].click();
            $('next').click();
          }
          if(!cleared(item)) throw Error(item.id);
        }
      }
      return [all.length,EDU_COURSES.length,stats(),points];
    }""")
    print(result)
    _, _, stats, points = result
    assert stats["done"] == 24 and stats["brief"] == 18 and points == 600
    follow("progreso")
    assert "18 con comprobación breve" in page.locator("#app").inner_text()
    follow("familia")
    parent("progreso")
    assert f"24 de {stats['count']} aprobadas" in page.locator("#app").inner_text()
    page.evaluate("financeSimulator()")
    assert "Resultados" in page.locator("#simResult").inner_text()
    page.fill("#sim-tasa", "")
    page.evaluate("calculateFinance()")
    assert "Revisa" in page.locator("#simResult").inner_text()
    page.context.set_offline(True)
    page.reload()
    assert page.evaluate("stats().done") == 24
    assert not errors, errors


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    handler = partial(Handler, directory=str(root))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=which("chromium"))
        check(browser.new_page(viewport={"width": 390, "height": 844}))
        browser.close()
        server.shutdown()
