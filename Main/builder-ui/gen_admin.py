# Generates the Super Admin screens (28-42). Run: python gen_admin.py
import os
D = os.path.dirname(os.path.abspath(__file__))

def page(fname, active, title, sub, actions, body, top_extra=''):
    html = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="common.css"><link rel="stylesheet" href="extra.css"><link rel="stylesheet" href="admin.css"></head><body data-active="{active}" data-admin>
<div class="shell"><div class="main">
 <div class="top"><div><div class="b md">{title}</div><div class="xs mut">{sub}</div></div>{top_extra}</div>
 <div class="content col g16">
  {('<div class="row sb"><div></div><div class="row g8">'+actions+'</div></div>') if actions else ''}
  {body}
 </div>
</div></div>
<script src="shell.js"></script><script src="icons.js"></script></body></html>'''
    open(os.path.join(D, fname), 'w', encoding='utf8').write(html)

ic = lambda n, s=16, c='': f'<i data-i="{n}" data-s="{s}"' + (f' data-c="{c}"' if c else '') + '></i>'
pill = lambda t, k='gr', dot=False: f'<span class="pill {k}">' + ('<span class="dot"></span>' if dot else '') + f'{t}</span>'
COLORS = ['#7C3AED', '#2563EB', '#16A34A', '#D97706', '#B76E79', '#0891B2', '#6E6A85', '#DC2626']
av = lambda t, i=0: f'<div class="av" style="background:{COLORS[i % len(COLORS)]}">{t}</div>'
btn = lambda t, k='', i='': f'<span class="btn {k}">' + (ic(i, 14) if i else '') + f'{t}</span>'

def kpis(items):
    out = '<div class="row g16">'
    for lab, val, note, k in items:
        cls = {'up': 'up', 'down': 'down'}.get(k, 'xs mut')
        out += f'<div class="card kpi f1"><div class="sm mut">{lab}</div><div class="v">{val}</div><span class="{cls}">{note}</span></div>'
    return out + '</div>'

def table(head, rows, flt='', foot=''):
    h = ''.join(f'<th>{x}</th>' for x in head)
    r = ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in row) + '</tr>' for row in rows)
    return f'<div class="card" style="overflow:hidden">{flt}<table class="tbl"><tr>{h}</tr>{r}</table>{foot}</div>'

def filt(search, chips):
    return f'<div class="flt"><div class="inp ph" style="height:32px;width:260px">{ic("search",13)}{search}</div>' + ''.join(f'<span class="btn sm">{c}{ic("chevd",12)}</span>' for c in chips) + '<div class="f1"></div><span class="btn sm">' + ic('download', 13) + 'Export</span></div>'

def pager(t):
    return f'<div class="pg2"><span>{t}</span><div class="row g6"><span class="btn sm icon">{ic("chevl",13)}</span><span class="btn sm soft">1</span><span class="btn sm">2</span><span class="btn sm">3</span><span class="btn sm icon">{ic("chevr",13)}</span></div></div>'

more = ic('moreh', 15, '#9A97AE')
who = lambda n, e, i: f'<div class="row g10">{av("".join(w[0] for w in n.split()[:2]), i)}<div><div class="b">{n}</div><div class="xs mut">{e}</div></div></div>'

# 28 Users
rows = []
for i, (n, e, plan, ws, cty, su, la, st) in enumerate([
    ('Priya Soni', 'priya@ivyandgold.com', 'Business', 3, 'India', '12 Mar 2026', '2 min ago', ('Active', 'ok')),
    ('Daniel Okafor', 'dan@okaforstudio.co', 'Premium', 7, 'Nigeria', '3 Jan 2026', '1 h ago', ('Active', 'ok')),
    ('Mei Lin Tan', 'meilin@harbourbakes.sg', 'Growth', 1, 'Singapore', '28 Aug 2026', 'Yesterday', ('Active', 'ok')),
    ('Carlos Ruiz', 'carlos@ruizrealty.mx', 'Business', 2, 'Mexico', '9 May 2026', '3 days ago', ('Trial', 'blue')),
    ('Aisha Rahman', 'aisha@noorfashion.ae', 'Growth', 2, 'UAE', '17 Feb 2026', '5 h ago', ('Active', 'ok')),
    ('Tom Becker', 'tom@beckerfit.de', 'Starter', 1, 'Germany', '30 Oct 2026', '12 days ago', ('Payment due', 'warn')),
    ('Unknown Seller', 'deals4u@mailbox.xyz', 'Starter', 4, '—', '8 Nov 2026', '1 day ago', ('Suspended', 'err')),
]):
    rows.append([f'<span class="chk"></span>', who(n, e, i), pill(plan, 'p' if plan in ('Business', 'Premium') else 'gr'), f'<b>{ws}</b>', cty, su, f'<span class="mut">{la}</span>', pill(st[0], st[1], True), more])
page('28-admin-users.html', 'Users', 'User Management', '48,214 users across all plans',
     btn('Invite admin', '', 'shield') + btn('Add user', 'pr', 'plus'),
     kpis([('Total users', '48,214', '↑ 6.8% this month', 'up'), ('Active today', '9,402', '19.5% of users', ''), ('New this week', '812', '↑ 4.2%', 'up'), ('On free trial', '1,936', '38% convert', ''), ('Suspended', '27', '4 flagged today', 'down')]) +
     table(['', 'User', 'Plan', 'Websites', 'Country', 'Signed up', 'Last active', 'Status', ''], rows,
           filt('Search name, email or ID', ['Plan', 'Status', 'Country', 'Signed up']), pager('Showing 1–7 of 48,214')))

# 29 Websites
rows = []
for i, (nm, url, own, cat, tpl, st, vis, j) in enumerate([
    ('Ivy &amp; Gold Jewellery', 'ivyandgold.com', 'Priya Soni', 'Jewellery', 'Maison', ('Live', 'ok'), '12.4K', 'a'),
    ('Okafor Studio', 'okaforstudio.co', 'Daniel Okafor', 'Agency', 'Orbit', ('Live', 'ok'), '8.1K', 'c'),
    ('Harbour Bakes', 'harbourbakes.lumora.site', 'Mei Lin Tan', 'Restaurant', 'Bistro', ('Live', 'ok'), '3.6K', 'f'),
    ('Ruiz Realty', 'ruizrealty.lumora.site', 'Carlos Ruiz', 'Real Estate', 'Haven', ('Draft', 'warn'), '—', 'b'),
    ('Noor Fashion', 'noorfashion.ae', 'Aisha Rahman', 'Fashion', 'Atelier', ('Live', 'ok'), '6.9K', 'd'),
    ('Mega Deals 4U', 'deals4u.lumora.site', 'Unknown Seller', 'Ecommerce', 'FreshCart', ('Flagged', 'err'), '214', 'e'),
]):
    rows.append([f'<div class="row g10"><div class="tm jw {j}"></div><div><div class="b">{nm}</div><div class="xs mut">{url}</div></div></div>', own, cat, tpl, pill(st[0], st[1], True), f'<b>{vis}</b>', '<span class="btn sm">' + ic('eye', 13) + 'Open</span>', more])
page('29-admin-websites.html', 'Websites', 'Website Management', 'All websites built on Lumora',
     btn('Moderation queue · 2', '', 'shield'),
     kpis([('Total websites', '34,610', '↑ 5.1%', 'up'), ('Live', '21,906', '63% of all', ''), ('Drafts', '12,431', 'Avg 4 days to publish', ''), ('Flagged for review', '2', 'Needs action', 'down')]) +
     table(['Website', 'Owner', 'Category', 'Template', 'Status', 'Visitors (30d)', '', ''], rows,
           filt('Search website or domain', ['Status', 'Category', 'Template', 'Plan']), pager('Showing 1–6 of 34,610')))

# 30 Template management
tlist = ''.join(f'<div class="row g10" style="padding:9px 10px;border-radius:10px;{"background:var(--p05);border:1px solid var(--p3)" if i==0 else "border:1px solid transparent"}"><div class="tm jw {j}"></div><div class="f1"><div class="b sm">{n}</div><div class="xs mut">{c}</div></div>{pill(s,k)}</div>'
                for i, (n, c, s, k, j) in enumerate([('Maison', 'Jewellery · v2.4', 'Live', 'ok', 'a'), ('Noir', 'Jewellery · v1.2', 'Live', 'ok', 'e'), ('Bistro', 'Restaurant · v1.9', 'Live', 'ok', 'f'), ('FreshCart', 'Grocery · v1.0', 'Review', 'warn', 'c'), ('Haven', 'Real Estate · v0.3', 'Draft', 'gr', 'b')]))
pages = ''.join(f'<div class="row g8 sm" style="padding:6px 0"><span class="chk on"></span>{p}{(" "+pill("Smart","p")) if p in ("Product Details","Blog Post") else ""}<span class="xs mut" style="margin-left:auto">{n} sections</span></div>'
                for p, n in [('Home', 9), ('About Us', 5), ('Shop / Collections', 3), ('Product Details', 5), ('Contact Us', 3), ('Gallery', 2), ('FAQ', 2), ('Blog', 2), ('Blog Post', 3), ('Privacy Policy', 1), ('Terms &amp; Conditions', 1)])
schema = '''<pre class="code" style="background:#16122B;color:#E4E0F5;border-radius:12px;padding:14px;line-height:1.6;font-size:11px;margin:0;overflow:hidden;height:330px">{
  <span style="color:#C4B5FD">"id"</span>: <span style="color:#86EFAC">"maison"</span>,
  <span style="color:#C4B5FD">"version"</span>: <span style="color:#86EFAC">"2.4.0"</span>,
  <span style="color:#C4B5FD">"category"</span>: <span style="color:#86EFAC">"jewellery"</span>,
  <span style="color:#C4B5FD">"theme"</span>: { <span style="color:#C4B5FD">"palette"</span>: <span style="color:#86EFAC">"heritage-gold"</span>,
             <span style="color:#C4B5FD">"fonts"</span>: [<span style="color:#86EFAC">"Playfair Display"</span>, <span style="color:#86EFAC">"Jakarta Sans"</span>] },
  <span style="color:#C4B5FD">"pages"</span>: [
    { <span style="color:#C4B5FD">"type"</span>: <span style="color:#86EFAC">"home"</span>, <span style="color:#C4B5FD">"sections"</span>: [
        { <span style="color:#C4B5FD">"component"</span>: <span style="color:#86EFAC">"HeroSplit"</span>, <span style="color:#C4B5FD">"variant"</span>: <span style="color:#86EFAC">"arch"</span> },
        { <span style="color:#C4B5FD">"component"</span>: <span style="color:#86EFAC">"FeatureStrip"</span> },
        { <span style="color:#C4B5FD">"component"</span>: <span style="color:#86EFAC">"ProductGrid"</span>,
          <span style="color:#C4B5FD">"source"</span>: <span style="color:#FCD34D">"products.featured"</span> }
    ]},
    { <span style="color:#C4B5FD">"type"</span>: <span style="color:#86EFAC">"product"</span>, <span style="color:#C4B5FD">"dynamic"</span>: <span style="color:#FCD34D">true</span> }
  ]
}</pre>'''
page('30-admin-templates.html', 'Templates', 'Template Management', 'Add and update templates without code changes',
     btn('Import template file', '', 'upload') + btn('New Template', 'pr', 'plus'),
     f'''<div class="row g16" style="align-items:stretch">
  <div class="card" style="width:270px;padding:12px"><div class="inp ph" style="height:32px;margin-bottom:8px">{ic("search",13)}Search templates</div><div class="col g4">{tlist}</div></div>
  <div class="card f1 sect col g12"><div class="row sb"><div class="row g10"><div class="tm jw a" style="width:64px;height:44px"></div><div><div class="row g8"><h2 style="font-size:17px">Maison</h2>{pill("Live","ok",True)}</div><div class="xs mut">v2.4 · 3,412 websites</div></div></div><div class="row g8"><span class="btn icon">{ic("eye",15)}</span>{btn("Save version","pr","check")}</div></div>
   <div class="frow"><div><div class="lbl">Category</div><div class="inp" style="justify-content:space-between">Jewellery{ic("chevd",14,"#9A97AE")}</div></div><div><div class="lbl">Plan</div><div class="seg" style="width:100%"><span class="on f1" style="justify-content:center">Free</span><span class="f1" style="justify-content:center">Premium</span></div></div></div>
   <div><div class="lbl">Pages included</div><div style="display:grid;grid-template-columns:1fr 1fr;column-gap:24px">{pages}</div></div></div>
  <div class="card sect col g10" style="width:400px"><div class="row sb"><h2>Template schema</h2>{pill("Valid","ok")}</div>{schema}
   <div class="col g6 xs"><div class="row g6">{ic("checkc",14,"#16A34A")}All 7 components exist in the registry</div><div class="row g6">{ic("checkc",14,"#16A34A")}Required pages present (Home, Contact, Privacy)</div><div class="row g6">{ic("alert",14,"#D97706")}2 images over 1 MB, will be auto-compressed</div></div></div>
 </div>
 <div class="card" style="overflow:hidden"><div class="row sb" style="padding:12px 16px"><h2>Version history · Maison</h2><span class="xs mut">Websites keep their version until the owner chooses to update</span></div><table class="tbl"><tr><th>Version</th><th>Changes</th><th>Published by</th><th>Date</th><th>Websites on it</th><th></th></tr>
  <tr><td><span class="code b">v2.4.0</span> {pill("Current","ok")}</td><td>New arch hero variant, faster product grid</td><td>Sara Kim</td><td>4 Nov 2026</td><td><b>2,980</b></td><td><span class="btn sm">Compare</span></td></tr>
  <tr><td><span class="code b">v2.3.1</span></td><td>Fixed mobile menu spacing</td><td>Leo Grant</td><td>12 Oct 2026</td><td><b>432</b></td><td><span class="btn sm">Roll back</span></td></tr></table></div>
