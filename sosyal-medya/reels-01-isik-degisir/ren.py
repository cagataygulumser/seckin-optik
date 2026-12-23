import asyncio,sys,base64,http.server,threading,subprocess,os
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
a,b,o=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
async def m():
  async with async_playwright() as p:
    br=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await br.new_page()
    await pg.goto(f'http://127.0.0.1:{sv.server_port}/i.html');await pg.evaluate('F.init()')
    f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','16','-preset','medium','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','tmp_'+o],stdin=subprocess.PIPE)
    for i in range(a,b):
      d=await pg.evaluate(f"F.draw({i/30}).toDataURL('image/jpeg',.95)");f.stdin.write(base64.b64decode(d.split(',')[1]))
    f.stdin.close();assert f.wait()==0;os.rename('tmp_'+o,o)
asyncio.run(m())
