"""Run from repository root with Python 3.10+. Generate public mirrors from visible HTML."""
from pathlib import Path
from html.parser import HTMLParser
from html import unescape
from urllib.parse import urljoin
from datetime import date,datetime,timezone
from email.utils import format_datetime,parsedate_to_datetime
import json,re,os,sys,xml.etree.ElementTree as ET

BASE='https://www.pcbmold.com/'
DAY=os.environ.get('SITE_DATE',date.today().isoformat())
check='--check' in sys.argv
changed=[]
def read(f):
    return Path(f).read_text(encoding='utf8') if Path(f).exists() else ''
def write(f,s):
    s=s.rstrip()+'\n'
    if read(f)!=s:
        changed.append(str(f))
        if not check:Path(f).write_text(s,encoding='utf8',newline='\n')
def clean(s):return ' '.join(s.split())
class Body(HTMLParser):
    void=set('br hr input img source track area base col embed link meta param wbr'.split())
    blocks=set('div section article p header li ul ol figure figcaption details summary h1 h2 h3 h4 h5 aside tr table caption dt dd blockquote time'.split())
    def __init__(self):
        super().__init__()
        self.stack=[]
        self.lines=[]
        self.line=''
        self.row=[]
        self.header=False
        self.inmain=False
    def flush(self):
        t=clean(self.line)
        if t and t not in ('-','→','/'):self.lines.append(t)
        self.line=''
    def handle_starttag(self,t,attrs):
        if t=='main':self.inmain=True
        if not self.inmain:return
        a=dict(attrs)
        skip=(self.stack and self.stack[-1][1]) or t in ('nav','form','script','style','svg','button','noscript') or a.get('class')=='start-num' or 'hidden' in a or a.get('aria-hidden')=='true'
        if t not in self.void:self.stack.append((t,bool(skip),a))
        if skip:return
        if t in self.blocks or t=='br':self.flush()
        if t in ('h1','h2','h3','h4','h5'):self.line='#'*int(t[1])+' '
        if t=='summary':self.line='### '
        if t=='li':self.line='- '
        if t=='a' and a.get('href') and 'card-media' not in a.get('class','') and not re.search(r'news-item|start-card|feature-media|guide-card',a.get('class','')):
            a['_inline']=True
            self.line+='['
        if t=='tr':self.row=[];self.header=False
        if t=='th':self.header=True
        if t in ('span','strong','small'):self.line+=' '
    def handle_data(self,data):
        if self.inmain and self.stack and not self.stack[-1][1]:self.line+=data
    def handle_endtag(self,t):
        if not self.inmain or t in self.void:return
        if not self.stack or self.stack[-1][0]!=t:return
        _,skip,a=self.stack.pop()
        if t=='main':self.flush();self.inmain=False
        if skip:return
        if t=='a' and self.line.strip()=='Start here':self.line=''
        if t=='a' and re.search(r'news-item|start-card|guide-card',a.get('class','')):
            self.flush()
            self.lines.append('[Read more]('+urljoin(BASE,a['href'])+')')
        if t=='a' and a.get('_inline'):
            if '[' in self.line:
                self.line=self.line.rstrip()+']('+urljoin(BASE,a['href'])+') '
        if t in ('td','th'):
            self.row.append(clean(self.line).replace('|',r'\|'))
            self.line=''
        if t=='tr':
            self.lines.append('| '+' | '.join(self.row)+' |')
            if self.header:self.lines.append('| '+' | '.join(['---']*len(self.row))+' |')
        if t in self.blocks:self.flush()
    def output(self):
        return re.sub(r'(?<=\|)\n\n(?=\|)','\n','\n\n'.join(self.lines)).strip()

def category(k):
    if k.startswith('news'):return 'News'
    if k in ['index','about','quality','contact','privacy','request-a-quote','manufacturing-capabilities','electronics-manufacturing-faq']:return 'Company and buyer support'
    if k in ['pcb-assembly','box-build-assembly','custom-electronics-enclosures','prototype-pcb-assembly']:return 'Manufacturing services'
    if k.startswith('th-01'):return 'Design concepts'
    if k in ['project-cases','compact-iot-controller','usb-fingerprint-reader','contact-card-reader']:return 'Project examples'
    return 'Engineering and purchasing guides'

