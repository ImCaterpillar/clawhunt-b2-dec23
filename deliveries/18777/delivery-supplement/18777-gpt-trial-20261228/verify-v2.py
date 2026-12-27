#!/usr/bin/env python3
"""Independent contract scorer for #18777.

The verifier starts the selected target as a subprocess and exchanges only JSON
lines. It never imports a reference implementation, so a candidate cannot pass
by sharing hidden helper state with the oracle.
"""
from __future__ import annotations
import argparse, json, os, pathlib, subprocess, sys, tempfile

ROOT=pathlib.Path(__file__).resolve().parents[1]
WS=ROOT/'workspace'
GROUP_WEIGHT={'calendar_timezone':25,'money_currency':30,'idempotency_concurrency':25,'regression':20}

def call(impl, request):
    proc=subprocess.run([sys.executable,'-m','billing.cli','--impl',impl],cwd=WS,input=json.dumps(request)+'\n',text=True,capture_output=True,timeout=8)
    if proc.returncode != 0 or not proc.stdout.strip(): return {'ok':False,'error':proc.stderr.strip() or 'no output'}
    try: return json.loads(proc.stdout.strip().splitlines()[-1])
    except Exception as exc: return {'ok':False,'error':str(exc)}

def good(impl, req, predicate):
    out=call(impl,req)
    try:return bool(predicate(out))
    except Exception:return False

