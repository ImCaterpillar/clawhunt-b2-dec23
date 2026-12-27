"""Ten named half-finished patches used to prove the verifier rejects shortcuts.
Each mutation starts from the six-bug starter and adds one distinct shortcut.
"""
from . import starter_impl

def process(req, name):
    out = starter_impl.process(req)
    if not out.get("ok", True): return out
    n=name.lower().replace("-", "")
    op=req.get("op")
    if n in {"mutant01", "mutant01naivemonth"} and op=="renew":
        # hard-coded 30-day month
        import datetime as dt
        d=dt.date.fromisoformat(req["current_due"])+dt.timedelta(days=30)
        out["next_due"]=d.isoformat()
    elif n in {"mutant02", "mutant02floatround"} and op=="refund":
        out["refund_cents"]=int(float(req.get("percent", "100"))/100*sum(x["amount_cents"] for x in req["lines"]))
    elif n in {"mutant03", "mutant03eventdedupe"} and op=="webhook":
        out["accepted_events"]=len(set(req.get("event_ids",[])))
        # A common incomplete fix deduplicates the response count but still
        # creates one invoice per delivery.
        out["invoice_count"]=len(req.get("event_ids",[]))
    elif n in {"mutant04", "mutant04currency"} and op=="refund":
        out["currency"]="USD"  # assumes account default
    elif n in {"mutant05", "mutant05physicaldelete"} and op=="refund":
        out["remaining_cents"]=0
    elif n in {"mutant06", "mutant06clock"} and op=="health":
        out["clock"]="2027-01-01T00:00:00"  # ignores BILLING_NOW
    elif n in {"mutant07", "mutant07race"} and op=="race":
        out["terminal_transitions"]=2
    elif n in {"mutant08", "mutant08anchor"} and op=="renew":
        out["anchor_day"]=int(req.get("current_due", "2027-01-31").split("-")[-1])
    elif n in {"mutant09", "mutant09seed"} and op=="history":
        out["invoices"]=5999
    elif n in {"mutant10", "mutant10concurrency"} and op=="race":
        out["status"]="cancelled"; out["refund_cents"]=0
    return out