''')

# 31 Categories
cats = [('Jewellery', 'crown', 14, '4,180', True), ('Fashion', 'tag', 22, '6,402', True), ('Restaurant', 'heart', 16, '3,915', True), ('Grocery', 'bag', 9, '1,204', True), ('Business', 'store', 18, '5,830', True), ('Portfolio', 'image', 12, '2,611', True), ('Real Estate', 'home', 8, '988', True), ('Education', 'book', 10, '1,470', True), ('Agency', 'zap', 11, '1,325', True), ('Ecommerce', 'card', 24, '6,685', True), ('Wellness &amp; Spa', 'sparkles', 0, '—', False)]
rows = [[ic('drag', 15, '#C4C1D2'), f'<div class="row g10"><span class="ic2 sm">{ic(i,14)}</span><b>{n}</b></div>', f'<b>{t}</b>', w, '<span class="xs mut">Home, About, Shop, Contact +6</span>', f'<span class="tog{" on" if v else ""}"></span>', more] for n, i, t, w, v in cats[:9]]
rows.append([ic('drag', 15, '#C4C1D2'), f'<div class="row g10"><span class="ic2 sm n">{ic("sparkles",14)}</span><b>Wellness &amp; Spa</b> {pill("Coming soon","blue")}</div>', '<b>0</b>', '—', '<span class="xs mut">Not set</span>', '<span class="tog"></span>', more])
page('31-admin-categories.html', 'Categories', 'Category Management', 'Categories shown during website setup and in the Template Gallery',
     btn('New Category', 'pr', 'plus'),
     f'''<div class="row g16" style="align-items:flex-start"><div class="f1">{table(["", "Category", "Templates", "Websites", "Default pages", "Visible", ""], rows)}</div>
  <div class="card sect col g12" style="width:340px"><div class="row sb"><h2>Edit category</h2>{ic("x",15,"#9A97AE")}</div>
   <div><div class="lbl">Name</div><div class="inp">Jewellery</div></div><div><div class="lbl">Icon &amp; colour</div><div class="row g8"><span class="ic2" style="background:var(--p);color:#fff">{ic("crown",16)}</span><span class="ic2 n">{ic("star",16)}</span><span class="ic2 n">{ic("heart",16)}</span><span class="ic2 n">{ic("plus",16)}</span></div></div>
   <div><div class="lbl">Description shown to customers</div><div class="ta">Online stores for rings, necklaces, bridal and fine jewellery.</div></div>
   <div><div class="lbl">AI matching keywords</div><div class="row wrap g6">{''.join(pill(k,"p") for k in ["gold","diamond","bridal","rings","silver","kundan"])}</div><div class="hint">Helps AI suggest this category from a business description.</div></div>
   <div><div class="lbl">Default pages for new websites</div><div class="row wrap g6">{''.join(pill(k) for k in ["Home","About","Shop","Product","Contact","Gallery","FAQ","Blog","Privacy","Terms"])}</div></div>
   <span class="btn pr" style="justify-content:center">Save Category</span></div></div>''')

# 32 Page templates
pt = [('Home', 'home', 'Static', ['Hero', 'Features', 'Products', 'About', 'Testimonials', 'Newsletter'], 128), ('About Us', 'book', 'Static', ['Story hero', 'Stats', 'Team', 'Values'], 128), ('Shop / Collections', 'grid', 'Static', ['Collection header', 'Filters', 'Product grid'], 96),
      ('Product Details', 'bag', 'Smart', ['Gallery', 'Product info', 'Details', 'Reviews', 'Related'], 96), ('Blog Post', 'pen', 'Smart', ['Post header', 'Article body', 'Related posts'], 128), ('Contact Us', 'mail', 'Static', ['Contact form', 'Map', 'Opening hours'], 128),
      ('FAQ', 'help', 'Static', ['Header', 'FAQ accordion'], 120), ('Gallery', 'image', 'Static', ['Header', 'Masonry gallery'], 104), ('Privacy Policy', 'shield', 'Legal', ['Legal text'], 128)]
cards = ''.join(f'''<div class="card sect col g10"><div class="row sb"><div class="row g10"><span class="ic2{" " if k=="Smart" else " n"}">{ic(i,16)}</span><div><div class="b">{n}</div><div class="xs mut">In {u} templates</div></div></div>{pill(k,"p" if k=="Smart" else ("blue" if k=="Legal" else "gr"))}</div>
 <div class="row wrap g4">{''.join(f'<span class="pill gr" style="background:#F7F6FA">{s}</span>' for s in secs)}</div>
 <div class="row sb xs"><span class="mut">{"Fills from product data" if n=="Product Details" else ("Fills from blog posts" if n=="Blog Post" else "Default layout")}</span><span class="b" style="color:var(--p6)">Edit layout →</span></div></div>''' for n, i, k, secs, u in pt)
page('32-admin-page-templates.html', 'Page Templates', 'Page Template Management', 'Default layouts for each page type. Smart pages fill in automatically from data.',
     btn('New Page Type', 'pr', 'plus'),
     f'<div class="row g10" style="padding:11px 14px;border-radius:12px;background:var(--p05);border:1px solid var(--p2)">{ic("zap",16,"#7C3AED")}<span class="sm"><b>Smart pages</b> like Product Details and Blog Post are designed once and reused for every product or article.</span></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px">{cards}</div>')

# 33 Section library
def mini(kind):
    m = {
     'hero': '<div class="jw a" style="position:absolute;right:10px;top:10px;bottom:10px;width:45%;border-radius:40px 40px 4px 4px"></div><div style="position:absolute;left:12px;top:26px;width:40%"><div style="height:7px;background:#231C17;border-radius:2px;width:90%"></div><div style="height:7px;background:#231C17;border-radius:2px;width:70%;margin-top:4px"></div><div style="height:3px;background:#D8CDBD;margin-top:8px;width:85%"></div><div style="height:9px;width:40%;background:#231C17;margin-top:8px"></div></div>',
     'products': '<div style="position:absolute;inset:14px 10px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px"><div class="jw a"></div><div class="jw d"></div><div class="jw f"></div><div class="jw b"></div></div>',
     'testi': '<div style="position:absolute;inset:16px 14px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px">' + '<div style="background:#fff;border-radius:6px;padding:8px"><div style="color:#F59E0B;font-size:9px">★★★★★</div><div style="height:3px;background:#E5DCCF;margin-top:5px"></div><div style="height:3px;background:#E5DCCF;margin-top:3px;width:70%"></div></div>'*3 + '</div>',
     'gallery': '<div style="position:absolute;inset:10px;display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:5px"><div class="jw a" style="grid-row:span 2"></div><div class="jw d"></div><div class="jw b"></div><div class="jw f"></div><div class="jw c"></div></div>',
     'faq': '<div style="position:absolute;inset:14px 20px">' + '<div style="display:flex;justify-content:space-between;border-bottom:1px solid #E5DCCF;padding:6px 0"><div style="height:4px;width:60%;background:#BFB2A0;margin-top:3px"></div><span style="font-size:10px">+</span></div>'*4 + '</div>',
     'contact': '<div style="position:absolute;inset:14px;display:flex;gap:10px"><div style="flex:1">' + '<div style="height:12px;border:1px solid #E5DCCF;background:#fff;margin-bottom:5px;border-radius:2px"></div>'*3 + '<div style="height:12px;width:40%;background:#231C17"></div></div><div style="flex:1;border-radius:6px;background:repeating-linear-gradient(45deg,#EDE6DA 0 6px,#F5F0E8 6px 12px)"></div></div>',
     'news': '<div style="position:absolute;inset:0;background:#231C17;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px"><div style="height:6px;width:45%;background:#F2E8D0;border-radius:2px"></div><div style="display:flex;gap:4px;width:55%"><div style="flex:1;height:12px;background:#3A312B;border-radius:2px"></div><div style="width:30%;height:12px;background:#D9B26A;border-radius:2px"></div></div></div>',
     'features': '<div style="position:absolute;inset:18px 12px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px">' + '<div style="text-align:center"><div style="width:14px;height:14px;border-radius:50%;border:2px solid #B08A3E;margin:0 auto"></div><div style="height:3px;background:#BFB2A0;margin-top:6px"></div><div style="height:3px;background:#E5DCCF;margin-top:3px"></div></div>'*4 + '</div>',
     'about': '<div class="jw f" style="position:absolute;left:10px;top:10px;bottom:10px;width:40%;border-radius:4px"></div><div style="position:absolute;right:12px;top:24px;width:46%"><div style="height:6px;background:#231C17;width:80%"></div><div style="height:3px;background:#D8CDBD;margin-top:7px"></div><div style="height:3px;background:#D8CDBD;margin-top:3px;width:80%"></div><div style="height:3px;background:#D8CDBD;margin-top:3px;width:60%"></div></div>',
    }[kind]
    return f'<div style="height:104px;background:#FBF6EF;position:relative;overflow:hidden;border-bottom:1px solid var(--line)">{m}</div>'
secs = [('Hero Banner', 'hero', 6, 'HeroSplit', 'ok', 'Live'), ('Featured Products', 'products', 4, 'ProductGrid', 'ok', 'Live'), ('Testimonials', 'testi', 3, 'TestimonialCards', 'ok', 'Live'), ('Gallery', 'gallery', 5, 'MasonryGallery', 'ok', 'Live'),
        ('FAQ', 'faq', 2, 'FaqAccordion', 'ok', 'Live'), ('Contact Form', 'contact', 3, 'ContactSplit', 'ok', 'Live'), ('Newsletter', 'news', 2, 'NewsletterBand', 'warn', 'Beta'), ('Features', 'features', 4, 'FeatureStrip', 'ok', 'Live')]
cards = ''.join(f'<div class="card" style="overflow:hidden">{mini(k)}<div style="padding:10px 12px"><div class="row sb"><b class="sm">{n}</b>{pill(s,c)}</div><div class="row sb xs mut" style="margin-top:4px"><span class="code">{comp}</span><span>{v} variants</span></div></div></div>' for n, k, v, comp, c, s in secs)
page('33-admin-section-library.html', 'Section Library', 'Section Library', 'Reusable sections customers can add in the editor',
     btn('Import section', '', 'upload') + btn('New Section', 'pr', 'plus'),
     '<div class="row g6">' + ''.join(f'<span class="btn sm{" soft" if i==0 else ""}">{t}</span>' for i, t in enumerate(['All 46', 'Hero 6', 'Products 7', 'Content 12', 'Social proof 5', 'Forms 6', 'Media 6', 'Footer 4'])) + f'<div class="f1"></div><div class="inp ph" style="height:32px;width:220px">{ic("search",13)}Search sections</div></div>' +
     f'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">{cards}</div>')

# 34 Component library
comps = [('HeroSplit', 'Section', 14, '3.2.0', 6, ('Stable', 'ok')), ('ProductGrid', 'Section', 11, '2.8.1', 9, ('Stable', 'ok')), ('ProductCard', 'Element', 9, '2.1.0', 14, ('Stable', 'ok')), ('Button', 'Element', 6, '4.0.2', 48, ('Stable', 'ok')),
         ('FaqAccordion', 'Section', 5, '1.4.0', 2, ('Stable', 'ok')), ('ContactForm', 'Element', 8, '2.0.0', 4, ('Stable', 'ok')), ('VideoHero', 'Section', 12, '0.9.0', 0, ('Beta', 'warn')), ('PriceTag', 'Element', 4, '1.1.3', 7, ('Deprecated', 'gr'))]
rows = [[f'<div class="row g10"><span class="ic2 sm{" b" if t=="Element" else ""}">{ic("blocks" if t=="Section" else "puzzle",14)}</span><span class="code b">{n}</span></div>', t, f'{p} fields', f'<span class="code">v{v}</span>', f'<b>{u}</b>', pill(*s)] for n, t, p, v, u, s in comps]
REQ = '<span class="xs" style="color:var(--err)">required</span>'
props = ''.join(f'<div class="row g8" style="padding:8px 0;border-bottom:1px solid var(--line)"><span class="code b f1">{k}</span><span class="pill {c}" style="font-family:ui-monospace,monospace">{t}</span>{"<span class=\'xs\' style=\'color:var(--err)\'>required</span>" if r else ""}</div>'
                for k, t, c, r in [('product', 'ref:products', 'blue', True), ('showPrice', 'boolean', 'gr', False), ('showSaleBadge', 'boolean', 'gr', False), ('imageRatio', 'enum', 'p', False), ('buttonText', 'text', 'gr', False), ('hoverImage', 'boolean', 'gr', False)])
page('34-admin-component-library.html', 'Components', 'Component Library', 'The component registry: building blocks that templates and sections can use',
     btn('Docs', '', 'book') + btn('Register Component', 'pr', 'plus'),
     f'''<div class="row g16" style="align-items:flex-start"><div class="f1">{table(["Component","Type","Settings","Version","Used in","Status"], rows, filt("Search components", ["Type","Status"]))}</div>
  <div class="card sect col g10" style="width:360px"><div class="row sb"><div><div class="code b md">ProductCard</div><div class="xs mut">Element · v2.1.0</div></div>{pill("Stable","ok")}</div>
   <div style="border:1px solid var(--line);border-radius:12px;padding:12px;background:#FBF6EF;display:flex;gap:10px"><div class="jw a" data-j="ring" data-w="50" style="width:90px;height:90px;border-radius:6px"></div><div class="col g4" style="justify-content:center"><b class="sm">Aria Solitaire Ring</b><span class="sm" style="color:#8C6A2B;font-weight:700">₹48,900</span><span style="font-size:10px;background:#F6E9E6;color:#9B3A4A;padding:2px 6px;border-radius:3px;font-weight:700;align-self:flex-start">SAVE 9%</span></div></div>
   <div class="b sm" style="margin-top:4px">Editable settings</div><div>{props}</div>
   <div class="xs mut" style="line-height:1.5">Only settings listed here appear in the customer’s editor panel.</div></div></div>''')

# 35 Media
rows = [[f'<div class="row g10"><div class="tm jw {j}"></div><div><div class="b">{n}</div><div class="xs mut">{w}</div></div></div>', t, s, f'<span class="mut">{d}</span>', pill(*st), more] for n, w, t, s, d, st, j in [
    ('hero-video-final.mp4', 'Okafor Studio', 'Video', '184 MB', 'Today', ('Large file', 'warn'), 'c'), ('product-shoot-raw.tif', 'Noor Fashion', 'Image', '96 MB', 'Yesterday', ('Not optimised', 'warn'), 'd'),
    ('banner-sale.jpg', 'Mega Deals 4U', 'Image', '2.1 MB', '2 days ago', ('Flagged: copyright', 'err'), 'e'), ('aria-solitaire-01.jpg', 'Ivy &amp; Gold Jewellery', 'Image', '1.2 MB', '3 Nov', ('OK', 'ok'), 'a'), ('menu-autumn.pdf', 'Harbour Bakes', 'Document', '4.8 MB', '1 Nov', ('OK', 'ok'), 'f')]]
page('35-admin-media.html', 'Media', 'Media Management', 'Storage and files across all websites',
     btn('Storage rules', '', 'settings'),
     kpis([('Total storage', '38.6 TB', '↑ 2.4 TB this month', ''), ('Files', '9.2M', '↑ 412K', 'up'), ('Saved by auto-compression', '61%', '≈ 23 TB saved', 'up'), ('Flagged files', '14', 'Needs review', 'down')]) +
     f'''<div class="row g16" style="align-items:stretch"><div class="card sect" style="width:330px"><h2 style="margin-bottom:12px">Storage by type</h2><div class="col g10">
     {''.join(f'<div><div class="row sb sm"><span>{a}</span><b>{b}</b></div><div class="pbar" style="margin-top:5px"><div style="width:{c}%;background:{d}"></div></div></div>' for a,b,c,d in [('Images','24.1 TB',62,'#7C3AED'),('Videos','11.8 TB',31,'#2563EB'),('Documents','1.9 TB',5,'#D97706'),('Other','0.8 TB',2,'#9A97AE')])}
     </div></div><div class="f1">{table(["File","Website","Type","Size","Uploaded","Status",""], rows, filt("Search files", ["Type","Status","Size"]))}</div></div>''')

# 36 Subscriptions
plans = [('Starter', '₹0', '31,204', '—', '—', 'gr'), ('Growth', '₹699', '9,812', '$82.4K', '2.9%', 'blue'), ('Business', '₹1,499', '5,936', '$86.1K', '1.8%', 'p'), ('Premium', '₹3,499', '1,262', '$15.7K', '1.1%', 'k')]
rows = [[f'<div class="row g10"><span class="ic2 sm {k if k!="gr" else "n"}">{ic("crown",14)}</span><b>{n}</b></div>', f'{p}<span class="xs mut"> /mo</span>', f'<b>{s}</b>', m, c, '<span class="btn sm">Edit limits</span>'] for n, p, s, m, c, k in plans]
page('36-admin-subscriptions.html', 'Subscriptions', 'Subscription Management', 'Plans, limits and subscribers',
     btn('Coupons', '', 'tag') + btn('New Plan', 'pr', 'plus'),
     kpis([('Monthly recurring revenue', '$184.2K', '↑ 11.3%', 'up'), ('Paying customers', '17,010', '↑ 7.2%', 'up'), ('Trial → paid', '38%', '↑ 3 pts', 'up'), ('Monthly churn', '2.1%', '↓ 0.3 pts', 'up')]) +
     f'''<div class="row g16" style="align-items:stretch"><div class="f1">{table(["Plan","Price","Subscribers","MRR","Churn",""], rows)}</div>
     <div class="card sect col g10" style="width:380px"><div class="row sb"><h2>Business plan limits</h2>{pill("5,936 subscribers","p")}</div>
     {''.join(f'<div class="row sb" style="padding:8px 0;border-bottom:1px solid var(--line)"><span class="sm">{a}</span><div class="inp" style="height:30px;width:120px;justify-content:flex-end">{b}</div></div>' for a,b in [('Websites','5'),('Products per site','Unlimited'),('Storage','10 GB'),('AI credits / month','1,000'),('Custom domains','5'),('Team members','5')])}
     <div class="row g10" style="padding:8px 0"><span class="sm f1">Premium templates</span><span class="tog"></span></div><span class="btn pr" style="justify-content:center">Save limits</span></div></div>''')

# 37 Payments
rows = [[f'<span class="code">{i}</span>', who(n, e, k), f'<b>{a}</b>', p, g, pill(*s), f'<span class="mut">{d}</span>', more] for i, n, e, a, p, g, s, d, k in [
    ('pay_8Kx21', 'Priya Soni', 'Business · yearly', '₹17,988', 'Visa ••4821', 'Razorpay', ('Succeeded', 'ok'), 'Today 9:12', 0), ('pay_8Kx1Z', 'Rahul Mehta', 'Growth → Business', '₹1,499', 'UPI', 'Razorpay', ('Failed', 'err'), 'Today 8:51', 1),
    ('pay_8Kx0P', 'Daniel Okafor', 'Premium · monthly', '$42.00', 'Mastercard ••1290', 'Stripe', ('Succeeded', 'ok'), 'Today 7:30', 2), ('pay_8KwZa', 'Mei Lin Tan', 'Growth · monthly', 'S$11.00', 'Visa ••0042', 'Stripe', ('Succeeded', 'ok'), 'Yesterday', 3),
    ('pay_8KwY4', 'Tom Becker', 'Domain renewal', '€12.00', 'PayPal', 'PayPal', ('Refunded', 'blue'), 'Yesterday', 4), ('pay_8KwX9', 'Aisha Rahman', 'Growth · yearly', 'AED 312', 'Visa ••7781', 'Stripe', ('Succeeded', 'ok'), '10 Nov', 5)]]
page('37-admin-payments.html', 'Payments', 'Payment Management', 'All transactions across payment providers',
     btn('Payment providers', '', 'settings'),
     kpis([('Collected (30d)', '$196.8K', '↑ 10.4%', 'up'), ('Successful payments', '18,402', '97.1% success rate', ''), ('Failed payments', '541', '312 recovered by retry', ''), ('Refunds', '$2.1K', '1.1% of revenue', '')]) +
     table(['ID', 'Customer', 'Amount', 'Method', 'Provider', 'Status', 'Date', ''], rows, filt('Search payment ID or customer', ['Status', 'Provider', 'Date']), pager('Showing 1–6 of 18,943')))

# 38 AI usage
bars = ''.join(f'<rect x="{30+i*19}" y="{150-v}" width="12" height="{v*.55}" rx="2" fill="#7C3AED"/><rect x="{30+i*19}" y="{150-v*.45}" width="12" height="{v*.45}" rx="2" fill="#C4B5FD"/>' for i, v in enumerate([60,66,58,72,70,80,76,68,84,82,90,88,79,94,98,92,104,100,96,108,112,106,116,110,104,118,114,110,122,126]))
rows = [[f'<b>{f}</b>', r, t, f'<b>{c}</b>', f'<span class="mut">{a}</span>'] for f, r, t, c, a in [('Page content writing', '412K', '1.9B', '$2,840', '$0.0069'), ('Product descriptions', '286K', '0.9B', '$1,620', '$0.0057'), ('SEO improvements', '198K', '0.5B', '$980', '$0.0049'), ('Translation', '71K', '0.4B', '$612', '$0.0086'), ('Image suggestions', '94K', '0.1B', '$360', '$0.0038')]]
page('38-admin-ai-usage.html', 'AI Usage &amp; Cost', 'AI Usage &amp; Cost', 'Requests, tokens and spend across every AI feature',
     btn('Set limits', '', 'settings') + btn('Download report', '', 'download'),
     kpis([('AI requests (30d)', '1.06M', '↑ 14%', 'up'), ('Tokens used', '3.8B', '↑ 12%', ''), ('AI cost (30d)', '$6,412', '78% of $8,200 budget', ''), ('Cost per paying user', '$0.38', '↓ $0.04', 'up'), ('Suggestions applied', '64%', 'Users accepted AI output', '')]) +
     f'''<div class="row g16" style="align-items:stretch"><div class="card sect f1"><div class="row sb"><h2>Daily AI cost</h2><div class="row g12 xs mut"><span class="row g4"><i style="width:9px;height:9px;border-radius:3px;background:#7C3AED;display:inline-block"></i>Writing</span><span class="row g4"><i style="width:9px;height:9px;border-radius:3px;background:#C4B5FD;display:inline-block"></i>Other features</span></div></div>
     <svg viewBox="0 0 600 170" style="width:100%;height:190px;margin-top:6px"><g stroke="#EFEDF5"><line x1="20" y1="20" x2="600" y2="20"/><line x1="20" y1="85" x2="600" y2="85"/><line x1="20" y1="150" x2="600" y2="150"/></g><line x1="20" y1="34" x2="600" y2="34" stroke="#F59E0B" stroke-dasharray="5 4" stroke-width="1.5"/><text x="530" y="29" font-size="9" fill="#D97706" font-family="Plus Jakarta Sans">Daily budget</text>{bars}</svg></div>
     <div class="card sect col g10" style="width:360px"><h2>Budget &amp; safety</h2>
      <div><div class="row sb sm"><span>Monthly budget</span><b>$6,412 / $8,200</b></div><div class="pbar" style="margin-top:6px"><div style="width:78%;background:#F59E0B"></div></div></div>
      {''.join(f'<div class="row g10" style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="f1"><div class="sm b">{a}</div><div class="xs mut">{b}</div></div><span class="tog{" on" if c else ""}"></span></div>' for a,b,c in [('Alert at 80% of budget','Email the finance team',True),('Pause free-plan AI at 100%','Paid plans keep working',True),('Content safety filter','Blocks unsafe generated text',True)])}
      <div class="row g8 xs" style="padding:9px 10px;border-radius:10px;background:var(--warnbg);color:#92400E">{ic("alert",14)}Projected to reach budget on 26 Nov</div></div></div>''' +
     table(['Feature', 'Requests', 'Tokens', 'Cost', 'Avg cost / request'], rows))

# 39 Publishing
rows = [[f'<div class="row g10"><div class="tm jw {j}"></div><div><div class="b">{n}</div><div class="xs mut">{u}</div></div></div>', f'<span class="code">v{v}</span>', b, d, pill(*s, True), f'<span class="mut">{t}</span>', '<span class="btn sm">Logs</span>'] for n, u, v, b, d, s, t, j in [
    ('Ivy &amp; Gold Jewellery', 'ivyandgold.com', 24, 'Priya Soni', '38s', ('Live', 'ok'), '9:42 AM', 'a'), ('Okafor Studio', 'okaforstudio.co', 61, 'Daniel Okafor', '—', ('Building', 'blue'), 'Just now', 'c'),
    ('Noor Fashion', 'noorfashion.ae', 18, 'Aisha Rahman', '—', ('Queued', 'gr'), 'Just now', 'd'), ('Harbour Bakes', 'harbourbakes.lumora.site', 9, 'Mei Lin Tan', '1m 12s', ('Failed', 'err'), '9:20 AM', 'f'),
    ('Ruiz Realty', 'ruizrealty.lumora.site', 3, 'Carlos Ruiz', '44s', ('Live', 'ok'), '8:58 AM', 'b')]]
page('39-admin-publishing.html', 'Publishing', 'Publishing Management', 'Website builds and deployments in real time',
     btn('Pause publishing', '', 'clock') + btn('Retry failed · 3', 'pr', 'refresh'),
     kpis([('Publishes today', '4,218', '↑ 9%', 'up'), ('Success rate', '99.2%', '34 failed', ''), ('Avg build time', '41s', '↓ 6s', 'up'), ('In queue now', '12', 'Est. wait 20s', ''), ('CDN uptime (30d)', '99.99%', 'All regions healthy', 'up')]) +
     f'<div class="card row g12" style="padding:12px 16px;border-left:4px solid var(--err)"><span class="ic2 sm r">{ic("alert",14)}</span><div class="f1"><div class="b sm">Harbour Bakes failed to publish</div><div class="xs mut">Image “menu-hero.heic” could not be converted. The customer was told and their live site was not changed.</div></div><span class="btn sm">View logs</span><span class="btn sm pr">Retry</span></div>' +
     table(['Website', 'Version', 'Published by', 'Build time', 'Status', 'When', ''], rows, filt('Search website', ['Status', 'Region'])))

# 40 Domains
rows = [[f'<b>{d}</b>', w, r, pill(*dns), pill(*ssl), f'<span class="mut">{e}</span>', more] for d, w, r, dns, ssl, e in [
    ('ivyandgold.com', 'Ivy &amp; Gold Jewellery', 'Lumora', ('Connected', 'ok'), ('Active', 'ok'), '14 Sep 2027'), ('www.ivyandgold.in', 'Ivy &amp; Gold Jewellery', 'GoDaddy', ('Waiting for CNAME', 'warn'), ('Pending', 'gr'), '—'),
    ('okaforstudio.co', 'Okafor Studio', 'Namecheap', ('Connected', 'ok'), ('Renewal failed', 'err'), 'Retry in 20 min'), ('noorfashion.ae', 'Noor Fashion', 'Lumora', ('Connected', 'ok'), ('Active', 'ok'), '2 Feb 2027'),
    ('ruizrealty.mx', 'Ruiz Realty', 'Google Domains', ('Wrong A record', 'err'), ('Pending', 'gr'), '—'), ('harbourbakes.sg', 'Harbour Bakes', 'Lumora', ('Connected', 'ok'), ('Expires in 9 days', 'warn'), 'Auto-renew on')]]
page('40-admin-domains.html', 'Domains', 'Domain Management', 'Custom domains, DNS and SSL certificates',
     btn('Registrar settings', '', 'settings'),
     kpis([('Custom domains', '14,872', '↑ 612 this month', 'up'), ('Bought on Lumora', '6,104', '41% of domains', ''), ('Waiting for DNS', '318', 'Avg 6 h to connect', ''), ('SSL issues', '3', 'Auto-retry running', 'down')]) +
     table(['Domain', 'Website', 'Registrar', 'DNS', 'SSL', 'Expires / next step', ''], rows, filt('Search domain', ['DNS status', 'SSL status', 'Registrar']), pager('Showing 1–6 of 14,872')))

# 41 Support tickets
tk = ''.join(f'<div class="row g10" style="padding:11px 14px;border-bottom:1px solid var(--line);align-items:flex-start;{"background:var(--p05);box-shadow:inset 3px 0 0 var(--p)" if i==0 else ""}">{av(a,i)}<div class="f1" style="min-width:0"><div class="row sb"><b class="sm">{t}</b><span class="xs mut">{w}</span></div><div class="xs mut">#{n} · {u}</div><div class="row g6" style="margin-top:6px">{pill(p[0],p[1])}{pill(c)}</div></div></div>'
             for i, (a, t, n, u, w, p, c) in enumerate([('RM', 'Payment failed after upgrade', 'T-2291', 'Rahul Mehta', '12m', ('Urgent', 'err'), 'Billing'), ('CR', 'Domain not connecting', 'T-2290', 'Carlos Ruiz', '40m', ('High', 'warn'), 'Domains'), ('MT', 'How do I add a menu PDF?', 'T-2288', 'Mei Lin Tan', '1h', ('Normal', 'blue'), 'Editor'), ('AR', 'Translate site to Arabic', 'T-2285', 'Aisha Rahman', '3h', ('Normal', 'blue'), 'AI'), ('TB', 'Cancel my subscription', 'T-2281', 'Tom Becker', '5h', ('Low', 'gr'), 'Billing')]))
page('41-admin-tickets.html', 'Support Tickets', 'Support Tickets', '12 open · average first reply 38 min',
     '',
     f'''<div class="row g16" style="align-items:stretch;height:690px">
  <div class="card col" style="width:360px;overflow:hidden"><div style="padding:12px 14px" class="col g8"><div class="inp ph" style="height:32px">{ic("search",13)}Search tickets</div><div class="seg"><span class="on">Open 12</span><span>Mine 4</span><span>Waiting 6</span><span>Closed</span></div></div>{tk}</div>
  <div class="card f1 col" style="overflow:hidden">
   <div class="row sb" style="padding:14px 18px;border-bottom:1px solid var(--line)"><div><div class="row g8"><h2 style="font-size:16px">Payment failed after upgrade</h2>{pill("Urgent","err")}</div><div class="xs mut">#T-2291 · Rahul Mehta · rahul@mehtacrafts.in · Growth plan</div></div><div class="row g8"><div class="inp" style="height:32px;gap:6px">{av("SA",0).replace("30px","20px")}Assigned to you{ic("chevd",13,"#9A97AE")}</div><span class="btn sm pr">{ic("check",13)}Resolve</span></div></div>
   <div class="f1 col g14" style="padding:18px;gap:14px;background:#FCFBFE">
    <div class="row g10" style="align-items:flex-start">{av("RM",1)}<div class="card" style="padding:11px 13px;max-width:560px"><div class="sm" style="line-height:1.55">Hi, I tried to upgrade to Business but the payment failed and now I can’t add more products. The money was taken from my UPI though!</div><div class="xs mut" style="margin-top:6px">12 min ago</div></div></div>
    <div class="card row g10" style="padding:10px 12px;max-width:620px;background:#F5F9FF;border-color:#DBEAFE">{ic("info",15,"#2563EB")}<div class="xs" style="line-height:1.5"><b>Account context:</b> payment pay_8Kx1Z failed at the provider (bank timeout). UPI hold of ₹1,499 will auto-reverse in 3–5 days. Plan is still Growth.</div></div>
    <div class="card" style="padding:11px 13px;max-width:620px;background:var(--p05);border-color:var(--p2)"><div class="row g6 xs b" style="color:var(--p6)">{ic("sparkles",12)}Suggested reply</div><div class="sm" style="line-height:1.55;margin:6px 0 10px">Hi Rahul, sorry about this! The bank timed out, so the upgrade didn’t complete. The ₹1,499 hold will return to your account automatically in 3–5 days. I’ve upgraded you to Business free for 7 days so you can keep working while you retry.</div><div class="row g6"><span class="btn sm pr">Use reply</span><span class="btn sm">{ic("gift" if False else "crown",12)}Apply 7-day upgrade</span></div></div>
   </div>
   <div style="padding:12px 18px;border-top:1px solid var(--line)"><div class="ta" style="height:56px;color:var(--mut2)">Reply to Rahul…</div><div class="row sb" style="margin-top:8px"><div class="seg"><span class="on">Reply</span><span>Internal note</span></div><span class="btn pr">{ic("mail",14)}Send</span></div></div>
  </div></div>''')

# 42 Platform settings
sn = ''.join(f'<a class="{"on" if i==0 else ""}" style="display:flex;align-items:center;gap:9px;height:34px;padding:0 10px;border-radius:9px;font-size:12.5px;font-weight:{600 if i==0 else 500};{"background:#fff;border:1px solid var(--line);box-shadow:var(--sh)" if i==0 else ""}">{ic(a,15)}{b}</a>' for i, (a, b) in enumerate([('settings', 'General'), ('palette', 'Branding'), ('cpu', 'AI providers'), ('mail', 'Email &amp; notifications'), ('card', 'Payments'), ('globe', 'Domains &amp; hosting'), ('shield', 'Security'), ('languages', 'Languages'), ('server', 'Maintenance')]))
page('42-admin-settings.html', 'Platform Settings', 'Platform Settings', 'Global settings for the whole Lumora platform',
     btn('Discard') + btn('Save changes', 'pr', 'check'),
     f'''<div class="row g20" style="align-items:flex-start"><div class="col g4" style="width:210px">{sn}</div><div class="col g16 f1">
  <div class="card sect col g12"><h2>General</h2><div class="frow"><div><div class="lbl">Platform name</div><div class="inp">Lumora</div></div><div><div class="lbl">Free website address</div><div class="inp"><span class="mut2">yourname.</span>lumora.site</div></div></div>
   <div class="frow"><div><div class="lbl">Support email</div><div class="inp">help@lumora.app</div></div><div><div class="lbl">Default language</div><div class="inp" style="justify-content:space-between">English{ic("chevd",14,"#9A97AE")}</div></div></div></div>
  <div class="row g16" style="align-items:stretch">
   <div class="card sect col g10 f1"><h2>AI providers</h2>
    {''.join(f'<div class="row g10" style="padding:10px 12px;border:1px solid var(--line);border-radius:12px"><span class="ic2 sm {k}">{ic(i,14)}</span><div class="f1"><div class="sm b">{a}</div><div class="xs mut">{b}</div></div>{pill(*c)}</div>' for a,b,i,k,c in [('Text generation','Primary model · fallback enabled','sparkles','',('Connected','ok')),('Translation','40 languages','languages','b',('Connected','ok')),('Image suggestions','Stock photo search','image','o',('Connected','ok'))])}
    <div class="row g10"><span class="sm f1">Max AI credits for free plan</span><div class="inp" style="height:30px;width:90px;justify-content:flex-end">50</div></div></div>
   <div class="card sect col g8 f1"><h2>Security &amp; access</h2>
    {''.join(f'<div class="row g10" style="padding:9px 0;border-bottom:1px solid var(--line)"><div class="f1"><div class="sm b">{a}</div><div class="xs mut">{b}</div></div><span class="tog{" on" if c else ""}"></span></div>' for a,b,c in [('Require 2-step sign-in for admins','All super-admin accounts',True),('Auto-moderate new websites','Scan for spam and copyright issues',True),('Allow sign-up with Google','One-click sign up',True),('Maintenance mode','Shows a notice; live websites stay online',False)])}</div>
  </div></div></div>''')
print('generated')