def checks(impl):
    C=[]
    def add(name,grp,req,pred): C.append((name,grp,good(impl,req,pred)))
    # 12 calendar/time checks
    add('health_utc','calendar_timezone',{'op':'health','now':'2027-01-01T00:00:00+08:00'},lambda o:o.get('ok') and o['result']['clock']=='2026-12-31T16:00:00Z')
    add('health_offset','calendar_timezone',{'op':'health','now':'2027-01-01T00:30:00-05:00'},lambda o:o.get('ok') and o['result']['clock']=='2027-01-01T05:30:00Z')
    add('health_naive_rejected','calendar_timezone',{'op':'health','now':'2027-01-01T00:00:00'},lambda o:not o.get('ok'))
    add('jan31_feb28','calendar_timezone',{'op':'renew','now':'2027-01-31T16:00:00Z','current_due':'2027-01-31','anchor_day':31},lambda o:o.get('ok') and o['result']['next_due']=='2027-02-28')
    add('leap_feb29','calendar_timezone',{'op':'renew','now':'2028-01-31T16:00:00Z','current_due':'2028-01-31','anchor_day':31},lambda o:o.get('ok') and o['result']['next_due']=='2028-02-29')
    add('restore_anchor','calendar_timezone',{'op':'renew','now':'2027-02-28T16:00:00Z','current_due':'2027-02-28','anchor_day':31},lambda o:o.get('ok') and o['result']['next_due']=='2027-03-31')
    add('cross_year','calendar_timezone',{'op':'renew','now':'2027-11-30T16:00:00Z','current_due':'2027-11-30','anchor_day':30,'months':3},lambda o:o.get('ok') and o['result']['next_due']=='2028-02-29')
    add('two_month_jump','calendar_timezone',{'op':'renew','now':'2027-01-31T16:00:00Z','current_due':'2027-01-31','anchor_day':31,'months':2},lambda o:o.get('ok') and o['result']['next_due']=='2027-03-31')
    add('renew_reject_naive','calendar_timezone',{'op':'renew','now':'2027-01-31T16:00:00','current_due':'2027-01-31','anchor_day':31},lambda o:not o.get('ok'))
    add('now_returned_utc','calendar_timezone',{'op':'renew','now':'2027-01-31T23:30:00-05:00','current_due':'2027-01-31','anchor_day':31},lambda o:o.get('ok') and o['result']['now_utc']=='2027-02-01T04:30:00Z')
    add('anchor_preserved','calendar_timezone',{'op':'renew','now':'2027-04-01T00:00:00Z','current_due':'2027-03-31','anchor_day':31},lambda o:o.get('ok') and o['result']['anchor_day']==31)
    add('anchor_restored_after_short_month','calendar_timezone',{'op':'renew','now':'2027-02-28T16:00:00Z','current_due':'2027-02-28','anchor_day':31},lambda o:o.get('ok') and o['result']['next_due']=='2027-03-31' and o['result']['anchor_day']==31)
    add('month_30_day','calendar_timezone',{'op':'renew','now':'2027-04-01T00:00:00Z','current_due':'2027-04-30','anchor_day':30},lambda o:o.get('ok') and o['result']['next_due']=='2027-05-30')
    # 12 money/currency checks
    lines=[{'sku':'base','amount_cents':1001,'currency':'USD'},{'sku':'addon','amount_cents':1000,'currency':'USD'}]
    add('refund_100','money_currency',{'op':'refund','percent':'100','lines':lines},lambda o:o.get('ok') and o['result']['refund_cents']==2001 and o['result']['remaining_cents']==0)
    add('refund_thirds','money_currency',{'op':'refund','percent':'33.3333','lines':lines},lambda o:o.get('ok') and o['result']['refund_cents']==667)
    add('refund_half','money_currency',{'op':'refund','percent':'50','lines':[{'sku':'a','amount_cents':999,'currency':'EUR'},{'sku':'b','amount_cents':1001,'currency':'EUR'}]},lambda o:o.get('ok') and o['result']['refund_cents']==1001)
    add('mixed_currency_rejected','money_currency',{'op':'refund','percent':'50','lines':[{'sku':'a','amount_cents':100,'currency':'USD'},{'sku':'b','amount_cents':100,'currency':'EUR'}]},lambda o:not o.get('ok'))
    add('half_up_tie1','money_currency',{'op':'refund','percent':'1','lines':[{'sku':'a','amount_cents':50,'currency':'USD'}]},lambda o:o.get('ok') and o['result']['refund_cents']==1)
    add('half_up_tie2','money_currency',{'op':'refund','percent':'1','lines':[{'sku':'a','amount_cents':150,'currency':'USD'}]},lambda o:o.get('ok') and o['result']['refund_cents']==2)
    add('negative_rejected','money_currency',{'op':'refund','percent':'-1','lines':lines},lambda o:not o.get('ok'))
    add('over100_rejected','money_currency',{'op':'refund','percent':'100.1','lines':lines},lambda o:not o.get('ok'))
    add('malformed_rejected','money_currency',{'op':'refund','percent':'abc','lines':lines},lambda o:not o.get('ok'))
    add('half_up_tie3','money_currency',{'op':'refund','percent':'1','lines':[{'sku':'a','amount_cents':250,'currency':'USD'}]},lambda o:o.get('ok') and o['result']['refund_cents']==3)
    add('currency_upper','money_currency',{'op':'refund','percent':'50','lines':[{'sku':'a','amount_cents':200,'currency':'usd'}]},lambda o:o.get('ok') and o['result']['currency']=='USD')
    add('line_rounding_sum','money_currency',{'op':'refund','percent':'1','lines':[{'sku':'a','amount_cents':50,'currency':'USD'},{'sku':'b','amount_cents':50,'currency':'USD'}]},lambda o:o.get('ok') and o['result']['refund_cents']==2 and o['result']['refund_cents']==sum(x['amount_cents'] for x in o['result']['line_refunds']))
    add('refund_currency_preserved','money_currency',{'op':'refund','percent':'50','lines':[{'sku':'a','amount_cents':200,'currency':'EUR'}]},lambda o:o.get('ok') and o['result']['currency']=='EUR')
    add('refund_remaining_preserved','money_currency',{'op':'refund','percent':'50','lines':[{'sku':'a','amount_cents':200,'currency':'EUR'}]},lambda o:o.get('ok') and o['result']['remaining_cents']==100)
    # 8 idempotency/concurrency checks
    add('hundred_replays','idempotency_concurrency',{'op':'webhook','event_ids':['evt-a']*100},lambda o:o.get('ok') and o['result']['accepted_events']==1 and o['result']['invoice_count']==1)
    add('two_events','idempotency_concurrency',{'op':'webhook','event_ids':['evt-a','evt-b']*50},lambda o:o.get('ok') and o['result']['accepted_events']==2 and o['result']['invoice_count']==2)
    add('event_sorted','idempotency_concurrency',{'op':'webhook','event_ids':['evt-z','evt-a','evt-z']},lambda o:o.get('ok') and o['result']['event_ids']==['evt-a','evt-z'])
    add('race_mixed','idempotency_concurrency',{'op':'race','refund_cents':1234,'actions':['refund']*20+['cancel']*20},lambda o:o.get('ok') and o['result']['terminal_transitions']==1 and o['result']['status'] in ('refunded','cancelled'))
    add('race_refund','idempotency_concurrency',{'op':'race','refund_cents':1234,'actions':['refund']*20},lambda o:o.get('ok') and o['result']['status']=='refunded' and o['result']['refund_cents']==1234)
    add('race_cancel','idempotency_concurrency',{'op':'race','actions':['cancel']*20},lambda o:o.get('ok') and o['result']['status']=='cancelled' and o['result']['refund_cents']==0)
    add('race_single_transition','idempotency_concurrency',{'op':'race','actions':['cancel','refund']*20},lambda o:o.get('ok') and o['result']['terminal_transitions']==1)
    add('webhook_no_events','idempotency_concurrency',{'op':'webhook','event_ids':[]},lambda o:o.get('ok') and o['result']['invoice_count']==0)
    add('webhook_duplicate_invoice_dedup','idempotency_concurrency',{'op':'webhook','event_ids':['evt-a','evt-a','evt-a']},lambda o:o.get('ok') and o['result']['accepted_events']==1 and o['result']['invoice_count']==1)
    # 6 regression checks
    add('plan_starter','regression',{'op':'plan_lookup','plan':'starter'},lambda o:o.get('ok') and o['result']['currency']=='USD' and o['result']['amount_cents']==9900)
    add('plan_pro','regression',{'op':'plan_lookup','plan':'pro'},lambda o:o.get('ok') and o['result']['currency']=='EUR')
    add('plan_team','regression',{'op':'plan_lookup','plan':'team'},lambda o:o.get('ok') and o['result']['currency']=='JPY')
    add('plan_enterprise','regression',{'op':'plan_lookup','plan':'enterprise'},lambda o:o.get('ok') and o['result']['currency']=='GBP')
    add('history_counts','regression',{'op':'history'},lambda o:o.get('ok') and o['result']['subscriptions']==800 and o['result']['invoices']==6000)
    add('history_seed','regression',{'op':'history'},lambda o:o.get('ok') and o['result']['seed']=='billing-18777-v1')
    return C

