import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yumusak import *
K=S+'/carousel-07-kis-gunesi'; os.makedirs(K,exist_ok=True)
n=7
h=kapak(1,n,'21 ARALIK · YILIN EN KISA GÜNÜ','Kış güneşi<br><em>daha alçaktan</em> gelir.','Güneş gözlüğü sadece yazın değil. Kaydırın, nedenini anlatalım.','RB 2140 901/58 50',K)
h+=bilgi(2,n,'NEDEN KIŞIN DA?','Gözünüz kışın da<br><em>korunmak</em> ister.',[
 ('Güneş alçakta','Kışın güneş ufka yakın durur, ışık göze daha doğrudan gelir.'),
 ('Yansıma artar','Islak yol, kar ve deniz yüzeyi ışığı geri yansıtır; göz kısılır.'),
 ('Polarize cam','Yatay yansımaları azaltır, görüntüyü daha rahat ve net kılar.')])
h+=urun(3,n,'RB 2140 901/58 50','Klasik Wayfarer, yeşil G-15 cam','POLARİZE',K)
h+=urun(4,n,'0VO5707S 32939A 51','Yumuşak hatlı kadın modeli, koyu yeşil cam','POLARİZE',K)
h+=urun(5,n,'L6036SP 001 52','Hafif ve sade, gri cam','POLARİZE',K)
h+=urun(6,n,'EA4029 5001/T3 64','Pilot form, gri cam','POLARİZE',K)
h+=son(7,n,'Mağazamızda<br><em>deneyebilirsiniz.</em>','Size uygun camı birlikte seçelim. Bilgi ve fiyat için bize ulaşın.')
asyncio.run(yaz(h,K,'seckin-optik-kis-gunesi',n))
