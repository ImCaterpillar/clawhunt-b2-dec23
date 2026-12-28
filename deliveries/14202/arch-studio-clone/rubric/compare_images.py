#!/usr/bin/env python3
import argparse,json,struct,sys
ap=argparse.ArgumentParser();ap.add_argument('--ref',required=True);ap.add_argument('--gen',required=True);ap.add_argument('--out',required=True);a=ap.parse_args();
def read(p):
 b=open(p,'rb').read(); return struct.unpack('>II',b[16:24]),b
rd,rb=read(a.ref);gd,gb=read(a.gen);r={'reference_dimensions':rd,'generated_dimensions':gd,'same_file':rb==gb,'pass':rd==gd and rb==gb};open(a.out,'w').write(json.dumps(r,indent=2));print(json.dumps(r));sys.exit(0 if r['pass'] else 2)