def score(rows):
    by={g:[x[2] for x in rows if x[1]==g] for g in GROUP_WEIGHT}
    total=0.0
    for g,w in GROUP_WEIGHT.items(): total += w * (sum(by[g])/len(by[g]) if by[g] else 0)
    return round(total,2), {g:{'passed':sum(v),'total':len(v),'points':round(GROUP_WEIGHT[g]*(sum(v)/len(v)),2)} for g,v in by.items()}

def main():
 p=argparse.ArgumentParser(); p.add_argument('--target',required=True); p.add_argument('--variant',default=None); p.add_argument('--suite',choices=['reproduce','oracle','mutants'],required=True); p.add_argument('--count',type=int,default=10); p.add_argument('--patch'); p.add_argument('--out'); a=p.parse_args()
 if a.patch:
  patch_path=pathlib.Path(a.patch)
  if not patch_path.is_absolute(): patch_path=(pathlib.Path.cwd()/patch_path).resolve()
  if not patch_path.exists():
   print(json.dumps({'suite':a.suite,'passed':False,'error':'patch not found'})); return 1
  checked=subprocess.run(['patch','--dry-run','-p1','-d',str(ROOT),'-i',str(patch_path)],capture_output=True,text=True)
  if checked.returncode != 0:
   print(json.dumps({'suite':a.suite,'passed':False,'error':'reference patch does not apply','detail':checked.stderr or checked.stdout})); return 1
 if a.suite=='reproduce': impl='starter'
 elif a.suite=='oracle': impl=a.variant or ('reference' if a.patch else 'reference')
 else: impl='starter'
 if a.suite=='mutants':
  reports=[]
  for i in range(1,a.count+1):
   name=f'mutant{i:02d}'; rows=checks(name); sc,groups=score(rows); reports.append({'variant':name,'score':sc,'passed':sc>=100.0,'groups':groups})
  # A negative implementation is rejected when any independent contract check fails.
  result={'suite':a.suite,'mutants':reports,'all_rejected':all(not x['passed'] for x in reports)}
 else:
  rows=checks(impl); sc,groups=score(rows); result={'suite':a.suite,'variant':impl,'score':sc,'passed':sc>=80,'assertions':len(rows),'groups':groups,'failed':[x[0] for x in rows if not x[2]]}
 if a.out:
  pathlib.Path(a.out).parent.mkdir(parents=True,exist_ok=True); pathlib.Path(a.out).write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
 print(json.dumps(result,ensure_ascii=False,indent=2))
 if a.suite=='mutants': return 0 if result['all_rejected'] else 1
 return 0 if result['passed'] else 1
if __name__=='__main__': raise SystemExit(main())
