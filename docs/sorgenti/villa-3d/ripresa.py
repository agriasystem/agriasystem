import asyncio,sys,base64,json,time,os
from playwright.async_api import async_playwright
nome,w,h,dur,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]),sys.argv[5]
solo=[float(x) for x in sys.argv[6].split(',')] if len(sys.argv)>6 else None
ids=['pt-camera-est','pt-camera-sud','pt-camera-nord','pt-cucina-soggiorno','fuori-piscina','fuori-gazebo']
os.makedirs(out,exist_ok=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'])
        pg=await b.new_page(viewport={'width':w,'height':h})
        pg.on('pageerror',lambda e:print('ERR',e))
        await pg.goto(f'http://localhost:3300/ripresa.html?w={w}&h={h}'); await pg.wait_for_function('window.pronto'); await pg.wait_for_timeout(1200)
        tempi=solo or [i/30 for i in range(int(round(dur*30)))]
        t0=time.time(); P=[]
        for i,t in enumerate(tempi):
            u,pt=await pg.evaluate('([n,t,ids])=>scatta(n,t,ids)',[nome,t,ids]); P.append(pt)
            open(f'{out}/{i:04d}.jpg','wb').write(base64.b64decode(u.split(',')[1]))
        json.dump(P,open(f'{out}/punti.json','w'))
        print(len(tempi),'fotogrammi',round(time.time()-t0,1),'s')
        await b.close()
asyncio.run(main())