pages=[]
sitemap=ET.fromstring(read('sitemap.xml'))
dates={x.findtext('{*}loc'):x.findtext('{*}lastmod') for x in sitemap}
for path in sorted(Path('.').glob('*.html')):
    s=read(path)
    if path.stem in ('404','thanks') or re.search(r'name="robots"[^>]*noindex',s):continue
    key=path.stem
    url=BASE+('' if key=='index' else path.name)
    assert f'rel="canonical" href="{url}"' in s,path
    md='md/'+('home' if key=='index' else key)+'.md'
    if 'type="text/markdown"' not in s:
        s=s.replace('</head>',f'<link rel="alternate" type="text/markdown" href="{md}">\n</head>')
        write(path,s)
    assert f'type="text/markdown" href="{md}"' in s,path
    title=unescape(re.search(r'<title>(.*?)</title>',s,re.S)[1]).split(' | PCBMold')[0]
    desc=unescape(re.search(r'<meta name="description" content="([^"]*)"',s)[1])
    b=Body();b.feed(s);body=b.output()
    assert '# ' in body and 'access_key' not in body and 'Inquiry received' not in body,path
    core=f'title: {json.dumps(title,ensure_ascii=False)}\ndescription: {json.dumps(desc,ensure_ascii=False)}\nurl: {url}\n'
    old=read(md)
    same=core in old and old.endswith('---\n\n'+body+'\n')
    day=dates.get(url) if same else None
    if not day:day=DAY
    if key=='electronics-manufacturing-faq':
        pairs=re.findall(r'<summary>(.*?)</summary><p>(.*?)</p>',s)
        data=next(x for x in (json.loads(t) for t in re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>',s)) if x.get('@type')=='FAQPage')
        assert pairs and pairs==[(x['name'],x['acceptedAnswer']['text']) for x in data['mainEntity']], 'FAQ markup differs from visible answers'

    write(md,'---\n'+core+'updated: '+day+'\n---\n\n'+body)
    pages.append((category(key),key,title,desc,url,md,body,day))
latest=max(p[-1] for p in pages)
intro='PCBMold is the manufacturing brand of Shenzhen Xinjiahong Technology Co., Ltd. in Shenzhen, China. Services include PCB design and assembly, enclosure development, mold tooling and box build assembly.'
llms=f'# PCBMold\n\n> {intro}\n\nLast updated: {latest}\n\n'
index=f'# PCBMold Markdown index\n\nLast updated: {latest}\n\n'
full=f'# PCBMold full content\n\nLast updated: {latest}\n\n'
xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
for section in ['Company and buyer support','Manufacturing services','Project examples','Design concepts','Engineering and purchasing guides','News']:
    llms+='## '+section+'\n\n';index+='## '+section+'\n\n'
    for cat,k,title,desc,url,md,body,day in sorted(pages,key=lambda p:p[1]!='index'):
        if cat!=section:continue
        llms+=f'- [{title}]({url}) — {desc}\n'
        index+=f'- [{title}]({BASE+md}) ([HTML]({url}))\n'
        full+=f'---\n\nSource: {url}\n\n{body}\n\n'
        xml+=f'  <url><loc>{url}</loc><lastmod>{day}</lastmod></url>\n'
    llms+='\n';index+='\n'
write('sitemap.xml',xml+'</urlset>')
write('llms.txt',llms+f'## Contact\n\nsales@pcbmold.com · +86 139 2749 8231\n\n[Markdown index]({BASE}md/index.md) · [Full text]({BASE}llms-full.txt)')
write('llms-full.txt',full)
write('md/index.md',index)
write('ai-agents.md',f"""# PCBMold site guide

{intro}

- [Company profile]({BASE}about.html#company-profile)
- [Manufacturing scope and supplier review]({BASE}manufacturing-capabilities.html)
- [Buyer questions]({BASE}electronics-manufacturing-faq.html)
- [Inspection and documentation]({BASE}quality.html)
- [News]({BASE}news.html)

The [TH-01]({BASE}th-01-temperature-humidity-logger.html) is a design concept. Its displayed values are simulated. Example costs, timing and review ranges are planning references. A project quotation confirms scope, pricing and dates.

For a [quote]({BASE}request-a-quote.html), provide an email and a non-confidential project summary. Quantity, target date and an NDA request are optional. Agree on file transfer before sending engineering files.

[All public pages]({BASE}llms.txt) · [Markdown]({BASE}md/index.md) · [Full text]({BASE}llms-full.txt) · [Sitemap]({BASE}sitemap.xml) · [RSS]({BASE}feed.xml)
""")
feed=ET.fromstring(read('feed.xml'))
channel=feed.find('channel')
old={i.findtext('link'):i.findtext('pubDate') for i in channel.findall('item')}
for item in channel.findall('item'):channel.remove(item)
records=[]
for cat,key,title,desc,url,md,body,day in pages:
    if key=='news':continue
    if url not in old and cat not in ('News','Design concepts','Engineering and purchasing guides') and key not in ['electronics-manufacturing-faq','manufacturing-capabilities']:continue
    pub=old.get(url) or format_datetime(datetime.fromisoformat(day).replace(tzinfo=timezone.utc))
    records.append((parsedate_to_datetime(pub),title,desc,url,pub))
for _,title,desc,url,pub in sorted(records,key=lambda p:p[0],reverse=True):
    item=ET.SubElement(channel,'item')
    for field,value in [('title',title),('link',url),('guid',url),('pubDate',pub),('{http://purl.org/dc/elements/1.1/}creator','PCBMold'),('description',desc)]:
        n=ET.SubElement(item,field);n.text=value
        if field=='guid':n.set('isPermaLink','true')
    content=ET.SubElement(item,'{http://purl.org/rss/1.0/modules/content/}encoded')
    content.text='<p>'+desc.replace('&','&amp;')+'</p>'
ET.register_namespace('content','http://purl.org/rss/1.0/modules/content/')
ET.register_namespace('atom','http://www.w3.org/2005/Atom')
ET.register_namespace('dc','http://purl.org/dc/elements/1.1/')
channel.find('lastBuildDate').text=format_datetime(max(max(p[0] for p in records),datetime.fromisoformat(latest).replace(tzinfo=timezone.utc)))
ET.indent(feed)
write('feed.xml','<?xml version="1.0" encoding="UTF-8"?>\n'+ET.tostring(feed,encoding='unicode'))
print(len(pages),'indexed pages;',len(records),'feed entries;',len(changed),'files requiring synchronization')
if check and changed:sys.exit('Run python scripts/sync.py before publishing: '+', '.join(changed))
