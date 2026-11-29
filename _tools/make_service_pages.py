"""Create one page per sub-service (EN + HU) from _data/services.yml.

Run after adding or renaming a sub-service:  python3 _tools/make_service_pages.py
Pages are written to services/<slug>/index.html and hu/services/<slug>/index.html.
"""
import os, re, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import yaml
svc = yaml.safe_load(open(os.path.join(ROOT, '_data/services.yml'), encoding='utf-8'))
det = yaml.safe_load(open(os.path.join(ROOT, '_data/service_details.yml'), encoding='utf-8'))
n = 0
for c in svc:
    for s in c['subs']:
        for lang, pre in (('en', ''), ('hu', 'hu/')):
            name = s[lang]; d = det[s['slug']][lang]
            short = re.sub(r'\s*\([A-Z]+\)$', '', name)
            title = (name + ' | Webnify Technologies')
            if lang == 'hu' and s['hu'] == s['en']:
                title = name + ' szolgáltatás | Webnify Technologies'
            fm = ['---', 'layout: service', 'lang: ' + lang, 'title: ' + json.dumps(name, ensure_ascii=False),
                  'meta_title: ' + json.dumps(title, ensure_ascii=False), 'description: ' + json.dumps(d, ensure_ascii=False),
                  'cat: ' + c['id'], 'svc: ' + s['slug'], 'alt_en: /services/%s/' % s['slug'], 'alt_hu: /hu/services/%s/' % s['slug'], '---', '']
            p = os.path.join(ROOT, pre + 'services', s['slug']); os.makedirs(p, exist_ok=True)
            open(os.path.join(p, 'index.html'), 'w', encoding='utf-8').write('\n'.join(fm)); n += 1
print('pages written:', n)
